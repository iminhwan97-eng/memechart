// Views come from a single ShortsTrends Mexico snapshot. Dated video
// reports establish when an upload's weekly starting count was zero.
const sourceUrl = 'https://shortstrends.com/youtube/shorts/mexico/';
const asOfDate = '2026-12-09';
const weekBoundaryDate = '2026-12-02';

const videos = [
  {
    id: 'qdP3Q5_rLxg',
    title: 'Fede me envió un regalo de navidad🙌🏻🎁🎄',
    channel: 'Mariano Razo',
    publishedAt: '2026-12-08',
    dailyGain: 4_500_000,
    viewsAtCutoff: 4_500_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@mariano_razo/about/',
  },
  {
    id: '5_rsxJhmCAQ',
    title: 'CUIDADO CON EL BOTON😭',
    channel: 'Custerk Craft',
    publishedAt: '2026-12-07',
    dailyGain: 3_200_000,
    viewsAtCutoff: 4_900_000,
    channelCountrySource: 'https://viralshooter.com/c/UCpOBLHvHIUhMBViwm5FaTCg',
  },
  {
    id: 'n_L32x2Tw0U',
    title: 'Ya no voy a poder caminar😭😱😰😪',
    channel: 'Diosdado Juarez',
    publishedAt: '2026-12-08',
    dailyGain: 3_200_000,
    viewsAtCutoff: 3_200_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@diosdadojuarez/about/',
  },
  {
    id: 'viSmkRpsOiI',
    title: 'Quien robó mis FRIKS? 😡',
    channel: 'Fede Vigevani',
    publishedAt: '2026-12-02',
    dailyGain: 2_500_000,
    viewsAtCutoff: 11_000_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@fedevigevani/',
  },
  {
    id: 'sKdFqYbyvnM',
    title: 'Santa Claus es calvo?! 🎅🏻🧑🏻‍🦲',
    channel: 'Patricio Razo',
    publishedAt: '2026-12-03',
    dailyGain: 1_900_000,
    viewsAtCutoff: 11_800_000,
    channelCountrySource: 'https://viralshooter.com/es/c/UCE2NkmhuabUdAo57hIK9Glw',
  },
  {
    id: 'yrd5nvoh3II',
    title: 'CC ni TÚ sabes CÓMO lo LOGRASTE #elchavodel8 #shorts',
    channel: 'El Chavo del 8',
    publishedAt: '2026-12-08',
    dailyGain: 1_500_000,
    viewsAtCutoff: 1_500_000,
    channelCountrySource: 'https://archivo.eluniversal.com.mx/espectaculos/2014/la-gracia-de-chespirito-en-primer-capitulo-del-chavo-del-8-1058008.html',
  },
  {
    id: 'jaj04MnDI_o',
    title: 'Jejejeje',
    channel: 'Daniela Emmanuel Oficial',
    publishedAt: '2026-12-07',
    dailyGain: 1_500_000,
    viewsAtCutoff: 3_600_000,
    channelCountrySource: 'https://viralshooter.com/es/c/UCTYoHtz6NjGwaJ7KpbCDNbg',
  },
  {
    id: 'BgOk54L3HWg',
    title: 'MAMÁ VS PAPÁ CUANDO LOS TIENES QUE DESPERTAR 💀😱',
    channel: 'Alex Crashers',
    publishedAt: '2026-12-08',
    dailyGain: 1_300_000,
    viewsAtCutoff: 1_300_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@alexcrashers/about/',
  },
  {
    id: 'Ft-jtvTQSzQ',
    title: 'Tu hijo quiere dejarse el pelo largo y ya tiene lista la respuesta para quien le diga nena',
    channel: 'Rusos Reaccionan',
    publishedAt: '2026-12-02',
    dailyGain: 1_300_000,
    viewsAtCutoff: 16_700_000,
    channelCountrySource: 'https://famelifter.com/en/channel/youtube/@rusosreaccionan',
  },
  {
    id: 'YOLHLmH4Ric',
    title: 'Me estafaron 😭🎄 #humor #meme #navidad',
    channel: 'Yodabeibi',
    publishedAt: '2026-12-08',
    dailyGain: 1_300_000,
    viewsAtCutoff: 1_300_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@yodabeibi/',
  },
  {
    id: '0Ai0FI0IdYg',
    title: '¿Cuál es tu TALENTO OCULTO?😂🤔',
    channel: 'Los PQliares',
    publishedAt: '2026-12-08',
    dailyGain: 1_200_000,
    viewsAtCutoff: 1_700_000,
    channelCountrySource: 'https://vling.net/en/channel/UCWiKjT5UO91nOc0HwWLgq6w/channel-info',
  },
  {
    id: 'lsW4ndoULTw',
    title: 'LE ENSEÑÉ A MANEJAR A @DannyPlay7 😱',
    channel: 'Dannyice 8',
    publishedAt: '2026-12-08',
    dailyGain: 1_100_000,
    viewsAtCutoff: 1_100_000,
    channelCountrySource: 'https://viewgoblin.com/channels/dannyice8',
  },
  {
    id: 'dIMbKQgFU5o',
    title: 'Descubrí esto en el celular de nati 😳',
    channel: 'Isa y Nati',
    publishedAt: '2026-12-08',
    dailyGain: 1_100_000,
    viewsAtCutoff: 1_100_000,
    channelCountrySource: 'https://vidiq.com/youtube-stats/channel/@isaynati/',
  },
];

function mexicoChannelReport(period) {
  const daily = period === 'day';
  const sample = daily ? videos : videos.filter(video => video.publishedAt > weekBoundaryDate);
  return {
    source: 'ShortsTrends',
    sourceUrl,
    asOfDate,
    scope: 'Mexican channels',
    description: [
      'Sample of Shorts with a verified Mexico channel setting or operator.',
      daily ? '24-hour view gains include all audiences.'
        : 'Seven-day view gains include all audiences for the Shorts first published in the period.',
      'Counts are rounded by the source.',
    ].join(' '),
    rows: sample.map(({ dailyGain, viewsAtCutoff, ...video }) => ({
      ...video,
      views: daily ? dailyGain : viewsAtCutoff,
      approximate: true,
      channelCountry: 'MX',
      sourceUrl,
    })).sort((first, second) => second.views - first.views || first.id.localeCompare(second.id)),
  };
}

export const mexicoChannelReports = {
  day: mexicoChannelReport('day'),
  week: mexicoChannelReport('week'),
};
