// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.zeus = {
    id: "zeus",
    handle: "Zeus",
    name: "Choi Woo-je",
    nativeName: "최우제",
    born: "2004-01-31",
    nationality: "South Korea",
    role: "Top",
    team: "T1",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "T1",
      endSeason: 2029,
      announced: "2026-11-25",
      status: "verified",
      note: "Returns to T1 from Hanwha Life for 2027 on a three-year deal. The Loadout (2026-11-19) called it unconfirmed; Hotspawn and LoLNow later cited a T1 announcement on 2026-11-25. Not re-checked against a T1 primary post. Financial terms not disclosed. Leaguepedia lists the contract end as 2029-11-19.",
      sources: ["loadout-zeus", "hotspawn-lck27", "wiki-zeus", "lp-zeus"]
    },

    prize: {
      status: "verified",
      total: 722261.89,
      tournaments: 21,
      source: "ee-years",
      byYear: [
        { year: 2021, usd: 2230.15, events: 1 },
        { year: 2022, usd: 124663.60, events: 4 },
        { year: 2023, usd: 124096.13, events: 6 },
        { year: 2024, usd: 194272.01, events: 5 },
        { year: 2025, usd: 142000.00, events: 3 },
        { year: 2026, usd: 135000.00, events: 2 }
      ],
      top: [
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "1st", usd: 100000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "1st", usd: 89000.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "1st", usd: 89000.00 },
        { date: "2024-07-07", event: "Esports World Cup 2024 (LoL)", place: "1st", usd: 80000.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "2nd", usd: 66750.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "5th-8th", usd: 60000.00 },
        { date: "2025-03-16", event: "First Stand Tournament 2025", place: "1st", usd: 60000.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "9th-11th", usd: 35000.00 },
        { date: "2022-04-02", event: "LCK Spring 2022", place: "1st", usd: 32913.60 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "5th-8th", usd: 22000.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 2, years: "2023, 2024" },
      { title: "Mid-Season Invitational", count: 1, years: "2026" },
      { title: "First Stand", count: 1, years: "2025" },
      { title: "Esports World Cup", count: 1, years: "2024" },
      { title: "Asian Games gold", count: 2, years: "2022 Games (held 2023), 2026" }
    ],

    timeline: [
      { date: "2022-04", text: "LCK Spring 2022 champion with T1" },
      { date: "2023-11", text: "First World Championship" },
      { date: "2024-11", text: "Leaves T1 for Hanwha Life Esports" },
      { date: "2026-07", text: "Wins MSI 2026 with Hanwha Life" },
      { date: "2026-11", text: "Worlds 2026: 9th-11th" },
      { date: "2026-11", text: "Returns to T1 for 2027" }
    ],

    model: {
      remainingSeasons: [2027, 2028, 2029]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Zeus, results by year", url: "https://www.esportsearnings.com/players/91660-zeus-choi-woo-je/results-by-year" },
      "loadout-zeus": { label: "The Loadout: Zeus set for T1 return on three-year deal", url: "https://theloadout.com/league-of-legends-zeus-set-for-t1-return-on-three" },
      "hotspawn-lck27": { label: "Hotspawn: LCK 2027 roster tracker", url: "https://www.hotspawn.com/league-of-legends/news/lck-2027-roster-tracker" },
      "wiki-zeus": { label: "Wikipedia: Zeus (gamer)", url: "https://en.wikipedia.org/wiki/Zeus_(gamer)" },
      "lp-zeus": { label: "Leaguepedia: Zeus (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Zeus" }
    }
  };
