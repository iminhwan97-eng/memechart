import { dailyShortsAmericas } from './daily-shorts-americas.js';
import { dailyShortsAsia } from './daily-shorts-asia.js';
import { globalInstagramReports } from './global-instagram-reports.js';
import { globalWeeklyShorts } from './global-weekly-shorts.js';
import { weeklyShortsAmericas } from './weekly-shorts-americas.js';
import { weeklyShortsAsia } from './weekly-shorts-asia.js';

const dailyShortsByMarket = { ...dailyShortsAsia, ...dailyShortsAmericas };
const weeklyShortsByMarket = { ...weeklyShortsAsia, ...weeklyShortsAmericas };

function globalShortsReport() {
  const videos = new Map();
  const reports = Object.entries(dailyShortsByMarket);
  for (const [market, report] of reports) {
    for (const entry of report.rows) {
      const previous = videos.get(entry.id);
      const observedAt = entry.observedAt ?? report.asOf;
      if (!previous || Date.parse(previous.observedAt) < Date.parse(observedAt)) {
        videos.set(entry.id, { ...entry, observedAt, videoMarkets: [...(previous?.videoMarkets ?? []), market] });
      } else {
        previous.videoMarkets.push(market);
      }
    }
  }
  return {
    source: 'Market reports · viralshooter',
    asOf: reports.map(([, report]) => report.asOf).sort().at(-1),
    coveredHours: Math.max(...reports.map(([, report]) => report.coveredHours)),
    description: 'Selected new uploads from the USA, Korea, Japan, Mexico and Brazil. Each video appears once, using its latest reported counts.',
    rows: [...videos.values()],
  };
}

const globalShorts = globalShortsReport();
export function videoReport(platform, region, period) {
  if (platform === 'youtube') {
    if (period === 'day') return region === 'global' ? globalShorts : dailyShortsByMarket[region];
    if (period === 'week') return region === 'global' ? globalWeeklyShorts : weeklyShortsByMarket[region];
  }
  if (platform === 'instagram' && region === 'global') return globalInstagramReports[period];
}
