// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.knight = {
    id: "knight",
    handle: "Knight",
    name: "Zhuo Ding",
    nativeName: "卓定",
    born: "2000-05-22",
    nationality: "China",
    role: "Mid",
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
      total: 1001103.06,
      tournaments: 31,
      source: "ee-years",
      byYear: [
        { year: 2017, usd: 10848.19, events: 2 },
        { year: 2019, usd: 16935.24, events: 3 },
        { year: 2020, usd: 157128.00, events: 4 },
        { year: 2021, usd: 9201.00, events: 1 },
        { year: 2022, usd: 59215.50, events: 3 },
        { year: 2023, usd: 150183.33, events: 5 },
        { year: 2024, usd: 193679.33, events: 6 },
        { year: 2025, usd: 93912.47, events: 4 },
        { year: 2026, usd: 310000.00, events: 3 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "1st", usd: 200000.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "2nd", usd: 60000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "2nd", usd: 59333.33 },
        { date: "2023-04-15", event: "LPL Spring 2023", place: "1st", usd: 58240.00 },
        { date: "2024-04-20", event: "LPL Spring 2024", place: "1st", usd: 55272.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "1st", usd: 50000.00 },
        { date: "2020-08-27", event: "LPL Summer 2020", place: "1st", usd: 48362.29 },
        { date: "2020-05-31", event: "Mid-Season Cup 2020", place: "1st", usd: 48000.00 },
        { date: "2024-08-30", event: "LPL Summer 2024", place: "1st", usd: 46994.00 },
        { date: "2023-08-05", event: "LPL Summer 2023", place: "1st", usd: 46343.33 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2026 (Finals MVP)" },
      { title: "Mid-Season Invitational", count: 1, years: "2023" },
      { title: "First Stand", count: 1, years: "2026" },
      { title: "LPL champion", count: 5, years: "Summer 2020, Spring 2023, Summer 2023, Spring 2024, Summer 2024" }
    ],

    timeline: [
      { date: "2020-08", text: "LPL Summer 2020 champion" },
      { date: "2023-05", text: "Wins Mid-Season Invitational 2023 with JD Gaming" },
      { date: "2024-11", text: "Worlds 2024: runner-up with Bilibili Gaming" },
      { date: "2025-12", text: "Extends with Bilibili Gaming through 2027" },
      { date: "2026-03", text: "Wins First Stand 2026" },
      { date: "2026-11", text: "Wins World Championship and Finals MVP, the first Chinese mid laner to do so" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: Knight, results by year", url: "https://www.esportsearnings.com/players/37699-knight-zhuo-ding/results-by-year" },
      "sheep-blg-extend": { label: "Sheep Esports: BLG parts ways with Elk, ON and Knight renewed (2025-11-29)", url: "https://www.sheepesports.com/en/articles/lol-blg-parts-ways-with-elk-on-and-knight-renewed/en" },
      "lp-contract": { label: "Leaguepedia: player infobox (contract end, Global Contract Database)", url: "https://lol.fandom.com/wiki/Global_Contract_Database" },
      "blg-sign": { label: "Shane the Gamer: Xun and Viper join Bilibili Gaming for 2026 (updated 2026-08-25)", url: "https://www.shanethegamer.com/esports-news/xun-viper-join-bilibili-gaming-2026/" },
      "wf-2026": { label: "Wikipedia: 2026 League of Legends World Championship final", url: "https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship_final" }
    }
  };
