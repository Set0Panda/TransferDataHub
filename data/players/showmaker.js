// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.
// No ownership or salary block: nothing credible has been published (see README.md).

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.showmaker = {
    id: "showmaker",
    handle: "ShowMaker",
    name: "Heo Su",
    nativeName: "허수",
    born: "2000",   // full date only in a search snippet; year kept until a primary source confirms it
    nationality: "South Korea",
    role: "Mid",
    team: "Dplus KIA",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "Dplus KIA",
      endSeason: 2027,
      announced: "2026-11-19",
      status: "verified",
      note: "Dplus KIA announced on 2026-11-19 that it re-signed him for the 2027 LCK season. The length was not stated, so 2027 is the minimum documented. His previous three-year deal (announced late 2023) was due to expire around Nov 2026.",
      sources: ["inven-showmaker-2026", "strafe-dk-resign"]
    },

    prize: {
      status: "verified",
      total: 460600.01,
      tournaments: 29,
      source: "ee-years",
      byYear: [
        { year: 2018, usd: 1226.86, events: 1 },
        { year: 2019, usd: 27922.34, events: 5 },
        { year: 2020, usd: 148182.23, events: 8 },
        { year: 2021, usd: 152877.51, events: 6 },
        { year: 2022, usd: 30931.97, events: 3 },
        { year: 2023, usd: 14462.50, events: 1 },
        { year: 2024, usd: 24996.60, events: 4 },
        { year: 2026, usd: 60000.00, events: 1 }
      ],
      top: [
        { date: "2020-10-31", event: "LoL 2020 World Championship", place: "1st", usd: 112500.00 },
        { date: "2021-11-06", event: "LoL 2021 World Championship", place: "2nd", usd: 66750.00 },
        { date: "2026-11-14", event: "2026 World Championship", place: "5th-8th", usd: 60000.00 },
        { date: "2021-04-10", event: "LCK Spring 2021", place: "1st", usd: 35682.40 },
        { date: "2021-08-28", event: "LCK Summer 2021", place: "1st", usd: 28762.33 },
        { date: "2022-11-05", event: "LoL 2022 World Championship", place: "5th-8th", usd: 20025.00 },
        { date: "2019-11-10", event: "LoL 2019 World Championship", place: "5th-8th", usd: 17800.00 },
        { date: "2020-09-05", event: "LCK Summer 2020", place: "1st", usd: 16838.81 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "9th-11th", usd: 15575.00 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "9th-11th", usd: 14462.50 }
      ]
    },

    honours: [
      { title: "World Championship", count: 1, years: "2020" },
      { title: "LCK champion", count: 3, years: "Summer 2020, Spring 2021, Summer 2021 (prize-paying events only)" },
      { title: "KeSPA Cup", count: 1, years: "2020" }
    ],

    timeline: [
      { date: "2020-10", text: "Wins World Championship with DAMWON Gaming" },
      { date: "2021-04", text: "LCK Spring 2021 champion" },
      { date: "2021-08", text: "LCK Summer 2021 champion" },
      { date: "2023-12", text: "Re-signs with Dplus KIA on a three-year deal" },
      { date: "2026-11", text: "Re-signs with Dplus KIA for 2027" }
    ],

    model: {
      remainingSeasons: [2027]
    },

    sources: {
      "ee-years": { label: "Esports Earnings: ShowMaker, results by year", url: "https://www.esportsearnings.com/players/59916-showmaker-heo-su/results-by-year" },
      "inven-showmaker-2026": { label: "Inven Global: ShowMaker, Smash and head coach stay with DK (2026-11-19)", url: "https://www.invenglobal.com/articles/28847/showmaker-smash-and-head-coach-kim-dae-ho-stay-with-dk" },
      "strafe-dk-resign": { label: "Strafe: Dplus KIA re-signs ShowMaker, Smash and cvMax for 2027", url: "https://strafe.com/news/read/dplus-kia-re-signs-showmaker-smash-and-cvmax-for-2027" },
      "inven-showmaker-2023": { label: "Inven Global: DK re-signs ShowMaker on a three-year deal (2023)", url: "https://www.invenglobal.com/articles/18667/dk-re-signs-showmaker-on-a-three-year-deal-announces-full-roster-for-2024" },
      "escharts-showmaker": { label: "Escharts: ShowMaker (birth year, via search snippet)", url: "https://escharts.com/players/showmaker" }
    }
  };
