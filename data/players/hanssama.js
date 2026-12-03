// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.hanssama = {
    id: "hanssama",
    handle: "Hans Sama",
    name: "Steven Liv",
    born: "1999",
    nationality: "France",
    role: "Bot",
    team: "G2 Esports",
    league: "LEC",
    jurisdiction: "EU",
    asOf: "2026-12-03",

    contract: {
      team: "G2 Esports",
      endSeason: 2028,
      announced: "2026-06",
      status: "verified",
      note: "CryptoBriefing (2026-06-12) reported that G2 confirmed an extension through the 2028 season; his previous deal expired Nov 2026 per the LoL Global Contract Database. No G2 primary post was read. Strafe's LEC 2027 tracker lists him as staying. Financial terms not disclosed. Leaguepedia lists the contract end as 2028-11-20.",
      sources: ["crypto-hans", "strafe-lec27", "lp-hanssama"]
    },

    prize: {
      status: "verified",
      total: 500245.54,
      tournaments: 45,
      source: "ee-years",
      byYear: [
        { year: 2015, usd: 5867.15, events: 5 },
        { year: 2016, usd: 9133.95, events: 6 },
        { year: 2017, usd: 55873.77, events: 3 },
        { year: 2018, usd: 3894.90, events: 1 },
        { year: 2019, usd: 557.50, events: 1 },
        { year: 2020, usd: 16555.00, events: 3 },
        { year: 2021, usd: 30083.38, events: 3 },
        { year: 2022, usd: 28750.00, events: 3 },
        { year: 2023, usd: 50944.74, events: 6 },
        { year: 2024, usd: 80396.00, events: 7 },
        { year: 2025, usd: 123189.15, events: 4 },
        { year: 2026, usd: 95000.00, events: 3 }
      ],
      top: [
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "5th-8th", usd: 60000.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "4th", usd: 40000.00 },
        { date: "2017-11-04", event: "LoL 2017 World Championship", place: "5th-8th", usd: 39575.80 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "4th", usd: 32000.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "2nd", usd: 30000.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "7th-8th", usd: 26000.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "12th-14th", usd: 25000.00 },
        { date: "2024-07-07", event: "Esports World Cup 2024 (LoL)", place: "3rd-4th", usd: 20000.00 },
        { date: "2022-01-30", event: "LCS 2022 Lock In", place: "1st", usd: 18750.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "9th-11th", usd: 15575.00 }
      ]
    },

    honours: [
      { title: "LEC champion", count: 11, years: "Winter 2023 to Summer 2026, per Wikipedia" },
      { title: "LCS Lock-In", count: 1, years: "2022" }
    ],

    timeline: [
      { date: "2016-06", text: "Joins Misfits at age 16" },
      { date: "2020-01", text: "Joins Rogue" },
      { date: "2022-01", text: "Wins LCS Lock-In 2022 with Team Liquid" },
      { date: "2022-12", text: "Joins G2 Esports" },
      { date: "2023-02", text: "First LEC title with G2" },
      { date: "2026-06", text: "Extends with G2 through 2028" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: Hans Sama, results by year", url: "https://www.esportsearnings.com/players/24312-hans-sama-steven-liv/results-by-year" },
      "crypto-hans": { label: "CryptoBriefing: G2 Esports Hans Sama contract through 2028", url: "https://cryptobriefing.com/g2-esports-hans-sama-contract-2028/" },
      "strafe-lec27": { label: "Strafe: LEC 2027 transfer market tracker", url: "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/" },
      "wiki-hans": { label: "Wikipedia: Hans Sama", url: "https://en.wikipedia.org/wiki/Hans_Sama" },
      "lp-hanssama": { label: "Leaguepedia: Hans Sama (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Hans_Sama" }
    }
  };
