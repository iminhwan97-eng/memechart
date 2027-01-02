const asOfDate = '2026-12-09';
const mexicoProfiles = 'https://picmany.com/most-followed/mexicans';
const toluca = 'https://www.tolucafc.com/nuestra-historia';
const ligaMx = 'https://fmf.mx/sobre-la-federacion-mexicana-de-futbol';
const televisa = 'https://www.televisa.com/corporativo/';
const televisaProfile = 'https://picmany.com/televisa';

const trackedReels = [
  { id: 'DgokCDhBbGc', title: 'Juanpa Zurita leaves ¿Quién es la Máscara?', channel: '@juanpazurita', publishedAt: '2026-12-07', views: 5_500_000 },
  { id: 'DgnwZoTzzNl', title: 'Luisito Comunica’s food and clean-up clip', channel: '@luisitocomunica', publishedAt: '2026-12-06', views: 4_600_000 },
  { id: 'Dgk1ZEAsqu3', title: 'The world is in debt', channel: '@luisitocomunica', publishedAt: '2026-12-05', views: 1_300_000 },
  { id: 'Dgd1OOtIGnu', title: 'Anahí announces the Backstreet Boys in Mexico', channel: '@anahi', publishedAt: '2026-12-03', views: 823_700 },
  { id: 'DgfzO6JtGhd', title: 'Thalía shares Christmas gift ideas', channel: '@thalia', publishedAt: '2026-12-03', views: 644_500 },
  { id: 'DgnTVgnP0WJ', title: 'Thalía’s “Déjalo salir” clip', channel: '@thalia', publishedAt: '2026-12-06', views: 499_200 },
  { id: 'DgiekU-ioxy', title: 'Maite Perroni shares her new look', channel: '@maiteperroni', publishedAt: '2026-12-04', views: 449_200 },
  { id: 'Dgp5XU0xkTf', title: 'Thalía dedicates a song for Día de las Velitas', channel: '@thalia', publishedAt: '2026-12-07', views: 322_300 },
  { id: 'DglYWQXRYBu', title: 'Thalía styles her new boots', channel: '@thalia', publishedAt: '2026-12-05', views: 208_200 },
  {
    id: 'Dgg3fgxN0E_', title: 'Nathaly Flores pulls a rare Fortnite item', channel: '@nanatyx',
    publishedAt: '2026-12-04', views: 180_600, channelCountrySource: 'https://www.pixnoy.com/es/profile/nanatyx/',
  },
  { id: 'DgobeCcI5XM', title: 'Ana Brenda shares a reminder for mothers', channel: '@anabreco', publishedAt: '2026-12-07', views: 156_300 },
  { id: 'DgtGiQWNY_K', title: 'Michael Ronda’s Christmas surprise', channel: '@michaelronda', publishedAt: '2026-12-08', views: 83_900 },
  { id: 'Dgtc_OHsv-d', title: 'Thalía shows her new jewelry collection', channel: '@thalia', publishedAt: '2026-12-09', views: 81_400 },
  {
    id: 'DgtRBSLxGMN', title: 'How athletes prepare for a challenge', channel: '@redbullmexico',
    publishedAt: '2026-12-09', views: 63_100, channelCountrySource: 'https://www.redbull.com/mx-es/',
  },
  {
    id: 'DgtL0-xRsEJ', title: 'José Castillo speaks before the final', channel: '@chivas',
    publishedAt: '2026-12-08', views: 1_100_000, channelCountrySource: 'https://www.chivasdecorazon.com.mx/es/club/historia',
  },
  {
    id: 'DgrH0yqR8US', title: 'Chivas sets its sights on the cup', channel: '@chivas',
    publishedAt: '2026-12-08', views: 760_500, channelCountrySource: 'https://www.chivasdecorazon.com.mx/es/club/historia',
  },
  {
    id: 'DgtWoAENwbC', title: 'Nathaly calls the cousins in for a chat', channel: '@nanatyx',
    publishedAt: asOfDate, views: 165_600, channelCountrySource: 'https://picmany.com/nanatyx',
  },
  { id: 'DguluRcI5Jj', title: 'Toluca goes international', channel: '@tolucafc', publishedAt: asOfDate, views: 26_100, channelCountrySource: toluca },
  { id: 'DgufJ9aB53v', title: 'Toluca is in another galaxy', channel: '@tolucafc', publishedAt: asOfDate, views: 37_700, channelCountrySource: toluca },
  { id: 'Dgt4tehkxNG', title: 'Toluca takes the world stage', channel: '@tolucafc', publishedAt: asOfDate, views: 131_900, channelCountrySource: toluca },
  {
    id: 'DgtP-azRbPT', title: 'Carín León releases Aquellos Vatos', channel: '@carinleonoficial',
    publishedAt: asOfDate, views: 367_500, channelCountrySource: 'https://carinleon.com/pages/bio',
  },
  {
    id: 'DgtZxinBkab', title: 'Club Puebla shows off its team colours', channel: '@clubpuebla',
    publishedAt: asOfDate, views: 25_700, channelCountrySource: 'https://www.clubpuebla.com/lafranja/historia',
  },
  { id: 'DgtiUVwtbyc', title: 'A chance to attend the Liga MX final', channel: '@ligabbvamx', publishedAt: asOfDate, views: 101_100, channelCountrySource: ligaMx },
  { id: 'DgtdLhKMJBc', title: 'Guess the Liga MX goal', channel: '@ligabbvamx', publishedAt: asOfDate, views: 64_900, channelCountrySource: ligaMx },
  {
    id: 'DgtkDHYuHMA', title: 'Did you leave the light off?', channel: '@canalestrellas',
    publishedAt: asOfDate, views: 63_600, channelCountrySource: televisa, sourceUrl: televisaProfile,
  },
  {
    id: 'DgthheRu41x', title: 'Unlocking Mom’s softer side', channel: '@elchavodel8of',
    publishedAt: asOfDate, views: 116_800, channelCountrySource: televisa, sourceUrl: televisaProfile,
  },
  {
    id: 'Dgtgrc-KiZi', title: 'A motorcycle mishap in La Rosa', channel: '@larosadeguadalupeof',
    publishedAt: asOfDate, views: 261_100, channelCountrySource: televisa, sourceUrl: televisaProfile,
  },
  {
    id: 'DgtZvs3BNsl', title: 'Announcing a new boyfriend in La Rosa', channel: '@larosadeguadalupeof',
    publishedAt: asOfDate, views: 123_000, channelCountrySource: televisa, sourceUrl: televisaProfile,
  },
  {
    id: 'DgtQlxfu_i-', title: 'Friends go from enemies to victims in seconds', channel: '@distritocomedia',
    publishedAt: asOfDate, views: 29_500, channelCountrySource: televisa, sourceUrl: televisaProfile,
  },
];

const rows = trackedReels.map(reel => ({
  ...reel,
  approximate: true,
  channelCountry: 'MX',
  channelCountrySource: reel.channelCountrySource ?? mexicoProfiles,
  sourceUrl: reel.sourceUrl ?? `https://picmany.com/${reel.channel.slice(1)}`,
}));

const baseReport = {
  source: 'PicMany',
  sourceUrl: mexicoProfiles,
  asOfDate,
  scope: 'Mexican accounts',
};

export const mexicoReelsReports = {
  day: {
    ...baseReport,
    description: 'Reels from selected Mexican accounts first published December 9. PicMany rounded counts observed on the publication date. Views gained cover all audiences.',
    rows: rows.filter(reel => reel.publishedAt === asOfDate),
  },
  week: {
    ...baseReport,
    description: 'Reels from selected Mexican accounts first published December 3–9. Opening views were zero. PicMany rounded counts were observed December 9 and include all audiences.',
    rows,
  },
};
