# SOS Emergency Solutions — project checkpoint

**Read this first in any new session.** Then read `docs/launch/LAUNCH-ROADMAP.md`. This is Christopher Gear's project; follow his Master AI Operating Directive (respect his time, execute independently, verify before claiming, no production changes without approval). Keep this project separate from StrideHawk.

_Last updated: 13 Dec 2026 (production release `7e4e944`)._

## Where things are
| What | Where |
|---|---|
| Live website | https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ — GitHub Pages from `main`, currently `7e4e944` (released 13 Dec 2026; rollback point `84e1085`) |
| Photo redesign | Branch `design/photo-match`, draft PR #4 (head `98cc132`). Approved-mockup comparison in `docs/visual-review/`. |
| Launch prep | Branch `launch/prep`, draft PR #5 (base `design/photo-match`; retarget to `main` after #4) |
| Validation program | Branch `validation/program` (base `launch/prep`). Register, audits, review packages and commercialization plan in `docs/validation/` (start with its README). |
| Security hardening | Branch `security/hardening` (base `validation/program`). Register and evaluations in `docs/security/`; tests in `tools/security/` and `tools/qa/security-test.cjs`; CI in `.github/`. |
| Public preview of a commit | `https://rawcdn.githack.com/geargaragedoor-sys/SOS-Emergency-Solutions/<full-commit-sha>/index.html` (GitHack shows a notice first; choose "Open the page") |

## Hard rules from Christopher
- No merge, publish or production change without his explicit approval. A merge needs his words for that merge.
- No purchases, subscriptions, app publication or paid services without approval.
- The free core stays free. Keep retailer links for fuel-burning products disabled until safety verification is done.
- No ® unless registration is verified. No implied government affiliation. No unverified safety claims.
- Do not claim offline or device testing beyond what was tested. Say plainly when testing was automated, not on physical devices.
- No unnecessary third-party tracking. Personal and medical data stay on the device.
- Use the approved mockup (`docs/visual-review/approved-mockup.png`) as the visual reference. Owner-supplied photos are in `assets/photos/`.

## How the code works
- `index.html` contains the app shell. `js/sections.js` holds the 29 guide sections, `js/products.js` the product records (held products have no links), and `js/app.js` the interface and saved data. The localStorage keys are `sos_own`, `sos_check`, `sos_c`, `sos_inv`, `sos_med`, `sos_water`, `sos_large`, `sos_textsize` and `sos_contrast`. **Never rename them.**
- `js/config.js` holds the site address, contact email, analytics, affiliate, premium and institution settings, all off.
- `tools/build.mjs` generates the security-policy head block, `guides/*.html`, `privacy.html`, `sitemap.xml` and `robots.txt`. **Run it after changing content or config.**
- `sw.js` is the offline cache. Bump `CACHE` (now `sos-content-v7`) when cached files change.
- `_config.yml` keeps `docs/`, `tools/`, `app/`, `store/` and the notes off the public site.
- `app/` is the Capacitor 9 wrapper for Android and iOS (Node 24+). `store/` holds the listing, screenshots and privacy answers.

## How to test (see `tools/qa/README.md`)
`node tools/qa/run-all.mjs` runs the build check, the functional suite (55 checks, 57 with the upgrade test), the launch checks (27), static security checks (17), browser security tests (11), rollback rehearsal (8, with `UPGRADE_SWAP_DIR`), header overlap (24 widths × 3 text sizes), devices, and the no-flash check. Last run: **all passed** (13 Dec 2026).

## Waiting on Christopher (the consolidated list)
The current single list of blockers and the one approval request: `docs/launch/LAUNCH-BLOCKERS.md`. The items below are kept for history.

1. Approve releasing PRs #4 to #7 together, top of the chain first (`docs/launch/RELEASE-RUNBOOK.md`).
2. Provide a public contact or support email, and decide which legal entity publishes the apps.
3. Accept the Android SDK License Agreement, so the Android test build can be produced.
4. Later, when ready to pay:
   - Google Play account ($25 once) and Apple Developer account ($99 per year);
   - D-U-N-S number if publishing as a company;
   - Search Console verification with his Google login.
