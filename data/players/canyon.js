// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.canyon = {
    id: "canyon",
    handle: "Canyon",
    name: "Kim Geon-bu",
    nativeName: "김건부",
    born: "2001-06-18",
    nationality: "South Korea",
    role: "Jungle",
    team: "Hanwha Life Esports",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Gen.G",
      endSeason: 2026,
      announced: "2026-11-16",
      status: "verified",
      note: "Gen.G announced on 2026-11-16 that his contract had expired (he had re-signed for 2026 a day after expiry in 2025). Press reported a one-year deal with a player option for 2028 at Hanwha Life Esports; LoLNow-based trackers cite an HLE welcome post on 2026-11-24. HLE contract length is not officially disclosed. Leaguepedia now lists him with Hanwha Life (no contract end shown).",
      sources: ["strafe-geng-farewell", "strafe-kiin-canyon-hle", "inven-canyon-2025", "lp-canyon"]
    },

    prize: {
      status: "verified",
      total: 957839.49,
      tournaments: 35,
      source: "ee-years",
      byYear: [
        { year: 2018, usd: 1226.86, events: 1 },
        { year: 2019, usd: 30425.24, events: 5 },
        { year: 2020, usd: 142709.62, events: 6 },
        { year: 2021, usd: 148563.16, events: 5 },
        { year: 2022, usd: 30931.97, events: 3 },
        { year: 2023, usd: 15954.50, events: 2 },
        { year: 2024, usd: 103028.14, events: 8 },
        { year: 2025, usd: 300000.00, events: 3 },
        { year: 2026, usd: 185000.00, events: 2 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "2nd", usd: 160000.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "1st", usd: 120000.00 },
        { date: "2020-10-31", event: "LoL 2020 World Championship", place: "1st", usd: 112500.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "1st", usd: 100000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2021-11-06", event: "LoL 2021 World Championship", place: "2nd", usd: 66750.00 },
        { date: "2021-04-10", event: "LCK Spring 2021", place: "1st", usd: 35682.40 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2024-04-14", event: "LCK Spring 2024", place: "1st", usd: 28972.83 },
        { date: "2021-08-28", event: "LCK Summer 2021", place: "1st", usd: 28762.33 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2020" },
      { title: "Mid-Season Invitational", count: 2, years: "2024, 2025" },
      { title: "Esports World Cup", count: 1, years: "2025" },
      { title: "LCK champion", count: 4, years: "Summer 2020, Spring 2021, Summer 2021, Spring 2024 (prize-paying events only)" },
      { title: "KeSPA Cup", count: 1, years: "2020" }
    ],

    timeline: [
      { date: "2019-07", text: "Wins Rift Rivals 2019 (LCK vs LPL vs LMS/VCS)" },
      { date: "2020-10", text: "Wins World Championship with DAMWON Gaming" },
      { date: "2024-05", text: "Wins Mid-Season Invitational 2024 with Gen.G" },
      { date: "2025-07", text: "Wins MSI 2025 and Esports World Cup 2025" },
      { date: "2025-11", text: "Re-signs with Gen.G for 2026" },
      { date: "2026-11", text: "Worlds 2026: runner-up (2nd) with Gen.G" },
      { date: "2026-11", text: "Gen.G contract expires; reported to join Hanwha Life Esports" }
    ],

    model: {
      remainingSeasons: []
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Canyon, results by year", url: "https://www.esportsearnings.com/players/59915-canyon-kim-geon-bu/results-by-year" },
      "strafe-geng-farewell": { label: "Strafe: Gen.G bids farewell to Kiin and Canyon as contracts expire", url: "https://www.strafe.com/news/read/geng-bids-farewell-to-kiin-and-canyon-as-contracts-expire/" },
      "strafe-kiin-canyon-hle": { label: "Strafe: Kiin and Canyon reportedly sign with Hanwha Life for 2027", url: "https://www.strafe.com/news/read/kiin-and-canyon-reportedly-sign-with-hanwha-life-for-the-2027-lck-season" },
      "inven-canyon-2025": { label: "Inven Global: Canyon re-signs with Gen.G (2025-11-18)", url: "https://www.invenglobal.com/articles/19909/canyon-re-signs-with-geng-commits-to-2026-worlds-championship-push" },
      "sheep-who-canyon": { label: "Sheep Esports: Who is Canyon (birth date, via search snippet)", url: "https://www.sheepesports.com/en/articles/who-is-canyon/en" },
      "lp-canyon": { label: "Leaguepedia: Canyon (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Canyon" }
    }
  };
