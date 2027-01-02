// Published caption hashtags, verified on the profile card for each exact Reel.
export const usGlobalCaptionTags = {
  'DgdYDn-vfBG': ['DuneMovie'],
  Dgn4roSPSvu: ['LFG'],
  Dgp_WJLhMMU: ['PercyJackson', 'PJO'],
  'DgqIkV-ufbY': ['theawardist', 'sebastianstan'],
  DgqZ0rNNFga: ['TheOdyssey', 'TomHolland', 'MattDamon', 'JohnLeguizamo'],
  Dgq2mYptza5: ['Obsession'],
  Dgqvpz1tQiq: ['boxing', 'fighting', 'fights'],
  Dgqya7nNXVf: ['christmas', 'dog', 'christmastime'],
  DgscKHnsp9g: ['FallonTonight'],
  DgsmT5CCQ_e: ['PercyJackson', 'PJO'],
  Dgsn12uhKF5: ['FuryJoshua'],
  Dgst7qcuER4: ['TheOdyssey', 'RobertPattinson', 'MattDamon', 'JohnLeguizamo'],
  DgsucyDPc8w: ['FallonFlashback'],
  DgtAVfjBe47: ['FallonTonight'],
  DgtBzHNhjFl: ['omitb', 'onlymurdersinthebuilding', 'selenagomez'],
  DgtCNl7S8he: ['honda'],
  DgtjXgHOHOR: ['nba', 'basketball', 'celtics'],
  DgtNa2MAlet: ['usa', 'canada'],
  DgtPeqVItDc: ['AllFire'],
  DgtPixKogjj: ['Avengers', 'Doomsday'],
  Dgt2Ie1u8YO: ['nba', 'basketball', 'grizzlies'],
  DgtUbs9t95h: ['basketball', 'funny', 'ref'],
};

const creatorSources = {
  entertainmentweekly: 'https://news.people.inc/2025-07-31-Dotdash-Meredith-is-now-People-Inc',
  sportscenter: 'https://espnpressroom.com/about/',
  fallontonight: 'https://www.nbc.com/the-tonight-show/tickets',
  nflonfox: 'https://www.foxsports.com/presspass/shows/properties/nfl',
  netflix: 'https://about.netflix.com/en/contact-us',
  bleacherreport: 'https://press.wbd.com/us/ca/media-release/tnt-sports/national-football-league-announces-content-partnership-bleacher-report-and-house-0',
};

// Additional Reel counts read in the same December 9 PicMany profile sample.
// These Reels were first posted during the reporting window.
const readings = [
  ['DgtUbs9t95h', 'sportscenter', '2026-12-09', 'Basketball referee moment', 10_600_000],
  ['DgtjXgHOHOR', 'bleacherreport', '2026-12-09', 'Celtics pay conversation', 5_700_000, 'houseofhighlights'],
  ['Dgt2Ie1u8YO', 'bleacherreport', '2026-12-09', 'Isaiah Stewart and Tony Brothers exchange words', 2_500_000, 'houseofhighlights'],
  ['Dgqvpz1tQiq', 'sportscenter', '2026-12-08', 'Kickboxing highlight', 9_400_000],
  ['Dgqya7nNXVf', 'sportscenter', '2026-12-08', 'A dog’s holiday moment', 1_800_000],
  ['DgtBzHNhjFl', 'entertainmentweekly', '2026-12-08', 'Only Murders cast on working together', 22_200],
  ['Dgst7qcuER4', 'entertainmentweekly', '2026-12-08', 'The Odyssey cast on Robert Pattinson', 180_500],
  ['DgsmT5CCQ_e', 'entertainmentweekly', '2026-12-08', 'Tamara Smart on Percy Jackson season three', 23_200],
  ['DgqZ0rNNFga', 'entertainmentweekly', '2026-12-07', 'Matt Damon and John Leguizamo on Tom Holland', 77_400],
  ['DgqIkV-ufbY', 'entertainmentweekly', '2026-12-07', 'Sebastian Stan weighs in on a future biopic', 69_000],
  ['Dgp_WJLhMMU', 'entertainmentweekly', '2026-12-07', 'Percy Jackson cast picks an empathy link', 44_600],
  ['Dgq2mYptza5', 'entertainmentweekly', '2026-12-08', 'Curry Barker on the inspiration for Obsession', 60_600],
  ['DgtCNl7S8he', 'nflonfox', '2026-12-08', 'Justin Jefferson’s performance against Carolina', 38_300],
  ['DgtAVfjBe47', 'fallontonight', '2026-12-08', 'Fran Lebowitz on visiting family', 814_000],
  ['DgsucyDPc8w', 'fallontonight', '2026-12-08', 'Karol G teaches Jimmy the Tropicoqueta dance', 11_600_000],
  ['DgscKHnsp9g', 'fallontonight', '2026-12-08', 'Kieran Culkin on raising two kids', 1_900_000],
  ['Dgsn12uhKF5', 'netflix', '2026-12-08', 'Fury versus Joshua teaser', 215_700],
];

export const usTaggedExtraRows = readings.map(([id, account, publishedAt, title, views, profile = account]) => ({
  id,
  title,
  channel: `@${account}`,
  publishedAt,
  views,
  approximate: true,
  sourceUrl: `https://picmany.com/${profile}`,
  channelCountry: 'US',
  channelCountrySource: creatorSources[account],
}));
