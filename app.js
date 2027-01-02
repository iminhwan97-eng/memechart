import { createPhotoManager } from './photo-manager.js';
import { setupVideoDialog } from './player.js';
import { isAudioChart } from './instagram-audio.js';
import { fillMemes, loadViewGrowth, rankViewGrowth, viewGrowthReport } from './view-growth.js';

const iconPaths = {
  activity: '<path d="M2.5 12h4l3-7 4.5 14 2.5-7h5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-8h.01"/>',
  search: '<circle cx="10.8" cy="10.8" r="6"/><path d="m15.1 15.1 4.3 4.3"/>',
  layers: '<path d="m3 8 9-4 9 4-9 4-9-4Zm0 4 9 4 9-4M3 16l9 4 9-4"/>',
  photo: '<rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><circle cx="9" cy="9.5" r="1.6"/><path d="m4 16 4-3 3.2 2.3 4.4-4.5 4.9 4.6"/>',
  heart: '<path d="M20.2 6.1a4.4 4.4 0 0 0-6.2 0l-2 2-2-2a4.4 4.4 0 0 0-6.2 6.2L12 20l8.2-7.7a4.4 4.4 0 0 0 0-6.2Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  play: '<path d="M8 5.1v13.8L19 12 8 5.1Z" fill="currentColor" stroke="none"/>',
  flame: '<path d="M13.2 2.2c.5 3.8-1.5 5.6-3.1 7.2-.5-1.2-.7-2.3-.5-3.4-3.7 2.5-5.5 5.1-5.5 8.2a7.9 7.9 0 0 0 15.8 0c0-3.7-2.6-6.5-6.7-12Z" fill="currentColor" stroke="none"/><path d="M12.7 11.2c-.5 2.2-3.6 3-3.6 5.6a3 3 0 1 0 6 0c0-1.7-1.1-3.4-2.4-5.6Z" fill="#fff0dc" stroke="none"/>',
  instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><path d="M17 7h.01"/>',
  youtube: '<rect x="2.8" y="5.5" width="18.4" height="13" rx="3.3"/><path d="m10 9 5 3-5 3z" fill="currentColor" stroke="none"/>',
  tiktok: '<path d="M14.5 4v11.4a4.1 4.1 0 1 1-4.1-4.1m4.1-7.3c.4 2.4 1.7 3.9 4.8 4.5"/>',
};
const platformNames = { instagram: 'Instagram', tiktok: 'TikTok', youtube: 'YouTube Shorts' };
const regionNames = { global: 'Global', us: 'USA', kr: 'Korea', jp: 'Japan', in: 'India', th: 'Thailand', mx: 'Mexico', ca: 'Canada' };
const periodNames = { day: 'Last 24 hours', week: 'Last 7 days' };
const dateLabel = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });
const shortDate = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' });
const collectionDate = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Seoul' });
const number = new Intl.NumberFormat('en-US');
const compact = new Intl.NumberFormat('en-US', { notation: 'compact', maximumFractionDigits: 1 });
const dayMs = 86_400_000;
const chartSize = 15;
const hashtagLimit = 50;
const minimumMemes = 10;
const refreshMs = 5 * 60_000;
const byId = id => document.getElementById(id);
const params = new URLSearchParams(globalThis.location?.search);
const platform = Object.hasOwn(platformNames, params.get('platform')) ? params.get('platform') : 'tiktok';
const defaultCountry = platform === 'instagram' ? 'global' : 'us';
const state = {
  platform,
  region: Object.hasOwn(regionNames, params.get('country')) ? params.get('country') : defaultCountry,
  // Instagram's daily chart is the one that stays current.
  period: params.get('period') === 'day' || (platform === 'instagram' && !params.has('period') && !params.has('country')) ? 'day' : 'week',
  view: params.get('view') === 'memes' ? 'memes' : 'videos',
  query: '',
  selected: null,
};
const table = byId('rank-rows');
const detail = byId('detail');
const method = byId('method-dialog');
const narrow = matchMedia('(max-width: 960px)');
const openVideo = setupVideoDialog(byId('video-dialog'));
let chartRows = [];
let visibleRows = [];
// Hashtag -> image address, uploaded by the site owner.
let hashtagPhotos = new Map();

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name] ?? ''}</svg>`;
}

function escape(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[character]);
}

function normalize(value) {
  return value.normalize('NFKD').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
}

function growthCount(value, approximate = false) {
  if (!Number.isFinite(value)) return '—';
  const sign = value === 0 ? '' : '+';
  const prefix = approximate ? '≈' : '';
  const exact = `${prefix}${sign}${number.format(value)}`;
  const short = `${prefix}${sign}${compact.format(value)}`;
  if (short === exact) return exact;
  return `<span title="${exact}"><span aria-hidden="true">${short}</span><span class="sr-only">${exact}</span></span>`;
}

function artwork(thumbnail, className = '') {
  if (!thumbnail) return '';
  return `<span class="preview-artwork ${className}" aria-hidden="true">
    <img class="preview-image" src="${escape(thumbnail)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
  </span>`;
}

function thumbnailFor(row) {
  if (state.platform === 'tiktok') return hashtagPhotos.get(row.id) ?? '';
  return row.videos[0]?.thumbnail ?? '';
}

function openLink(url, label, className = 'feature-original') {
  return `<a class="${className}" href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}</a>`;
}

function reportDates(report) {
  if (!report) return '';
  const { asOf, asOfDate, windowStart, windowEnd } = report;
  if (windowStart && windowEnd) {
    return `Measured ${collectionDate.formatRange(new Date(windowStart), new Date(windowEnd))} KST`;
  }
  if (asOf) {
    const label = report.kind ? 'Collected' : 'Measured through';
    return `${label} ${collectionDate.format(new Date(asOf))} KST`;
  }
  if (asOfDate) return `Source report dated ${dateLabel.format(new Date(asOfDate))}`;
  return '';
}

function tableRow(row) {
  const selected = row.id === state.selected;
  const [video] = row.videos;
  const isTag = Boolean(row.permalink);
  const videoDate = !isTag && video?.publishedOn ? shortDate.format(new Date(video.publishedOn)) : '';
  const action = Number.isFinite(row.days) ? 'Open audio' : isTag ? 'Open tag' : 'Watch';
  const original = row.permalink ?? video?.original;
  const subtitle = row.channel && row.memeName ? `${row.memeName} · ${row.channel}` : row.channel ?? (row.group && !row.instagramTag ? `${row.worldwide ? 'No local videos yet' : `${number.format(row.posts)} ${row.posts === 1 ? 'video' : 'videos'}${row.elsewhere?.length ? ` · ${number.format(row.elsewhere.length)} more worldwide` : ''}`}` : '');
  return `<tr data-meme="${escape(row.id)}"${selected ? ' class="is-selected"' : ''}>
    <td class="rank-cell"><strong>#${row.rank}</strong></td>
    <td><button class="meme-select" type="button" aria-controls="detail" aria-pressed="${selected}">
      <span class="meme-text"><span class="meme-name">${escape(row.title)}${row.worldwide ? ' <span class="worldwide-tag">Worldwide</span>' : ''}</span>${subtitle ? `<span class="meme-subtitle">${escape(subtitle)}</span>` : ''}</span>
      ${artwork(thumbnailFor(row), 'meme-thumbnail')}
    </button></td>
    <td class="number-cell posts-cell">${Number.isFinite(row.days ?? row.posts) ? number.format(row.days ?? row.posts) : '—'}</td>
    <td class="number-cell likes-cell">${growthCount(row.worldwide ? null : row.likes, row.approximate)}</td>
    <td class="number-cell growth-cell">${growthCount(row.worldwide ? null : row.views, row.approximate)}</td>
    <td class="video-cell">${original ? `<a class="row-watch" href="${escape(original)}" target="_blank" rel="noopener noreferrer" aria-label="${action} — ${escape(row.title)}">
      ${icon(isTag ? 'search' : 'play')}<span>${action}${videoDate ? `<small>${videoDate}</small>` : ''}</span></a>` : '—'}</td>
  </tr>`;
}

function videoFeature(row) {
  const [video] = row.videos;
  const thumbnail = thumbnailFor(row);
  if (!video) {
    if (!row.permalink) return '';
    const label = Number.isFinite(row.days) ? 'Open audio on Instagram' : 'Open hashtag on TikTok';
    return thumbnail ? `<a class="video-feature" href="${escape(row.permalink)}" target="_blank" rel="noopener noreferrer">
      ${artwork(thumbnail)}<span class="feature-caption"><strong>${label}</strong></span></a>` : openLink(row.permalink, label);
  }
  const date = video.publishedOn && dateLabel.format(new Date(video.publishedOn));
  return `<a class="video-feature${thumbnail ? '' : ' video-feature--plain'}" href="${escape(video.original)}" target="_blank" rel="noopener noreferrer">
    ${artwork(thumbnail)}<span class="feature-play">${icon('play')}</span>
    <span class="feature-caption"><strong>Watch on ${platformNames[state.platform]}</strong>${date ? `<small>Uploaded ${date}</small>` : ''}</span>
  </a>${video.vertical ? '<button class="feature-original" type="button" data-preview aria-haspopup="dialog">Preview here</button>' : ''}`;
}

function relatedVideos(videos, instagramTag, heading = instagramTag ? 'Sampled Reels' : 'Tracked videos', id = 'videos-title') {
  return `<section class="detail-section" aria-labelledby="${id}">
    <h3 id="${id}">${heading}</h3><div class="video-links">${videos.map(video => `<div>
      <a class="video-link" href="${escape(video.original)}" target="_blank" rel="noopener noreferrer">
        <span class="video-icon ${video.platform}">${icon(video.platform)}</span>
        <span>${escape(video.title)}<small class="video-platform">${growthCount(video.views, video.approximate)} views · ${escape(video.label)}</small></span>${icon('play')}
      </a>${instagramTag && (video.sourceUrl || video.channelCountrySource) ? `<div class="reel-sources">
        ${video.sourceUrl ? openLink(video.sourceUrl, 'View count source', 'reel-source-link') : ''}
        ${video.channelCountrySource ? openLink(video.channelCountrySource, 'Account country source', 'reel-source-link') : ''}
      </div>` : ''}</div>`).join('')}</div>
  </section>`;
}

function renderDetails(row) {
  detail.dataset.empty = String(!row);
  if (!row) {
    detail.replaceChildren();
    return;
  }
  const observedAt = row.observedAt && Date.parse(row.observedAt);
  const report = viewGrowthReport(state.platform, state.region, state.period);
  const measuredPeriod = report?.periodLabel ?? periodNames[state.period];
  const postLabel = row.instagramTag ? 'Sampled Reels' : row.group ? 'Tracked videos' : 'Posts in period';
  detail.innerHTML = `<div class="detail-eyebrow">${icon('activity')} ${row.worldwide ? 'Worldwide' : regionNames[state.region]} · ${escape(measuredPeriod)} · #${row.rank}</div>
    <h2 id="detail-title" tabindex="-1">${escape(row.title)}</h2>
    ${row.channel ? `<p class="detail-tagline">${escape(row.channel)}</p>` : ''}
    <dl class="metric-breakdown">
      ${Number.isFinite(row.views) ? `<div><dt>${row.worldwide ? 'Worldwide views gained' : 'Views gained'}</dt><dd>${growthCount(row.views, row.approximate)}</dd></div>` : ''}
      ${Number.isFinite(row.days) ? `<div><dt>Days on chart</dt><dd>${number.format(row.days)}</dd></div>` : ''}
      ${Number.isFinite(row.posts) ? `<div><dt>${postLabel}</dt><dd>${number.format(row.posts)}</dd></div>` : ''}
      ${Number.isFinite(row.likes) ? `<div><dt>Likes gained</dt><dd>${growthCount(row.likes, row.approximate)}</dd></div>` : ''}
    </dl>
    ${row.instagramTag ? openLink(row.permalink, 'Open hashtag on Instagram') : ''}
    ${row.group ? relatedVideos(row.videos, row.instagramTag) : videoFeature(row)}
    ${row.elsewhere?.length ? relatedVideos(row.elsewhere.slice(0, 20), false, 'More from other countries', 'elsewhere-title') : ''}
    ${Number.isFinite(observedAt) ? `<p class="detail-tagline">Counts recorded <time datetime="${escape(row.observedAt)}">${collectionDate.format(observedAt)} KST</time></p>` : ''}
    ${row.sourceUrl ? openLink(row.sourceUrl, 'Video figures at source') : ''}
    ${row.channelCountrySource ? openLink(row.channelCountrySource, state.platform === 'instagram' ? 'Account country source' : 'Channel country source') : ''}
    <button type="button" class="back-to-chart" data-back>Back to chart</button>`;
}

function renderRows() {
  const query = normalize(state.query);
  visibleRows = chartRows.filter(row =>
    !query || [row.title, row.channel, ...row.aliases].some(label => label && normalize(label).includes(query)));
  const selected = visibleRows.find(row => row.id === state.selected) ?? visibleRows[0];
  state.selected = selected?.id ?? null;
  table.innerHTML = visibleRows.map(tableRow).join('');
  byId('empty').hidden = visibleRows.length > 0;
  byId('announcer').textContent = `${visibleRows.length} ranked · ${regionNames[state.region]} · ${platformNames[state.platform]}`;
  renderDetails(selected);
}

function renderChart() {
  const { platform, region, period, view } = state;
  const unsupported = platform === 'tiktok' && region === 'in';
  const report = viewGrowthReport(platform, region, period);
  const grouped = platform === 'youtube' && view === 'memes';
  const audio = isAudioChart(platform, region, period);
  const instagramTags = platform === 'instagram' && !audio;
  const hashtags = instagramTags || report?.kind === 'hashtags' || (!report && platform === 'tiktok');
  const item = audio ? 'songs' : grouped ? 'memes' : hashtags ? 'hashtags' : platform === 'youtube' ? 'Shorts' : 'videos';
  const stale = report && Date.now() - Date.parse(report.asOf ?? report.asOfDate) >= (report.asOf ? dayMs : 2 * dayMs);
  const headingDate = byId('report-date');
  headingDate.dateTime = report?.asOf ?? report?.asOfDate ?? '';
  headingDate.textContent = report?.asOf ? `${collectionDate.format(new Date(report.asOf))} KST`
    : report?.asOfDate ? dateLabel.format(new Date(report.asOfDate)) : periodNames[period];
  byId('data-mode').textContent = report ? stale ? 'Last available sample' : audio ? 'Trending audio' : 'Views gained sample'
    : unsupported ? 'Unavailable' : 'Awaiting data';
  const scope = report?.scope ?? regionNames[region];
  const measuredPeriod = report?.periodLabel ?? periodNames[period];
  byId('period').textContent = `${scope} · ${platformNames[platform]} · ${measuredPeriod}`;
  byId('footer-data').textContent = report?.source ?? 'Period view data pending';
  const growthScope = byId('growth-scope');
  growthScope.hidden = !report || platform === 'tiktok';
  growthScope.textContent = platform === 'youtube' && region !== 'global' ? 'Local channels' : 'Worldwide';
  byId('shorts-view').hidden = platform !== 'youtube';
  const sourceLink = byId('weekly-source-link');
  sourceLink.hidden = !report?.sourceUrl;
  if (report?.sourceUrl) sourceLink.href = report.sourceUrl;
  const licenseLink = byId('data-license-link');
  licenseLink.hidden = !report?.licenseUrl;
  if (report?.licenseUrl) licenseLink.href = report.licenseUrl;
  const alternate = byId('chart-alternate-link');
  const otherPeriod = period === 'day' ? 'week' : 'day';
  const localReels = !report && platform === 'instagram' && viewGrowthReport('instagram', region, otherPeriod);
  const indiaShorts = !report && region === 'in' && platform !== 'youtube' && viewGrowthReport('youtube', 'in', period);
  const globalReels = !report && platform === 'instagram' && region !== 'global' && viewGrowthReport('instagram', 'global', period);
  const freshAudio = instagramTags && (!report || stale);
  alternate.hidden = !localReels && !indiaShorts && !globalReels && !freshAudio;
  if (localReels) {
    alternate.href = `?platform=instagram&period=${otherPeriod}&country=${region}`;
    alternate.textContent = `View ${regionNames[region]} · ${otherPeriod === 'week' ? 'Last 7 days' : 'Daily'}`;
  } else if (indiaShorts) {
    alternate.href = `?platform=youtube&period=${period}&country=in`;
    alternate.textContent = 'View India Shorts';
  } else if (globalReels) {
    alternate.href = `?platform=instagram&period=${period}&country=global`;
    alternate.textContent = 'View Instagram GLOBAL';
  } else if (freshAudio) {
    alternate.href = '?platform=instagram&period=day&country=global';
    alternate.textContent = 'View today’s trending songs';
  }
  const countryNote = platform === 'instagram' ? `Awaiting verified ${periodNames[period].toLowerCase()} view gains for ${regionNames[region]} Reels.`
    : 'This market is waiting for verified view gains for the selected period.';
  const hashtagNote = instagramTags ? 'Totals sum view gains from sampled Reels with each caption tag after filtering idol and fandom content. A Reel can count toward several tags.' : '';
  byId('weekly-status').textContent = report
    ? [reportDates(report), report.description, hashtagNote].filter(Boolean).join(' · ')
    : unsupported ? 'TikTok rankings are unavailable for India.'
      : countryNote;
  const limit = platform === 'tiktok' ? hashtagLimit : chartSize;
  chartRows = rankViewGrowth(report, { platform, region, grouped, limit });
  if (grouped && region !== 'global') {
    const worldwide = rankViewGrowth(viewGrowthReport(platform, 'global', period), { platform, region: 'global', grouped, limit: Infinity });
    const everywhere = new Map(worldwide.map(row => [row.id, row.videos]));
    // Local numbers stay local. The other countries' videos are only listed.
    chartRows = chartRows.map(row => {
      const local = new Set(row.videos.map(video => video.original));
      return { ...row, elsewhere: (everywhere.get(row.id) ?? []).filter(video => !local.has(video.original)) };
    });
    chartRows = fillMemes(chartRows, worldwide, minimumMemes);
  }
  byId('meme-heading').textContent = audio ? 'Song' : grouped ? 'Meme' : hashtags ? 'Hashtag' : 'Video';
  byId('chart-title').textContent = chartRows.length >= chartSize ? `Top ${chartRows.length} ${item}`
    : audio ? 'Trending songs' : `${item[0].toUpperCase()}${item.slice(1)} by ${grouped ? 'views and videos' : 'views gained'}`;
  byId('rank-caption').textContent = audio ? 'Songs in Instagram’s trending order' : `${item} ranked by ${grouped ? 'views gained and number of videos' : 'views gained'} · ${measuredPeriod}`;
  byId('posts-heading').textContent = audio ? 'Days on chart' : instagramTags ? 'Sampled Reels' : grouped ? 'Videos' : 'Posts';
  byId('watch-heading').textContent = hashtags || audio ? 'Open' : 'Watch';
  byId('rankings').dataset.posts = String(!grouped && chartRows.some(row => Number.isFinite(row.days ?? row.posts)));
  byId('rankings').dataset.growth = String(!audio);
  byId('views-summary').hidden = audio;
  byId('rankings').dataset.likes = String(chartRows.some(row => Number.isFinite(row.likes)));
  byId('summary-memes-label').textContent = `${item[0].toUpperCase()}${item.slice(1)} ranked`;
  byId('summary-memes').textContent = report ? number.format(chartRows.length) : '—';
  // Borrowed worldwide memes have no numbers for this country.
  const measuredRows = chartRows.filter(row => !row.worldwide);
  const [top] = measuredRows;
  const mostViews = measuredRows.reduce((best, row) => !best || row.views > best.views ? row : best, top);
  byId('summary-posts').innerHTML = growthCount(mostViews?.views, mostViews?.approximate);
  const mostLikes = measuredRows.filter(row => Number.isFinite(row.likes)).reduce((best, row) =>
    !best || row.likes > best.likes ? row : best, null);
  byId('summary-reactions').innerHTML = growthCount(mostLikes?.likes, mostLikes?.approximate);
  byId('likes-summary').hidden = !mostLikes;
  byId('empty').textContent = chartRows.length ? 'No ranked items match your search.'
    : instagramTags && report ? 'Waiting for verified caption hashtags in this Reel sample.'
    : grouped && report ? 'Waiting for measured Shorts from at least two channels for the same meme.'
    : unsupported ? 'No TikTok ranking for India.'
    : report?.memesOnly ? 'No local meme videos in this period yet.' : 'Waiting for period view data.';
  renderRows();
}

function updateChart() {
  const { platform, region, period } = state;
  const loads = [loadViewGrowth(platform, region, period)];
  // Country meme charts can borrow worldwide memes.
  if (platform === 'youtube' && region !== 'global') loads.push(loadViewGrowth(platform, 'global', period));
  void Promise.all(loads).then(changes => {
    if (changes.some(Boolean) && state.platform === platform && state.region === region && state.period === period) renderChart();
  });
}

function refreshChart() {
  renderChart();
  updateChart();
}

function scrollToElement(element) {
  element?.focus({ preventScroll: true });
  element?.scrollIntoView({ block: 'start', behavior: 'instant' });
}

table.addEventListener('click', event => {
  if (event.target.closest('a')) return;
  const selected = event.target.closest('[data-meme]');
  const row = visibleRows.find(entry => entry.id === selected?.dataset.meme);
  if (!row) return;
  state.selected = row.id;
  for (const tr of table.rows) {
    tr.classList.toggle('is-selected', tr === selected);
    tr.querySelector('.meme-select').setAttribute('aria-pressed', String(tr === selected));
  }
  renderDetails(row);
  byId('announcer').textContent = `Showing details for ${row.title}`;
  if (narrow.matches) scrollToElement(byId('detail-title'));
});

detail.addEventListener('click', event => {
  const preview = event.target.closest('[data-preview]');
  if (preview) {
    const row = visibleRows.find(entry => entry.id === state.selected);
    openVideo(row?.videos[0], preview);
  }
  if (event.target.closest('[data-back]')) scrollToElement(table.querySelector('.is-selected .meme-select'));
});

for (const [attribute, key] of [['region', 'region'], ['window', 'period'], ['platform', 'platform'], ['view', 'view']]) {
  const buttons = document.querySelectorAll(`[data-${attribute}]`);
  const sync = () => {
    for (const button of buttons) button.setAttribute('aria-pressed', String(button.dataset[attribute] === state[key]));
  };
  sync();
  for (const button of buttons) {
    button.addEventListener('click', () => {
      const value = button.dataset[attribute];
      if (state[key] === value) return;
      state[key] = value;
      state.selected = null;
      sync();
      refreshChart();
    });
  }
}

byId('query').addEventListener('input', event => {
  state.query = event.currentTarget.value;
  renderRows();
});

for (const element of document.querySelectorAll('[data-icon]')) element.innerHTML = icon(element.dataset.icon);
document.querySelector('[data-method]').addEventListener('click', () => method.showModal());
byId('close-method').addEventListener('click', () => method.close());
method.addEventListener('click', event => {
  if (event.target !== method) return;
  const rect = method.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) method.close();
});
document.addEventListener('error', event => {
  if (event.target instanceof HTMLImageElement && event.target.classList.contains('preview-image')) {
    const artwork = event.target.closest('.preview-artwork');
    if (artwork) artwork.hidden = true;
    event.target.closest('.video-feature')?.classList.add('video-feature--plain');
  }
}, true);

refreshChart();
// Keep an open page current without redrawing it unless a new sample arrives.
setInterval(() => { if (!document.hidden) updateChart(); }, refreshMs);
document.addEventListener('visibilitychange', () => { if (!document.hidden) updateChart(); });
createPhotoManager({
  async chartTags() {
    await loadViewGrowth('tiktok', 'us', 'week');
    const tags = new Map();
    for (const region of Object.keys(regionNames)) {
      const report = viewGrowthReport('tiktok', region, 'week');
      for (const { id } of rankViewGrowth(report, { platform: 'tiktok', region, grouped: false, limit: hashtagLimit })) {
        tags.set(id, [...tags.get(id) ?? [], regionNames[region]]);
      }
    }
    return tags;
  },
  onChange(photos) {
    hashtagPhotos = photos;
    if (state.platform === 'tiktok') renderRows();
  },
});
