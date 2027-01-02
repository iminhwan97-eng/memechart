// Instagram's trending audio, collected once a day. The source gives an order without view counts.
let report;
let retryAfter = 0;

export const isAudioChart = (platform, region, period) => platform === 'instagram' && region === 'global' && period === 'day';

export const instagramAudio = () => report;

export async function loadInstagramAudio() {
  if (retryAfter > Date.now()) return false;
  retryAfter = Date.now() + 120_000;
  try {
    const response = await fetch('./data/instagram-audio.json', { cache: 'no-store', signal: AbortSignal.timeout(9_000) });
    if (!response.ok) return false;
    const { rows, ...details } = await response.json();
    if (details.asOf === report?.asOf || !rows?.length) return false;
    report = {
      ...details,
      kind: 'audio',
      periodLabel: 'Trending now',
      description: 'Songs and sounds in the order Instagram lists them as trending. Instagram gives no view counts for this list.',
      rows: rows.map(([id, title, artist, days]) => ({
        id, title, channel: artist, days, aliases: [], videos: [],
        permalink: `https://www.instagram.com/reels/audio/${id}/`,
      })),
    };
    return true;
  } catch {
    return false;
  }
}
