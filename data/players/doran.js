// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.doran = {
    id: "doran",
    handle: "Doran",
    name: "Choi Hyeon-joon",
    nativeName: "최현준",
    born: "2000-07-22",
    nationality: "South Korea",
    role: "Top",
    team: "Dplus KIA",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "T1",
      endSeason: 2026,
      announced: "2025-11-17",
      status: "verified",
      note: "T1 exercised the option year on his original deal in Nov 2025 (through the 2026 season). T1 announced on 2026-11-19 that he had left; Dplus KIA announced him for 2027 (length not disclosed).",
      sources: ["t1-doran-2026", "strafe-doran-leaves", "wiki-doran"]
    },

    prize: {
      status: "verified",
      total: 692839.00,
      tournaments: 24,
      source: "ee-years",
      byYear: [
        { year: 2018, usd: 532.80, events: 1 },
        { year: 2019, usd: 8343.00, events: 1 },
        { year: 2020, usd: 44119.08, events: 5 },
        { year: 2021, usd: 921.05, events: 1 },
        { year: 2022, usd: 79693.86, events: 4 },
        { year: 2023, usd: 85161.00, events: 4 },
        { year: 2024, usd: 56068.21, events: 3 },
        { year: 2025, usd: 306000.00, events: 3 },
        { year: 2026, usd: 112000.00, events: 2 }
      ],
      top: [
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "1st", usd: 200000.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "2nd", usd: 60000.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "3rd", usd: 46000.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "5th-6th", usd: 32000.00 },
        { date: "2023-04-09", event: "LCK Spring 2023", place: "1st", usd: 30296.00 },
        { date: "2022-08-28", event: "LCK Summer 2022", place: "1st", usd: 30000.00 },
        { date: "2023-08-20", event: "LCK Summer 2023", place: "1st", usd: 29840.00 },
        { date: "2024-09-08", event: "LCK Summer 2024", place: "1st", usd: 28800.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2025" },
      { title: "LCK champion", count: 4, years: "Summer 2022, Spring 2023, Summer 2023, Summer 2024" },
      { title: "KeSPA Cup", count: 1, years: "2025" }
    ],

    timeline: [
      { date: "2018-01", text: "Starts pro career with KeG Seoul, then Griffin" },
      { date: "2019-01", text: "Joins DragonX" },
      { date: "2021-01", text: "Joins Gen.G" },
      { date: "2023-01", text: "Joins Hanwha Life Esports" },
      { date: "2024-11", text: "Signs with T1" },
      { date: "2025-11", text: "Wins first World Championship; T1 exercise his option for 2026" },
      { date: "2026-11", text: "Leaves T1; joins Dplus KIA for 2027" }
    ],

    model: {
      remainingSeasons: []
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Doran, results by year", url: "https://www.esportsearnings.com/players/71800-doran-choi-hyeon-joon/results-by-year" },
      "strafe-doran-leaves": { label: "Strafe: T1 parts ways with Doran after two seasons and a Worlds title", url: "https://www.strafe.com/news/read/t1-parts-ways-with-doran-after-two-seasons-and-a-worlds-title/" },
      "t1-doran-2026": { label: "Esports News UK: T1 keep Doran for 2026 (T1 post, 2025-11-17)", url: "https://esports-news.co.uk/2025/11/17/lol-world-champions-t1-extend-doran-lck-contract/" },
      "wiki-doran": { label: "Wikipedia: Doran (gamer)", url: "https://en.wikipedia.org/wiki/Doran_(gamer)" }
    }
  };
