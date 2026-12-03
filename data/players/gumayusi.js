// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.gumayusi = {
    id: "gumayusi",
    handle: "Gumayusi",
    name: "Lee Min-hyeong",
    nativeName: "이민형",
    born: "2002-02-06",
    nationality: "South Korea",
    role: "Bot",
    team: "Hanwha Life Esports",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Hanwha Life Esports",
      endSeason: 2027,
      announced: "2025-11-23",
      status: "verified",
      note: "HLE announced the signing on 2025-11-23 without a length. Hotspawn reported a two-year deal; Sheep Esports lists the contract as active to Nov 15, 2027 (seen via search snippet only). Financial terms not disclosed. Leaguepedia lists the contract end as 2027-11-15.",
      sources: ["inven-guma-hle", "hotspawn-guma-hle", "wiki-gumayusi", "lp-gumayusi"]
    },

    prize: {
      status: "verified",
      total: 936721.40,
      tournaments: 24,
      source: "ee-years",
      byYear: [
        { year: 2018, usd: 2532.80, events: 2 },
        { year: 2021, usd: 50156.86, events: 3 },
        { year: 2022, usd: 124663.60, events: 4 },
        { year: 2023, usd: 124096.13, events: 5 },
        { year: 2024, usd: 194272.01, events: 5 },
        { year: 2025, usd: 306000.00, events: 3 },
        { year: 2026, usd: 135000.00, events: 2 }
      ],
      top: [
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "1st", usd: 200000.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "1st", usd: 100000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "1st", usd: 89000.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "1st", usd: 89000.00 },
        { date: "2024-07-07", event: "Esports World Cup 2024 (LoL)", place: "1st", usd: 80000.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "2nd", usd: 66750.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "2nd", usd: 60000.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "3rd", usd: 46000.00 },
        { date: "2021-11-06", event: "LoL 2021 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "9th-11th", usd: 35000.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 3, years: "2023, 2024, 2025" },
      { title: "Mid-Season Invitational", count: 1, years: "2026" },
      { title: "Esports World Cup", count: 1, years: "2024" },
      { title: "LCK champion", count: 1, years: "Spring 2022" },
      { title: "Asian Games gold", count: 1, years: "2026" }
    ],

    timeline: [
      { date: "2022-04", text: "LCK Spring 2022 champion with T1" },
      { date: "2023-11", text: "First World Championship" },
      { date: "2025-11", text: "Third Worlds title and Finals MVP" },
      { date: "2025-11", text: "Leaves T1; signs with Hanwha Life Esports" },
      { date: "2026-07", text: "Wins MSI 2026 with Hanwha Life" }
    ],

    model: {
      remainingSeasons: [2027]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Gumayusi, results by year", url: "https://www.esportsearnings.com/players/56456-gumayusi-lee-min-hyeong/results-by-year" },
      "inven-guma-hle": { label: "Inven Global: Gumayusi joins Hanwha Life Esports", url: "https://www.invenglobal.com/articles/19929/gumayusi-joins-hanwha-life-esports" },
      "hotspawn-guma-hle": { label: "Hotspawn: Gumayusi joins HLE to complete 2026 roster", url: "https://www.hotspawn.com/league-of-legends/news/gumayusi-joins-hanwha-life-esports-to-complete-2026-roster" },
      "wiki-gumayusi": { label: "Wikipedia: Gumayusi", url: "https://en.wikipedia.org/wiki/Gumayusi" },
      "lp-gumayusi": { label: "Leaguepedia: Gumayusi (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Gumayusi" }
    }
  };
