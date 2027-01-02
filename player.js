const platformLabels = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube' };
const instagramHosts = new Set(['instagram.com', 'www.instagram.com', 'm.instagram.com']);
const tiktokHosts = new Set(['tiktok.com', 'www.tiktok.com', 'm.tiktok.com']);
const youtubeHosts = new Set(['youtube.com', 'www.youtube.com', 'm.youtube.com']);
const stageClasses = ['video-stage--instagram', 'video-stage--tiktok', 'video-stage--youtube', 'video-stage--shorts'];

function instagramVideo(url) {
  if (!instagramHosts.has(url.host)) return null;
  const match = url.pathname.match(/^\/(?:[\w.]+\/)?(reels?|p)\/([\w-]+)\/?$/);
  if (!match) return null;
  const [, type, shortcode] = match;
  const path = type === 'p' ? 'p' : 'reel';
  const original = `https://www.instagram.com/${path}/${shortcode}/`;
  return { original, embed: `${original}embed/`, mediaId: shortcode };
}

function tiktokVideo(url) {
  if (!tiktokHosts.has(url.host)) return null;
  const match = url.pathname.match(/^\/@([\w.-]+)\/video\/(\d+)\/?$/);
  if (!match) return null;
  const [, username, id] = match;
  return {
    original: `https://www.tiktok.com/@${username}/video/${id}`,
    embed: `https://www.tiktok.com/player/v1/${id}?rel=0`,
    mediaId: id,
  };
}

function youtubeVideo(url) {
  let id;
  let vertical = false;
  if (url.host === 'youtu.be') {
    id = url.pathname.match(/^\/([\w-]{11})\/?$/)?.[1];
  } else if (youtubeHosts.has(url.host)) {
    const short = url.pathname.match(/^\/shorts\/([\w-]{11})\/?$/);
    if (short) {
      id = short[1];
      vertical = true;
    } else if (url.pathname === '/watch' && url.searchParams.getAll('v').length === 1) {
      id = url.searchParams.get('v');
    }
  }
  if (!id || !/^[A-Za-z0-9_-]{11}$/.test(id)) return null;

  return {
    original: vertical ? `https://www.youtube.com/shorts/${id}` : `https://www.youtube.com/watch?v=${id}`,
    embed: `https://www.youtube-nocookie.com/embed/${id}?playsinline=1&rel=0`,
    thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    mediaId: id,
    vertical,
  };
}

const parsePlatform = { instagram: instagramVideo, tiktok: tiktokVideo, youtube: youtubeVideo };

export function parseVideo(source) {
  if (!source || typeof source.url !== 'string' || !Object.hasOwn(parsePlatform, source.platform)) return null;

  let url;
  try {
    url = new URL(source.url);
  } catch {
    return null;
  }
  if (url.protocol !== 'https:' || url.username || url.password) return null;

  const platform = source.platform;
  const urls = parsePlatform[platform](url);
  if (!urls) return null;
  const label = typeof source.label === 'string' && source.label.trim()
    ? source.label.trim()
    : `${platformLabels[platform]} video`;
  const date = /^\d{4}-\d{2}-\d{2}$/.test(source.publishedOn ?? '') ? new Date(source.publishedOn) : null;
  const publishedOn = date && Number.isFinite(date.valueOf()) && date.toISOString().slice(0, 10) === source.publishedOn
    ? source.publishedOn : null;
  return { platform, label, publishedOn, indexed: source.indexed === true, archived: source.archived === true, ...urls };
}

export function setupVideoDialog(dialog) {
  const closeButton = dialog.querySelector('[data-close-video]');
  const title = dialog.querySelector('#video-title');
  const platform = dialog.querySelector('#video-platform');
  const stage = dialog.querySelector('#video-stage');
  const original = dialog.querySelector('#video-original');
  const document = dialog.ownerDocument;
  let trigger;

  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const bounds = dialog.getBoundingClientRect();
    if (event.clientX < bounds.left || event.clientX > bounds.right ||
        event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => {
    if (dialog.open) return;
    stage.replaceChildren();
    stage.classList.remove(...stageClasses);
    original.removeAttribute('href');
    if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    trigger = null;
  });

  return (video, opener = document.activeElement) => {
    if (!video) return;
    trigger = dialog.open ? trigger : opener;
    const name = platformLabels[video.platform];
    title.textContent = video.label;
    platform.textContent = video.vertical ? 'YouTube Shorts' : name;
    original.href = video.original;
    original.textContent = `Open on ${name}`;
    stage.classList.remove(...stageClasses);
    stage.classList.add(`video-stage--${video.platform}`);
    if (video.vertical) stage.classList.add('video-stage--shorts');

    const player = document.createElement('iframe');
    player.className = 'video-frame';
    player.title = `${video.label} on ${name}`;
    player.allow = video.platform === 'youtube' ? 'encrypted-media; fullscreen; picture-in-picture' : 'fullscreen';
    player.allowFullscreen = true;
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.src = video.embed;
    stage.replaceChildren(player);

    if (!dialog.open) dialog.showModal();
    closeButton.focus();
  };
}
