// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.kiin = {
    id: "kiin",
    handle: "Kiin",
    name: "Kim Gi-in",
    nativeName: "김기인",
    born: "1999-05-28",
    nationality: "South Korea",
    role: "Top",
    team: "Hanwha Life Esports",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Gen.G",
      endSeason: 2026,
      announced: "2026-11-16",
      status: "verified",
      note: "Gen.G announced on 2026-11-16 that his contract had expired. Press (Kookmin Ilbo via Strafe, 2026-11-18) reported a one-year deal with Hanwha Life Esports for 2027; LoLNow and Wikipedia-based trackers cite an HLE welcome post on 2026-11-26. HLE contract length is not officially disclosed. Leaguepedia now lists him with Hanwha Life (no contract end shown).",
      sources: ["strafe-geng-farewell", "strafe-kiin-canyon-hle", "hotspawn-lck27", "lp-kiin"]
    },

    prize: {
      status: "verified",
      total: 699548.95,
      tournaments: 33,
      source: "ee-years",
      byYear: [
        { year: 2017, usd: 2191.04, events: 2 },
        { year: 2018, usd: 57465.47, events: 6 },
        { year: 2019, usd: 3317.72, events: 2 },
        { year: 2020, usd: 7595.04, events: 3 },
        { year: 2021, usd: 394.74, events: 1 },
        { year: 2022, usd: 4114.20, events: 1 },
        { year: 2023, usd: 32821.00, events: 4 },
        { year: 2024, usd: 106649.74, events: 9 },
        { year: 2025, usd: 300000.00, events: 3 },
        { year: 2026, usd: 185000.00, events: 2 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "2nd", usd: 160000.00 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "1st", usd: 120000.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "1st", usd: 100000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2018-11-03", event: "LoL 2018 World Championship", place: "5th-8th", usd: 43000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2024-04-14", event: "LCK Spring 2024", place: "1st", usd: 28972.83 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "3rd-4th", usd: 25000.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "5th-8th", usd: 20025.00 },
        { date: "2024-09-08", event: "LCK Summer 2024", place: "2nd", usd: 14400.00 }
      ]
    },

    honours: [
      { title: "Mid-Season Invitational", count: 2, years: "2024, 2025" },
      { title: "Esports World Cup", count: 1, years: "2025" },
      { title: "LCK champion", count: 1, years: "Spring 2024 (prize-paying events only)" },
      { title: "KeSPA Cup", count: 1, years: "2019" }
    ],

    timeline: [
      { date: "2020-01", text: "Wins KeSPA Cup 2019" },
      { date: "2024-04", text: "LCK Spring 2024 champion with Gen.G" },
      { date: "2024-05", text: "Wins Mid-Season Invitational 2024" },
      { date: "2025-07", text: "Wins MSI 2025 and Esports World Cup 2025" },
      { date: "2026-11", text: "Worlds 2026: runner-up (2nd) with Gen.G" },
      { date: "2026-11", text: "Gen.G contract expires; reported to join Hanwha Life Esports" }
    ],

    model: {
      remainingSeasons: []
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Kiin, results by year", url: "https://www.esportsearnings.com/players/41153-kiin-kim-gi-in/results-by-year" },
      "strafe-geng-farewell": { label: "Strafe: Gen.G bids farewell to Kiin and Canyon as contracts expire", url: "https://www.strafe.com/news/read/geng-bids-farewell-to-kiin-and-canyon-as-contracts-expire/" },
      "strafe-kiin-canyon-hle": { label: "Strafe: Kiin and Canyon reportedly sign with Hanwha Life for 2027", url: "https://www.strafe.com/news/read/kiin-and-canyon-reportedly-sign-with-hanwha-life-for-the-2027-lck-season" },
      "hotspawn-lck27": { label: "Hotspawn: LCK 2027 roster tracker", url: "https://www.hotspawn.com/league-of-legends/news/lck-2027-roster-tracker" },
      "lp-birth": { label: "Liquipedia: Kiin (birth date, via search snippet)", url: "https://liquipedia.net/leagueoflegends/Kiin" },
      "lp-kiin": { label: "Leaguepedia: Kiin (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Kiin" }
    }
  };
