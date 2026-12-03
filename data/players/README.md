# Player files

One file per player, `data/players/<id>.js`, schema as in `faker.js`. Prize money comes from Esports Earnings (results by year), fetched on 2026-12-03; every file's `by year` rows sum to the Esports Earnings total and event count. Birth dates and honours come from Wikipedia (Peyz: Leaguepedia via a search snippet). Contract dates come from the press sources cited in each file.

No file has `ownership`, `salary` or `model.salaryDefault`: no credible salary or stake has been published for any of these players. Kukmin Ilbo reported Dplus KIA wage arrears in Nov 2026 (headline only, no amounts), which is not used.

| id | Team (2026-12-03) | Researched | Contract | Confidence notes | Gaps |
|---|---|---|---|---|---|
| faker | T1 | (main session) | to 2029 | Reference profile | |
| doran | Dplus KIA | 2026-12-03 | T1 deal ended 2026 | T1 option year (2025-11-17) and exit (2026-11-19) are team announcements. Dplus KIA length not disclosed. `team` is the new club, `contract.team` the old one | Dplus KIA contract length; Dplus primary post not read (Hotspawn/LoLNow/Wikipedia only) |
| oner | T1 | 2026-12-03 | to 2028, announced 2025-12-23 | Official T1 post, seen via Esports.net. Leaguepedia end date Nov 2028 via The Loadout | Status for 2027 is presumed from trackers |
| keria | T1 | 2026-12-03 | to 2029, announced 2026-04-26 | Official T1 announcement, read on Inven Global | |
| peyz | T1 | 2026-12-03 | to 2028, announced 2025-11-19 | Contract marked `reported`: T1 post did not state length; 2028 from press and Leaguepedia | Birth date from a Leaguepedia search snippet only (page itself returned 402). No Wikipedia article |
| chovy | Gen.G | 2026-12-03 | to 2027 | `reported`: esports.gg via search snippet (page 403). Wikipedia confirms the re-sign after Worlds 2024 | Exact announcement date. No 2027 re-sign news found. Whether he stays for 2027 is untracked |
| ruler | Gen.G | 2026-12-03 | to 2027, announced 2024-11-20 | `reported`: Wikipedia (three-year deal) plus esports.gg snippet | Primary Gen.G post not read |
| zeus | T1 | 2026-12-03 | to 2029, announced 2026-11-25 | `reported`: The Loadout (2026-11-19) said unconfirmed; Hotspawn/LoLNow cite a T1 announcement on 2026-11-25, seen only through a fetch agent's summary | T1 primary post not read; Dot Esports article returned 403 |
| kiin | Hanwha Life Esports | 2026-12-03 | Gen.G deal expired 2026-11-16; HLE length undisclosed | Expiry is an official Gen.G announcement (Strafe). HLE move: Kookmin Ilbo via Strafe says one year; an HLE welcome post (2026-11-26) is cited only by trackers, not read | HLE contract length and primary post. Birth date from a Liquipedia search snippet. Honours list only prize-paying events (EE) |
| canyon | Hanwha Life Esports | 2026-12-03 | Gen.G deal expired 2026-11-16; HLE length undisclosed | As Kiin; reported one year plus a player option. HLE welcome post (2026-11-24) cited only by trackers | HLE primary post and length. Birth date from a Sheep Esports search snippet |
| gumayusi | Hanwha Life Esports | 2026-12-03 | to 2027, announced 2025-11-23 | HLE announcement is official (Inven, Hotspawn); two-year length from Hotspawn, Nov 2027 end from a Sheep Esports snippet, so `reported` | No 2027 re-sign check needed (deal runs through it) |
| kanavi | Dplus KIA | 2026-12-03 | HLE deal ended 2026; Dplus length undisclosed | Move to Dplus KIA rests on Wikipedia's infobox and tracker pages. Hotspawn gives no source; no Dplus primary post read | Dplus primary post, contract length, original HLE signing date |
| zeka | Hanwha Life Esports | 2026-12-03 | to 2027 | `verified`: Leaguepedia end 2027-11-15; native name 김건우 from Leaguepedia | Announcement date and primary post |
| showmaker | Dplus KIA | 2026-12-03 | re-signed for 2027, announced 2026-11-19 | Official Dplus KIA announcement (Inven, Strafe). `endSeason` 2027 is the minimum documented; length not stated | Contract length. Honours list only prize-paying events (EE) |
| knight | Bilibili Gaming (LPL) | 2026-12-03 | to 2027, announced 2025-11-29 | `verified`: BLG announcement reported by Sheep Esports; Leaguepedia end 2027-11-16. Worlds 2026 champion and Finals MVP (Wikipedia) | |
| bin | Bilibili Gaming (LPL) | 2026-12-03 | expired 2026-11-17 | Leaguepedia lists end 2026-11-17; no renewal found, so `reported` | `born` omitted: Leaguepedia says 2003-09-28, Esports Earnings says 2002-09-28. Renewal status |
| xun | Bilibili Gaming (LPL) | 2026-12-03 | to 2027, announced 2025-12-01 | `reported`: BLG post said "next two years"; Leaguepedia end 2027-11-16 | |
| on | Bilibili Gaming (LPL) | 2026-12-03 | to 2027, announced 2025-11-29 | As Knight | |
| viper | Bilibili Gaming (LPL) | 2026-12-03 | expired 2026-11-17 | Sheep Esports and Leaguepedia both list end 2026-11-17 (an earlier draft said 2027 from a search snippet; corrected). Birth date 2000-10-19 from both. One `reported` pay note (agency said he took lower conditions, no amount) | Renewal status |
| caps | G2 Esports (LEC) | 2026-12-03 | to 2027, announced 2025-04-11 | `verified`: G2 post (2025-04-11) via Sheep Esports; Leaguepedia end 2027-11-15. Salary note: G2 CEO said he took a reduced salary, and G2's GM said he probably remains the LEC's highest-paid player; no figure. `jurisdiction: "EU"`, birth year only | `nativeName` omitted |
| hanssama | G2 Esports (LEC) | 2026-12-03 | to 2028, announced 2026-06 | `verified`: Leaguepedia end 2028-11-20 matches the CryptoBriefing report. `jurisdiction: "EU"`, birth year only | G2 primary post |

Worlds 2026 champions are Bilibili Gaming (3-1 over Gen.G, per Wikipedia).

## Not done

Top all-time earners who are still active (priority 3) and other LCK starters (KT, Gen.G's new signings such as Siwoo, Smash, Lucid, Delight, Career) have no files.

## Fetch notes

Sheep Esports, Liquipedia, Dot Esports, esports.gg and dpm.lol blocked automated fetching (403) and Leaguepedia returned 402, but the browser pane loads Sheep Esports and Leaguepedia. Leaguepedia infobox contract ends (mirroring Riot's Global Contract Database) were read there on 2026-12-03 and used to upgrade several contracts to `verified`. Wikipedia and Esports Earnings were fetched directly. Not yet re-checked in the browser: Doran, Dplus KIA length for Kiin/Canyon/Kanavi, Siwoo and other new moves.
