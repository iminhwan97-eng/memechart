import { instagramAudio, isAudioChart, loadInstagramAudio } from './instagram-audio.js';
import { instagramCaptionTags } from './instagram-caption-tags.js';
import { isInstagramIdolReel } from './instagram-idol-filter.js';
import { instagramViewGrowth } from './instagram-view-growth.js';
import { parseVideo } from './player.js';
import { shortsMemeReport } from './shorts-memes.js';
import { loadTikTokWeek, tiktokViewGrowth } from './tiktok-view-growth.js';
import { youtubeChannelScopes, youtubeViewGrowth } from './youtube-view-growth.js';

const samples = { instagram: instagramViewGrowth, youtube: youtubeViewGrowth };
const liveReports = new Map();
const pendingReports = new Map();
const instagramAccountScopes = {
  kr: { country: 'KR', label: 'Korean accounts', location: 'South Korea' },
  in: { country: 'IN', label: 'Indian accounts', location: 'India' },
  us: { country: 'US', label: 'US accounts', location: 'the United States' },
  mx: { country: 'MX', label: 'Mexican accounts', location: 'Mexico' },
  jp: { country: 'JP', label: 'Japanese accounts', location: 'Japan' },
  br: { country: 'BR', label: 'Brazilian accounts', location: 'Brazil' },
};
const seoulDate = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });

function reportCutoff(report) {
  return Date.parse(report?.asOf ?? report?.asOfDate);
}

export function viewGrowthReport(platform, region, period) {
  if (platform === 'tiktok') {
    const hashtags = tiktokViewGrowth(region, period);
    return hashtags && { ...hashtags, kind: 'hashtags' };
  }
  if (isAudioChart(platform, region, period)) return instagramAudio();
  const saved = samples[platform]?.[period]?.[region];
  const live = liveReports.get(`${platform}/${region}/${period}`)?.report;
  return live && (!saved || reportCutoff(live) >= reportCutoff(saved)) ? live : saved;
}

async function fetchViewGrowth(platform, region, period, key) {
  const previous = liveReports.get(key)?.report;
  try {
    const response = await fetch(`./data/${platform}-${region}-${period}.json`, { cache: 'no-store', signal: AbortSignal.timeout(9_000) });
    if (!response.ok) throw new Error('View growth unavailable');
    const data = await response.json();
    const cutoff = reportCutoff(data);
    const result = data.state === 'ready' && data.platform === platform && data.region === region
      && data.period === period && Number.isFinite(cutoff) && Array.isArray(data.rows) && data.rows.length;
    const channelScope = platform === 'youtube' ? youtubeChannelScopes[region]
      : platform === 'instagram' ? instagramAccountScopes[region] : undefined;
    const rows = result ? data.rows.filter(row => row && (!channelScope
      || (row.channelCountry === channelScope.country && httpsUrl(row.channelCountrySource)))) : [];
    const taggedRows = platform === 'instagram' ? rows.filter(row => videoRow(row, platform)) : rows;
    const report = taggedRows.length ? {
      ...data,
      rows: taggedRows,
      memesOnly: platform === 'youtube',
      scope: channelScope?.label ?? 'Tracked videos',
      description: channelScope
        ? `Creator accounts based in ${channelScope.location}${rows.some(row => row.channelCountryBasis === 'language') ? ', or posting in its language with no country set' : ''}. Views gained cover all audiences.`
        : 'Tracked videos with a verified starting count and cutoff count.',
    } : undefined;
    liveReports.set(key, { report, retryAfter: Date.now() + 120_000 });
    return previous?.asOf !== report?.asOf || previous?.rows.length !== report?.rows.length;
  } catch {
    liveReports.set(key, { report: previous, retryAfter: Date.now() + 120_000 });
    return false;
  }
}

export async function loadViewGrowth(platform, region, period) {
  const key = `${platform}/${region}/${period}`;
  if (platform === 'tiktok') return period === 'week' ? loadTikTokWeek() : false;
  if (isAudioChart(platform, region, period)) return loadInstagramAudio();
  if (liveReports.get(key)?.retryAfter > Date.now()) return false;
  if (!pendingReports.has(key)) {
    pendingReports.set(key, fetchViewGrowth(platform, region, period, key).finally(() => pendingReports.delete(key)));
  }
  return pendingReports.get(key);
}

function httpsUrl(value) {
  try {
    const url = new URL(value);
    if (url.protocol === 'https:' && !url.username && !url.password) return url.href;
  } catch {
    // A source link is optional.
  }
  return '';
}

function validCount(value) {
  return Number.isSafeInteger(value) && value >= 0;
}

function videoRow(entry, platform) {
  const permalink = entry.permalink ?? (platform === 'youtube'
    ? `https://www.youtube.com/shorts/${entry.id}` : `https://www.instagram.com/reel/${entry.id}/`);
  const precisePublication = entry.publishedAt?.includes('T') ? Date.parse(entry.publishedAt) : NaN;
  const publishedOn = Number.isFinite(precisePublication) ? seoulDate.format(precisePublication)
    : entry.sourcePublishedOn ?? entry.publishedAt;
  const video = parseVideo({ platform, url: permalink, label: entry.channel, publishedOn });
  if (!video || (platform === 'youtube' && !video.vertical)) return null;
  const reel = { ...entry, id: video.mediaId };
  const captionTags = platform === 'instagram' ? instagramCaptionTags(reel) : null;
  if (captionTags && (!captionTags.size || isInstagramIdolReel(reel, captionTags))) return null;
  const likes = validCount(entry.likes) ? entry.likes : null;
  const sourceUrl = httpsUrl(entry.sourceUrl);
  const channelCountrySource = httpsUrl(entry.channelCountrySource);
  return {
    id: video.mediaId,
    title: entry.title,
    channel: entry.channel,
    aliases: [],
    views: entry.views,
    likes,
    memeId: entry.memeId,
    memeName: entry.memeName,
    approximate: entry.approximate === true,
    sourceUrl,
    channelCountrySource,
    observedAt: entry.observedAt,
    ...(captionTags ? { captionTags } : {}),
    videos: [{ ...video, title: entry.title, views: entry.views, likes, approximate: entry.approximate === true, sourceUrl, channelCountrySource }],
  };
}

