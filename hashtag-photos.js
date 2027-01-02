// Hashtag photos live in the private repository and are published with the site.
// index.json maps a hashtag to its file, so a photo returns whenever the hashtag does.
const repository = 'https://api.github.com/repos/iminhwan97-eng/yoiii';
const folder = 'site/covers';
const maxEdge = 720;

export function validPhotos(value) {
  return new Map(Object.entries(value ?? {}).filter(([, file]) => /^[0-9a-f]{16}-[0-9a-f]{8}\.jpg$/.test(file)));
}

export async function publishedPhotos() {
  try {
    const response = await fetch('./covers/index.json', { cache: 'no-cache', signal: AbortSignal.timeout(9_000) });
    return validPhotos(response.ok ? await response.json() : {});
  } catch {
    return new Map();
  }
}

async function digest(data, length) {
  const bytes = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
  return [...bytes].map(byte => byte.toString(16).padStart(2, '0')).join('').slice(0, length);
}

// Redrawing keeps files small and drops hidden data such as the photo's location.
export async function preparePhoto(file) {
  const image = await createImageBitmap(file);
  const scale = Math.min(1, maxEdge / Math.max(image.width, image.height));
  const canvas = document.createElement('canvas');
  canvas.width = Math.max(1, Math.round(image.width * scale));
  canvas.height = Math.max(1, Math.round(image.height * scale));
  const context = canvas.getContext('2d');
  context.fillStyle = '#fff';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', 0.85));
  if (!blob) throw new Error('The photo could not be read');
  return blob;
}

function base64(bytes) {
  let text = '';
  for (let index = 0; index < bytes.length; index += 8192) text += String.fromCharCode(...bytes.subarray(index, index + 8192));
  return btoa(text);
}

export function createPhotoStore(token) {
  async function call(path, { method = 'GET', body } = {}) {
    const response = await fetch(`${repository}${path}`, {
      method,
      cache: 'no-store',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: `Bearer ${token}`,
        ...(body ? { 'Content-Type': 'application/json' } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      signal: AbortSignal.timeout(30_000),
    });
    if (response.ok) return response.json();
    const error = new Error(`GitHub ${response.status}`);
    error.status = response.status;
    throw error;
  }

  async function readIndex(ref) {
    try {
      const { content } = await call(`/contents/${folder}/index.json?ref=${ref}`);
      const bytes = Uint8Array.from(atob(content.replace(/\s/g, '')), character => character.charCodeAt(0));
      return validPhotos(JSON.parse(new TextDecoder().decode(bytes)));
    } catch (error) {
      if (error.status === 404) return new Map();
      throw error;
    }
  }

  // changes: Map of hashtag -> JPEG blob, or null to remove its photo.
  async function commit(changes) {
    const { object: { sha: parent } } = await call('/git/ref/heads/main');
    const { tree: { sha: baseTree } } = await call(`/git/commits/${parent}`);
    const photos = await readIndex(parent);
    const before = new Set(photos.values());
    const tree = [];
    for (const [tag, blob] of changes) {
      if (!blob) {
        photos.delete(tag);
        continue;
      }
      const bytes = new Uint8Array(await blob.arrayBuffer());
      const file = `${await digest(new TextEncoder().encode(tag), 16)}-${await digest(bytes, 8)}.jpg`;
      const { sha } = await call('/git/blobs', { method: 'POST', body: { content: base64(bytes), encoding: 'base64' } });
      photos.set(tag, file);
      tree.push({ path: `${folder}/${file}`, mode: '100644', type: 'blob', sha });
    }
    const kept = new Set(photos.values());
    for (const file of before) if (!kept.has(file)) tree.push({ path: `${folder}/${file}`, mode: '100644', type: 'blob', sha: null });
    tree.push({
      path: `${folder}/index.json`, mode: '100644', type: 'blob',
      content: `${JSON.stringify(Object.fromEntries([...photos].sort(([a], [b]) => a.localeCompare(b))), null, 1)}\n`,
    });
    const { sha: newTree } = await call('/git/trees', { method: 'POST', body: { base_tree: baseTree, tree } });
    const { sha } = await call('/git/commits', { method: 'POST', body: { message: 'Update hashtag photos', tree: newTree, parents: [parent] } });
    await call('/git/refs/heads/main', { method: 'PATCH', body: { sha } });
    return photos;
  }

  return {
    async load() {
      const { permissions } = await call('');
      if (!permissions?.push) throw Object.assign(new Error('Read-only key'), { status: 403 });
      return readIndex('main');
    },
    async save(changes) {
      try {
        return await commit(changes);
      } catch (error) {
        // Something else was committed in between, so build on the newer version.
        if (error.status !== 409 && error.status !== 422) throw error;
        return commit(changes);
      }
    },
  };
}
