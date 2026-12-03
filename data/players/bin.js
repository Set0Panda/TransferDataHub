// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.bin = {
    id: "bin",
    handle: "Bin",
    name: "Chen Zebin",
    nativeName: "陈泽彬",
    nationality: "China",
    role: "Top",
    team: "Bilibili Gaming",
    league: "LPL",
    asOf: "2026-12-03",

    contract: {
      team: "Bilibili Gaming",
      endSeason: 2026,
      status: "reported",
      note: "Leaguepedia lists his contract end as 2026-11-17 (its Global Contract Database entry), so the deal has expired. No renewal or departure announcement was found as of 2026-12-03. Financial terms not disclosed.",
      sources: ["lp-contract"]
    },

    prize: {
      status: "verified",
      total: 888457.85,
      tournaments: 27,
      source: "ee-years",
      byYear: [
        { year: 2019, usd: 814.16, events: 1 },
        { year: 2020, usd: 93258.69, events: 2 },
        { year: 2021, usd: 18662.00, events: 2 },
        { year: 2022, usd: 92008.20, events: 4 },
        { year: 2023, usd: 86123.00, events: 5 },
        { year: 2024, usd: 193679.33, events: 6 },
        { year: 2025, usd: 93912.47, events: 4 },
        { year: 2026, usd: 310000.00, events: 3 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "1st", usd: 200000.00 },
        { date: "2020-10-31", event: "LoL 2020 World Championship", place: "2nd", usd: 78750.00 },
        { date: "2022-04-23", event: "LPL Spring 2022", place: "1st", usd: 60417.60 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "2nd", usd: 60000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "2nd", usd: 59333.33 },
        { date: "2024-04-20", event: "LPL Spring 2024", place: "1st", usd: 55272.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "1st", usd: 50000.00 },
        { date: "2024-08-30", event: "LPL Summer 2024", place: "1st", usd: 46994.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "4th", usd: 40000.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "3rd-4th", usd: 35600.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2026" },
      { title: "Mid-Season Invitational", count: 1, years: "2022" },
      { title: "First Stand", count: 1, years: "2026" },
      { title: "LPL champion", count: 3, years: "Spring 2022, Spring 2024, Summer 2024" }
    ],

    timeline: [
      { date: "2022-05", text: "Wins Mid-Season Invitational 2022" },
      { date: "2024-11", text: "Worlds 2024: runner-up with Bilibili Gaming" },
      { date: "2026-03", text: "Wins First Stand 2026" },
      { date: "2026-11", text: "Wins World Championship with Bilibili Gaming" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: Bin, results by year", url: "https://www.esportsearnings.com/players/72658-bin-chen-zebin/results-by-year" },
      "sheep-blg-extend": { label: "Sheep Esports: BLG parts ways with Elk, ON and Knight renewed (2025-11-29)", url: "https://www.sheepesports.com/en/articles/lol-blg-parts-ways-with-elk-on-and-knight-renewed/en" },
      "lp-contract": { label: "Leaguepedia: player infobox (contract end, Global Contract Database)", url: "https://lol.fandom.com/wiki/Global_Contract_Database" },
      "blg-sign": { label: "Shane the Gamer: Xun and Viper join Bilibili Gaming for 2026 (updated 2026-08-25)", url: "https://www.shanethegamer.com/esports-news/xun-viper-join-bilibili-gaming-2026/" },
      "wf-2026": { label: "Wikipedia: 2026 League of Legends World Championship final", url: "https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship_final" }
    }
  };
