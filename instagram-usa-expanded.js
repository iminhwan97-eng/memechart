const asOfDate = '2026-12-09';

// Evidence establishes the posting account's association with United States.
const accountCountrySources = {
  "primevideo": "https://www.primevideo.com/help?nodeId=202064890",
  "falloutonprime": "https://www.primevideo.com/help?nodeId=202064890",
  "nbaonprime": "https://www.nba.com/news/blake-griffin-dirk-nowitzki-named-analysts-for-new-prime-video-nba-studio-show",
  "nbakicks": "https://cdn.nba.com/teams/uploads/sites/1610612754/2026/10/2026-27-Indiana-Pacers-Media-Guide-compressed.pdf#page=154",
  "nbafuturestartsnow": "https://cdn.nba.com/teams/uploads/sites/1610612754/2026/10/2026-27-Indiana-Pacers-Media-Guide-compressed.pdf#page=154",
  "foxsports": "https://nyc3.digitaloceanspaces.com/sportsarchive-documents/prod/6608846f5f0ee/2024%20Media%20Information%20Directory.pdf#page=28",
  "nflonfox": "https://nyc3.digitaloceanspaces.com/sportsarchive-documents/prod/6608846f5f0ee/2024%20Media%20Information%20Directory.pdf#page=28",
  "barstoolsports": "https://ttabvue.uspto.gov/ttabvue/ttabvue-91310150-OPP-1.pdf#page=36",
  "barstoolu": "https://www.barstoolsports.com/bios/barstool-u",
  "espn": "https://espnpressroom.com/about/",
  "entertainmentweekly": "https://news.people.inc/2025-07-31-Dotdash-Meredith-is-now-People-Inc",
  "complexsports": "https://www.cbinsights.com/company/complex-media",
  "packers": "https://www.packers.com/lambeau-field/contact-us",
  "spurs": "https://www.nba.com/team/1610612759/spurs",
  "houstonrockets": "https://www.nba.com/rockets/mobile-ticketing-guide",
};

