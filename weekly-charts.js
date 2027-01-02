import { tiktokHashtagReport } from './tiktok-hashtag-data.js';
import { tiktokGlobalTags } from './tiktok-global-data.js';
import { tiktokUsWeeklyReport } from './tiktok-us-weekly-data.js';

const dayMs = 86_400_000;
const hashtagChartSize = 15;

const loadedCharts = new Map();
const pendingCharts = new Set();
let liveHashtagReport;
let hashtagRequest;
let hashtagRetryAfter = 0;

function hashtagRow(tag) {
  return {
    id: `reported-${tag}`, name: `#${tag}`, tags: [tag], totalLikes: null,
    searchUrl: `https://www.tiktok.com/tag/${encodeURIComponent(tag)}`,
  };
}

function countryHashtags(report, region) {
  const chart = report.charts[region];
  return chart.rows.slice(0, hashtagChartSize).map(([tag, posts, totalViews], index) => ({
    ...hashtagRow(tag), posts, totalViews, sourceRank: index + 1,
    videos: (chart.videos && Object.hasOwn(chart.videos, tag) ? chart.videos[tag] : []).map(([handle, videoId, publishedAt, views]) => ({
      permalink: `https://www.tiktok.com/@${handle}/video/${videoId}`,
      title: `@${handle}`, publishedAt, views, likes: null, reported: true,
    })),
  }));
}

function combineHashtagMarkets(charts) {
  const tags = new Map();
  for (const [region, chart] of Object.entries(charts)) {
    for (const [index, [tag, posts, views]] of chart.rows.entries()) {
      const key = tag.normalize('NFC').toLowerCase();
      if (!tags.has(key)) tags.set(key, [tag, {}]);
      tags.get(key)[1][region] ??= [index + 1, posts, views];
    }
  }
  return [...tags.values()];
}

function globalHashtags(report) {
  const tags = report === tiktokHashtagReport ? tiktokGlobalTags : combineHashtagMarkets(report.charts);
  return tags.map(([tag, byMarket]) => {
    const markets = Object.entries(byMarket).map(([region, [rank, posts, views]]) => ({ region, rank, posts, views }));
    markets.sort((a, b) => a.rank - b.rank || a.region.localeCompare(b.region));
    return {
      ...hashtagRow(tag), markets, marketCount: markets.length,
      meanMarketRank: markets.reduce((sum, market) => sum + market.rank, 0) / markets.length,
    };
  }).sort((a, b) => b.marketCount - a.marketCount || a.meanMarketRank - b.meanMarketRank || a.id.localeCompare(b.id))
    .slice(0, hashtagChartSize);
}

function reportEnd(report) {
  return Date.parse(report?.asOf ?? report?.asOfDate);
}

function tiktokChart(region) {
  if (region === 'cn') return { state: 'unsupported' };
  const fallback = region === 'us' ? tiktokUsWeeklyReport : tiktokHashtagReport;
  const report = reportEnd(liveHashtagReport) >= reportEnd(fallback) ? liveHashtagReport : fallback;
  const global = region === 'global';
  const end = reportEnd(report);
  const reportIndex = report === tiktokHashtagReport
    ? 'https://sourcevine.io/tools/tiktok-trending-hashtags/'
    : 'https://business-api.tiktok.com/portal/docs?id=1825119032526849';
  return {
    state: 'ready',
    asOf: report.asOf,
    asOfDate: report.asOfDate,
    windowStart: new Date(end - 7 * dayMs).toISOString(),
    windowEnd: new Date(end).toISOString(),
    source: report.source,
    sourceUrl: global ? reportIndex : report.charts[region].sourceUrl,
    reportedTags: true,
    global, marketCount: Object.keys(report.charts).length,
    approximate: report === fallback,
    stale: Date.now() - end >= (report.asOf ? dayMs : 2 * dayMs),
    rows: global ? globalHashtags(report) : countryHashtags(report, region),
  };
}

export function weeklyChart(region, platform) {
  if (platform === 'tiktok') return tiktokChart(region);
  if (region === 'global') return { state: 'waiting' };
  return loadedCharts.get(`${region}/${platform}`)?.chart ?? { state: 'loading' };
}

async function fetchHashtagReport() {
  try {
    const response = await fetch('/api/tiktok-hashtags', { cache: 'no-store', signal: AbortSignal.timeout(9_000) });
    if (!response.ok) return false;
    const { state, report } = await response.json();
    const end = reportEnd(report);
    if (state !== 'ready' || !Number.isFinite(end) || end < reportEnd(tiktokHashtagReport)
      || !Object.keys(tiktokHashtagReport.charts).every(region => report.charts?.[region]?.rows?.length >= hashtagChartSize)
      || end <= reportEnd(liveHashtagReport)) return false;
    liveHashtagReport = report;
    return true;
  } catch {
    return false;
  }
}

export async function loadWeeklyChart(region, platform) {
  if (platform === 'tiktok') {
    if (region === 'cn') return false;
    if (hashtagRequest) return hashtagRequest;
    if (hashtagRetryAfter > Date.now()) return false;
    hashtagRequest = fetchHashtagReport().finally(() => {
      hashtagRetryAfter = Date.now() + 120_000;
      hashtagRequest = undefined;
    });
    return hashtagRequest;
  }
  if (region === 'global') return false;
  const scope = `${region}/${platform}`;
  if (pendingCharts.has(scope) || loadedCharts.get(scope)?.expiresAt > Date.now()) return false;
  pendingCharts.add(scope);
  let chart = loadedCharts.get(scope)?.chart ?? { state: 'unavailable' };
  try {
    const query = new URLSearchParams({ region, platform });
    const response = await fetch(`/api/weekly-rankings?${query}`, { cache: 'no-store', signal: AbortSignal.timeout(9_000) });
    if (!response.ok) throw new Error('Weekly rankings unavailable');
    const result = await response.json();
    if ((result.state === 'ready' && Array.isArray(result.rows)) || result.state === 'waiting') chart = result;
  } catch {
    // Keep the previous successful result if the connection is temporarily unavailable.
  } finally {
    loadedCharts.set(scope, { chart, expiresAt: Date.now() + 120_000 });
    pendingCharts.delete(scope);
  }
  return true;
}

export function sortWeeklyRows(rows, order) {
  if (order === 'trending') return [...rows].sort((a, b) => a.sourceRank - b.sourceRank);
  const fields = order === 'views' ? ['totalViews', 'posts', 'totalLikes']
    : order === 'likes' ? ['totalLikes', 'posts', 'totalViews'] : ['posts', 'totalLikes', 'totalViews'];
  return [...rows].sort((first, second) => {
    for (const field of fields) {
      const difference = (second[field] ?? -1) - (first[field] ?? -1);
      if (difference) return difference;
    }
    return first.id.localeCompare(second.id);
  });
}
