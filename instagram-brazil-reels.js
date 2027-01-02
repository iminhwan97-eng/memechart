const sourceUrl = 'https://picmany.com/most-followed/brazilians';
const palmeiras = 'https://www.palmeiras.com.br/institucional-e-transparencia/';
const cazetv = 'https://www.disneyplus.com/pt-br/explore/articles/cazetv';
const neymar = 'https://www.cbf.com.br/selecao-brasileira/noticias/convocacoes-selecao-masculina/a/neymar-e-registrado-no-bid-da-cbf';
const gusttavo = 'https://billboard.com.br/artistas/gusttavo-lima/';
const ivete = 'https://www.ivetesangalo.com/biografia/';
const alvaro = 'https://favikon-index.com/en/profile/alvaro';
const asOfDate = '2026-12-09';

// Each creator profile's Dec 9 snapshot shows the post's date, plays and Reel link.
const dailyReels = [
  { id: 'Dgul6ryT2LZ', title: 'There’s no better therapy', channel: '@alvxaro', views: 2_500_000, channelCountrySource: alvaro },
  {
    id: 'DgthwPSiTNf', title: 'Brunna Gonçalves rehearses for carnival', channel: '@hugogloss', views: 654_100,
    channelCountrySource: 'https://www.cob.org.br/comunicacao/noticias/hugo-gloss-e-o-novo-padrinho-do-comite-olimpico-do-brasil',
  },
  {
    id: 'DgtcDVduRmQ', title: 'Beija-Flor’s first drum queen tells her story', channel: '@tvglobo', views: 325_800,
    channelCountrySource: 'https://globoir.globo.com/about-us',
  },
  {
    id: 'DgusPQ-gkwl', title: 'Remembering Hernanes’s last goal for São Paulo', channel: '@saopaulofc', views: 237_400,
    channelCountrySource: 'https://www.saopaulofc.net/institucional/estatuto-e-regimento/',
  },
  { id: 'DguXkzNkmVv', title: 'Palmeiras matchday in Qatar', channel: '@palmeiras', views: 500_300, channelCountrySource: palmeiras },
  { id: 'Dgtbczkh3cA', title: 'Palmeiras updates its trophy display', channel: '@palmeiras', views: 486_800, channelCountrySource: palmeiras },
  {
    id: 'DgtfSmdz7L5', title: 'Rehearsing the Bate Coxa dance with Pedro Sampaio', channel: '@migueelmartinezzz',
    views: 281_200, sourceUrl: 'https://picmany.com/multishow',
    channelCountrySource: 'https://zaver.one/creators/instagram/migueelmartinezzz',
  },
  { id: 'DgtYqVXk-zs', title: 'A Palmeiras player on how the crowd keeps him going', channel: '@palmeiras', views: 242_900, channelCountrySource: palmeiras },
  { id: 'DgtURykiP_O', title: 'Palmeiras trains in Qatar ahead of the derby', channel: '@palmeiras', views: 238_600, channelCountrySource: palmeiras },
  { id: 'DgtbA9BAikK', title: 'Palmeiras backstage motivation', channel: '@palmeiras', views: 232_000, channelCountrySource: palmeiras },
  { id: 'DgudymGiazJ', title: 'A mini pig predicts Palmeiras versus Toluca', channel: '@cazetv', views: 192_600, channelCountrySource: cazetv },
  { id: 'DgtWYNVEbsv', title: 'Behind the scenes of the Palmeiras celebration', channel: '@palmeiras', views: 167_200, channelCountrySource: palmeiras },
  { id: 'DgucyeNgQgy', title: 'Recapping Palmeiras versus Al Ahly from 2021', channel: '@palmeiras', views: 158_600, channelCountrySource: palmeiras },
  { id: 'DgubA2fFCeT', title: 'Marlon Freitas rallies Palmeiras', channel: '@cazetv', views: 76_000, channelCountrySource: cazetv },
  { id: 'Dguh7riE0S-', title: 'Fans guess the Palmeiras versus Toluca score', channel: '@cazetv', views: 29_100, channelCountrySource: cazetv },
].map(reel => ({ ...reel, publishedAt: asOfDate }));

