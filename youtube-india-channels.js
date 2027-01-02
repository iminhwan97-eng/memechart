// December 9 ShortsTrends India snapshot. Channel-country evidence is separate
// from appearance on the regional chart. All counts are worldwide and rounded.
const sourceUrl = 'https://shortstrends.com/youtube/shorts/india/';
const asOfDate = '2026-12-09';
const weeklyBoundaryDate = '2026-12-02';

const videos = [
  {
    id: 'bevyhD-Gews',
    title: 'मां अपनी शक्तियों का उपयोग करते हुए 😜🤪 Comedy Shorts',
    channel: 'Keshav Shashi Vlogs',
    publishedAt: '2026-12-07',
    dailyGain: 7_800_000,
    viewsAtCutoff: 23_600_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@keshavshashivlogs/',
  },
  {
    id: '4X1UDjaGlM0',
    title: 'गहरी नदी के ५० फुट बहते पानी के बीच Bridge का पिलर कैसे बनाते हैं? 😱',
    channel: 'FACT RADAR',
    publishedAt: '2026-12-05',
    dailyGain: 6_400_000,
    viewsAtCutoff: 29_700_000,
    channelCountrySource: 'https://buzzbuff.com/channel/UCwJIZwjvkGdns6XfZVktS6g',
  },
  {
    id: 'BG2xMteHVwY',
    title: 'Russian Girls can make you Rich 😍💵 | Kuldeep Singhaniaa',
    channel: 'Kuldeep Singhania Shorts',
    publishedAt: '2026-12-07',
    dailyGain: 6_200_000,
    viewsAtCutoff: 9_500_000,
    channelCountrySource: 'https://viralshooter.com/v/BG2xMteHVwY',
  },
  {
    id: 'u7C6qzmed04',
    title: 'Bhabhi is time pura din kya khati hai',
    channel: 'Life with Priya Rao',
    publishedAt: '2026-12-08',
    dailyGain: 5_800_000,
    viewsAtCutoff: 6_300_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@lifewithpriyarao/about/',
  },
  {
    id: '-_UdK6p7ivg',
    title: 'Apni badi didi ko tag kr do🤣🤰',
    channel: 'Astuti mw',
    dailyGain: 5_600_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@astutimw/about/',
  },
  {
    id: 'bSIPpdVEweA',
    title: 'Ep 32: Kya Doll Kavita Ko Maaf Karegi ?🤔',
    channel: 'Jagriti Pahwa',
    publishedAt: '2026-12-08',
    dailyGain: 3_700_000,
    viewsAtCutoff: 3_700_000,
    channelCountrySource: 'https://viralshooter.com/v/bSIPpdVEweA',
  },
  {
    id: 'JyDO1F40aFQ',
    title: 'Kids Learn Not To Eat Dirty Food 🍭',
    channel: 'BabyBillion',
    publishedAt: '2026-12-04',
    dailyGain: 3_000_000,
    viewsAtCutoff: 10_300_000,
    channelCountrySource: 'https://trendreport.com/channels/stats/babybillionn/',
  },
  {
    id: 'ocwkOMAq5WI',
    title: 'Bhanje के Nakhre पड़े भारी 😭 Mamu ने निकाला Electric Tiffin! 🍱',
    channel: 'Tech Master',
    publishedAt: '2026-12-08',
    dailyGain: 2_800_000,
    viewsAtCutoff: 2_800_000,
    channelCountrySource: 'https://viralshooter.com/v/ocwkOMAq5WI',
  },
  {
    id: 'hjmWXj5eGgc',
    title: 'Wait For End🤪😇',
    channel: 'Misti Happy Lifestyle Games & Shorts',
    ageDays: 3,
    dailyGain: 2_700_000,
    viewsAtCutoff: 15_200_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@mistihappylifestyle/',
  },
  {
    id: 'FcXEw9MhC5I',
    title: 'School na Jaane Ka Plan Fail - EP 4',
    channel: 'Neetu Bisht',
    ageDays: 2,
    dailyGain: 2_500_000,
    viewsAtCutoff: 8_800_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@iamneetubisht/',
  },
];

function indiaChannelReport(period) {
  const daily = period === 'day';
  // A date strictly inside the period or an age of at most five full days
  // keeps an upload away from an unknown time-of-day at the seven-day boundary.
  const sample = daily ? videos : videos.filter(video =>
    video.publishedAt > weeklyBoundaryDate || (Number.isInteger(video.ageDays) && video.ageDays <= 5));
  return {
    source: 'ShortsTrends',
    sourceUrl,
    asOfDate,
    scope: 'Indian channels',
    description: [
      'Sample of Shorts with a verified India channel setting or operator.',
      daily ? '24-hour view gains include all audiences.'
        : 'Seven-day view gains include all audiences for Shorts first published in the period.',
      'Counts are rounded by the source.',
    ].join(' '),
    rows: sample.map(({ dailyGain, viewsAtCutoff, ageDays, ...video }) => ({
      ...video,
      views: daily ? dailyGain : viewsAtCutoff,
      approximate: true,
      channelCountry: 'IN',
      sourceUrl,
    })).sort((first, second) => second.views - first.views || first.id.localeCompare(second.id)),
  };
}

export const indiaChannelReports = {
  day: indiaChannelReport('day'),
  week: indiaChannelReport('week'),
};
