# SOS Emergency Solutions — project checkpoint

**Read this first in any new session.** Then read `docs/launch/LAUNCH-ROADMAP.md`. This is Christopher Gear's project; follow his Master AI Operating Directive (respect his time, execute independently, verify before claiming, no production changes without approval). Keep this project separate from StrideHawk.

_Last updated: 31 Dec 2026 (v27 is live at `c001482`; approved v36 plus the new catalog, v37, is ready for review on `feature/product-catalog`)._

## 31 Dec 2026: approved v36 plus the new product catalog (v37), for review
Christopher's approved design is v36, which was hosted outside GitHub until now. `feature/product-catalog` holds it exactly, with the old product records replaced by Pat's 180-product list on the existing Products page. Every other page matches v36. Not merged or deployed; awaiting Christopher's approval. PR #59 (v29) is an earlier step toward v36. Rollback: `recovery/production-2026-12-29-v27`. Report, held links and open decisions: `docs/reviews/PRODUCT-CATALOG-2026-12-30.md`.

## Dec 28, 2026: Pat's owner-authorized project reset (draft PR #59)
- Production baseline `c001482` (v27), prior review checkpoint `e421156` (v28), both recoverable Git commits. No publication authorized.
- Consolidated Product Recommendations, compact household links, direct emergency directory; retired public checklist and Practical Skills routes, legacy URLs resolve to Guides, legacy data and mappings preserved. No new products or affiliate changes. Existing approved photos retained; missing photos remain text-only.
- Local renderer: 37 non-catalog routes, 24 filtered product links, 139 eligible product records, 273 retailer link entries, 3 held; 156 checklist records preserved; 36 static files (including noindex legacy stubs). Prior v27 renderer showed 301 cards (138 unique visible) and 632 retailer-link appearances. v29 has one card per 139 referenced records, zero inline retailer cards. Generated build and validation register check passed; browser CI and physical phones still require verification.
- Product photo coverage: 17 existing approved images, 122 records without an approved photo. No placeholder icons.
- No scope additions; safety holds and professional review requirements remain open. Use the PR #59 temporary isolated preview, once available, for fictional data only.

## 28 Dec 2026: site-wide simplification (v27), for review
Draft PR #58 (`design/site-simplification`). Topic layout with products and store links beside the tips; Master Preparedness Checklist 383 → 152 items (all old ids mapped, `tools/master-checklist.py`); distinct Be Prepared / Guides / Resources / About; pages 29% shorter at phone width. `run-all` all passed, upgrade v26→v27 9/9, 578/578 retailer links kept. Report: `docs/reviews/SITE-SIMPLIFICATION-2026-12-28.md`. Not merged or deployed; awaiting Christopher's approval.

### Approved mobile layout (29 Dec)
Christopher approved the Lighting & Power pilot. The layout is now on every guide page (`guideRow`, `renderTopic`, `renderSection` in `js/app.js`), in draft PR #58 only. Not published. Open: Christopher and Pat's review of the other pages, Pat's wording changes (not yet received), pictures for the remaining products, physical phones and screen readers. Details: `docs/reviews/LIGHTING-PILOT-2026-12-29.md`.

### Round 4 (29 Dec)
Christopher approved Babies & Littles as the model. The same wording treatment is now on the other guide pages, all automated checks pass, and PR #58 stays an unpublished draft. Outstanding: Pat's content review, physical phones and screen readers, pictures for 123 products, the home banner's source. Details: `docs/reviews/SITE-SIMPLIFICATION-2026-12-28.md`.

### Round 3 (same day)
Products hand-placed beside their topics on every page; introductions two sentences at most; internal notes removed from product lines; 15 products show pictures cropped from the home banner (`photo` in `js/products.js`, files in `assets/products/`). Open: pictures for the other 123 products, approval of Babies & Littles before the text pass on other pages, banner source for the asset register. Details in the review report.

## 28 Dec 2026: v26 published

Christopher approved ("upload everything"). PR #56 was merged as `1e7f026`.

**Verified on production:**
- all 90 published files identical to `main` (SHA-256);
- live monitor 19/19;
- the review smoke check passed against the live site: six household photos, tips shown directly, supplies with retailer links, compact 911/211 lines, 711 on the master checklist, checklist line opens its topic, tick saved after refresh, internal files hidden. The test-banner check is expected to fail on the real site.

**Recovery points:**
- `recovery/production-2026-12-28-v26` (manifest `docs/recovery/production-2026-12-28-v26.sha256`);
- the previous version stays at `recovery/production-2026-12-28-v25` (manifest added).

**Still held, not covered by this approval:**
- PR #39 (encrypted backup) waits for the physical-device backup test.
- PR #43 (safety refinements) waits for Pat's wording review and the licensed professional sign-off.

## 28 Dec 2026: final navigation and layout revisions (v26, not published)

