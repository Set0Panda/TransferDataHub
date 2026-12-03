// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.on = {
    id: "on",
    handle: "ON",
    name: "Luo Wenjun",
    nativeName: "骆文俊",
    born: "2003-05-12",
    nationality: "China",
    role: "Support",
    team: "Bilibili Gaming",
    league: "LPL",
    asOf: "2026-12-03",

    contract: {
      team: "Bilibili Gaming",
      endSeason: 2027,
      announced: "2025-11-29",
      status: "verified",
      note: "BLG announced on 2025-11-29, alongside Elk leaving, that Knight and ON extended through 2027 (Sheep Esports). Leaguepedia lists the contract end as 2027-11-16. Financial terms not disclosed.",
      sources: ["sheep-blg-extend", "lp-contract"]
    },

    prize: {
      status: "verified",
      total: 722558.76,
      tournaments: 22,
      source: "ee-years",
      byYear: [
        { year: 2019, usd: 814.16, events: 1 },
        { year: 2021, usd: 18662.00, events: 2 },
        { year: 2022, usd: 19367.80, events: 2 },
        { year: 2023, usd: 86123.00, events: 4 },
        { year: 2024, usd: 193679.33, events: 6 },
        { year: 2025, usd: 93912.47, events: 4 },
        { year: 2026, usd: 310000.00, events: 3 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "1st", usd: 200000.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "2nd", usd: 60000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "2nd", usd: 59333.33 },
        { date: "2024-04-20", event: "LPL Spring 2024", place: "1st", usd: 55272.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "1st", usd: 50000.00 },
        { date: "2024-08-30", event: "LPL Summer 2024", place: "1st", usd: 46994.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "4th", usd: 40000.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "9th-11th", usd: 29166.67 },
        { date: "2023-04-15", event: "LPL Spring 2023", place: "2nd", usd: 29120.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2026" },
      { title: "First Stand", count: 1, years: "2026" },
      { title: "LPL champion", count: 2, years: "Spring 2024, Summer 2024" }
    ],

    timeline: [
      { date: "2022-12", text: "Wins Demacia Cup 2022" },
      { date: "2024-08", text: "LPL Summer 2024 champion" },
      { date: "2024-11", text: "Worlds 2024: runner-up with Bilibili Gaming" },
      { date: "2025-12", text: "Extends with Bilibili Gaming through 2027" },
      { date: "2026-11", text: "Wins World Championship with Bilibili Gaming" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: ON, results by year", url: "https://www.esportsearnings.com/players/72650-on-luo-wenjun/results-by-year" },
      "sheep-blg-extend": { label: "Sheep Esports: BLG parts ways with Elk, ON and Knight renewed (2025-11-29)", url: "https://www.sheepesports.com/en/articles/lol-blg-parts-ways-with-elk-on-and-knight-renewed/en" },
      "lp-contract": { label: "Leaguepedia: player infobox (contract end, Global Contract Database)", url: "https://lol.fandom.com/wiki/Global_Contract_Database" },
      "blg-sign": { label: "Shane the Gamer: Xun and Viper join Bilibili Gaming for 2026 (updated 2026-08-25)", url: "https://www.shanethegamer.com/esports-news/xun-viper-join-bilibili-gaming-2026/" },
      "wf-2026": { label: "Wikipedia: 2026 League of Legends World Championship final", url: "https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship_final" }
    }
  };
