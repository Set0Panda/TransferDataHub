// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.peyz = {
    id: "peyz",
    handle: "Peyz",
    name: "Kim Su-hwan",
    nativeName: "김수환",
    born: "2005-12-05",
    nationality: "South Korea",
    role: "Bot",
    team: "T1",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "T1",
      endSeason: 2028,
      announced: "2025-11-19",
      status: "verified",
      note: "T1 announced the signing on 2025-11-19 without stating a length. The 2028 end date comes from press (and Leaguepedia, per The Loadout). Financial terms not disclosed. Leaguepedia lists the contract end as 2028-11-20.",
      sources: ["peyz-inven", "peyz-esn", "loadout-zeus", "lp-contract"]
    },

    prize: {
      status: "verified",
      total: 312218.29,
      tournaments: 22,
      source: "ee-years",
      byYear: [
        { year: 2021, usd: 672.00, events: 2 },
        { year: 2022, usd: 2313.02, events: 3 },
        { year: 2023, usd: 91186.00, events: 6 },
        { year: 2024, usd: 103301.47, events: 8 },
        { year: 2025, usd: 2745.80, events: 1 },
        { year: 2026, usd: 112000.00, events: 2 }
      ],
      top: [
        { date: "2026-11-14", event: "2026 World Championship", place: "3rd-4th", usd: 80000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "3rd-4th", usd: 35600.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "5th-6th", usd: 32000.00 },
        { date: "2023-04-09", event: "LCK Spring 2023", place: "1st", usd: 30296.00 },
        { date: "2023-08-20", event: "LCK Summer 2023", place: "1st", usd: 29840.00 },
        { date: "2024-04-14", event: "LCK Spring 2024", place: "1st", usd: 28972.83 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "5th-8th", usd: 20025.00 },
        { date: "2024-09-08", event: "LCK Summer 2024", place: "2nd", usd: 14400.00 },
        { date: "2024-07-07", event: "Esports World Cup 2024 (LoL)", place: "5th-8th", usd: 10000.00 },
        { date: "2024-05-19", event: "Mid-Season Invitational 2024", place: "1st", usd: 10000.00 }
      ]
    },

    honours: [
      { title: "Mid-Season Invitational", count: 1, years: "2024" },
      { title: "LCK champion", count: 3, years: "Spring 2023, Summer 2023, Spring 2024" }
    ],

    timeline: [
      { date: "2023-01", text: "Joins Gen.G" },
      { date: "2023-04", text: "LCK Spring 2023 champion" },
      { date: "2024-05", text: "Wins Mid-Season Invitational 2024" },
      { date: "2025-01", text: "Joins JD Gaming (LPL)" },
      { date: "2025-11", text: "Signs with T1 to replace Gumayusi" },
      { date: "2026-11", text: "Worlds 2026: semifinal finish (3rd-4th)" }
    ],

    model: {
      remainingSeasons: [2027, 2028]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: Peyz, results by year", url: "https://www.esportsearnings.com/players/97764-peyz-kim-su-hwan/results-by-year" },
      "peyz-inven": { label: "Inven Global: T1 signs former Gen.G AD carry Peyz", url: "https://www.invenglobal.com/articles/19914/t1-signs-former-geng-ad-carry-peyz-as-kerias-new-bot-lane-partner" },
      "peyz-esn": { label: "Esports News UK: T1 sign Peyz for 2026; contract extends to 2028", url: "https://esports-news.co.uk/?p=169169" },
      "loadout-zeus": { label: "The Loadout: Zeus set for T1 return (cites Leaguepedia end dates)", url: "https://theloadout.com/league-of-legends-zeus-set-for-t1-return-on-three" },
      "lp-peyz": { label: "Leaguepedia: Peyz (birth date)", url: "https://lol.fandom.com/wiki/Peyz" },
      "lp-contract": { label: "Leaguepedia: Peyz (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Peyz" }
    }
  };