- **Recovery point:** `recovery/production-2026-12-28-v25` (`3733966`). All 88 published files on the live site matched it byte for byte (SHA-256) before work started.
- **What the branch changes:**
  - Be Prepared → category → products, with no "Learn how", "Open checklist" or nested product boxes;
  - one Master Preparedness Checklist under Guides (all 386 items, same ids, saved ticks kept);
  - compact tap-to-call lines (911, 211; 711 on the master checklist) instead of large number boxes;
  - Homeowners photo card from `SOS_Homeowners.webp`;
  - phone and tablet spacing, wrapping and bottom-bar fixes.
- **Tests:** every step of `run-all` passes, including upgrade from v25 (9/9) and rollback (8/8). All 578 retailer links are kept and no phone link was lost.
- **Full report and screenshots:** `docs/reviews/NAV-REVISIONS-2026-12-28.md`.
- **Open questions for Christopher:** whether the longer category pages are acceptable, and products for Homeowners and At-Home Care (Pat).
- **Cache numbers:** this release is v26 (published); PR #39 and PR #43 take v27 and v28 in publishing order.

## 22 Dec 2026: temporary HTTPS test site for PR #39

**What it is.** Branch `preview/pr39-testing` (PR #39 plus a test-site workflow) runs a GitHub Actions job that:
- serves the branch's published files through a free Cloudflare quick tunnel (no account, no cost) at a random `https://*.trycloudflare.com` address;
- adds a test banner and `noindex` to every page, and a `robots.txt` that keeps crawlers out;
- adds a fictional sample backup and test-data page (`tools/preview/`);
- checks everything end to end over the public HTTPS address before posting the link on PR #39;
- stops after about 4 hours. "Re-run all jobs" in Actions starts it again.

Phones need no certificate and no computer setup.

**Why this and not the alternatives:**
- A second GitHub Pages site under the same account would share production's origin (`geargaragedoor-sys.github.io`), and with it the saved data and offline caches.
- Claude artifacts block downloads, confirmation dialogs and service workers.
- The connected Railway token belongs to StrideHawk's project and would mix the projects and could cost money.
- Supabase Storage serves HTML as plain text.
- A new free GitHub organisation would give a permanent separate origin, but only the owner can create one.

**Safety:**
- runs only on the preview branch; nothing on `main`, GitHub Pages or production changes;
- separate origin, so no shared storage or cache;
- only published files are served (internal files return 404);
- cloudflared is installed from Cloudflare's signed apt repository;
- fictional data only.

**Checked:**
- locally, the test copy passes the 8 end-to-end checks and the 22 phone-journey checks;
- first run (22 Dec, 23:00 UTC): the job's HTTPS check passed and the link was posted on PR #39.

**Checklist:** `docs/PR39-TEST-CHECKLIST.md`. Part A is website testing on phones (Christopher and Pat); part B, the native apps, still needs a computer, the owner's SDK licence acceptance and Xcode.

## 22 Dec 2026: one final testing session; USFA oxygen source

- **One final session.** Every remaining hands-on check is now in `docs/FINAL-TEST-SESSION.md`, with one results sheet: real phones, screen reader, the PR #39 backup test on physical devices, and Search Console and Bing.
  - Encryption needs HTTPS, so phones load the unpublished branch from the owner's computer through the new `tools/qa/serve-https.mjs` and a free mkcert certificate. Checked here: the page counts as secure, encryption is available, the backup downloads, and `.git` and `../` paths are refused.
  - **PR #39 stays unpublished until the physical-device results are in.**
- **PR #43:** USFA Pictograph 45 ("Never use a candle, match, lighter or other open flame near medical oxygen"), supplied by Christopher and opened 22 Dec 2026, now supports the candle warning together with FDA. The register entry moved from partly verified to consistent: 37 consistent, 5 partly verified, 3 professional review, 3 corrected. Licensed professional sign-off is still required before publication.

## 22 Dec 2026: PR #40 published (v21)

Christopher approved PR #40 first. It went live as cache v21 at merge `e3a7b5c`. Verification on production:
- all 82 published files identical to `main` (SHA-256);
- live monitor 19/19;
- every-page checks 7/7 (no duplicate ids now).

Recovery point: `recovery/production-2026-12-22-v21`; the v20 point is kept (`docs/RECOVERY.md`).

**Cache versions reserved:** PR #39 (backup) is v22 and PR #43 (safety) is v23. Whichever publishes second is re-checked against the then-live version first. If the order changes, PR #43 keeps v23 and PR #39 moves to v24, so no number repeats.

**PR #39** is up to date with main:
- new phone-journey test, 22/22, in `run-all`: iPhone and Android emulation, offline restore, round trip, all nine keys identical. It fails 4 checks when an older key's restore is broken on purpose;
- upgrade from live v21 with saved data 9/9, rollback 8/8, backup 43/43;
- WebKit could not be downloaded in this environment (network blocked), so real Safari stays on the person-run device test.

**PR #43** now includes the FDA guidance on medical devices in power outages (electric company and fire department, 911 for life-sustaining devices, batteries or generator, wet cords, settings after power returns, oxygen lighting, glucose meters, sterile packaging). The utility sentence now has a federal source, and the unsourced clause was removed. Register: 48 entries. The review packet has a source pre-review; licensed sign-off is still needed.

## 22 Dec 2026: technical completion before Pat's additions

Christopher asked to complete the remaining technical work before Pat's new content and design updates. Nothing on the public site changed today.

**Recorded (reported by Christopher):**
- Pat approved categories A, B and C (`docs/HUMAN-CHECKS.md`);
- ChatGPT independently confirmed that FoodSafety.gov loads.

That releases 1.75 points: **score 96.25** (`docs/QUALITY-SCORECARD.md`).

**Recovery point.** Commit `9d1e183` (live v20). All 82 published files are byte-identical to the live site (SHA-256), and the branch `recovery/production-2026-12-22-v20` holds it. Restore steps: `docs/RECOVERY.md`. This environment cannot create git tags; the owner can add one (checklist item 10). `main` has no branch protection; the recommended rule is in checklist item 9.

**Safety register.** 34 of 38 entries quoted wording from before the 16–17 Dec revisions, and the register could no longer be rebuilt. Each entry now quotes the live wording, and no verdict changed (27 consistent, 5 partial, 3 professional review, 3 corrected). The inventory also skipped folded-section text, plan notes and table cells; it now reads every text field (3,228 statements, up from 2,710). `tools/validation/register-check.mjs` in `run-all` fails if the register drifts from the site again (verified: it fails on the old register).

**Every-page checks** (`tools/qa/coverage-test.cjs`):
- 32 standalone pages and 36 sections: no outside requests, no cookies, axe WCAG 2.2 A/AA clean on every standalone page, image text alternatives present, and all 33 internal links and 38 offline files answer 200;
- found six repeated product-card ids on Emergency Food, fixed in PR #40.

**Outside links** (`tools/qa/external-links.mjs`): 40 links. 28 answer 200 from here. 11 federal pages refuse cloud networks, and an independent fetch loaded 10 of them on 22 Dec 2026 (FoodSafety.gov is covered by the ChatGPT check). fema.gov also loaded to the independent fetch.

**Lighthouse mobile, all 33 live pages:** 100 in every category, except one 99 for performance (run-to-run variation).

**Prepared, unpublished, awaiting approval:**
- PR #39 (encrypted backup, replacing PR #11): all tests pass, backup 43/43, upgrade v20 to v21 9/9;
- PR #40: unique product-card ids plus the coverage test;
- safety refinements PR: the B wording on the 55+ page, a provider-and-utility line and an FDA contact-lens warning on Medical Needs, with sources in the register.

PR #11 was closed as superseded by #39; its branch was built on an unrelated older history at v8. The three site PRs all use cache v21, so whichever merges second is bumped to v22 first.

**Professional review packet:** `docs/validation/PROFESSIONAL-REVIEW-2026-12-22.md` (9 statements plus 2 proposed). Hot-water-bottle burn precautions were not added: no federal page found states them, so they are a question for the reviewer.

**Build tooling (PR #42, merged 22 Dec 2026):** a high-severity advisory for `plist` (GHSA-rwwr-mcmf-whxp, published 21 Dec) made the `npm audit` step fail on every pull request. The phone-app tooling now uses the patched plist 5.2.2 through an npm override. Nothing on the website changed.

**Pat's branch:** `pat/content-additions` from `9d1e183`, with `docs/PAT-ADDITIONS.md` describing the intake, test and approval steps.

## Phase 5 and phone fill-in fix published, 21 Dec 2026 (PR #36 `32e17d8`, PR #37 `f68809a`)

Christopher said "Proceed with publishing PR #36, followed by PR #37. Verify each live deployment before proceeding to the next." Each PR's CI (`static`, `browser`) passed before its merge.

**PR #36 (phase 5, cache v19), live at 04:19 UTC:**
- the pantry link now goes to CDC "Keep Food Safe After a Disaster or Emergency" in both the app and `guides/pantry.html`; no USDA FSIS link remains;
- `indexnow` sent 2 pages (home, pantry), HTTP 200;
- the post-merge `browser` job failed once: the display-mode test scanned before the app marked a newly opened table as focusable (it does so on the next frame). It passed 3/3 against live, and the cause was reproduced (unmarked immediately, marked 100 ms later). The test now waits one frame (shipped with PR #37). Not a site defect.

**PR #37 (phone fill-in lines, cache v20), live at 04:39 UTC:**
- on screens 480 px wide and narrower, the printable fill-in labels wrap and their writing lines stay on screen. Before, they were cut off at the right edge in 25 of 36 sections at 320 px (WCAG 1.4.10), and live now shows 0 of 36;
- tablet and desktop widths are pixel-identical to before;
- a new `handoff-test` check loads all 36 sections at 320 px. It failed on live v18 and passes on live v20;
- no IndexNow run: only CSS and the service worker changed, with no page HTML or sitemap change, which is correct.

**Tests (local Chromium against each branch, with the live version as the upgrade base):**
- PR #36: `run-all` all steps passed. Functional 74/74 (72 checks plus 2 upgrade checks that run when an upgrade base is given; the phase 5 note said 72/72, which is the count without the upgrade base). Handoff 50/50, rollback 8/8, launch 30/30, search 23/23, security 17/17 static and 12/12 browser, offline 8/8, accessibility tree 12/12, display modes 4/4, devices, overlap and no-flash. Upgrade v18 to v19: 9/9.
- PR #37: `run-all` all steps passed with live v19 as the base (functional 74/74, handoff 51/51, rollback 8/8 and the rest as above). Upgrade v19 to v20: 9/9, all nine saved-data keys unchanged.

**Live after both:** cache `sos-content-v20`; monitor 19 ok; `handoff-test` 51/51 against live; Lighthouse mobile 100 in every category on `#help` and `guides/help.html`.

**Link check:** an independent fetch on 21 Dec 2026 loaded the CDC page (HTTP 200, title "Keep Food Safe After a Disaster or Emergency", covers power outages and floods). FoodSafety.gov returned 403 to both automated fetchers, so a person must open it once (`docs/HUMAN-CHECKS.md` step 2).

**IndexNow timing (fixed after release, tooling only):** the release gate checked only the sitemap, `sw.js` and the key. A guide-only change on the same day as another release, with no cache bump, could have notified IndexNow before the new guide was served. The gate now also requires every page in the notice to be served exactly as released. A mocked check covers this; it fails with the old gate and passes with the new one.

**Pat:** on 21 Dec 2026 Christopher asked to "reconcile Pat's previously communicated approval". No written record of that approval (what Pat reviewed, and when) is in the repository, the pull requests or the session history. Step 1 of `docs/HUMAN-CHECKS.md` covers wording published on 20 Dec (the Poison Help 911 line) and questions raised on 21 Dec, so its 1.5 points are recorded once Christopher confirms which of those items Pat's approval covered and its date.

**Score now live: 94.5** (unchanged; see `docs/QUALITY-SCORECARD.md`). The physical phone check stays outstanding.

**Rollback:** revert merge `f68809a` (back to v19), then `32e17d8` (back to v18). Rehearsed: saved data survives.

### Phase 5 proposal notes (as supplied, kept for the record)

- An independent link check retrieved FoodSafety.gov successfully. The USDA FSIS pantry link returned HTTP 403 in that environment; this does not prove it is broken for every visitor. The proposed branch replaces only the pantry link and its label with the relevant, accessible federal CDC emergency food-safety guidance. FoodSafety.gov and FDA links, the historical validation sources, and all substantive safety wording are unchanged.
- The browser security test used to attempt search input while the search panel was closed and swallow the timeout. The test now opens the actual search UI, checks each input immediately for execution or injected nodes, and confirms a normal search returns results.
- The optional rollback rehearsal expected five storage keys but seeded only four after the December 17 removal of the owned-item control. It now seeds and verifies the legacy `sos_own` key explicitly alongside checklist, contacts, medical and inventory data. The former assertion failed while the data-preservation checks passed; the corrected rehearsal passes 8/8.
- The IndexNow notification now waits for a matching sitemap, service worker and public key. A sitemap may be byte-identical on multiple same-day releases; mocked tests cover a stale service worker and a successful retry. The dry run selects only the home and pantry URLs. No live IndexNow submission has been made by these tests.
- Cache v19 and regenerated pantry/search metadata are prepared. Fresh local Chromium checks passed: functional 72/72 (74/74 with the upgrade base), handoff 50/50 (both new pantry checks failed on the previous version), launch 30/30, static security 17/17, browser security 12/12, search 23/23, offline 8/8, accessibility tree 12/12, display modes 4/4, device/layout and no-flash; upgrade v18 to v19 passed 9/9 and the corrected rollback rehearsal passed 8/8. The deployment gate accepted live v18 and rejected unpublished v19 without sending a notification. No production changes or score increase are claimed yet. Upon explicit publication approval, check the new live links and then record the 0.25 reliability points; all other human and hosting checks remain outstanding.
- Domain migration planning: existing draft PR #11 contains encrypted local backup and restore work but is not mergeable on current main. Reconcile and retest that existing implementation before any domain migration. No domain purchase, hosting or account change is authorized by this note.

## Quality program phase 4 published, 21 Dec 2026 (PR #34, merge `96d2981`)

Christopher said "Publish PR 34". CI (`static`, `browser`, `check`) passed on `2fad72f` before the merge.

**After deploy:**
- cache `sos-content-v18`;
- the `indexnow` workflow waited for the new sitemap, then sent all 33 pages (HTTP 202 Accepted);
- monitor 19 ok; `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48, `offline-test` 8/8, `a11y-tree-test` 12/12, `axe-modes-test` 4/4, devices OK;
- Lighthouse mobile 100 in every category (home, Emergency Pantry).

These are automated checks, not physical devices.

**Score now live: 94.5.** Pat's review and the physical phone check stay outstanding (`docs/HUMAN-CHECKS.md`).

**Rollback:** revert merge `96d2981` (previous live `ea06b53`).

## Quality program phase 4, 21 Dec 2026 (branch `quality/program-phase4`)

Christopher asked to merge PR #33 (merged, `ea06b53`) and to continue toward 98–99, prioritizing search and AI visibility, accessibility, security and reliability.

**On the branch (cache v18):**
- search descriptions are 90 to 160 characters on every page (three were 23–68, and home was 238);
- last-changed dates in the sitemap (`tools/page-dates.json`);
- IndexNow key and a post-publish workflow that tells Bing and others which pages changed;
- slots ready for the Search Console and Bing verification codes (`tools/site-identity.json`);
- a wide table in largest-text mode is now keyboard-reachable (a WCAG 2.1.1 gap that is live now);
- the hourly monitor alerts when a publish is stuck for more than 45 minutes.

**New tests, in `run-all` and CI:**
- `seo-test.mjs`;
- `axe-modes-test.cjs`: all sections in all four display modes;
- `a11y-tree-test.cjs` now also covers wide tables.

**Tests:** `run-all` passes every step. The upgrade from live v17 passes 9/9. The design is pixel-identical to the live site.

**Score:**
- live re-measured at 94.0, because of the table keyboard gap;
- 94.25 on the branch;
- 94.5 once Bing accepts the first IndexNow notice after publication.

Remaining items: `docs/HUMAN-CHECKS.md`, with two new optional owner decisions (branch protection, the Common Questions page).

## Quality program phase 3 published, 21 Dec 2026 (PR #32, merge `86fe025`)

Christopher said "Publish PR 32". CI (`static`, `browser`, `check`) passed on `68ecdf6` before the merge. Dependabot PR #17 was closed as superseded (same workflow change).

**Live checks after deploy (automated Chromium, not physical devices):**
- cache `sos-content-v17`; the hidden "SOS Emergency Solutions" level-1 heading is served;
- monitor 19 ok; `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48, devices OK;
- `offline-test` 8/8 on Pixel 7 and iPhone 13 (all 35 sections, 33 pages, saved data);
- `a11y-tree-test` 10/10;
- Lighthouse mobile: home and `guides/help.html` 100 in every category.

**Score now live: 94.25** (unchanged; the rest needs people, see `docs/HUMAN-CHECKS.md`). Pat's review and the physical phone check stay outstanding.

**Rollback:** revert merge `86fe025` (previous live `4b00a20`).

## Quality program phase 3, 21 Dec 2026 (branch `quality/program-phase3`)

Christopher asked to correct the outdated scorecard wording, merge PR #31, fix the offline script's false failures, finish the remaining technical work, and gather the human checks into one final checklist.

**Done:**
- Scorecard wording about the Poison Help line corrected, and PR #31 merged (`4b00a20`, docs only).
- New repo tests, both in `run-all` and CI:
  - `tools/qa/offline-test.cjs` replaces the old offline script: no false failures, all 35 sections, and a self-test proving it catches a broken offline mode;
  - `tools/qa/a11y-tree-test.cjs` checks what screen readers receive.
- A visually hidden level-1 heading for screen readers; the design is pixel-identical.
- Safety register: no statement left unverified (USFA, Red Cross and FDA pages opened).
- Monitor workflow `upload-artifact` v7 (the same change as Dependabot PR #17, which can be closed after this merges).
- Cache v17.

**Tests:** `run-all` passes every step (offline 8/8, accessibility tree 10/10). The upgrade test from live v16 passes 9/9.

**Score:** unchanged at 94.25. All remaining points need people. **The one list of human checks is `docs/HUMAN-CHECKS.md`.**

## Quality program phase 2 published, 20 Dec 2026 (PR #30, merge `3358e10`)

Christopher said "Publish PR 30" before Pat's review of the Poison Help wording; that review is still outstanding. Before the merge, CI `static` and `browser` passed on `475f735`. The live-site `check` job failed only because the live site did not yet have the new wording.

**Live checks after deploy (automated Chromium, not physical devices):**
- cache `sos-content-v16`; Emergency Help says to call 911 instead if someone collapses, has a seizure, has trouble breathing, or can't be awakened;
- monitor 19 ok, including the two new emergency checks; `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48, devices OK;
- offline on Pixel 7 and iPhone 13: home and all 32 in-app sections (4 short sections flagged by the script's length threshold are identical online and offline), 33/33 standalone pages after one online visit, saved data survives a reload;
- Lighthouse mobile: home and `guides/help.html` 100 in every category.

**Score now live: 94.25** (`docs/QUALITY-SCORECARD.md`). The remaining points need people (`docs/HUMAN-CHECKS.md`). Pat's review and the physical phone check stay outstanding until confirmed.

**Rollback:** revert merge `3358e10` (previous live `055105d`).

## Quality program phase 2, 20 Dec 2026 (branch `quality/program-phase2`)

Christopher asked to keep going toward 98–99 and to correct the Poison Help wording for someone who cannot be awakened, using official guidance. Publishing needs his approval.

**Score:** live re-measured at 92.5. Phase 2 found two problems already live: the Poison Help 911 line, and text spacing on the home cards. With the branch: 94.25. Details: `docs/QUALITY-SCORECARD.md`.

**On the branch (cache v16):**
- Poison Help now says to call 911 instead if someone collapses, has a seizure, has trouble breathing, or can't be awakened (National Capital Poison Center, poison.org). Pat to review.
- WCAG 1.4.12 text-spacing fix on the home cards; the normal layout is pixel-identical.
- The hourly monitor now fails if any emergency number link, or the Poison Help 911 line, changes on the live Emergency Help page.
- New tests for each.

**Verified, no change needed:**
- 10 of the 12 unverified outside links load on topic (the owner allowed those sites in the AI environment on 20 Dec), and the facts taken from them match;
- keyboard, focus, reflow, reduced motion, and call-link names all pass.

**Still for people** (`docs/HUMAN-CHECKS.md`):
- Pat's review;
- 2 federal food-safety links;
- a real iPhone and Android check;
- a screen-reader pass;
- Search Console and Bing submission;
- a custom-domain decision.

## Quality program published, 20 Dec 2026 (PR #28, merge `cc84dca`)

Christopher said "Publish PR 28 now" before Pat's review of the Poison Help wording; that review is still outstanding. CI (`static`, `browser`) passed on `5b9edcc` before the merge.

**Live checks after deploy (automated Chromium, not physical devices):**
- cache `sos-content-v15`; `guides/help.html` serves call links for 911, 2-1-1, 988, Poison Help and Eldercare, plus text links for 988 and Eldercare; guide pages serve structured data;
- `site-test` 72/72, `launch-test` 29/29, `handoff-test` 47/47 (includes the new number and one-line checks), devices OK, monitor 17 ok;
- offline on desktop, Pixel 7 and iPhone 13: home and all 32 in-app sections, 33/33 standalone pages after one online visit, saved data survives a reload, no errors;
- Lighthouse mobile: home, `guides/help.html` and `guides/sos01.html` 100/100/100/100.

**Score now live: 93.5** (`docs/QUALITY-SCORECARD.md`).

**Rollback:** revert merge `cc84dca` (previous live `d8ea107`).

## Quality program, 20 Dec 2026 (branch `quality/program-20261220`)

Christopher asked for a quality program targeting 98–99/100. Scorecard, rubric and evidence: `docs/QUALITY-SCORECARD.md`. Measured: **90.0 live, 93.5 on the branch.** The rest needs people, devices or owner decisions (listed in the scorecard); the score is not raised without them.

**Fixed on the branch (draft PR, waiting for approval to publish; cache v15):**
- Poison Help (1-800-222-1222) added to Emergency Help's Quick Numbers. *New safety wording: Pat to review.*
- The static Emergency Help page (`guides/help.html`) now shows every quick number as a call link; before, it showed none.
- Phone numbers no longer split across lines on phones and tablets.
- Structured data on every guide, the guide index and privacy (from PR #15, without its unapproved Common Questions page).
- New tests for each; full `run-all` and the upgrade test from live v14 pass.

**Published 20 Dec 2026:** PR #26 (988 links, merge `a8312c3`) and PR #27 (monitor 5xx retry, merge `d8ea107`, closed issue #22). Live checks after deploy: cache v14, plain `tel:988`/`sms:988`, monitor 17 ok, all 80 published files 200, `site-test` 72/72, `launch-test` 27/27, devices OK, offline OK.

## Verification after the December 17 release, 20 Dec 2026

**Outstanding until confirmed** (now tracked only in `docs/HUMAN-CHECKS.md`):
- Pat's final content review of the live site, including the restored infant safe-sleep wording;
- a check on a physical phone (my tests used emulation only).

**Findings:**
- **988 crisis-line links:** the handoff patch brought in `tel:988?oai_link_source=model_response_hotline` and the same `sms:` link on Emergency Help (live since `fe0b34b`). Fixed to `tel:988` / `sms:988` (cache v14); published in PR #26.
- **Issue #22 (HTTP 503):**
  - 7 of 85 hourly monitor runs since 16 Dec failed, each on one different file (5 guide pages, `robots.txt`, `logo.svg`, `index.html`). The next run always passed.
  - A probe of 308 requests across every live page and file returned 308 × 200.
  - Cause: brief GitHub Pages errors, roughly 0.1% of requests, and the monitor retries only on dropped connections, not on a 5xx answer. Nothing is wrong with the site.
  - The monitor now retries a 5xx (PR #27, published; issue #22 closed).
- **Offline (live, Chromium on desktop, Pixel 7 and iPhone 13 emulation):** cache v13; all 36 pages load offline; checkmarks and contacts save offline and survive a reload; no errors.
- **Public links (304 found by rendering every page):**
  - no plain-HTTP links; every outside link opens in a new tab with `noopener`; no broken internal routes;
  - 260 Amazon and Walmart search links are well formed, and a sample of 10 loaded;
  - 24 of 36 official and information links were confirmed loading on the right topic;
  - 12 could not be checked from the AI environment (network blocks or bot protection): ashevillenc.gov, wellnessatnih (NIH), 511 Virginia, census.gov ×2 (including a 2026 press release), the U-M IHPI PDF, healthychildren.org ×3, foodsafety.gov, FSIS, and CDC extreme heat. None was found broken.

## December 17 review: published 20 Dec 2026 (PR #24, merge `fe0b34b`)

Christopher said "merge" in the Claude session. CI (`static`, `browser`) passed on `f801ac9` before the merge.

**Live checks after deploy:**
- the site serves `sos-content-v13`, the new welcome copy and `guides/extreme-heat.html` (200);
- `handoff-test.cjs`: 45/45;
- `devices.cjs`: all five profiles OK;
- `launch-test.cjs`: 27/27 on the second run (the first run hit a temporary GitHub Pages 503 on one guide page).

These are automated browser checks, not physical devices. Pat's review of the preview was not recorded before the merge.

**Rollback:** revert merge `fe0b34b` (previous live `6914699`).

### Before the merge

Pat's cumulative handoff is applied to live `main` (`6914699`) and the review preview has been sent for Pat. Details, the three differences from the patch and the test results are in `docs/REVIEW-2026-12-17.md`. Every automated check passed. Draft PR #24 is open into `main`. Next: Pat reviews the preview; then Christopher approves the merge of PR #24 to publish.

## Revision 8/9 build, 16 Dec 2026 (branch final-phase, not published)

The owner approved the plan with the recommended answers. The homepage, navigation, five new pages, code removal
and Warmth reorder are built on `final-phase`. The live site is unchanged. Details, decisions and open items:
`docs/visual-review/rev9/REVIEW.md`. Next: the owner reviews the previews; then the remaining Revision 8 items
(compact product rows, full section comparison). Publishing needs his separate approval.

## Checkpoint, 16 Dec 2026: start of the final development phase

Christopher moved development priority from the CRM (StrideHawk/BaseHawk, a separate repository) to SOS for the final phase. The CRM was left clean: its PR #16 is in production and nothing is uncommitted there.

**Live:**
- https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ serves `main` at `300ac16` (deployed 13 Dec 2026, cache `sos-content-v7`).
- The live-site monitor runs every two hours and has been green through 16 Dec.
- The release of PRs #4 to #7 (`7e4e944`) and monitoring PR #12 are in production.

**Verified at this checkpoint:** `node tools/qa/run-all.mjs` on `300ac16` passed every step:
- build;
- functional, launch, static-security and browser-security checks;
- header overlap at 24 widths × 3 text sizes;
- devices (desktop 1366, Pixel 7, iPhone 13, iPad portrait and landscape);
- no hero flash.

These are automated browser checks, not physical devices.

**Work branch:** `final-phase`, from `main`. New revisions go here and reach `main` only through a reviewed pull request with Christopher's approval.

**Open pull requests (all drafts except #17; none merged, nothing published):**

| PR | Branch → base | What it holds | State |
| --- | --- | --- | --- |
| #11 | `feature/encrypted-backup` → main | Encrypted backup and restore, app file/share plugins, iOS fixes | Mergeable; based on a pre-release main, so it needs a rebase and re-test before release |
| #13 | `docs/outreach-and-growth` → main | Reviewer candidates, outreach drafts (not sent), growth and revenue plan | Docs only; mergeable |
| #15 | `seo/ai-discovery` → main | Structured data, sourced questions page, AI/search audit | Mergeable |
| #16 | `content/founder-story` → #15 | Founder story, mission, brand identity (draft; founder not named publicly until approved) | Stacked on #15 |
| #18 | `content/after-disaster` → #16 | "After a Disaster: First Steps" research, unpublished | Stacked on #16 |
| #8 | `launch/final-prep` → `security/hardening` | Domain, migration plan, reviewers, launch strategy, release record | Its base was merged in the release; it needs retargeting to main, or closing once its notes are kept |
| #17 | Dependabot → main | upload-artifact 4 → 7 | Mergeable; low risk |

Stale branches already contained in `main` (safe to delete later, with approval): `cursor/sos-content-pack-589e`, `design/*`, `fix/phone-header-overlap`, `launch/prep`, `validation/program`, `security/hardening`, `ops/monitoring`.

**Ready for revisions.** Next: Christopher's revision and design instructions. Approved sections are not redesigned and no feature is removed without his instruction. Before release, the final-phase list:
- feature and content additions;
- design refinement across desktop, tablet and phone;
- emergency information checked against authoritative sources;
- app readiness;
- accessibility, performance, SEO, privacy and security verification;
- broken links and dead code;
- a fully tested production build.

## Where things are
| What | Where |
|---|---|
| Live website | https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ — GitHub Pages from `main`, currently `300ac16` |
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

## Final-phase verification, 16 Dec 2026

Branch `final-phase` only; not published or merged. Full record: `docs/visual-review/rev9/VERIFICATION-2026-12-16.md`.

- Pantry food safety checked against USDA FSIS, FoodSafety.gov and FDA. Outage rule now: discard refrigerated perishables after 4 hours without power, or once above 40°F for 2 hours or more (1 hour above 90°F). Added thermometer targets, refreeze rule, cooler tip, damaged-can wording, FSIS and FDA links.
- At-Home Care revised against Ready.gov and CDC (doctor plus supplier power plans, CDC refrigerated-medicine rule, backup oxygen, device serial numbers, medical ID, registries, backup treatment facility, CO alarms, gas range/camp stove warning).
- 43 of the 50 unpriced products now show researched price ranges (retail listings, 16 Dec 2026). 7 stay pending on purpose. No links added or changed.
- Fire-safety review: all 12 fuel products stay held. CPSC, NFPA, USFA and manufacturer pages could not be read from this environment.
- Photos: dorm image has OpenAI provenance; apartment image replaced with an authorized photograph (docs/ASSET-REGISTER.md); owner confirmed all other images were generated with ChatGPT on his behalf. All photographs are cleared.
- Contact link stays unpublished. Service worker cache `sos-content-v10`.
- Automated QA: functional 60/60, launch 27/27, static security 17/17, browser security 11/11. No physical-device testing.

## Published, 16 Dec 2026

Christopher approved publication after reviewing the private preview. PR #19 merged `final-phase` (3071588) into `main` as b4d988e; GitHub Pages serves it at https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/. CI (static and browser) passed before the merge. Live check after deploy (automated Chromium, desktop and 390 px phone): sw.js cache `sos-content-v10`, new apartment photo byte-identical, five top links, four category photos load, no topic codes, pantry outage rule present, no console errors. Contact link still unpublished.

## Final design refinement and QA, 16 Dec 2026 (branch final-qa, not published)

Homepage alignment fixes (labels, resource icons), phone price-text overflow fix, guide-card descriptions, Ready.gov disability link, heading order on two guides, and a service-worker update fix (cache v11, old caches removed; new `tools/qa/upgrade-test.cjs` 7/7). QA 115/115, 216-page sweep with no overflow or errors, Lighthouse 100 on 61 of 62 runs (homepage mobile 90–95 on the local server, same as production there). Full report: `docs/FINAL-READINESS-2026-12-16.md`. Production remains b4d988e until Christopher authorizes publication.

## Published final QA, 16 Dec 2026

Christopher approved publication after the final-QA preview. PR #20 merged `final-qa` (6c2a2ae) into `main` as 69b66c0, after CI (static, browser) passed. Live check (automated Chromium, 1024 laptop and 390 phone): sw.js `sos-content-v11`, new styles served, four labels 60 px at 1024, eight resource icons 19 px from tile top, no broken images, no horizontal scroll, no console errors, pantry headings h2, Ready.gov people-disabilities link live, Contact still unpublished. Lighthouse on GitHub Pages: homepage mobile 97 and 100 (two runs), desktop 100; accessibility, best practices, SEO 100; pantry and privacy mobile 100/100/100/100.

## Revision 10, 16 Dec 2026 (branch rev10, not published)

Christopher authorized two changes: photo refinements (SOS_Brighter.css, exact values) and the Babies & Kids section with related checklist and cross-category updates. Built on `rev10` from production 69b66c0: fifth household card (AI-generated photo, filter matched to the others), `#babies` guide and `guides/babies.html`, a one-page printable checklist with write-in backup plan, seniors winter guidance, both thermometers in every audience guide, child entries in Pantry, Warmth, Sanitation, Medical, Vehicle and Go Bags. Service worker v12 deletes only `sos-content-v*` caches (v11 deleted every cache on the shared github.io origin). QA 127/127, upgrade 9/9, 222-page sweep clean, Lighthouse 100 on 63 of 64 runs (home mobile 96). Report and open questions: `docs/REVISION-10-REPORT-2026-12-16.md`. Publication needs Christopher's explicit authorization.

Final Revision 10 changes (same branch): AAP verification by ChatGPT recorded (reported by Christopher); comfort items marked awake-time only and infant sleep spaces kept free of soft objects; new homepage audience banner; numbering discrepancy (SOS-18 to SOS-24) recorded; v12 cache protection confirmed and the v11 limitation documented (report section 10). QA 130/130, upgrade 9/9.
