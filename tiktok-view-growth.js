import { tiktokHashtagReport } from './tiktok-hashtag-data.js';

// Highest view counts among the country reports' published trending tags.
// Slashloop covers 50 US tags on December 9 UTC. Sourcevine covers 100 tags
// in each other market on December 8 UTC. Both reports round displayed counts.
const weeklyViewLeaders = {
  us: [
    ["nfl",926000,1463400000],
    ["spotifywrapped",407900,850600000],
    ["elfontheshelf",117400,545000000],
    ["vlogmas",614500,524100000],
    ["lunchinmycity",530100,496700000],
    ["adventcalendar",88600,248400000],
    ["elfontheshelfideas",32100,234300000],
    ["teachersoftiktok",31500,195700000],
    ["christmaslights",35800,126300000],
    ["schoollife",19000,97700000],
    ["burgerking",12900,96600000],
    ["nfr",14100,95200000],
    ["corporatelife",9500,76000000],
    ["wrapped",26300,75100000],
    ["fortniteinfinite",6700,73600000],
  ],
  kr: [
    ["fyp",245000,1400000000],
    ["추천",106000,478000000],
    ["capcut",114000,110900000],
    ["뉴스",8248,65500000],
    ["100일의거짓말",2542,37200000],
    ["박진영",2444,33000000],
    ["рекомендации",6836,19400000],
    ["카리나",1260,15700000],
    ["рек",5355,14100000],
    ["christmas",3315,13500000],
    ["ufc",528,12500000],
    ["크리스마스",5586,11500000],
    ["유하",1409,9500000],
    ["삼성라이온즈",1053,8900000],
    ["onepiece",618,8600000],
  ],
  jp: [
    ["クリスマス",30000,188700000],
    ["vivant",6044,146400000],
    ["fns歌謡祭",1912,69700000],
    ["トクトク大感謝祭",5187,59700000],
    ["リミックス",43000,56300000],
    ["christmas",6988,52200000],
    ["クリスマスプレゼント",4392,45800000],
    ["jlpt",7814,39100000],
    ["enhypen",4768,37600000],
    ["satisfying",3475,33900000],
    ["堺雅人",546,31900000],
    ["netflix",554,29100000],
    ["onenonly",1460,24500000],
    ["comedy",4462,24400000],
    ["funnyvideo",2932,24300000],
  ],
  mx: [
    ["navidad",261000,1400000000],
    ["christmas",30000,335900000],
    ["diciembre",93000,323000000],
    ["alejandragaxiola",6346,281500000],
    ["fuerzaregida",33000,217600000],
    ["cruzazul",21000,205400000],
    ["spotify",44000,190900000],
    ["spotifywrapped",40000,164800000],
    ["omarcamacho",7218,122800000],
    ["posada",13000,87300000],
    ["sismo",4089,82400000],
    ["calendariodeadviento",9178,75800000],
    ["afganistan",3926,72700000],
    ["temblor",5866,69300000],
    ["merrychristmas",12000,63400000],
  ],
  br: [
    ["tiktokshopbr1212",1100000,1500000000],
    ["natal",231000,702300000],
    ["gremio",19000,220000000],
    ["malevola",6744,170100000],
    ["botafogo",14000,142200000],
    ["spotify",23000,138300000],
    ["afeganistao",8936,135200000],
    ["christmas",13000,129300000],
    ["tiktokshop1212",116000,128200000],
    ["ai",13000,119900000],
    ["dezembro",45000,116900000],
    ["maciel",3341,110100000],
    ["formatura",17000,93300000],
    ["fimdeano",22000,87300000],
    ["ccxp26",4097,81900000],
  ],
};

const latestUsWeek = {
  source: 'TikTok Creative Center · reported by Slashloop',
  asOf: '2026-12-09T06:00:00Z',
  charts: { us: { sourceUrl: 'https://slashloop.dev/tools/trending-tiktok-hashtags/' } },
};

// Collected once a day. Each market carries its own source and time.
let liveCharts = {};
let retryAfter = 0;

export async function loadTikTokWeek() {
  if (retryAfter > Date.now()) return false;
  retryAfter = Date.now() + 120_000;
  try {
    const response = await fetch('./data/tiktok-hashtags.json', { cache: 'no-store', signal: AbortSignal.timeout(9_000) });
    if (!response.ok) return false;
    const charts = await response.json();
    const changed = Object.keys(charts).some(market => charts[market].asOf !== liveCharts[market]?.asOf);
    liveCharts = charts;
    return changed;
  } catch {
    return false;
  }
}

export function tiktokViewGrowth(region, period) {
  if (period !== 'week') return undefined;
  const live = liveCharts[region];
  const report = region === 'us' ? latestUsWeek : tiktokHashtagReport;
  const chart = live ?? report.charts[region];
  if (!chart) return undefined;
  const { source, asOf, asOfDate } = live ?? report;

  return {
    source,
    sourceUrl: chart.sourceUrl,
    asOf,
    asOfDate,
    description: region === 'global' ? `Adds up TikTok’s 7-day views over the ${live?.countries ?? 0} countries we can read, counting a hashtag only where it is on the country’s trending list.` : `TikTok reports views gained in its 7-day window for videos using each listed hashtag in this market. This sample covers hashtags in the source’s trending list.`,
    rows: (live?.rows ?? weeklyViewLeaders[region]).map(([tag, posts, views]) => ({
      id: tag,
      title: `#${tag}`,
      views,
      posts,
      approximate: !live || live.approximate === true,
      permalink: `https://www.tiktok.com/tag/${encodeURIComponent(tag)}`,
    })).sort((first, second) => second.views - first.views || second.posts - first.posts || first.id.localeCompare(second.id)),
  };
}
