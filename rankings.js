import { catalog } from './meme-catalog.js';

export const DEMO_END = '2026-12-07';

const periodSettings = {
  day: { days: 1, historyLength: 7 },
  week: { days: 7, historyLength: 4 },
};
const combinedPlatforms = ['instagram', 'tiktok'];
const platformLikeFactors = { instagram: 0.92, tiktok: 1.06, youtube: 1.14 };
const hotRankLimit = 10;
const hotReactionGrowth = 0.25;

// These fixtures first enter the sample charts on DEMO_END. Posts from
// before a chart debut can still contribute to that period's totals.
const demoDebuts = new Set([
  'merry-plli', 'hanfu-turn', 'six-seven', 'mexican-mom', 'gashapon', 'passinho-jamal',
]);

function dateAtOffset(offset) {
  const date = new Date(`${DEMO_END}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + offset);
  return date.toISOString().slice(0, 10);
}

function seededFraction(key) {
  let value = 2166136261;
  for (const character of key) {
    value = Math.imul(value ^ character.codePointAt(0), 16777619);
  }
  value ^= value >>> 16;
  value = Math.imul(value, 0x45d9f3b);
  value ^= value >>> 16;
  return (value >>> 0) / 4294967296;
}

function demoMetrics(meme, platform, offset) {
  const signature = seededFraction(meme.id);
  const random = seededFraction(`${meme.id}/${platform}/${offset}`);
  const likeNoise = seededFraction(`${offset}/likes/${platform}/${meme.id}`);
  const tiktokShare = 0.38 + signature * 0.27;
  let platformShare = platform === 'tiktok' ? tiktokShare : 1 - tiktokShare;
  if (platform === 'youtube') {
    platformShare = 0.27 + seededFraction(`${meme.id}/shorts-share`) * 0.46;
  }
  const cycle = Math.sin(offset * 0.73 + signature * Math.PI * 2);
  const momentum = 1 + (meme.motion / 22) * (1 + offset / 27);
  const postFactor = momentum + cycle * 0.2 + (random - 0.5) * 0.34;
  const posts = Math.max(1, Math.round(meme.posts * platformShare * postFactor));
  const platformLikeFactor = platformLikeFactors[platform] ?? platformLikeFactors.instagram;
  const averageLikes = meme.likes * platformLikeFactor * (0.87 + likeNoise * 0.26);
  const totalLikes = Math.round(averageLikes * posts);
  const postSpike = seededFraction(`${offset}/top-post/${platform}/${meme.id}`);
  const topPostFactor = 1 + Math.log2(posts) * (0.55 + postSpike * 2.9);
  const maxLikes = Math.min(totalLikes, Math.round(Math.ceil(totalLikes / posts) * topPostFactor));

  return {
    posts,
    totalLikes,
    maxLikes,
    comments: Math.round(totalLikes * meme.commentRatio * (0.88 + random * 0.24)),
    shares: Math.round(totalLikes * meme.shareRatio * (0.86 + likeNoise * 0.28)),
  };
}

function summarizeWindow(meme, firstDay, lastDay, includedPlatforms) {
  const totals = { posts: 0, totalLikes: 0, maxLikes: 0, comments: 0, shares: 0 };
  for (let offset = firstDay; offset <= lastDay; offset += 1) {
    for (const platform of includedPlatforms) {
      const metrics = demoMetrics(meme, platform, offset);
      totals.posts += metrics.posts;
      totals.totalLikes += metrics.totalLikes;
      totals.maxLikes = Math.max(totals.maxLikes, metrics.maxLikes);
      totals.comments += metrics.comments;
      totals.shares += metrics.shares;
    }
  }

  return {
    ...meme,
    ...totals,
    likes: Math.round(totals.totalLikes / totals.posts),
    reactions: totals.totalLikes + totals.comments + totals.shares,
  };
}

function rankWindow(memes, platform, lastDay, days) {
  const includedPlatforms = platform === 'all' ? combinedPlatforms : [platform];
  return memes
    .filter(meme => lastDay >= 0 || !demoDebuts.has(meme.id))
    .map(meme => summarizeWindow(meme, lastDay - days + 1, lastDay, includedPlatforms))
    .sort((a, b) => b.reactions - a.reactions || b.posts - a.posts || a.id.localeCompare(b.id))
    .map((row, index) => ({ ...row, rank: index + 1 }));
}

export function getChart(region = 'kr', window = 'day', platform = 'all') {
  const { days, historyLength } = periodSettings[window];
  const memes = catalog.filter(meme => meme.region === region);
  const windows = Array.from({ length: historyLength }, (_, index) => {
    const offset = (index - historyLength + 1) * days;
    const rows = rankWindow(memes, platform, offset, days);
    return { date: dateAtOffset(offset), byId: new Map(rows.map(row => [row.id, row])) };
  });

  const latest = windows.at(-1);
  const rows = Array.from(latest.byId.values(), row => {
    const history = windows.map(({ date, byId }) => {
      const entry = byId.get(row.id);
      if (!entry) return { date, rank: null, posts: null, reactions: null, maxLikes: null };
      const { rank, posts, reactions, maxLikes } = entry;
      return { date, rank, posts, reactions, maxLikes };
    });
    const previous = history.at(-2);
    const growth = previous.reactions > 0 ? (row.reactions - previous.reactions) / previous.reactions : null;
    let badge = null;
    if (previous.rank === null) badge = 'new';
    else if (row.rank <= hotRankLimit && growth >= hotReactionGrowth) badge = 'hot';
    return {
      ...row,
      previousRank: previous.rank,
      peak: Math.min(...history.map(point => point.rank ?? Infinity)),
      badge,
      reactionChange: growth === null ? null : Math.round(growth * 100),
      history,
    };
  });

  return { start: dateAtOffset(1 - days), end: latest.date, rows };
}
