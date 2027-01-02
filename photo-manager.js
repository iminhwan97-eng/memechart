import { createPhotoStore, preparePhoto, publishedPhotos } from './hashtag-photos.js';

const keyName = 'memechart-admin-key';
const maxBytes = 20 * 1024 * 1024;
const keyPage = 'https://github.com/settings/personal-access-tokens/new?name=MemeChart+photos&description=Upload+hashtag+photos&expires_in=365&contents=write';

function storedKey() {
  try {
    return localStorage.getItem(keyName) ?? '';
  } catch {
    return '';
  }
}

function storeKey(value) {
  try {
    if (value) localStorage.setItem(keyName, value);
    else localStorage.removeItem(keyName);
  } catch {
    // Without storage the key lasts until the page closes.
  }
}

function element(name, properties = {}, ...children) {
  const node = Object.assign(document.createElement(name), properties);
  node.append(...children);
  return node;
}

// chartTags: async () => Map of hashtag -> country names currently on the charts
// onChange: receives Map of hashtag -> image address for the chart
export function createPhotoManager({ chartTags, onChange }) {
  const tab = document.getElementById('photo-manager-tab');
  const dialog = document.getElementById('photo-manager');
  const content = document.getElementById('photo-manager-content');

  let key = storedKey();
  let store = null;
  let published = new Map();
  let saved = new Map();
  let tags = new Map();
  let busy = false;
  let onlyMissing = true;
  // Photos chosen but not saved: hashtag -> { blob, url }, or null to remove.
  const staged = new Map();
  // Saved in this visit, shown at once because publishing takes a minute or two.
  const recent = new Map();

  const status = element('p', { className: 'photo-status', role: 'status' });
  const body = element('div');
  content.replaceChildren(body, status);

  function announce(message, state = '') {
    status.textContent = message;
    status.dataset.state = state;
  }

  function address(tag) {
    if (recent.has(tag)) return recent.get(tag);
    return published.has(tag) ? `./covers/${published.get(tag)}` : '';
  }

  function updateChart() {
    onChange(new Map([...new Set([...published.keys(), ...recent.keys()])].map(tag => [tag, address(tag)]).filter(([, url]) => url)));
  }

  function fail(error, action) {
    if (error.status === 401 || error.status === 403 || (error.status === 404 && !store)) {
      store = null;
      key = '';
      storeKey('');
      renderLogin();
      announce('관리자 키가 맞지 않거나 만료됐어요. 새 키를 넣어주세요.', 'error');
    } else {
      announce(`${action} 못했어요. 인터넷 연결을 확인하고 다시 해주세요.`, 'error');
    }
  }

  function renderLogin() {
    const input = element('input', { type: 'password', autocomplete: 'off', placeholder: 'github_pat_…', required: true });
    const form = element('form', { className: 'photo-login' },
      element('p', { textContent: '사진은 관리자만 올릴 수 있어요. 처음 한 번만 관리자 키를 넣으면 이 브라우저가 기억해요.' }),
      element('label', {}, '관리자 키', input),
      element('div', { className: 'photo-actions' },
        element('button', { type: 'submit', className: 'photo-save', textContent: '확인' }),
        element('a', { href: keyPage, target: '_blank', rel: 'noopener noreferrer', textContent: '키 만들기' })),
      element('p', { className: 'photo-help', textContent: 'Repository access는 Only select repositories에서 yoiii만, 권한은 Contents: Read and write만 고르세요. 공용 컴퓨터에서는 넣지 마세요.' }));
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (busy) return;
      key = input.value.trim();
      void connect();
    });
    body.replaceChildren(form);
  }

  function choose(tag, file) {
    if (!file) return;
    if (file.size > maxBytes) {
      announce('사진은 최대 20 MB까지 올릴 수 있어요.', 'error');
      return;
    }
    preparePhoto(file).then(blob => {
      unstage(tag);
      staged.set(tag, { blob, url: URL.createObjectURL(blob) });
      announce('');
      renderList();
    }, () => announce(`#${tag}: 이 파일을 사진으로 읽을 수 없어요. JPG, PNG, WebP 파일을 골라주세요.`, 'error'));
  }

  function unstage(tag) {
    const entry = staged.get(tag);
    if (entry) URL.revokeObjectURL(entry.url);
    staged.delete(tag);
  }

  function photoRow([tag, countries]) {
    const change = staged.get(tag);
    const removing = staged.has(tag) && !change;
    const has = saved.has(tag);
    const url = change?.url ?? (removing ? '' : address(tag));
    const input = element('input', { type: 'file', accept: 'image/jpeg,image/png,image/webp', disabled: busy, className: 'sr-only' });
    input.addEventListener('change', () => choose(tag, input.files?.[0]));
    const actions = element('div', { className: 'photo-actions' },
      element('label', { className: 'photo-pick' }, has || change ? '바꾸기' : '사진 선택', input));
    const button = (label, action) => {
      const node = element('button', { type: 'button', className: 'photo-cancel', textContent: label, disabled: busy });
      node.addEventListener('click', () => { action(); renderList(); });
      actions.append(node);
    };
    if (staged.has(tag)) button('취소', () => unstage(tag));
    else if (has) button('삭제', () => staged.set(tag, null));
    const note = change ? '저장 전' : removing ? '저장하면 삭제돼요' : has ? '사진 있음' : '사진 없음';
    const preview = element('div', { className: 'photo-preview' });
    if (url) preview.append(element('img', { src: url, alt: '' }));
    return element('li', { className: 'photo-row' }, preview,
      element('div', { className: 'photo-name' }, element('strong', { textContent: `#${tag}` }),
        element('small', { textContent: [countries.join(', '), note].filter(Boolean).join(' · ') })),
      actions);
  }

  function renderList() {
    const all = new Map(tags);
    for (const tag of staged.keys()) if (!all.has(tag)) all.set(tag, []);
    if (!onlyMissing) for (const tag of saved.keys()) if (!all.has(tag)) all.set(tag, []);
    const missing = [...tags.keys()].filter(tag => !saved.has(tag)).length;
    const shown = [...all].filter(([tag]) => !onlyMissing || !saved.has(tag) || staged.has(tag));
    const filter = element('input', { type: 'checkbox', checked: onlyMissing });
    filter.addEventListener('change', () => { onlyMissing = filter.checked; renderList(); });
    const save = element('button', {
      type: 'button', className: 'photo-save', disabled: busy || !staged.size,
      textContent: busy ? '저장 중…' : staged.size ? `${staged.size}개 저장` : '저장',
    });
    save.addEventListener('click', () => void commit());
    const forget = element('button', { type: 'button', className: 'photo-cancel', textContent: '이 브라우저에서 키 지우기', disabled: busy });
    forget.addEventListener('click', () => {
      store = null;
      key = '';
      storeKey('');
      renderLogin();
      announce('키를 지웠어요.');
    });
    const scroll = body.querySelector('.photo-list')?.scrollTop ?? 0;
    const list = element('ul', { className: 'photo-list' }, ...shown.map(photoRow));
    body.replaceChildren(
      element('p', { className: 'photo-help', textContent: `지금 틱톡 차트에서 사진이 없는 해시태그: ${missing}개. 한 번 저장한 사진은 계속 남고, 같은 해시태그가 다시 나오면 자동으로 붙어요.` }),
      element('label', { className: 'photo-filter' }, filter, '사진 없는 것만 보기'),
      shown.length ? list : element('p', { className: 'photo-empty', textContent: '새로 넣을 사진이 없어요.' }),
      element('div', { className: 'photo-actions photo-footer' }, save, forget));
    list.scrollTop = scroll;
  }

  async function connect() {
    busy = true;
    announce('불러오는 중…');
    const candidate = createPhotoStore(key);
    try {
      [saved, tags] = await Promise.all([candidate.load(), chartTags()]);
      store = candidate;
      storeKey(key);
      busy = false;
      tab.hidden = false;
      announce('');
      renderList();
    } catch (error) {
      busy = false;
      if (!store && !body.childElementCount) renderLogin();
      fail(error, '불러오지');
    }
  }

  async function commit() {
    if (busy || !store || !staged.size) return;
    busy = true;
    renderList();
    announce('');
    const changes = new Map(staged);
    try {
      saved = await store.save(new Map([...changes].map(([tag, entry]) => [tag, entry?.blob ?? null])));
      for (const [tag, entry] of changes) {
        // The preview address stays in use on the chart, so it is not revoked.
        recent.set(tag, entry?.url ?? '');
        staged.delete(tag);
      }
      busy = false;
      updateChart();
      renderList();
      announce('저장했어요. 다른 사람 화면에는 2~3분 뒤에 보여요.', 'success');
    } catch (error) {
      busy = false;
      renderList();
      fail(error, '저장하지');
    }
  }

  function open() {
    if (dialog.open) return;
    dialog.showModal();
    if (key) void connect();
    else {
      announce('');
      renderLogin();
    }
  }

  const adminPage = () => location.hash === '#admin';
  tab.hidden = !key && !adminPage();
  tab.addEventListener('click', open);
  document.getElementById('close-photo-manager').addEventListener('click', () => dialog.close());
  addEventListener('hashchange', () => {
    if (!adminPage()) return;
    tab.hidden = false;
    open();
  });
  if (adminPage()) open();

  void publishedPhotos().then(photos => {
    published = photos;
    updateChart();
  });
}