const earlierReels = [
  { id: 'DgoCKK7oQzv', title: 'Only Creuza would understand me', channel: '@alvxaro', publishedAt: '2026-12-06', views: 38_900_000, channelCountrySource: alvaro },
  { id: 'DgiFEJkp_aX', title: 'One child at a time', channel: '@alvxaro', publishedAt: '2026-12-04', views: 18_300_000, channelCountrySource: alvaro },
  { id: 'DgobaNgJ7IY', title: 'Nowadays it’s an inspiration', channel: '@alvxaro', publishedAt: '2026-12-07', views: 10_700_000, channelCountrySource: alvaro },
  { id: 'DgsqOxNsDl-', title: 'Neymar’s Armaf collaboration', channel: '@neymarjr', publishedAt: '2026-12-08', views: 34_200_000, channelCountrySource: neymar },
  {
    id: 'DgeO6zRAzRV', title: 'A message celebrating the Santos fans', channel: '@pretinhorodi_oficial',
    publishedAt: '2026-12-03', views: 33_600_000, sourceUrl: 'https://picmany.com/neymarjr',
    channelCountrySource: 'https://www.uefa.com/uefachampionsleague/clubs/players/250187887--rodinei/',
  },
  { id: 'DgjkrYUNGgA', title: 'A December reel from Gusttavo Lima', channel: '@gusttavolima', publishedAt: '2026-12-05', views: 1_900_000, channelCountrySource: gusttavo },
  { id: 'DgsVhyzBcvO', title: 'The Buteco festival visits GTA’s Vice City', channel: '@gusttavolima', publishedAt: '2026-12-08', views: 1_100_000, channelCountrySource: gusttavo },
  { id: 'DgtNxV_B_dF', title: 'Gusttavo Lima at Haras Embaixador', channel: '@gusttavolima', publishedAt: '2026-12-08', views: 1_000_000, channelCountrySource: gusttavo },
  { id: 'DgiBEZgRXMk', title: 'Ivete Sangalo gets ready for carnival', channel: '@ivetesangalo', publishedAt: '2026-12-04', views: 890_300, channelCountrySource: ivete },
  { id: 'DgkrrOLhDNb', title: 'Gusttavo Lima in Sertãozinho', channel: '@gusttavolima', publishedAt: '2026-12-05', views: 780_500, channelCountrySource: gusttavo },
  { id: 'DgnpjWFlGBQ', title: 'Gusttavo Lima’s concert moments', channel: '@gusttavolima', publishedAt: '2026-12-06', views: 674_200, channelCountrySource: gusttavo },
  { id: 'DgoNFIayrWN', title: 'Ivete Sangalo at Carnatal', channel: '@ivetesangalo', publishedAt: '2026-12-07', views: 585_300, channelCountrySource: ivete },
  { id: 'Dgq_6KaRp9-', title: 'Ivete Sangalo rehearses with Samir Trindade', channel: '@ivetesangalo', publishedAt: '2026-12-08', views: 461_100, channelCountrySource: ivete },
  { id: 'DgknUhFODZo', title: 'Introducing Salvador City for carnival', channel: '@ivetesangalo', publishedAt: '2026-12-05', views: 446_500, channelCountrySource: ivete },
  { id: 'Dgoy2tNxy1x', title: 'Ivete Sangalo performs Salvador City at Carnatal', channel: '@ivetesangalo', publishedAt: '2026-12-07', views: 401_700, channelCountrySource: ivete },
  { id: 'DgqSnKvh4EX', title: 'Gusttavo Lima shares a new music clip', channel: '@gusttavolima', publishedAt: '2026-12-07', views: 351_800, channelCountrySource: gusttavo },
];

function report(reels, description) {
  return {
    source: 'PicMany',
    sourceUrl,
    asOfDate,
    scope: 'Sampled Brazilian accounts',
    description,
    rows: reels.map(reel => ({
      ...reel,
      channelCountry: 'BR',
      approximate: true,
      sourceUrl: reel.sourceUrl ?? `https://picmany.com/${reel.channel.slice(1)}`,
    })).sort((first, second) => second.views - first.views || first.id.localeCompare(second.id)),
  };
}

export const brazilReelsReports = {
  day: report(dailyReels, 'Views gained by same-day uploads in the December 9 PicMany snapshot of selected Brazilian sports and entertainment accounts. Counts are rounded.'),
  week: report([...dailyReels, ...earlierReels], 'Views gained by December 3–9 uploads in the December 9 PicMany snapshot of selected Brazilian accounts. Counts are rounded.'),
};
