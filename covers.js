import { catalog } from './meme-catalog.js';
import { instagramViewGrowth } from './instagram-view-growth.js';
import { parseVideo } from './player.js';
import { youtubeViewGrowth } from './youtube-view-growth.js';

const platforms = ['instagram', 'tiktok', 'youtube'];

export function platformVideos(sources, platform, { includeArchived = false } = {}) {
  return sources
    .filter(source => source.platform === platform && (includeArchived || !source.archived))
    .map(parseVideo)
    .filter(video => video && (platform !== 'youtube' || video.vertical));
}

export function coverKey(video) {
  return `${video.platform}-${video.mediaId}`;
}

export function coverUrl(key, revision) {
  return `/api/covers/${encodeURIComponent(key)}?v=${encodeURIComponent(revision)}`;
}

export function getRepresentatives() {
  return catalog.flatMap(meme => platforms.flatMap(platform =>
    platformVideos(meme.sources, platform, { includeArchived: true }).map(source => ({
      key: coverKey(source),
      memeId: meme.id,
      memeName: meme.name,
      aliases: meme.tags,
      region: meme.region,
      platform,
      source,
    }))));
}

export function getCoverRepresentatives(catalogVideos = getRepresentatives()) {
  const chartVideos = new Map();
  for (const [platform, periods] of Object.entries({ instagram: instagramViewGrowth, youtube: youtubeViewGrowth })) {
    for (const reports of Object.values(periods)) {
      for (const [region, { rows }] of Object.entries(reports)) {
        for (const row of platform === 'instagram' ? rows : rows.slice(0, 15)) {
          const url = platform === 'youtube' ? `https://www.youtube.com/shorts/${row.id}` : `https://www.instagram.com/reel/${row.id}/`;
          const source = parseVideo({ platform, url: row.permalink ?? url, label: row.channel });
          if (!source) continue;
          const key = coverKey(source);
          if (!chartVideos.has(key)) chartVideos.set(key, { key, memeId: row.id, memeName: row.title, aliases: [], region, platform, source });
        }
      }
    }
  }
  for (const entry of catalogVideos) {
    if (!chartVideos.has(entry.key)) chartVideos.set(entry.key, entry);
  }
  return [...chartVideos.values()];
}
