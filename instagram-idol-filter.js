const idolAccounts = new Set([
  'aespa_official', 'cortis', 'enhypen', 'illit_official', 'itzy.all.in.us',
  'ivestarship', 'keyveatz', 'realstraykids', 'tuide_abd',
]);

// Idol-led posts from general accounts in the measured sample.
const idolReelIds = new Set(['DgtdPvwJMPd']);

const idolTags = new Set([
  'aespa', '에스파', 'blackpink', '블랙핑크', 'btsarmy', '방탄소년단',
  'cortis', '코르티스', 'enhypen', '엔하이픈', 'illit', '아일릿', 'itzy', '있지',
  '아이브', 'keyveatz', '키비츠', 'straykids', '스트레이키즈', 'youmakestraykidsstay',
  'tuide', '튜이드', 'zerobaseone', '제로베이스원', 'zhanghao', '장하오',
  'idolfancam', 'kpopidol', 'kpopidols', '아이돌직캠', '아이돌팬덤',
]);

export function isInstagramIdolReel(reel, captionTags) {
  const account = typeof reel.channel === 'string' ? reel.channel.trim().replace(/^@/, '').toLowerCase() : '';
  return reel.idolContent === true || idolAccounts.has(account) || idolReelIds.has(reel.id)
    || [...captionTags.keys()].some(tag => idolTags.has(tag));
}
