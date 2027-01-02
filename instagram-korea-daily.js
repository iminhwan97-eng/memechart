const asOfDate = '2026-12-09';
const cjEnm = 'https://tvn.cjenm.com/ko/broadcast/SOChannel/tvn/';
const accountEvidence = {
  cortis: 'https://ibighit.com/en/cortis/profile/',
  aespa_official: 'https://cdn2.smentertainment.com/wp-content/uploads/2025/07/2024-SM-Entertainment-Sustainability-Report_EN.pdf#page=16',
  realstraykids: 'https://straykids.jype.com/profile',
  enhypen: 'https://beliftlab.com/artist/profile/ENHYPEN?lang=ko',
  illit_official: 'https://beliftlab.com/artist/profile/ILLIT?lang=ko',
  tuide_abd: 'https://www.yna.co.kr/view/AKR20260803022600005',
  tvn_drama: cjEnm,
  tvn_joy: cjEnm,
  mnet_official: 'https://www.cjenm.com/ko/music/mnet/',
  keyveatz: 'https://www.aomgofficial.com/keyveatz',
};

// [Reel ID, title, posting account, plays, likes] as shown in the December 9
// public profile readings. This report uses new uploads on the reading date.
const entries = [
  ['DguNUvahdQL', '코르티스의 랜덤 아우라 체크', 'cortis', 4_000_000, 425_400],
  ['DguGZMITHOE', '카리나의 Santa Baby 릴스', 'aespa_official', 3_600_000, 363_200],
  ['DguasukTuDV', '방찬과 아이엔의 Like a Destiny', 'realstraykids', 2_300_000, 333_200],
  ['DgugwtOAih9', '엔하이픈의 니키 생일 릴스', 'enhypen', 2_100_000, 356_300],
  ['Dgt_m9EzUrl', '아일릿의 Obsessed 릴스', 'illit_official', 1_100_000, 130_300],
  ['DgubApJz3MA', '아일릿과 최예나의 사쿠란보', 'illit_official', 551_200, 59_600],
  ['Dgt_g2MxbqU', '튜이드와 롱샷 률의 SUN KISS', 'tuide_abd', 509_600, 98_000],
  ['Dgtq5w9R4gl', '튜이드의 가오슝 무대 순간', 'tuide_abd', 447_500, 81_800],
  ['DguNUp5xwtv', '튜이드의 갑자기 승부욕 발동', 'tuide_abd', 124_000, 15_600],
  ['DgtxyjWxiR4', '서연과 세아의 댄스 클립', 'tuide_abd', 116_700, 13_300],
  ['DguGdL_xb5u', '서희와 엘레나의 전화 연기', 'tuide_abd', 80_000, 9_000],
  ['Dgt4u97Mvw9', '기프트 속 민용과 손형의 티키타카', 'tvn_drama', 55_700, 1_300],
  ['DgtQplKCaba', '귀신과 공무원의 기묘한 팀플 예고', 'tvn_drama', 55_600, 2_100],
  ['Dgtq9-0tU6h', '입부하자마자 148km를 던진 신입', 'tvn_drama', 40_400, 1_000],
  ['DgtdPvwJMPd', '장하오가 만든 오징어젓갈 꽃마요', 'mnet_official', 35_300, 2_500],
  ['Dguh8Mchepz', '키비츠가 재연한 헤어지는 순간', 'keyveatz', 31_400, 4_000],
  ['Dgt_hVbgLYh', '박보검 예능에서 마을 방송 첫 도전', 'tvn_joy', 19_800, 1_100],
  ['Dgua-d4hCaH', '키비츠와 유세윤의 식사 인사 상황극', 'keyveatz', 11_100, 618],
];

export const koreaDailyReelsReport = {
  source: 'PicMany',
  sourceUrl: 'https://picmany.com/tvn_drama',
  asOfDate,
  periodLabel: 'December 9 uploads',
  scope: 'Korean-operated accounts',
  description: 'Selected entertainment accounts based in South Korea. Reels were published and measured December 9. Rounded counts cover worldwide plays since posting.',
  rows: entries.map(([id, title, account, views, likes]) => ({
    id,
    title,
    channel: `@${account}`,
    publishedAt: asOfDate,
    views,
    likes,
    approximate: true,
    sourceUrl: `https://picmany.com/${account}`,
    channelCountry: 'KR',
    channelCountrySource: accountEvidence[account],
  })),
};
