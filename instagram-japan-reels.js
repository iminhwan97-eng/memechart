const asOfDate = '2026-12-09';
const accounts = {
  bayashi_tv: 'https://www.bayashi-tv.jp/',
  satoyuohioboss: 'https://www.youtube.com/watch?v=68CcuXGvjbg',
  matsu_kusarine: 'https://hs.tech.ac.jp/news/42641/',
  kenshi_ryota: 'https://tuttataka.com/en-kenshi-ryota-profile-14826',
  tastyjapan: 'https://prtimes.jp/main/html/rd/p/000000178.000019238.html',
};

// PicMany account pages published these rounded play counts in their Dec 9 snapshots.
// Dec 2 clips were excluded because their publication times were unavailable.
const sampledReels = [
  { id: 'DgpltKDBhdi', title: 'Cutting a chunk of beef tenderloin', channel: 'kenshi_ryota', date: '2026-12-07', views: 8_100_000 },
  { id: 'DgsEbowBYQ9', title: 'Cutting a giant cabbage', channel: 'kenshi_ryota', date: '2026-12-08', views: 7_600_000 },
  { id: 'DgpJPC9yBgO', title: 'Baki reference challenge', channel: 'satoyuohioboss', date: '2026-12-07', views: 5_200_000 },
  { id: 'Dgjz5GmSohR', title: 'Future Takis', channel: 'bayashi_tv', date: '2026-12-05', views: 4_900_000 },
  { id: 'Dgr2FJtv5cC', title: 'Baki reference on steroids', channel: 'matsu_kusarine', date: '2026-12-08', views: 2_500_000, metricsAccount: 'satoyuohioboss' },
  { id: 'DgrVoMwyTS4', title: 'Personal laptop vs work laptop', channel: 'bayashi_tv', date: '2026-12-08', views: 2_300_000 },
  { id: 'DgfGO1CBJjv', title: 'Ultra-thin slices of jamón', channel: 'kenshi_ryota', date: '2026-12-03', views: 971_400 },
  { id: 'DggeitPCu7Y', title: 'Marshmallow mushrooms', channel: 'tastyjapan', date: '2026-12-04', views: 724_200 },
  { id: 'DgoM6SBBSqn', title: 'Mille-feuille chocolate mochi', channel: 'tastyjapan', date: '2026-12-07', views: 491_300 },
  { id: 'DgloC4OJIS8', title: 'Rice paper sandwiches', channel: 'tastyjapan', date: '2026-12-06', views: 275_300 },
  { id: 'DgqxrbJhEAw', title: 'No-oven Christmas cake', channel: 'tastyjapan', date: '2026-12-08', views: 268_000 },
  { id: 'DgjDVBAKs2j', title: 'Bite-size potatoes', channel: 'tastyjapan', date: '2026-12-05', views: 246_600 },
  { id: 'DghHsXwBlP1', title: 'A snack that puffs up in hot oil', channel: 'tastyjapan', date: '2026-12-04', views: 191_100 },
  { id: 'DgsAcUTBOrD', title: 'Anime creator clip', channel: 'satoyuohioboss', date: '2026-12-08', views: 190_100 },
  { id: 'Dgo2GNPzGys', title: 'Cheese and chikuwa snack', channel: 'tastyjapan', date: '2026-12-07', views: 183_600 },
  { id: 'DgmRP1AJscf', title: 'Crunchy lotus root patties', channel: 'tastyjapan', date: '2026-12-06', views: 156_600 },
  { id: 'DgtWk7nOguu', title: 'Cheesy stuffed onions', channel: 'tastyjapan', date: asOfDate, views: 129_500 },
  { id: 'DguiavdvG_u', title: 'Cutting the cheese', channel: 'kenshi_ryota', date: asOfDate, views: 116_800 },
  { id: 'Dgra3RAPqRH', title: 'Crispy chicken and cheese bites', channel: 'tastyjapan', date: '2026-12-08', views: 115_200 },
  { id: 'Dgj_OT8JenO', title: 'Cutting six pears', channel: 'kenshi_ryota', date: '2026-12-05', views: 89_200 },
  { id: 'DgjsjmrPgSy', title: 'A fluffy tamagoyaki', channel: 'tastyjapan', date: '2026-12-05', views: 79_400 },
  { id: 'Dghrgo4hPL2', title: 'Knife craft at Mt. Fuji', channel: 'kenshi_ryota', date: '2026-12-04', views: 57_700 },
  { id: 'Dgt_xRUBdIy', title: 'Dutch apple beignets', channel: 'tastyjapan', date: asOfDate, views: 30_800 },
];

function profileReport(period) {
  const daily = period === 'day';
  return {
    source: 'PicMany public profiles',
    sourceUrl: daily ? 'https://picmany.com/tastyjapan' : 'https://picmany.com/kenshi_ryota',
    asOfDate,
    scope: 'Japanese accounts',
    description: daily
      ? 'Selected Japanese accounts. These Reels were posted and measured on the source’s December 9 date. Rounded plays gained since posting include all audiences.'
      : 'Selected Japanese accounts. These Reels were published within December 3–9, so rounded plays gained through the source’s December 9 reading start at zero. Plays include all audiences.',
    rows: (daily ? sampledReels.filter(reel => reel.date === asOfDate) : sampledReels).map(reel => ({
      id: reel.id,
      title: reel.title,
      channel: `@${reel.channel}`,
      publishedAt: reel.date,
      views: reel.views,
      approximate: true,
      sourceUrl: `https://picmany.com/${reel.metricsAccount ?? reel.channel}`,
      channelCountry: 'JP',
      channelCountrySource: accounts[reel.channel],
    })),
  };
}

export const japanReelsReports = { day: profileReport('day'), week: profileReport('week') };
