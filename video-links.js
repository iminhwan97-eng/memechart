import { coverKey } from './covers.js';

const statusCache = new Map();
const activeRequests = new Set();
const emptyStatus = { confirmed: new Set(), rejected: new Set() };

export function getVideoStatus(region, platform) {
  return statusCache.get(`${region}/${platform}`)?.status ?? emptyStatus;
}

export function isLinkedVideo(video, status) {
  const key = coverKey(video);
  return status.confirmed.has(key) || (video.indexed && !status.rejected.has(key));
}

export async function checkVideoStatus(region, platform) {
  const scope = `${region}/${platform}`;
  if (statusCache.get(scope)?.retryAfter > Date.now()) return false;
  if (activeRequests.has(scope)) return false;
  activeRequests.add(scope);
  const previous = getVideoStatus(region, platform);
  statusCache.set(scope, { status: previous, retryAfter: Date.now() + 30_000 });
  try {
    const params = new URLSearchParams({ region, platform });
    const response = await fetch(`/api/video-status?${params}`, { signal: AbortSignal.timeout(6500) });
    if (!response.ok) return false;
    const result = await response.json();
    if (!Array.isArray(result.confirmed) || !Array.isArray(result.rejected)) return false;
    const status = { confirmed: new Set(result.confirmed), rejected: new Set(result.rejected) };
    statusCache.set(scope, { status, retryAfter: Date.now() + 2 * 60 * 1000 });
    return Object.keys(status).some(category => previous[category].size !== status[category].size
      || [...status[category]].some(key => !previous[category].has(key)));
  } catch {
    return false;
  } finally {
    activeRequests.delete(scope);
  }
}

export function platformSearch(platform, name) {
  const destinations = {
    instagram: ['https://www.instagram.com/explore/search/keyword/', 'q', name],
    tiktok: ['https://www.tiktok.com/search', 'q', name],
    youtube: ['https://www.youtube.com/results', 'search_query', `${name} shorts`],
  };
  const [base, parameter, query] = destinations[platform];
  const url = new URL(base);
  url.searchParams.set(parameter, query);
  return url.href;
}
