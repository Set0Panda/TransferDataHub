// One file per player. Schema reference: this file (Faker) is the canonical example.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.faker = {
    id: "faker",
    handle: "Faker",
    name: "Lee Sang-hyeok",
    nativeName: "이상혁",
    born: "1996-05-07",
    nationality: "South Korea",
    role: "Mid",
    team: "T1",
    league: "LCK",
    asOf: "2026-12-03",

    contract: {
      team: "T1",
      endSeason: 2029,
      announced: "2025-07-27",
      status: "verified",
      note: "Four-year extension announced July 2025, through the 2029 season. Financial terms not disclosed.",
      sources: ["sheep-extension", "gt-extension"]
    },

    ownership: {
      entity: "T1 Entertainment & Sports",
      since: "2020-02",
      stakePct: 6,
      stakeNote: "Reported between 5.66% and ~6%. Neither T1 nor Faker has confirmed the figure.",
      status: "reported",
      sources: ["engadget-owner", "bi-owner"]
    },

    salary: {
      status: "reported",
      pressLow: 5000000,
      pressHigh: 8000000,
      note: "T1 has never published Faker's salary. Press estimates run from about $5M to $8M a year and none cite a primary source.",
      offers: [
        { text: "Reportedly turned down a ~$10M salary offer in 2020 to stay with T1 as part-owner.", status: "reported", source: "bi-owner" },
        { text: "Reportedly declined a ~$20M-a-year offer from an unnamed Chinese team.", status: "reported", source: "gt-extension" }
      ]
    },

    prize: {
      status: "verified",
      total: 2234084.56,
      tournaments: 77,
      source: "ee-years",
      byYear: [
        { year: 2013, usd: 229659.02, events: 6 },
        { year: 2014, usd: 42915.87,  events: 9 },
        { year: 2015, usd: 207158.85, events: 11 },
        { year: 2016, usd: 418365.33, events: 6 },
        { year: 2017, usd: 271894.37, events: 7 },
        { year: 2018, usd: 6213.80,   events: 5 },
        { year: 2019, usd: 78313.08,  events: 5 },
        { year: 2020, usd: 18375.64,  events: 4 },
        { year: 2021, usd: 50156.86,  events: 3 },
        { year: 2022, usd: 124663.60, events: 4 },
        { year: 2023, usd: 124096.13, events: 6 },
        { year: 2024, usd: 244272.01, events: 6 },
        { year: 2025, usd: 306000.00, events: 3 },
        { year: 2026, usd: 112000.00, events: 2 }
      ],
      top: [
        { date: "2016-10-29", event: "LoL 2016 World Championship", place: "1st", usd: 338000.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "1st", usd: 200000.00 },
        { date: "2013-10-04", event: "LoL Season 3 World Championship", place: "1st", usd: 200000.00 },
        { date: "2015-10-31", event: "LoL 2015 World Championship", place: "1st", usd: 166666.67 },
        { date: "2017-05-21", event: "Mid-Season Invitational 2017", place: "1st", usd: 135200.00 },
        { date: "2017-11-04", event: "LoL 2017 World Championship", place: "2nd", usd: 111306.83 },
        { date: "2023-11-19", event: "LoL 2023 World Championship", place: "1st", usd: 89000.00 },
        { date: "2024-11-02", event: "LoL 2024 World Championship", place: "1st", usd: 89000.00 },
        { date: "2026-11-14", event: "LoL 2026 World Championship", place: "3rd–4th", usd: 80000.00 },
        { date: "2024-07-07", event: "Esports World Cup 2024 (LoL)", place: "1st", usd: 80000.00 }
      ]
    },

    honours: [
      { title: "World Championship", count: 6, years: "2013, 2015, 2016, 2023, 2024, 2025" },
      { title: "Mid-Season Invitational", count: 2, years: "2016, 2017" },
      { title: "Asian Games gold", count: 1, years: "2022 Games (held 2023)" },
      { title: "Esports World Cup", count: 1, years: "2024" }
    ],

    timeline: [
      { date: "2013-02", text: "Joins SK Telecom T1 K as starting mid laner" },
      { date: "2013-10", text: "Wins first World Championship at 17" },
      { date: "2014-11", text: "SKT T1 K and S merge into a single SK Telecom T1 roster" },
      { date: "2016-10", text: "Third Worlds title; largest single prize of his career ($338K)" },
      { date: "2019-10", text: "Team rebrands to T1 under T1 Entertainment & Sports" },
      { date: "2020-02", text: "Re-signs and becomes a part-owner of T1" },
      { date: "2023-11", text: "Fourth Worlds title, seven years after the third" },
      { date: "2025-07", text: "Extends with T1 through the 2029 season" },
      { date: "2025-11", text: "Sixth Worlds title; T1 complete the first Worlds three-peat" },
      { date: "2026-11", text: "Worlds 2026: semifinal finish (3rd–4th)" }
    ],

    // Defaults for the on-page model. Users can move the sliders.
    model: {
      salaryDefault: 6500000,   // midpoint of reported $5M–$8M
      valuationDefault: 200000000,
      remainingSeasons: [2027, 2028, 2029]
    },

    sources: {
      "ee-years":       { label: "Esports Earnings: Faker, results by year", url: "https://www.esportsearnings.com/players/3832-faker-lee-sang-hyeok/results-by-year" },
      "sheep-extension":{ label: "Sheep Esports: Faker extends with T1 until 2029", url: "https://www.sheepesports.com/articles/lol-faker-extends-with-t1-until-2029/en" },
      "gt-extension":   { label: "Game-Tournaments: Faker extension report", url: "https://game-tournaments.com/en/lol/news/70686" },
      "engadget-owner": { label: "Engadget: Faker becomes part-owner of T1 (2020)", url: "https://www.engadget.com/2020/02/17/faker-t1-league-esports/" },
      "bi-owner":       { label: "Business Insider: why Faker turned down a $10M salary", url: "https://businessinsider.in/entertainment/news/why-esports-biggest-star-turned-down-a-10-million-salary-to-become-part-owner-of-his-own-team/amp_articleshow/74217398.cms" },
      "worlds-2025":    { label: "Inven Global: T1 win third straight Worlds (2025)", url: "https://www.invenglobal.com/lol/articles/19880/t1-makes-esports-history-with-third-straight-lol-worlds-championship-win" }
    }
  };

