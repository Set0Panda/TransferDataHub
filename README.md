# TransferDataHub

Player earnings, contract and market-value profiles for esports, starting with League of Legends.
Think Transfermarkt or Spotrac for esports: verified data where it exists, transparent models where it doesn't.

## Status

Prototype: static HTML/CSS/JS with no build step. Includes a players directory and player profiles; research is adding more LCK players.

## Run locally

```powershell
py -m http.server 8125 --directory .
```

Then open http://localhost:8125/ for the directory, or `player.html?p=<id>` for a profile.

## Data rules

Every figure in `data/players/*.js` is tagged:

| Tag | Meaning |
|---|---|
| `verified` | Tournament records or an official team announcement |
| `reported` | Published by press, not confirmed by the player or team |
| `estimate` | Output of the on-page model, inputs shown |

The site does not publish net-worth figures or personal details (residence, family, religion).
EU/UK players carry `jurisdiction: "EU"`, which means birth year only and no salary scenario. See [docs/DATA_POLICY.md](docs/DATA_POLICY.md) for the full rules and the GDPR checklist to complete before EU launch.

## Layout

- `index.html` + `js/directory.js`: homepage: transfer window feed and players table (team/role filters, sortable columns)
- `player.html` + `js/player.js`: player profile, prize chart and scenario; optional fields are skipped
- `privacy.html`: privacy notice (draft; placeholders to fill before launch)
- `js/common.js`: shared helpers and data loading
- `css/style.css`: styles (light and dark)
- `fonts/`: self-hosted IBM Plex (SIL OFL), so no font CDN sees visitors
- `img/logo.svg`: site logo
- `data/transfers.js`: off-season moves and re-signings shown on the homepage
- `data/teams.js`: team short codes and colour swatches (no team logos)
- `data/players/_manifest.js`: list of published player ids
- `data/players/<id>.js`: one file per player, with sources (`faker.js` is the reference schema)
- `docs/DATA_POLICY.md`, `docs/suppression.md`: data rules, GDPR checklist, removal list
