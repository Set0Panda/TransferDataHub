// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.ruler = {
    id: "ruler",
    handle: "Ruler",
    name: "Park Jae-hyuk",
    nativeName: "박재혁",
    born: "1998-12-29",
    nationality: "South Korea",
    role: "Bot",
    team: "Gen.G",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Gen.G",
      endSeason: 2027,
      announced: "2024-11-20",
      status: "verified",
      note: "Wikipedia and esports.gg report a three-year deal on his return to Gen.G (announced 2024-11-20), i.e. 2025-2027. Not re-checked against a Gen.G primary post. Financial terms not disclosed. Leaguepedia lists the contract end as 2027-11-15.",
      sources: ["esportsgg-genG", "wiki-ruler", "lp-ruler"]
    },

    prize: {
      status: "verified",
      total: 1300773.29,
      tournaments: 40,
      source: "ee-years",
      byYear: [
        { year: 2016, usd: 140491.20, events: 5 },
        { year: 2017, usd: 318301.74, events: 5 },
        { year: 2018, usd: 20356.42, events: 5 },
        { year: 2019, usd: 2420.83, events: 2 },
        { year: 2020, usd: 45387.45, events: 6 },
        { year: 2021, usd: 47803.32, events: 3 },
        { year: 2022, usd: 79314.00, events: 3 },
        { year: 2023, usd: 150183.33, events: 5 },
        { year: 2024, usd: 11515.00, events: 1 },
        { year: 2025, usd: 300000.00, events: 3 },
        { year: 2026, usd: 185000.00, events: 2 }
      ],
      top: [
        { date: "2017-11-04", event: "LoL 2017 World Championship", place: "1st", usd: 309185.67 },
        { date: "2026-11-14", event: "2026 World Championship", place: "2nd", usd: 160000.00 },
        { date: "2016-10-29", event: "LoL 2016 World Championship", place: "2nd", usd: 126750.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "1st", usd: 120000.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "1st", usd: 100000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2023-04-15", event: "LPL Spring 2023", place: "1st", usd: 58240.00 },
        { date: "2023-08-05", event: "LPL Summer 2023", place: "1st", usd: 46343.33 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "3rd-4th", usd: 35600.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2017" },
      { title: "Mid-Season Invitational", count: 2, years: "2023, 2025" },
      { title: "Esports World Cup", count: 1, years: "2025" },
      { title: "LCK champion", count: 3, years: "Summer 2022, 2025, 2026" },
      { title: "LPL champion", count: 2, years: "Spring 2023, Summer 2023" },
      { title: "Asian Games gold", count: 1, years: "2022 Games (held 2023)" }
    ],

    timeline: [
      { date: "2016-01", text: "Joins Samsung Galaxy; reaches Worlds 2016 final" },
      { date: "2017-11", text: "Wins World Championship with Samsung Galaxy" },
      { date: "2019-09", text: "Re-signs with Gen.G on a three-year deal" },
      { date: "2023-01", text: "Joins JD Gaming (LPL)" },
      { date: "2024-11", text: "Returns to Gen.G on a three-year deal" },
      { date: "2025-07", text: "Wins MSI 2025 and Esports World Cup 2025" },
      { date: "2026-11", text: "Worlds 2026: runner-up (2nd) with Gen.G" }
    ],

    model: {
      remainingSeasons: [2027]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Ruler, results by year", url: "https://www.esportsearnings.com/players/28954-ruler-park-jae-hyuk/results-by-year" },
      "esportsgg-genG": { label: "esports.gg: Chovy and Ruler sign three-year contract with Gen.G", url: "https://esports.gg/news/league-of-legends/chovy-and-ruler-sign-three-year-contract-with-gen-g/" },
      "wiki-ruler": { label: "Wikipedia: Ruler (gamer)", url: "https://en.wikipedia.org/wiki/Ruler_(gamer)" },
      "lp-ruler": { label: "Leaguepedia: Ruler (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Ruler" }
    }
  };
