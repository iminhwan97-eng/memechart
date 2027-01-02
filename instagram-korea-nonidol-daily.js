const asOfDate = '2026-12-09';
const tvn = 'https://tvn.cjenm.com/ko/broadcast/SOChannel/tvn/';
const kbs = 'https://drama.kbs.co.kr/';

const giftTags = ['tvN', '기프트', 'GIFT', '김우빈', '서은수', '차빈', '한시현', '즐거움엔20tvN', '스트리밍은TVING'];
const dreamCollabTags = ['tvN', '꿈의콜라보', '박정현', '소향', '차지연', '즐거움엔20tvN', '스트리밍은TVING'];

// Reels uploaded December 9, with caption tags and play counts from that day's public profile readings.
const entries = [
  ['DgtTADhBqxK', '뜨거운 안녕 9화 속 오해', 'tvn_drama', 'tvn_drama', 243_900, 4_500, ['즐거움엔20tvN', '뜨거운안녕', 'HappyAnding'], tvn],
  ['DgtkFG0SffW', '기프트 속 투수들의 대화와 현실', 'tvndrama.mate', 'tvn_drama', 40_700, 908, giftTags, tvn],
  ['DgtdWR0pBOZ', '꿈의 콜라보 장르를 넘는 협연', 'tvn_joy', 'tvn_joy', 36_100, 472, dreamCollabTags, tvn],
  ['DguGePyy940', '기프트 속 덕천고 투수 차태훈', 'tvndrama.mate', 'tvn_drama', 27_400, 331, giftTags, tvn],
  ['DgtXZ5zhNl3', '2026 KBS 연기대상 첫 티저', 'kbsdrama', 'kbsdrama', 26_400, 1_000, ['KBS', 'KBSDRAMA', 'KBS연기대상', '연기대상', '2026KBS연기대상'], kbs],
  ['DgtdLWzhXol', '꿈의 콜라보 보컬리스트 세 사람', 'tvn_joy', 'tvn_joy', 25_700, 267, dreamCollabTags, tvn],
  ['DguNQ49AGX7', '꿈의 콜라보 콘셉트 티저', 'tvn_joy', 'tvn_joy', 8_700, 83, dreamCollabTags, tvn],
  ['DguNW1wAkp2', '꿈의 콜라보 세 디바의 첫 협연', 'tvn_joy', 'tvn_joy', 6_100, 84, dreamCollabTags, tvn],
];

export const koreaNonIdolDailyRows = entries.map(([id, title, account, sourceAccount, views, likes, captionHashtags, channelCountrySource]) => ({
  id,
  title,
  channel: `@${account}`,
  publishedAt: asOfDate,
  views,
  likes,
  captionHashtags,
  approximate: true,
  sourceUrl: `https://picmany.com/${sourceAccount}`,
  channelCountry: 'KR',
  channelCountrySource,
}));