function hashtagRow(entry) {
  const permalink = httpsUrl(entry.permalink);
  if (!permalink.startsWith('https://www.tiktok.com/tag/')) return null;
  return {
    id: entry.id,
    title: entry.title,
    views: entry.views,
    posts: validCount(entry.posts) ? entry.posts : null,
    approximate: entry.approximate === true,
    aliases: [],
    videos: [],
    permalink,
  };
}

function sortByGrowth(first, second) {
  return second.views - first.views || first.id.localeCompare(second.id);
}

function groupInstagramHashtags(reels) {
  const groups = new Map();
  for (const reel of reels) {
    for (const [key, tag] of reel.captionTags) {
      if (!groups.has(key)) groups.set(key, { tag, reels: [] });
      groups.get(key).reels.push(reel);
    }
  }

  return [...groups].map(([id, { tag, reels: members }]) => ({
    id,
    title: `#${tag}`,
    aliases: [],
    group: true,
    instagramTag: true,
    posts: members.length,
    views: members.reduce((sum, row) => sum + row.views, 0),
    likes: members.every(row => row.likes !== null) ? members.reduce((sum, row) => sum + row.likes, 0) : null,
    approximate: members.some(row => row.approximate),
    permalink: `https://www.instagram.com/explore/tags/${encodeURIComponent(id)}/`,
    videos: members.sort(sortByGrowth).flatMap(row => row.videos),
  }));
}

function memeTitle(name) {
  return name.replace(/\s*(?:챌린지|첼린지|チャレンジ|challenge)$/iu, '').trim() || name;
}

// A meme needs both reach and participation, so one viral video cannot lead alone.
function rankMemes(memes) {
  const place = (meme, key) => memes.filter(other => other[key] > meme[key]).length;
  const score = new Map(memes.map(meme => [meme, place(meme, 'views') + place(meme, 'posts')]));
  return memes.sort((first, second) => score.get(first) - score.get(second) || sortByGrowth(first, second));
}

function groupedShorts(rows, region) {
  const membership = new Map();
  for (const group of shortsMemeReport(region)?.groups ?? []) {
    for (const video of group.videos) membership.set(video.id, group);
  }
  const groups = new Map();
  for (const row of rows) {
    const group = row.memeId ? { id: row.memeId, name: row.memeName, tags: [] } : membership.get(row.id);
    if (!group?.name) continue;
    if (!groups.has(group.id)) groups.set(group.id, { group, members: [] });
    groups.get(group.id).members.push(row);
  }
  return [...groups.values()].flatMap(({ group, members }) => {
    const channels = new Set(members.map(row => row.channel?.normalize('NFKC').trim().replace(/^@/, '').toLowerCase()).filter(Boolean));
    // The collector already requires several channels worldwide, so one local channel is enough here.
    if (channels.size < (region !== 'global' && members.some(row => row.memeId) ? 1 : 2)) return [];
    return [{
      id: group.id, title: memeTitle(group.name), aliases: [group.name, ...group.tags], group: true, posts: members.length,
      views: members.reduce((sum, row) => sum + row.views, 0),
      likes: members.every(row => row.likes !== null) ? members.reduce((sum, row) => sum + row.likes, 0) : null,
      approximate: members.some(row => row.approximate),
      videos: members.sort(sortByGrowth).flatMap(row => row.videos),
    }];
  });
}

// Worldwide memes complete a country that has too few of its own, below the local ones.
export function fillMemes(rows, worldwide, minimum) {
  const known = new Set(rows.map(row => row.id));
  const extra = worldwide.filter(row => !known.has(row.id)).slice(0, Math.max(0, minimum - rows.length));
  return [...rows, ...extra.map((row, index) => ({ ...row, worldwide: true, rank: rows.length + index + 1 }))];
}

export function rankViewGrowth(report, { platform, region, grouped, limit }) {
  // This list arrives in its final order.
  if (report?.kind === 'audio') return report.rows.slice(0, limit).map((row, index) => ({ ...row, rank: index + 1 }));
  const rows = new Map();
  for (const entry of report?.rows ?? []) {
    if (!entry || typeof entry.id !== 'string' || typeof entry.title !== 'string' || !entry.title.trim() || !validCount(entry.views)) continue;
    const row = report.kind === 'hashtags' ? hashtagRow(entry) : videoRow(entry, platform);
    if (row && !rows.has(row.id)) rows.set(row.id, row);
  }
  // The Shorts list only shows memes, however popular other videos are.
  const memesOnly = report?.memesOnly === true;
  const videos = [...rows.values()].filter(row => !memesOnly || row.memeId);
  const instagramTags = platform === 'instagram';
  const ranked = instagramTags ? groupInstagramHashtags(videos) : grouped ? groupedShorts(videos, region) : videos;
  const order = instagramTags
    ? (first, second) => second.views - first.views || second.posts - first.posts || first.id.localeCompare(second.id)
    : sortByGrowth;
  return (grouped ? rankMemes(ranked) : ranked.sort(order)).slice(0, limit)
    .map((row, index) => ({ ...row, rank: index + 1 }));
}
