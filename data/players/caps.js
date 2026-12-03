// One file per player. Schema reference: faker.js. Researched 2026-12-03.
// Status values: verified | reported | estimate. Every claim should point at a key in sources.

window.TDH_PLAYERS = window.TDH_PLAYERS || {};
window.TDH_PLAYERS.caps = {
    id: "caps",
    handle: "Caps",
    name: "Rasmus Borregaard Winther",
    born: "1999",
    nationality: "Denmark",
    role: "Mid",
    team: "G2 Esports",
    league: "LEC",
    jurisdiction: "EU",
    asOf: "2026-12-03",

    contract: {
      team: "G2 Esports",
      endSeason: 2027,
      announced: "2025-04-11",
      status: "verified",
      note: "G2 announced on X on 2025-04-11 that his contract was renewed until the end of 2027. Financial terms not disclosed. Strafe's LEC 2027 tracker (updated 2026-12-01) lists him as staying at G2. Leaguepedia lists the contract end as 2027-11-15.",
      sources: ["sheep-caps", "vsgg-caps", "strafe-lec27", "lp-caps"]
    },

    salary: {
      status: "reported",
      note: "No figure has been published. Both statements below were made to the press in April 2025.",
      offers: [
        { text: "G2 CEO Alban Dechelotte told French outlet L Equipe that Caps accepted a reduced salary to stay.", status: "reported", source: "sheep-caps" },
        { text: "G2 general manager Romain Bigeard said he probably remains the highest-paid player in the LEC.", status: "reported", source: "sheep-caps" }
      ]
    },

    prize: {
      status: "verified",
      total: 922619.84,
      tournaments: 54,
      source: "ee-years",
      byYear: [
        { year: 2014, usd: 38.00, events: 1 },
        { year: 2015, usd: 1408.42, events: 8 },
        { year: 2016, usd: 6529.92, events: 2 },
        { year: 2017, usd: 53174.56, events: 4 },
        { year: 2018, usd: 203296.88, events: 5 },
        { year: 2019, usd: 176991.27, events: 5 },
        { year: 2020, usd: 76820.00, events: 3 },
        { year: 2021, usd: 11845.52, events: 2 },
        { year: 2022, usd: 42985.38, events: 4 },
        { year: 2023, usd: 50944.74, events: 6 },
        { year: 2024, usd: 80396.00, events: 7 },
        { year: 2025, usd: 123189.15, events: 4 },
        { year: 2026, usd: 95000.00, events: 3 }
      ],
      top: [
        { date: "2018-11-03", event: "LoL 2018 World Championship", place: "2nd", usd: 145125.00 },
        { date: "2019-05-19", event: "Mid-Season Invitational 2019", place: "1st", usd: 80000.00 },
        { date: "2019-11-10", event: "LoL 2019 World Championship", place: "2nd", usd: 60075.00 },
        { date: "2025-11-09", event: "LoL 2025 World Championship", place: "5th-8th", usd: 60000.00 },
        { date: "2020-10-31", event: "LoL 2020 World Championship", place: "3rd-4th", usd: 40500.00 },
        { date: "2026-07-12", event: "2026 Mid-Season Invitational", place: "4th", usd: 40000.00 },
        { date: "2017-11-04", event: "LoL 2017 World Championship", place: "5th-8th", usd: 39575.80 },
        { date: "2025-07-20", event: "Esports World Cup 2025 [LOL]", place: "4th", usd: 32000.00 },
        { date: "2026-03-22", event: "2026 First Stand Tournament", place: "2nd", usd: 30000.00 },
        { date: "2025-07-12", event: "Mid-Season Invitational 2025", place: "7th-8th", usd: 26000.00 }
      ]
    },

    honours: [
      { title: "Mid-Season Invitational", count: 1, years: "2019 (Finals MVP)" },
      { title: "LEC champion", count: 18, years: "Spring 2018 to Summer 2026, per Wikipedia" },
      { title: "Rift Rivals", count: 2, years: "2018, 2019" }
    ],

    timeline: [
      { date: "2016-08", text: "TCL Summer 2016 champion" },
      { date: "2019-05", text: "Wins Mid-Season Invitational 2019" },
      { date: "2021-12", text: "Extends with G2 through 2025" },
      { date: "2025-04", text: "Extends with G2 through 2027" }
    ],

    sources: {
      "ee-years": { label: "Esports Earnings: Caps, results by year", url: "https://www.esportsearnings.com/players/12466-caps-rasmus-borregaard-winther/results-by-year" },
      "sheep-caps": { label: "Sheep Esports: Inside Caps contract extension (2025-04-16)", url: "https://www.sheepesports.com/articles/inside-caps-contract-extension-why-he-took-less-to-stay-with-g2/en" },
      "vsgg-caps": { label: "VSGG: Caps renews contract with G2 Esports to 2027", url: "https://vsgg.com/news/5715" },
      "strafe-lec27": { label: "Strafe: LEC 2027 transfer market tracker", url: "https://www.strafe.com/news/read/lec-2027-transfer-market-tracker-all-moves-so-far/" },
      "wiki-caps": { label: "Wikipedia: Caps (gamer)", url: "https://en.wikipedia.org/wiki/Caps_(gamer)" },
      "lp-caps": { label: "Leaguepedia: Caps (infobox; contract end from Global Contract Database)", url: "https://lol.fandom.com/wiki/Caps" }
    }
  };
