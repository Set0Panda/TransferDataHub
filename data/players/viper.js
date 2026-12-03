// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.viper = {
    id: "viper",
    handle: "Viper",
    name: "Park Do-hyeon",
    nativeName: "박도현",
    born: "2000-10-19",
    nationality: "South Korea",
    role: "Bot",
    team: "Bilibili Gaming",
    league: "LPL",
    asOf: "2026-12-03",

    contract: {
      team: "Bilibili Gaming",
      endSeason: 2026,
      announced: "2025-12-01",
      status: "reported",
      note: "Joined BLG from Hanwha Life Esports for 2026 (announced 2025-12-01). Sheep Esports and Leaguepedia both list his contract end as 2026-11-17, so the deal has expired. No renewal or departure announcement was found as of 2026-12-03. Financial terms not disclosed.",
      sources: ["blg-sign", "hotspawn-viper", "lp-contract"]
    },

    salary: {
      status: "reported",
      note: "No salary figure has been published.",
      offers: [
        { text: "His agency, Shadow Corporation, said he accepted lower conditions than in past years to join BLG. No amount was given.", status: "reported", source: "blg-sign" }
      ]
    },

    prize: {
      status: "verified",
      total: 771382.13,
      tournaments: 30,
      source: "ee-years",
      byYear: [
        { year: 2017, usd: 926.00, events: 1 },
        { year: 2018, usd: 16741.33, events: 3 },
        { year: 2019, usd: 44359.80, events: 6 },
        { year: 2020, usd: 3320.63, events: 3 },
        { year: 2021, usd: 157475.00, events: 3 },
        { year: 2022, usd: 32195.83, events: 2 },
        { year: 2023, usd: 6895.33, events: 2 },
        { year: 2024, usd: 57468.21, events: 4 },
        { year: 2025, usd: 142000.00, events: 3 },
        { year: 2026, usd: 310000.00, events: 3 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "1st", usd: 200000.00 },
        { date: "2021-11-06", event: "LoL 2021 World Championship", place: "1st", usd: 97900.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "2nd", usd: 60000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "5th-8th", usd: 60000.00 },
        { date: "2025-03-16", event: "First Stand Tournament 2025", place: "1st", usd: 60000.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "1st", usd: 50000.00 },
        { date: "2021-09-02", event: "LPL Summer 2021", place: "1st", usd: 44240.00 },
        { date: "2024-09-08", event: "LCK Summer 2024", place: "1st", usd: 28800.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "5th-8th", usd: 22000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "5th-8th", usd: 20025.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 2, years: "2021, 2026" },
      { title: "First Stand", count: 2, years: "2025, 2026" },
      { title: "LCK champion", count: 1, years: "Summer 2024" },
      { title: "LPL champion", count: 1, years: "Summer 2021" },
      { title: "KeSPA Cup", count: 1, years: "2018" }
    ],

    timeline: [
      { date: "2018-12", text: "Wins KeSPA Cup 2018 with Griffin" },
      { date: "2021-11", text: "Wins World Championship with EDward Gaming" },
      { date: "2024-09", text: "LCK Summer 2024 champion with Hanwha Life" },
      { date: "2025-03", text: "Wins First Stand 2025" },
      { date: "2025-12", text: "Returns to the LPL with Bilibili Gaming" },
      { date: "2026-11", text: "Second World Championship with Bilibili Gaming" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: Viper, results by year", url: "https://www.esportsearnings.com/players/44147-viper-park-do-hyeon/results-by-year" },
      "sheep-blg-extend": { label: "Sheep Esports: BLG parts ways with Elk, ON and Knight renewed (2025-11-29)", url: "https://www.sheepesports.com/en/articles/lol-blg-parts-ways-with-elk-on-and-knight-renewed/en" },
      "lp-contract": { label: "Leaguepedia: player infobox (contract end, Global Contract Database)", url: "https://lol.fandom.com/wiki/Global_Contract_Database" },
      "blg-sign": { label: "Shane the Gamer: Xun and Viper join Bilibili Gaming for 2026 (updated 2026-08-25)", url: "https://www.shanethegamer.com/esports-news/xun-viper-join-bilibili-gaming-2026/" },
      "wf-2026": { label: "Wikipedia: 2026 League of Legends World Championship final", url: "https://en.wikipedia.org/wiki/2026_League_of_Legends_World_Championship_final" },
      "hotspawn-viper": { label: "Hotspawn: Viper joins BiliBili Gaming for 2026", url: "https://www.hotspawn.com/league-of-legends/news/viper-joins-bilibili-gaming-for-2026" }
    }
  };
