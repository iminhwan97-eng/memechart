const asOfDate = '2026-12-09';

// Evidence establishes the posting account's association with India.
const accountCountrySources = {
  "netflix_in": "https://about.netflix.com/en/news/next-on-netflix-india-2026",
  "primevideoin": "https://www.aboutamazon.in/news/entertainment/everything-about-amazon-prime-video",
  "starplus": "https://www.jiostar.com/news/star-plus-latest-show-apsara-emerges-as-the-1-daily-hindi-gec-fiction-launch-of-2026-on-jiohotstar/",
  "virat.kohli": "https://www.cricbuzz.com/profiles/1413/virat-kohli",
  "varundvn": "https://timesofindia.indiatimes.com/topic/Varun-Dhawan",
  "nehadhupia": "https://in.bookmyshow.com/person/neha-dhupia/1585",
  "kapilsharma": "https://in.bookmyshow.com/person/kapil-sharma/2748",
  "indiatoday": "https://www.indiatodaygroup.com/about-us.html",
  "zomato": "https://www.eternal.com/our-businesses/zomato/",
};

// PicMany profile snapshots dated December 9. Every listed Reel was published
// inside the reporting week. Its opening view count in that window was zero.
const sampledReels = [
  { id: "DgeV0RkAF8U", date: '2026-12-03', channel: "zomato", title: "Zomato tells its delivery partners’ stories", views: 21_900_000 },
  { id: "Dgt1BSwNQsr", date: '2026-12-09', channel: "virat.kohli", title: "Virat Kohli shares his payment routine", views: 19_000_000 },
  { id: "DgsN_lXB8s9", date: '2026-12-08', channel: "netflix_in", title: "Rashmika Mandanna’s driving scene in Animal", views: 13_300_000 },
  { id: "Dgouia9hXTa", date: '2026-12-07', channel: "netflix_in", title: "When a change of perspective makes the scene", views: 5_400_000 },
  { id: "Dgr8bu1TsvH", date: '2026-12-08', channel: "primevideoin", title: "A sweet family moment in Panchayat", views: 4_100_000 },
  { id: "Dgoz7YsvoiW", date: '2026-12-07', channel: "primevideoin", title: "A new era of mischief in Call Me Bae", views: 3_500_000 },
  { id: "Dghyx5cB33M", date: '2026-12-04', channel: "netflix_in", title: "Chor Nikal Ke Bhaga 2 trailer", views: 3_200_000 },
  { id: "DgjaS2IAZ3M", date: '2026-12-05', channel: "kapilsharma", title: "Kapil Sharma invites viewers to tonight’s comedy show", views: 2_900_000 },
  { id: "Dgt-v7choaN", date: '2026-12-09', channel: "starplus", title: "What’s next for Radhika and Krish in Oh Humnava?", views: 2_900_000 },
  { id: "DgrhnOTh5Xk", date: '2026-12-08', channel: "starplus", title: "Saanvi weighs two sides in Sayoneee", views: 1_500_000 },
  { id: "DgtvsTzzpui", date: '2026-12-09', channel: "varundvn", title: "Varun Dhawan asks whether missing nature is normal", views: 1_500_000 },
  { id: "Dgt7Rs2Tkta", date: '2026-12-09', channel: "netflix_in", title: "The Great Indian Kapil Show’s new guests", views: 1_300_000 },
  { id: "Dghlb68qZKw", date: '2026-12-04', channel: "netflix_in", title: "Can love ever be equal in O Saathi Re?", views: 1_100_000 },
  { id: "Dgsb9J_JW_X", date: '2026-12-08', channel: "netflix_in", title: "A good start for MTV Roadies Rebirth", views: 974_000 },
  { id: "DguXlJ8BCXN", date: '2026-12-09', channel: "primevideoin", title: "When Panchayat starts to feel like home", views: 790_300 },
  { id: "DguMJAnCv1k", date: '2026-12-09', channel: "netflix_in", title: "The look that says it all in Scene", views: 785_300 },
  { id: "DguLHmxBkQJ", date: '2026-12-09', channel: "starplus", title: "A scene from Dil Ki Bewafaiyaan", views: 748_100 },
  { id: "DgrzSzAzmeb", date: '2026-12-08', channel: "primevideoin", title: "A romance moment from The Revolutionaries", views: 604_900 },
  { id: "DguLncPKAzZ", date: '2026-12-09', channel: "starplus", title: "Can Sachin and Sailee win their case?", views: 577_000 },
  { id: "DguAqSmhzfm", date: '2026-12-09', channel: "netflix_in", title: "She can’t escape the psychic mind games", views: 574_100 },
  { id: "DghW7pCgvEs", date: '2026-12-04', channel: "nehadhupia", title: "Aditi and Avinash join Double Date", views: 510_600 },
  { id: "DglC4SDNB15", date: '2026-12-05', channel: "primevideoin", title: "Vought Rising teaser", views: 480_200 },
  { id: "DgsLRH0hSHQ", date: '2026-12-08', channel: "netflix_in", title: "Everyone’s welcome in the Netflix Southverse", views: 404_100 },
  { id: "DgerZ68yCsz", date: '2026-12-03', channel: "nehadhupia", title: "Another playful moment on Double Date", views: 385_700 },
  { id: "DgsCCAeRNeW", date: '2026-12-08', channel: "netflix_in", title: "The stories you watch with your family", views: 341_100 },
  { id: "DgsCHFygcqp", date: '2026-12-08', channel: "primevideoin", title: "Bae and her friends have some advice", views: 312_100 },
  { id: "DguXkK5ofBH", date: '2026-12-09', channel: "starplus", title: "Dil Ki Bewafaiyaan episode one teaser", views: 131_800 },
  { id: "DguKw-Ngv8m", date: '2026-12-09', channel: "nehadhupia", title: "Neha Dhupia thanks her viewers and team", views: 130_200 },
  { id: "DgulSUWtQlO", date: '2026-12-09', channel: "primevideoin", title: "An emotional farewell to Maxton Hall", views: 100_100 },
  { id: "DguhuBuuUxW", date: '2026-12-09', channel: "starplus", title: "Can Anupamaa persuade Shon to learn Gujarati?", views: 88_900 },
  { id: "Dgui4QkKRbQ", date: '2026-12-09', channel: "starplus", title: "Renuka faces the truth in Udne Ki Aasha", views: 65_800 },
  { id: "Dgukjm-NQtv", date: '2026-12-09', channel: "starplus", title: "Anupamaa plans a rehearsal", views: 56_200 },
  { id: "DgunAKPhJXo", date: '2026-12-09', channel: "starplus", title: "Shon considers a role in a Gujarati play", views: 55_700 },
  { id: "DgukyN4NBkZ", date: '2026-12-09', channel: "indiatoday", title: "Police dogs play with their handlers", views: 30_400 },
];

const reports = {
  day: 'Selected Indian accounts. Reels posted and measured on the source’s December 9 date. Rounded plays gained since posting include all audiences.',
  week: 'Selected Indian accounts. Reels first published December 3–9. Rounded plays gained through the December 9 reading start at zero and include all audiences.',
};

export const indiaExpandedReelsReports = Object.fromEntries(Object.entries(reports).map(([period, description]) => [
  period,
  {
    source: 'PicMany',
    sourceUrl: 'https://picmany.com/netflix_in',
    asOfDate,
    scope: 'Indian accounts',
    description,
    rows: sampledReels.filter(reel => period === 'week' || reel.date === asOfDate).map(reel => ({
      id: reel.id,
      title: reel.title,
      channel: `@${reel.channel}`,
      publishedAt: reel.date,
      views: reel.views,
      approximate: true,
      sourceUrl: `https://picmany.com/${reel.profile ?? reel.channel}`,
      channelCountry: 'IN',
      channelCountrySource: accountCountrySources[reel.channel],
    })),
  },
]));

