# SOS Emergency Solutions — project checkpoint

**Read this first in any new session.** Then read `docs/launch/LAUNCH-ROADMAP.md`. This is Christopher Gear's project; follow his Master AI Operating Directive (respect his time, execute independently, verify before claiming, no production changes without approval). Keep this project separate from StrideHawk.

_Last updated: 13 Dec 2026 (security settings verified, rollback rehearsed)._

## Where things are
| What | Where |
|---|---|
| Live website | https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ — GitHub Pages from `main`, currently `84e1085` |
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

8. AI discovery (`docs/launch/AI-DISCOVERY-AUDIT-2026-12-13.md`): approve the `seo/ai-discovery` pull request; create the Search Console and Bing properties and send the codes; decide on the robots.txt location and training crawlers; decide whether planning documents stay in the public repository.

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
- **13 Dec 2026, AI discovery (branch `seo/ai-discovery`, draft, unpublished):**
  - Crawler rules checked against official OpenAI, Anthropic, Google, Bing and Perplexity documentation; xAI publishes none.
  - Found: robots.txt is ignored on the project URL (it is not at the host root), but all crawlers are allowed.
  - Added: JSON-LD on every page; `guides/questions.html` (13 answers, only from Consistent register entries, enforced by the build).
  - Added: verification-tag hooks (`tools/site-identity.json`); `tools/qa/seo-test.mjs` (20 checks) in `run-all`.
  - Pixel comparison: design unchanged.
- **13 Dec 2026, founder story and brand (branch `content/founder-story`, on top of `seo/ai-discovery`, draft, unpublished):**
  - Owner confirmed two separate accounts: the founder's own losses in Hurricanes Charley, Frances and Jeanne (2004), and the family's Helene experience (2024). Both are on About Us under separate headings, in the owner's words.
  - Mission and "People Before Profit" added to About Us, the structured data and the questions page. "Prepare Today. Protect Tomorrow." is a complementary message; the header keeps "Be Prepared, Not Scared".
  - Register VR-039 (founder account). Docs: `docs/launch/BRAND-IDENTITY.md`, `docs/launch/DISASTER-RECOVERY-INITIATIVE.md` (proposal).
- **13 Dec 2026, recovery guide Phase 1 research (branch `content/after-disaster`, on top of `content/founder-story`, draft, unpublished):**
  - Researched 27 free official pages from FEMA/Ready.gov, DisasterAssistance.gov, the Red Cross, CDC, SAMHSA, 988, SBA, IRS, FTC, CFPB and Florida (Statutes § 252.358, DFS, FDEM). Each quote was re-verified the same day.
  - Draft "After a Disaster: First Steps": 9 sections, 49 items, ordered from the first hours to the weeks and months after. Text lives in `tools/drafts/after-disaster.mjs`; the noindex preview is `docs/drafts/after-a-disaster-preview.html`, which is not on the website.
  - 6 items await professional review (fire safety, pharmacy, mental health). 9 topics are held back until verified, including Virginia, D-SNAP, 211 and the Florida legal aid number.
  - New `tools/qa/draft-guide-test.mjs` (24 checks) is in `run-all`. Records: `docs/recovery/AFTER-DISASTER-RESEARCH-2026-12-13.md` and `AFTER-DISASTER-TEST-PLAN.md`.
- **14 Dec 2026, recovery guide second pass (branch `content/after-disaster`, PR #18, draft, unpublished):**
  - Held-back topics: Florida legal aid helpline, Florida license lookup, 211, DUA, wound care and powered equipment added; D-SNAP added in general terms; Virginia partly added. FEMA deadline left open on purpose.
  - Corrected: FEMA eligibility (Individual Assistance for your area; citizenship), insurance rules (claim first, 30-day delay, advance repaid, no deductibles), warm and floodwater medicines (FDA), and nationwide refill advice.
  - New "I don't know where to start" path: 6 questions, plain links, no script. 5 review packages for 11 items in `docs/recovery/review-packages/` (generated; nobody contacted).
  - 35 of 43 sources confirmed live; 7 Red Cross pages and SAMHSA block automated access and need a person.
  - Release blockers and handoff: `docs/recovery/RELEASE-READINESS.md`.
- **14 Dec 2026, professional-review outreach organized (authorized; PR #18, draft):**
  - 6 review packages (42 items: 11 flagged plus 31 other safety-critical items), with PDF copies; a new Emergency management package covers shelters, re-entry and FEMA declarations.
  - Primary and alternate reviewers chosen in Central Florida, with licenses and standing checked on official registries (`docs/recovery/outreach/REVIEWERS-2026-12-14.md`).
  - Six messages ready for Christopher to send from his own email (no email tool here); outreach log at `docs/recovery/outreach/OUTREACH-LOG.csv`. **Nothing sent yet.**
  - Primary development attention now moves to BaseHawk; SOS reviews continue as a follow-up workstream.
