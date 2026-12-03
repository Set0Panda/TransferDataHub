// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.kanavi = {
    id: "kanavi",
    handle: "Kanavi",
    name: "Seo Jin-hyeok",
    nativeName: "서진혁",
    born: "2000-11-02",
    nationality: "South Korea",
    role: "Jungle",
    team: "Dplus KIA",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Hanwha Life Esports",
      endSeason: 2026,
      status: "reported",
      note: "Played 2026 for Hanwha Life Esports; that deal ended with the season. Wikipedia lists him at Dplus KIA for 2027, and LoLNow-based trackers cite Dplus posts around 2026-11-19/20. The Dplus KIA contract length is not disclosed. No primary announcement was read. Leaguepedia now lists him with Dplus KIA (no contract end shown).",
      sources: ["wiki-kanavi", "hotspawn-lck27", "lp-kanavi"]
    },

    prize: {
      status: "verified",
      total: 637850.76,
      tournaments: 20,
      source: "ee-years",
      byYear: [
        { year: 2019, usd: 1666.67, events: 1 },
        { year: 2020, usd: 108554.05, events: 4 },
        { year: 2021, usd: 5111.67, events: 1 },
        { year: 2022, usd: 103082.64, events: 3 },
        { year: 2023, usd: 150183.33, events: 5 },
        { year: 2024, usd: 11515.00, events: 1 },
        { year: 2025, usd: 122737.40, events: 3 },
        { year: 2026, usd: 135000.00, events: 2 }
      ],
      top: [
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "1st", usd: 100000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2022-09-01", event: "LPL Summer 2022", place: "1st", usd: 58420.00 },
        { date: "2023-04-15", event: "LPL Spring 2023", place: "1st", usd: 58240.00 },
        { date: "2020-05-02", event: "LPL Spring 2020", place: "1st", usd: 47286.67 },
        { date: "2023-08-05", event: "LPL Summer 2023", place: "1st", usd: 46343.33 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "9th-11th", usd: 35000.00 },
        { date: "2025-03-16", event: "First Stand Tournament 2025", place: "3rd-4th", usd: 34500.00 }
      ]
    },

    honours: [
      { title: "Mid-Season Invitational", count: 2, years: "2023, 2026" },
      { title: "LPL champion", count: 4, years: "Spring 2020, Summer 2022, Spring 2023, Summer 2023" },
      { title: "Asian Games gold", count: 1, years: "2022 Games (held 2023)" }
    ],

    timeline: [
      { date: "2019-05", text: "Joins JD Gaming on loan from Griffin" },
      { date: "2020-04", text: "LPL Spring 2020 champion and MVP of the Split" },
      { date: "2023-05", text: "Wins Mid-Season Invitational 2023 with JD Gaming" },
      { date: "2026-07", text: "Wins MSI 2026 with Hanwha Life" },
      { date: "2026-11", text: "Hanwha Life deal ends; reported to join Dplus KIA" }
    ],

    model: {
      remainingSeasons: []
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Kanavi, results by year", url: "https://www.esportsearnings.com/players/70813-kanavi-seo-jin-hyeok/results-by-year" },
      "wiki-kanavi": { label: "Wikipedia: Kanavi (gamer)", url: "https://en.wikipedia.org/wiki/Kanavi_(gamer)" },
      "hotspawn-lck27": { label: "Hotspawn: LCK 2027 roster tracker", url: "https://www.hotspawn.com/league-of-legends/news/lck-2027-roster-tracker" },
      "lp-kanavi": { label: "Leaguepedia: Kanavi (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Kanavi" }
    }
  };
