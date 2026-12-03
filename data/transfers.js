// Off-season moves and re-signings. Each entry mirrors the contract notes and
// sources in the player's own file; keep the two in step.
//   status: "verified" = announced by the club(s); "reported" = press or trackers only
window.TDH_WINDOW = { label: "2027 transfer window", season: 2027 };
window.TDH_TRANSFERS = [
  {
    date: "2026-11-25", player: "zeus", type: "transfer", from: "Hanwha Life Esports", to: "T1",
    length: "Three years, to 2029", status: "verified",
    note: "Contract end 2029-11-19 recorded in Riot's Global Contract Database (via Leaguepedia).",
    sources: [
      { label: "Leaguepedia (contract database)", url: "https://lol.fandom.com/wiki/Zeus" },
      { label: "The Loadout", url: "https://theloadout.com/league-of-legends-zeus-set-for-t1-return-on-three" }
    ]
  },
  {
    date: "2026-11-19", player: "doran", type: "transfer", from: "T1", to: "Dplus KIA",
    length: "Not disclosed", status: "reported",
    note: "T1 confirmed his exit; the Dplus KIA post was not read.",
    sources: [{ label: "Strafe", url: "https://www.strafe.com/news/read/t1-parts-ways-with-doran-after-two-seasons-and-a-worlds-title/" }]
  },
  {
    date: "2026-11-19", player: "kanavi", type: "transfer", from: "Hanwha Life Esports", to: "Dplus KIA",
    length: "Not disclosed", status: "reported",
    sources: [{ label: "Hotspawn tracker", url: "https://www.hotspawn.com/league-of-legends/news/lck-2027-roster-tracker" }]
  },
  {
    date: "2026-11-19", player: "showmaker", type: "re-sign", from: "Dplus KIA", to: "Dplus KIA",
    length: "2027 season (length not stated)", status: "verified",
    sources: [{ label: "Inven Global", url: "https://www.invenglobal.com/articles/28847/showmaker-smash-and-head-coach-kim-dae-ho-stay-with-dk" }]
  },
  {
    date: "2026-11-18", player: "kiin", type: "transfer", from: "Gen.G", to: "Hanwha Life Esports",
    length: "One year (reported)", status: "reported",
    note: "Gen.G confirmed his contract expired on 16 Nov.",
    sources: [{ label: "Strafe", url: "https://www.strafe.com/news/read/kiin-and-canyon-reportedly-sign-with-hanwha-life-for-the-2027-lck-season" }]
  },
  {
    date: "2026-11-18", player: "canyon", type: "transfer", from: "Gen.G", to: "Hanwha Life Esports",
    length: "One year + option (reported)", status: "reported",
    note: "Gen.G confirmed his contract expired on 16 Nov.",
    sources: [{ label: "Strafe", url: "https://www.strafe.com/news/read/kiin-and-canyon-reportedly-sign-with-hanwha-life-for-the-2027-lck-season" }]
  }
];