// PicMany profile snapshots dated December 9. Every listed Reel was published
// inside the reporting week. Its opening view count in that window was zero.
const sampledReels = [
  { id: "DggX6R1ArIR", date: '2026-12-04', channel: "espn", title: "Nana’s reaction steals the clip", views: 8_000_000 },
  { id: "DggHHWjylSj", date: '2026-12-03', channel: "foxsports", title: "A new angle on Tom Brady’s Thanksgiving call", views: 5_200_000, profile: "nflonfox" },
  { id: "DgnaT1OvV1_", date: '2026-12-06', channel: "foxsports", title: "The FOX crew tries its best Tom Brady impression", views: 2_300_000, profile: "nflonfox" },
  { id: "DgsRFACS48y", date: '2026-12-08', channel: "falloutonprime", title: "Fallout Shelter competition trailer", views: 2_200_000, profile: "primevideo" },
  { id: "DgpmATNhJy6", date: '2026-12-07', channel: "primevideo", title: "Road House 2 teaser", views: 1_700_000 },
  { id: "DgtISecSOkN", date: '2026-12-08', channel: "espn", title: "How time flies in the multiverse", views: 1_700_000 },
  { id: "DgtPly4g8PR", date: '2026-12-09', channel: "primevideo", title: "A holiday question catches them off guard", views: 1_500_000 },
  { id: "Dgs-Aohyx-r", date: '2026-12-08', channel: "barstoolu", title: "Sleeping through the elements", views: 886_400, profile: "barstoolsports" },
  { id: "DgsjmmpRKos", date: '2026-12-08', channel: "barstoolsports", title: "Francis eats a two-pound lobster at the office", views: 880_700 },
  { id: "DgsKzG_zfhy", date: '2026-12-08', channel: "entertainmentweekly", title: "The new Harry Potter cast sorts out an owl mix-up", views: 801_100 },
  { id: "Dgs2D-UypcF", date: '2026-12-08', channel: "nflonfox", title: "Dallas’s offense and defense are going opposite ways", views: 786_800 },
  { id: "DgtcEpqhyLV", date: '2026-12-09', channel: "nbakicks", title: "Wembanyama laces up in Memphis", views: 737_200 },
  { id: "Dgs3yEnxhK-", date: '2026-12-08', channel: "barstoolsports", title: "Guess how far a person walks in a lifetime", views: 726_700 },
  { id: "Dgs7dB5B0lM", date: '2026-12-08', channel: "barstoolsports", title: "An unexpected moment on the golf course", views: 691_000 },
  { id: "DgtIlSjsF9Y", date: '2026-12-08', channel: "barstoolsports", title: "A pizza review in Nanuet", views: 654_800 },
  { id: "DgtNa2MAlet", date: '2026-12-08', channel: "espn", title: "Brett Dobson is already fired up", views: 643_300 },
  { id: "DgtZ-B6Mzd2", date: '2026-12-09', channel: "barstoolsports", title: "Athletes who looked wrong in another team’s jersey", views: 595_900 },
  { id: "DgoJHTqJejz", date: '2026-12-07', channel: "barstoolsports", title: "A hot take on the Buffalo Bills", views: 586_700 },
  { id: "Dgn4roSPSvu", date: '2026-12-06', channel: "foxsports", title: "Brock Purdy earns Tom Brady’s player-of-the-game pick", views: 575_100, profile: "nflonfox" },
  { id: "DglPWvLhPZg", date: '2026-12-05', channel: "nbafuturestartsnow", title: "Naz Shiftyy answers his critics on the court", views: 530_100, profile: "nbakicks" },
  { id: "DgtPjI9hHn7", date: '2026-12-09', channel: "nflonfox", title: "The NFC North’s record run", views: 474_100 },
  { id: "Dgt6L5QkSTw", date: '2026-12-09', channel: "spurs", title: "The Spurs in black and white", views: 407_500, profile: "nbaeurope" },
  { id: "DgtPixKogjj", date: '2026-12-09', channel: "entertainmentweekly", title: "Robert Downey Jr. explains his Doctor Doom inspiration", views: 268_600 },
  { id: "Dgt5IcAg8mC", date: '2026-12-09', channel: "espn", title: "Celebrini and Smith complete the Sharks comeback", views: 248_900 },
  { id: "DgtrCy0NCrk", date: '2026-12-09', channel: "nbaonprime", title: "Victor Wembanyama does it all", views: 183_200, profile: "primevideo" },
  { id: "DgtYJTFB2Kg", date: '2026-12-09', channel: "nbaonprime", title: "Jayson Tatum scores off the glass", views: 130_600, profile: "primevideo" },
  { id: "DgtgsyIBzTh", date: '2026-12-09', channel: "packers", title: "The Packers keep stacking wins", views: 96_700 },
  { id: "Dgt1_Aig066", date: '2026-12-09', channel: "espn", title: "An eventful night at the Jimmy V Classic", views: 86_700 },
  { id: "DgtPeqVItDc", date: '2026-12-09', channel: "houstonrockets", title: "Another award for Alperen Şengün", views: 65_100, profile: "nbaeurope" },
  { id: "Dgto-b5tWL_", date: '2026-12-09', channel: "nbaonprime", title: "Kevin Harlan calls a Wembanyama dunk", views: 57_000, profile: "primevideo" },
  { id: "DgtUi0ZtMtS", date: '2026-12-09', channel: "nbaonprime", title: "Payton Pritchard’s stepback", views: 52_500, profile: "primevideo" },
  { id: "Dgtx-h2tN7A", date: '2026-12-09', channel: "complexsports", title: "Alex Pereira teases Nina Daniele’s dancing", views: 42_700, profile: "complex" },
];

const reports = {
  day: 'Selected U.S. accounts. Reels posted and measured on the source’s December 9 date. Rounded plays gained since posting include all audiences.',
  week: 'Selected U.S. accounts. Reels first published December 3–9. Rounded plays gained through the December 9 reading start at zero and include all audiences.',
};

export const usaExpandedReelsReports = Object.fromEntries(Object.entries(reports).map(([period, description]) => [
  period,
  {
    source: 'PicMany',
    sourceUrl: 'https://picmany.com/espn',
    asOfDate,
    scope: 'U.S. accounts',
    description,
    rows: sampledReels.filter(reel => period === 'week' || reel.date === asOfDate).map(reel => ({
      id: reel.id,
      title: reel.title,
      channel: `@${reel.channel}`,
      publishedAt: reel.date,
      views: reel.views,
      approximate: true,
      sourceUrl: `https://picmany.com/${reel.profile ?? reel.channel}`,
      channelCountry: 'US',
      channelCountrySource: accountCountrySources[reel.channel],
    })),
  },
]));

