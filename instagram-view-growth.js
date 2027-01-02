import { brazilReelsReports } from './instagram-brazil-reels.js';
import { indiaExpandedReelsReports } from './instagram-india-expanded.js';
import { japanReelsReports } from './instagram-japan-reels.js';
import { koreaDailyReelsReport } from './instagram-korea-daily.js';
import { koreaNonIdolDailyRows } from './instagram-korea-nonidol-daily.js';
import { koreaNonIdolWeeklyRows } from './instagram-korea-nonidol-weekly.js';
import { koreaWeeklyReelsReport } from './instagram-korea-weekly.js';
import { mexicoReelsReports } from './instagram-mexico-reels.js';
import { usaExpandedReelsReports } from './instagram-usa-expanded.js';
import { usTaggedExtraRows } from './instagram-us-global-tags.js';

const koreaDayRows = [...koreaDailyReelsReport.rows, ...koreaNonIdolDailyRows];
const koreaWeekRows = new Map([...koreaWeeklyReelsReport.rows, ...koreaNonIdolWeeklyRows, ...koreaDayRows].map(row => [row.id, row]));
const regionalReports = {
  kr: {
    day: { ...koreaDailyReelsReport, rows: koreaDayRows },
    week: {
      ...koreaWeeklyReelsReport,
      scope: koreaDailyReelsReport.scope,
      rows: [...koreaWeekRows.values()],
    },
  },
  in: indiaExpandedReelsReports,
  us: usaExpandedReelsReports,
  mx: mexicoReelsReports,
  jp: japanReelsReports,
  br: brazilReelsReports,
};

function reportsForPeriod(period) {
  const asOfDate = koreaDailyReelsReport.asOfDate;
  const daily = period === 'day';
  const periodLabel = daily ? koreaDailyReelsReport.periodLabel : undefined;
  const reports = Object.fromEntries(Object.entries(regionalReports).map(([region, periods]) => [
    region, daily ? { ...periods.day, periodLabel } : periods.week,
  ]));
  const usRows = new Map(reports.us.rows.map(row => [row.id, row]));
  for (const row of usTaggedExtraRows) {
    if ((!daily || row.publishedAt === asOfDate) && !usRows.has(row.id)) usRows.set(row.id, row);
  }
  reports.us = { ...reports.us, rows: [...usRows.values()] };
  const matchingReports = Object.values(reports).filter(report =>
    report.asOfDate === asOfDate && /^PicMany\b/.test(report.source));
  const globalRows = matchingReports.flatMap(report => report.rows)
    .sort((first, second) => second.views - first.views || first.id.localeCompare(second.id));

  return {
    global: {
      source: 'PicMany public profiles',
      sourceUrl: 'https://picmany.com/reels',
      asOfDate,
      periodLabel,
      scope: 'Global account sample',
      description: daily
        ? 'December 9 uploads from the six selected country samples, measured on the source’s December 9 date.'
        : 'December 3–9 uploads from the six selected country samples, measured on the source’s December 9 date.',
      rows: globalRows,
    },
    ...reports,
  };
}

export const instagramViewGrowth = { day: reportsForPeriod('day'), week: reportsForPeriod('week') };