5. Optional: approve the editorial cleanup wording, choose reviewers for the 11 flagged guides, and Cloudflare and affiliate sign-ups.
6. Validation phase (`docs/validation/FINDINGS.md` section 5): approve the content corrections, decide whether to engage the seven professional reviewers, confirm the Android no-backup choice, and engage privacy counsel before stores or affiliate links.
7. Security phase (`docs/security/SECURITY-REGISTER.md`, owner actions). GitHub security settings and the `main` ruleset were done 13 Dec 2026. Still open: optionally limit the ruleset bypass to pull requests (S-24); keep a monthly backup copy (S-26); confirm 2FA; choose the permanent domain and decide on Cloudflare; decide on the optional app lock.

## Session log
- **Dec 2026:**
  - Redesign PR #2 published, then the phone header fix PR #3 (live `84e1085`).
  - The owner rejected the cartoon art. The photo redesign was built (PR #4) and the final visual audit was done (`98cc132`).
- **13 Dec 2026, launch phase (branch `launch/prep`):**
  - Prelaunch audit (`docs/launch/PRELAUNCH-AUDIT.md`).
  - Sourced claims, security policy, crawlable guides, privacy page, sitemap.
  - Revenue hooks, all off; Capacitor apps; store kit; roadmap; in-repo QA suite.
- **13 Dec 2026, validation phase (branch `validation/program`):**
  - 2,207-statement inventory; 38-item validation register (23 consistent, 3 corrected, 12 open or needing review).
  - Product, privacy and legal/store audits; seven review packages; commercialization plan.
  - Fixes: NWS engine guidance in SOS-12, public draft notes removed, SOS-11 cross-reference, medical form Erase button, Android backup off. Cache `sos-content-v6`.
- **13 Dec 2026, security phase (branch `security/hardening`):**
  - OWASP ASVS 5.0 / MASVS 2.1 desk audit; 23-row security register.
  - Fixes: no analytics inside the apps; Android HTTPS-only network config.
  - Added static security checks (17) and browser security tests (11) to `run-all`, a read-only CI workflow and Dependabot. Cache `sos-content-v7`.
  - Evaluations: storage encryption/PIN/biometrics, Cloudflare and custom domain, repository settings and recovery.
- **13 Dec 2026, security settings and release preparation (branch `security/hardening`):**
  - Christopher turned on the five GitHub security features and ruleset 29416991; all read back through the API (register S-07, S-08, S-18, S-20).
  - Backup verified: mirror clone, bundle and restore all matched GitHub (S-26).
  - Rollback rehearsed: release merges and revert in a scratch copy; new `tools/qa/rollback-test.cjs` 8/8 (S-25).
  - Release runbook updated: merge #7→#6→#5→#4 so the required checks run on PR #4.
- **13 Dec 2026, final launch preparation (branch `launch/final-prep`, base `security/hardening`):**
  - GitHub checks `static` and `browser` passed on `2ef23fe`.
  - New: `docs/launch/DOMAIN-AND-TRADEMARK.md`, `DOMAIN-MIGRATION-PLAN.md`, `LAUNCH-STRATEGY.md`, `LAUNCH-BLOCKERS.md`; `docs/validation/review-packages/REVIEWER-SOURCING.md`; all seven review packages point at `2ef23fe`.
  - No site code changed; nothing bought, registered or sent.
- **13 Dec 2026, production release:** PRs #4–#7 released as `main` `7e4e944` (rollback point `84e1085`). Required checks passed before merge; no bypass. Pages deployed; live cache `sos-content-v7`. Live checks: 55 functional, 27 launch, 11 security, overlap, devices, no-flash, 28/28 sitemap URLs, internal files 404, a returning visitor's saved data kept. Record: `docs/launch/RELEASE-RECORD-2026-12-13.md`.
