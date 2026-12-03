// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.oner = {
    id: "oner",
    handle: "Oner",
    name: "Moon Hyeon-jun",
    nativeName: "문현준",
    born: "2002-12-24",
    nationality: "South Korea",
    role: "Jungle",
    team: "T1",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "T1",
      endSeason: 2028,
      announced: "2025-12-23",
      status: "verified",
      note: "Extension through 2028 announced by T1 on 2025-12-23. Financial terms not disclosed. Leaguepedia lists the contract end as 2028-11-20.",
      sources: ["oner-extension", "wiki-oner", "lp-oner"]
    },

    prize: {
      status: "verified",
      total: 916158.99,
      tournaments: 26,
      source: "ee-years",
      byYear: [
        { year: 2020, usd: 856.19, events: 3 },
        { year: 2021, usd: 50156.86, events: 3 },
        { year: 2022, usd: 128777.80, events: 5 },
        { year: 2023, usd: 124096.13, events: 5 },
        { year: 2024, usd: 194272.01, events: 5 },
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
      { title: "LCK champion", count: 1, years: "Spring 2022" }
    ],

    timeline: [
      { date: "2022-04", text: "LCK Spring 2022 champion and Finals MVP" },
      { date: "2023-11", text: "First World Championship" },
      { date: "2024-07", text: "Esports World Cup 2024 winner" },
      { date: "2025-11", text: "Third straight Worlds title" },
      { date: "2025-12", text: "Extends with T1 through 2028" },
      { date: "2026-11", text: "Worlds 2026: semifinal finish (3rd-4th)" }
    ],

    model: {
      remainingSeasons: [2027, 2028]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Oner, results by year", url: "https://www.esportsearnings.com/players/83598-oner-moon-hyeon-joon/results-by-year" },
      "oner-extension": { label: "Esports.net: Oner extends T1 contract through 2028 (T1 post, 2025-12-23)", url: "https://www.esports.net/news/lol/oner-extends-t1-league-of-legends-contract/" },
      "wiki-oner": { label: "Wikipedia: Oner (gamer)", url: "https://en.wikipedia.org/wiki/Oner_(gamer)" },
      "lp-oner": { label: "Leaguepedia: Oner (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Oner" }
    }
  };
