const asOfDate = '2026-12-09';

// These accounts are operated by Seoul-based broadcasters or music labels.
const accountSources = {
  cortis: 'https://weverse.io/CORTIS/highlight',
  enhypen: 'https://beliftlab.com/artist/profile/ENHYPEN',
  illit_official: 'https://beliftlab.com/artist/profile/ILLIT',
  aespa_official: 'https://world.kbs.co.kr/service/contents_view.htm?board_seq=394851&lang=e&menu_cate=artist',
  realstraykids: 'https://straykids.jype.com/profile',
  'itzy.all.in.us': 'https://itzy.jype.com/Mobile/NoticeView?AnSeq=884&NoticeNumber=857',
  ivestarship: 'https://www.starship-ent.com/musician/ive',
  tvn_joy: 'https://www.cj.net/kr/en/cj-introduction/affiliates/media/',
};

// Views are the rounded play counts shown on PicMany's December 9 profile snapshots.
const reels = [
  { id: 'Dgroe5YB2s2', title: 'CORTIS makes a mistake', account: 'cortis', date: '2026-12-08', views: 11_100_000 },
  { id: 'DgjQm51gSbm', title: 'Sunoo and Iroha join the arrest challenge', account: 'enhypen', date: '2026-12-05', views: 10_300_000 },
  { id: 'Dghxejgz--K', title: 'Jungwon’s staring clip', account: 'enhypen', date: '2026-12-04', views: 9_400_000 },
  { id: 'Dgl8mIbhjtj', title: 'CORTIS’s smooth dance clip', account: 'cortis', date: '2026-12-06', views: 8_200_000 },
  { id: 'Dgo8yFWsMo-', title: 'Karina and Winter try the Kiss N Tell challenge', account: 'aespa_official', date: '2026-12-07', views: 7_600_000 },
  { id: 'DgsM7FFzlDJ', title: 'Sunghoon and Jay’s birthday behind-the-scenes clip', account: 'enhypen', date: '2026-12-08', views: 7_400_000 },
  { id: 'DgkO3jMAuKY', title: 'CORTIS warms up with a dance', account: 'cortis', date: '2026-12-05', views: 7_000_000 },
  { id: 'DgmzeM_Tpfh', title: 'ILLIT and Running Man do the arrest challenge', account: 'illit_official', date: '2026-12-06', views: 6_500_000 },
  { id: 'DgfBxVkzR_t', title: 'Stray Kids pick the perfect travel buddy', account: 'realstraykids', date: '2026-12-03', views: 6_200_000 },
  { id: 'DgmADEdh3lN', title: 'Jay and Jake’s dance clip', account: 'enhypen', date: '2026-12-06', views: 6_100_000 },
  { id: 'Dgr9DohzgTy', title: 'ILLIT says not to look at the bottom left', account: 'illit_official', date: '2026-12-08', views: 5_900_000 },
  { id: 'DgpDQ-uzEIs', title: 'Changbin and Hyunjin’s magic sleep piano', account: 'realstraykids', date: '2026-12-07', views: 5_700_000 },
  { id: 'Dghb4hpTaVT', title: 'Stray Kids’ Baby clip', account: 'realstraykids', date: '2026-12-04', views: 5_600_000 },
  { id: 'DgmbY5YR7jD', title: 'Winter’s Ttittattatti dance', account: 'aespa_official', date: '2026-12-06', views: 5_400_000 },
  { id: 'Dgo1_v_zGJ1', title: 'ILLIT and Jinto Yoshida do the arrest challenge', account: 'illit_official', date: '2026-12-07', views: 5_300_000 },
  { id: 'Dgj3pYJTOIy', title: 'Jake and Sunghoon dance to Fiction', account: 'enhypen', date: '2026-12-05', views: 5_000_000 },
  { id: 'DgpYSoRTWhP', title: 'ILLIT and Sunoo do the arrest challenge intro', account: 'illit_official', date: '2026-12-07', views: 4_900_000 },
  { id: 'Dgrof3BxFkH', title: 'Changbin asks mom for food', account: 'realstraykids', date: '2026-12-08', views: 4_100_000 },
  { id: 'DguNUvahdQL', title: 'CORTIS checks their aura', account: 'cortis', date: asOfDate, views: 4_000_000 },
  { id: 'DguGZMITHOE', title: 'Karina’s Santa Baby clip', account: 'aespa_official', date: asOfDate, views: 3_600_000 },
  { id: 'Dgl5IkPBjjl', title: 'Chaeryeong and Wonpil do the Lovesick challenge', account: 'itzy.all.in.us', date: '2026-12-06', views: 3_500_000 },
  { id: 'DghjBCPN6Sq', title: 'IVE asks which member took it', account: 'ivestarship', date: '2026-12-04', views: 3_500_000 },
  { id: 'DgmRJvlB-U8', title: 'Chaeryeong and Dahyun do the Lovesick challenge', account: 'itzy.all.in.us', date: '2026-12-06', views: 3_300_000 },
  { id: 'DgkH1odtacS', title: 'IVE searches for An Yujin’s lookalike', account: 'ivestarship', date: '2026-12-05', views: 2_800_000 },
  { id: 'Dgrhnx-gADA', title: 'Lee Eun-ji joins the first-snow challenge', account: 'tvn_joy', date: '2026-12-08', views: 917_700 },
  { id: 'DgpDrF_AnwL', title: 'tvN’s speed-skating training behind the scenes', account: 'tvn_joy', date: '2026-12-07', views: 411_400 },
];

export const koreaWeeklyReelsReport = {
  source: 'PicMany public profiles',
  sourceUrl: 'https://picmany.com/tvn_joy',
  asOfDate,
  scope: 'Verified Korea-based publisher sample',
  description: 'Selected trend and entertainment Reels from Korea-based accounts. Rounded readings on December 9 show global plays gained by Reels first published within December 3–9.',
  rows: reels.map(reel => ({
    id: reel.id,
    title: reel.title,
    channel: `@${reel.account}`,
    publishedAt: reel.date,
    views: reel.views,
    approximate: true,
    sourceUrl: `https://picmany.com/${reel.account}`,
    channelCountry: 'KR',
    channelCountrySource: accountSources[reel.account],
  })),
};
