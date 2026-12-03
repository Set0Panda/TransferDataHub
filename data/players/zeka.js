// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.zeka = {
    id: "zeka",
    handle: "Zeka",
    name: "Kim Geon-woo",
    nativeName: "김건우",
    born: "2002-11-28",
    nationality: "South Korea",
    role: "Mid",
    team: "Hanwha Life Esports",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Hanwha Life Esports",
      endSeason: 2027,
      status: "verified",
      note: "Sheep Esports lists his Hanwha Life contract as active to Nov 15, 2027 (seen via search snippet only). No signing announcement or length report was found. Financial terms not disclosed. Leaguepedia lists the contract end as 2027-11-15.",
      sources: ["sheep-zeka", "hotspawn-lck27", "lp-contract"]
    },

    prize: {
      status: "verified",
      total: 428038.87,
      tournaments: 14,
      source: "ee-years",
      byYear: [
        { year: 2022, usd: 81583.33, events: 1 },
        { year: 2023, usd: 8387.33, events: 3 },
        { year: 2024, usd: 61068.21, events: 5 },
        { year: 2025, usd: 142000.00, events: 3 },
        { year: 2026, usd: 135000.00, events: 2 }
      ],
      top: [
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "1st", usd: 100000.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "1st", usd: 81583.33 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "5th-8th", usd: 60000.00 },
        { date: "2025-03-16", event: "First Stand Tournament 2025", place: "1st", usd: 60000.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "9th-11th", usd: 35000.00 },
        { date: "2024-09-08", event: "LCK Summer 2024", place: "1st", usd: 28800.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "5th-8th", usd: 22000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "5th-8th", usd: 20025.00 },
        { date: "2024-04-14", event: "LCK Spring 2024", place: "3rd", usd: 7243.21 },
        { date: "2023-04-09", event: "LCK Spring 2023", place: "4th", usd: 3787.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2022" },
      { title: "Mid-Season Invitational", count: 1, years: "2026" },
      { title: "First Stand", count: 1, years: "2025" },
      { title: "LCK champion", count: 1, years: "Summer 2024 (prize-paying events only)" }
    ],

    timeline: [
      { date: "2022-11", text: "Wins World Championship with DRX" },
      { date: "2024-09", text: "LCK Summer 2024 champion" },
      { date: "2025-03", text: "Wins First Stand 2025" },
      { date: "2026-07", text: "Wins MSI 2026 with Hanwha Life" }
    ],

    model: {
      remainingSeasons: [2027]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Zeka, results by year", url: "https://www.esportsearnings.com/players/103768-zeka-kim-geon-woo/results-by-year" },
      "sheep-zeka": { label: "Sheep Esports: Zeka (Kim Geon-woo) player profile (contract end, via search snippet)", url: "https://www.sheepesports.com/en/lol/players/Zeka%20(Kim%20Geon-woo)" },
      "hotspawn-lck27": { label: "Hotspawn: LCK 2027 roster tracker", url: "https://www.hotspawn.com/league-of-legends/news/lck-2027-roster-tracker" },
      "lp-zeka": { label: "Liquipedia: Zeka (birth date, via search snippet)", url: "https://liquipedia.net/leagueoflegends/Zeka" },
      "lp-contract": { label: "Leaguepedia: Zeka (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Zeka_(Kim_Geon-woo)" }
    }
  };
