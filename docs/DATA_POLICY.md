# Data policy and GDPR readiness

Internal rules for what goes into a player profile, and what must be done before EU/UK players (LEC, ERLs, EU-based players in other leagues) are published. This is a working document, not legal advice. Get a privacy lawyer to review it before EU launch.

## Rules for every profile

1. **Career data only.** Allowed: handle, name, nationality, role, birth date or year, teams, results, titles, contract team and expiry, prize money, and salary or ownership **only** as reported by a named publication.
2. **Never collected.** Home address or city of residence, contact details, family or relationships, health or injuries beyond official roster announcements, religion, politics, sexuality, criminal allegations, or anything from private social posts. (Most of these are GDPR Article 9/10 special-category data.)
3. **No net worth.** We do not publish or estimate a person's net worth.
4. **Every claim is tagged and sourced:** `verified`, `reported` or `estimate`, with a key into the profile's `sources` map.
5. **No guessing.** If a value is not in a source we fetched, leave the field out.
6. **Minors.** Players under 18 get a profile only once they are on an official top-league or academy roster. Use birth year only, no salary fields, and no scenario.

## Extra rules for EU/UK players (`jurisdiction: "EU"` in the data file)

The page already enforces the first two:

| Rule | Why | Enforced by |
|---|---|---|
| Birth **year** only (`born: "2001"`), unless the player or team publishes the full date | Data minimisation, Art. 5(1)(c) | Data file; `TDH.age()` handles year-only |
| No salary scenario or stake modelling | Modelling a named person's finances is profiling; it is hard to justify under legitimate interests | `player.js` hides the scenario when `jurisdiction === "EU"` |
| Salary only when a named outlet reported it **and** the player is a public figure at top-league level | Balancing test for legitimate interests | Research rule |
| Review every profile each split | Accuracy, Art. 5(1)(d) | Process (`asOf` shows the last review date) |

## Before EU launch: checklist

- [ ] **Controller details.** Name the operator (company or person), its address and a privacy email, then fill the placeholders in `privacy.html`.
- [ ] **Legitimate interests assessment (LIA).** Write up purpose, necessity and balancing test for each data category. Keep it on file.
- [ ] **Article 14 notice.** The data comes from public sources, not from players, so players must be informed. Options: the public privacy notice, plus contacting each team or player directly. Take legal advice on whether the "disproportionate effort" exemption (Art. 14(5)(b)) can apply.
- [ ] **Journalism exemption (Art. 85).** This varies by country. Do not rely on it without advice. The site is designed to work under legitimate interests alone.
- [ ] **Record of processing (Art. 30).** A one-page record: categories, sources, purposes, retention, recipients.
- [ ] **DPIA screening.** Publishing financial information about named people at scale may need a Data Protection Impact Assessment. Screen it, and document the decision.
- [ ] **Requests workflow.** Handle access, rectification, erasure, restriction and objection requests within one month. Verify identity through the team or a verified social account. Log each request.
- [ ] **Suppression list.** When a profile is erased, add the player to `docs/suppression.md` (handle plus a hash of the name, nothing more) so research never re-adds them.
- [ ] **Retention.** Set the post-retirement period and fill it in `privacy.html`.
- [ ] **Hosting.** Hosted on GitHub Pages (GitHub, Inc., US), noted in `privacy.html`. Confirm the transfer mechanism for its visitor logs (EU–US Data Privacy Framework certification or SCCs), or move to an EU host.
- [ ] **Site analytics.** None today. If added, use cookieless, EU-hosted analytics or add consent.
- [ ] **UK.** UK GDPR mirrors the above. Check whether the operator needs to register and pay the ICO data protection fee.

## Erasure and objection procedure

1. Verify the requester.
2. Remove the id from `data/players/_manifest.js` and delete `data/players/<id>.js` (or just the fields objected to).
3. Add an entry to `docs/suppression.md`.
4. Reply to the requester within one month and record the request.
