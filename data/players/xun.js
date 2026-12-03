// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.xun = {
    id: "xun",
    handle: "Xun",
    name: "Peng Lixun",
    nativeName: "彭立勋",
    born: "2002-02-05",
    nationality: "China",
    role: "Jungle",
    team: "Bilibili Gaming",
    league: "LPL",
    asOf: "2026-12-03",

    contract: {
      team: "Bilibili Gaming",
      endSeason: 2027,
      announced: "2025-12-01",
      status: "reported",
      note: "Bilibili Gaming announced Xun's return on 2025-12-01 on X, saying the two sides would work together \"over the next two years\" (per Shane the Gamer). The post gave no end season; Leaguepedia lists the contract end as 2027-11-16. Financial terms not disclosed.",
      sources: ["blg-sign", "lp-contract"]
    },

    prize: {
      status: "verified",
      total: 624005.73,
      tournaments: 18,
      source: "ee-years",
      byYear: [
        { year: 2020, usd: 14619.00, events: 1 },
        { year: 2021, usd: 2505.60, events: 1 },
        { year: 2022, usd: 14333.00, events: 1 },
        { year: 2023, usd: 86123.00, events: 5 },
        { year: 2024, usd: 193679.33, events: 6 },
        { year: 2025, usd: 2745.80, events: 1 },
        { year: 2026, usd: 310000.00, events: 3 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "1st", usd: 200000.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "2nd", usd: 60000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "2nd", usd: 59333.33 },
        { date: "2024-04-20", event: "LPL Spring 2024", place: "1st", usd: 55272.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "1st", usd: 50000.00 },
        { date: "2024-08-30", event: "LPL Summer 2024", place: "1st", usd: 46994.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2023-04-15", event: "LPL Spring 2023", place: "2nd", usd: 29120.00 },
        { date: "2020-09-06", event: "LDL Summer 2020", place: "1st", usd: 14619.00 },
        { date: "2022-12-27", event: "Demacia Cup 2022 (LoL)", place: "1st", usd: 14333.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2026" },
      { title: "First Stand", count: 1, years: "2026" },
      { title: "LPL champion", count: 2, years: "Spring 2024, Summer 2024" }
    ],

    timeline: [
      { date: "2024-08", text: "LPL Summer 2024 champion with Bilibili Gaming" },
      { date: "2024-11", text: "Worlds 2024: runner-up, then transfers to JD Gaming" },
      { date: "2025-12", text: "Returns to Bilibili Gaming" },
      { date: "2026-03", text: "Wins First Stand 2026" },
      { date: "2026-11", text: "Wins World Championship with Bilibili Gaming" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: Xun, results by year", url: "https://www.esportsearnings.com/players/85929-xun-peng-lixun/results-by-year" },
      "sheep-blg-extend": { label: "Sheep Esports: BLG parts ways with Elk, ON and Knight renewed (2025-11-29)", url: "https://www.sheepesports.com/en/articles/lol-blg-parts-ways-with-elk-on-and-knight-renewed/en" },
      "lp-contract": { label: "Leaguepedia: player infobox (contract end, Global Contract Database)", url: "https://lol.fandom.com/wiki/Global_Contract_Database" },
      "blg-sign": { label: "Shane the Gamer: Xun and Viper join Bilibili Gaming for 2026 (updated 2026-08-25)", url: "https://www.shanethegamer.com/esports-news/xun-viper-join-bilibili-gaming-2026/" },
      "wf-2026": { label: "Wikipedia: 2026 League of Legends World Championship final", url: "https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship_final" }
    }
  };
