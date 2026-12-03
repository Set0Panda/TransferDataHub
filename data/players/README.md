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
| zeka | Hanwha Life Esports | 2026-12-03 | to 2027 | `reported`: end date from a Sheep Esports profile snippet only; no announcement found. No Wikipedia article | `nativeName` omitted (not sourced). Announcement date, primary source |
| showmaker | Dplus KIA | 2026-12-03 | re-signed for 2027, announced 2026-11-19 | Official Dplus KIA announcement (Inven, Strafe). `endSeason` 2027 is the minimum documented; length not stated | Contract length. Honours list only prize-paying events (EE) |

## Not done

Top all-time earners who are still active (priority 3) and other LCK starters (KT, Gen.G's new signings such as Siwoo, Smash, Lucid, Delight, Career) have no files.

## Fetch notes

Sheep Esports, Liquipedia, Dot Esports, esports.gg and dpm.lol blocked automated fetching (403); Leaguepedia returned 402. Wikipedia and Esports Earnings were fetched directly.
