// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.keria = {
    id: "keria",
    handle: "Keria",
    name: "Ryu Min-seok",
    nativeName: "류민석",
    born: "2002-10-14",
    nationality: "South Korea",
    role: "Support",
    team: "T1",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "T1",
      endSeason: 2029,
      announced: "2026-04-26",
      status: "verified",
      note: "Three-year extension announced by T1 on 2026-04-26 at an LCK home-ground fan meeting; replaced a two-year deal that ran to Nov 2026. Financial terms not disclosed. Leaguepedia lists the contract end as 2029-11-19.",
      sources: ["keria-extension", "wiki-keria", "lp-keria"]
    },

    prize: {
      status: "verified",
      total: 964893.12,
      tournaments: 33,
      source: "ee-years",
      byYear: [
        { year: 2020, usd: 46954.08, events: 7 },
        { year: 2021, usd: 50156.86, events: 3 },
        { year: 2022, usd: 124663.60, events: 4 },
        { year: 2023, usd: 129397.93, events: 8 },
        { year: 2024, usd: 195720.65, events: 6 },
        { year: 2025, usd: 306000.00, events: 3 },
        { year: 2026, usd: 112000.00, events: 2 }
      ],
      top: [
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "1st", usd: 200000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "1st", usd: 89000.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "1st", usd: 89000.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2024-07-07", event: "Esports World Cup 2024 (LoL)", place: "1st", usd: 80000.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "2nd", usd: 66750.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "2nd", usd: 60000.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "3rd", usd: 46000.00 },
        { date: "2021-11-06", event: "LoL 2021 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2022-04-02", event: "LCK Spring 2022", place: "1st", usd: 32913.60 }
      ]
    },

    honours: [
      { title: "World Championship", count: 3, years: "2023, 2024, 2025" },
      { title: "Esports World Cup", count: 1, years: "2024" },
      { title: "Asian Games gold", count: 2, years: "2022 Games (held 2023), 2026" },
      { title: "LCK champion", count: 1, years: "Spring 2022" }
    ],

    timeline: [
      { date: "2021-01", text: "Joins T1" },
      { date: "2022-04", text: "LCK Spring 2022 champion and Season MVP" },
      { date: "2023-11", text: "First World Championship" },
      { date: "2025-11", text: "Third straight Worlds title" },
      { date: "2026-04", text: "Extends with T1 through 2029" },
      { date: "2026-11", text: "Worlds 2026: semifinal finish (3rd-4th)" }
    ],

    model: {
      remainingSeasons: [2027, 2028, 2029]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Keria, results by year", url: "https://www.esportsearnings.com/players/76230-keria-ryu-min-seok/results-by-year" },
      "keria-extension": { label: "Inven Global: Keria signs 3-year extension with T1 through 2029", url: "https://www.invenglobal.com/datalab/articles/21320/keria-signs-3-year-extension-with-t1-staying-through-2029" },
      "wiki-keria": { label: "Wikipedia: Keria (gamer)", url: "https://en.wikipedia.org/wiki/Keria_(gamer)" },
      "lp-keria": { label: "Leaguepedia: Keria (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Keria" }
    }
  };
