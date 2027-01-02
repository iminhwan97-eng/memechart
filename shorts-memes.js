import { shortsMemeUS } from './shorts-meme-us.js';
import { shortsMemeKR } from './shorts-meme-kr.js';
import { shortsMemeMarkets } from './shorts-meme-markets.js';
import { shortsMemeGlobal } from './shorts-meme-global.js';

const { global: independentGlobal, ...additionalMarkets } = shortsMemeMarkets;
const regionalReports = { ...additionalMarkets, us: shortsMemeUS, kr: shortsMemeKR };

function channelKey(channel) {
  return channel.normalize('NFKC').trim().replace(/^@/, '').toLowerCase();
}

export function distinctChannels(videos) {
  return new Set(videos.map(video => channelKey(video.channel)));
}

function collectGroups(reports) {
  const groups = new Map();
  for (const [region, report] of reports) {
    for (const group of report.groups) {
      if (!groups.has(group.id)) {
        groups.set(group.id, { ...group, tags: new Set(), videos: new Map(), sources: new Map() });
      }
      const combined = groups.get(group.id);
      for (const tag of group.tags) combined.tags.add(tag);
      combined.sources.set(report.sourceUrl, { name: report.source, url: report.sourceUrl });
      for (const video of group.videos) {
        const existing = combined.videos.get(video.id);
        const recorded = Date.parse(video.observedAt ?? report.asOf ?? report.asOfDate);
        const markets = new Set(existing?.markets ?? []);
        if (region !== 'global') markets.add(region);
        const latest = existing && existing.recorded >= recorded ? existing : { ...video, recorded };
        combined.videos.set(video.id, { ...latest, markets: [...markets] });
      }
    }
  }
  return [...groups.values()].flatMap(group => {
    const videos = [...group.videos.values()].sort((a, b) => (b.views ?? -1) - (a.views ?? -1)
      || (b.likes ?? -1) - (a.likes ?? -1) || a.id.localeCompare(b.id));
    if (distinctChannels(videos).size < 2) return [];
    return [{ ...group, tags: [...group.tags], videos, sources: [...group.sources.values()] }];
  });
}

const regional = Object.fromEntries(Object.entries(regionalReports).map(([region, report]) => [
  region, { ...report, groups: collectGroups([[region, report]]) },
]));
const allReports = [...Object.entries(regionalReports), ['global', shortsMemeGlobal]];
if (independentGlobal) allReports.push(['global', independentGlobal]);
const global = {
  source: 'Combined market samples',
  asOfDate: allReports.map(([, report]) => (report.asOfDate ?? report.asOf).slice(0, 10)).sort().at(-1),
  description: 'Combines verified examples from the market reports and available cross-market sources.',
  groups: collectGroups(allReports),
};

export function shortsMemeReport(region) {
  return region === 'global' ? global : regional[region];
}

export function sortShortsMemes(rows, sort) {
  const [first, second] = sort === 'channels' ? ['channelCount', 'posts'] : ['posts', 'channelCount'];
  return [...rows].sort((a, b) => b[first] - a[first] || b[second] - a[second] || a.id.localeCompare(b.id));
}
