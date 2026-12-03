// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.chovy = {
    id: "chovy",
    handle: "Chovy",
    name: "Jeong Ji-hoon",
    nativeName: "정지훈",
    born: "2001-03-03",
    nationality: "South Korea",
    role: "Mid",
    team: "Gen.G",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Gen.G",
      endSeason: 2027,
      announced: "2024-11",
      status: "verified",
      note: "Re-signed with Gen.G after Worlds 2024; esports.gg reported Chovy and Ruler signed until 2027. Not re-checked against a Gen.G primary post. Financial terms not disclosed. Leaguepedia lists the contract end as 2027-11-15.",
      sources: ["esportsgg-genG", "wiki-chovy", "lp-chovy"]
    },

    prize: {
      status: "verified",
      total: 900484.67,
      tournaments: 42,
      source: "ee-years",
      byYear: [
        { year: 2018, usd: 16741.33, events: 3 },
        { year: 2019, usd: 47172.70, events: 6 },
        { year: 2020, usd: 44119.08, events: 5 },
        { year: 2021, usd: 27548.18, events: 3 },
        { year: 2022, usd: 79314.00, events: 3 },
        { year: 2023, usd: 88891.00, events: 6 },
        { year: 2024, usd: 111698.38, events: 11 },
        { year: 2025, usd: 300000.00, events: 3 },
        { year: 2026, usd: 185000.00, events: 2 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "2nd", usd: 160000.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "1st", usd: 120000.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "1st", usd: 100000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2023-04-09", event: "LCK Spring 2023", place: "1st", usd: 30296.00 },
        { date: "2022-08-28", event: "LCK Summer 2022", place: "1st", usd: 30000.00 },
        { date: "2023-08-20", event: "LCK Summer 2023", place: "1st", usd: 29840.00 },
        { date: "2024-04-14", event: "LCK Spring 2024", place: "1st", usd: 28972.83 }
      ]
    },

    honours: [
      { title: "Mid-Season Invitational", count: 2, years: "2024, 2025" },
      { title: "Esports World Cup", count: 1, years: "2025" },
      { title: "LCK champion", count: 6, years: "Summer 2022, Spring 2023, Summer 2023, Spring 2024, 2025, 2026" },
      { title: "Asian Games gold", count: 1, years: "2022 Games (held 2023)" }
    ],

    timeline: [
      { date: "2018-12", text: "Wins KeSPA Cup 2018 with Griffin" },
      { date: "2021-01", text: "Joins Hanwha Life Esports" },
      { date: "2022-01", text: "Joins Gen.G" },
      { date: "2024-05", text: "Wins Mid-Season Invitational 2024" },
      { date: "2025-07", text: "Wins MSI 2025 and Esports World Cup 2025" },
      { date: "2026-11", text: "Worlds 2026: runner-up (2nd) with Gen.G" }
    ],

    model: {
      remainingSeasons: [2027]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Chovy, results by year", url: "https://www.esportsearnings.com/players/51473-chovy-jeong-ji-hoon/results-by-year" },
      "esportsgg-genG": { label: "esports.gg: Chovy and Ruler sign three-year contract with Gen.G", url: "https://esports.gg/news/league-of-legends/chovy-and-ruler-sign-three-year-contract-with-gen-g/" },
      "wiki-chovy": { label: "Wikipedia: Chovy (gamer)", url: "https://en.wikipedia.org/wiki/Chovy_(gamer)" },
      "lp-chovy": { label: "Leaguepedia: Chovy (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Chovy" }
    }
  };
