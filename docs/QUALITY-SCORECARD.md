# SOS Emergency Solutions: quality scorecard

Every point rests on a test, a measurement or a source check listed below. Where evidence needs a person, a real device or an owner decision, the points are withheld, not assumed. Those checks are listed in `docs/HUMAN-CHECKS.md`.

## Current score (22 Dec 2026: Pat's review and the FoodSafety.gov check recorded)

| Area | Weight | 21 Dec 2026 (v20) | Now (v20, `9d1e183`) | Points still withheld, and why |
| --- | ---: | ---: | ---: | --- |
| Emergency link reliability | 20 | 19.75 | 20.0 | None. FoodSafety.gov: ChatGPT opened it independently (reported by Christopher, 22 Dec 2026). CDC pantry link and 10 more federal links: HTTP 200 to an independent fetch on 22 Dec 2026. The other 28 outside links answer 200 from here (`tools/qa/external-links.mjs`). |
| Safety content validation | 20 | 18.5 | 20.0 | None withheld. Pat approved categories A, B and C (reported by Christopher, 22 Dec 2026). The register was re-mapped to the live wording (34 entries quoted pre-17 Dec text), with no verdict changed, and a test now fails if it drifts. Professional review of 9 statements is still recommended (`docs/validation/PROFESSIONAL-REVIEW-2026-12-22.md`); it was never part of these points. |
| Security | 15 | 14.5 | 14.5 | 0.5: GitHub Pages cannot send HTTP security headers. Needs a custom domain on a host that sets them. |
| Accessibility | 15 | 14.0 | 14.0 | 1.0: no screen-reader pass by a person. New on 22 Dec: axe finds no WCAG 2.2 A/AA issue on any of the 32 standalone pages, and Lighthouse scores 100 for accessibility on all 33 sitemap pages. Six product cards on Emergency Food repeated an HTML id (invalid HTML; not a WCAG 2.2 failure); fixed and live in v21 (PR #40). |
| Mobile usability | 15 | 14.0 | 14.0 | 1.0: no check on a physical phone. Found after phase 4: the printable fill-in lines were cut off on phones in 25 of 36 sections (WCAG 1.4.10). Fixed and published with PR #37, and guarded by a new test across all sections. No points were held for it, so the score is unchanged. |
| SEO | 10 | 9.25 | 9.25 | 0.75: site not verified in Google Search Console or Bing Webmaster Tools; `robots.txt` ignored on the github.io project address. Bing and the other IndexNow engines now receive every page change: the first notice (all 33 pages) was accepted with HTTP 202 on 21 Dec 2026 (0.25 released). |
| AI visibility | 5 | 4.5 | 4.5 | 0.5: same submission and robots limit. |
| **Total** | **100** | **94.5** | **96.25** | **3.75** |

**22 Dec 2026:** **96.25**, up from 94.5, because of two pieces of evidence reported by Christopher: Pat's approval of categories A, B and C (+1.5) and ChatGPT's independent check that FoodSafety.gov loads (+0.25). No site change was needed for either. Also new and evidence-backed: the safety register matches the live wording again, privacy and accessibility are tested on every page, all outside links are accounted for, and Lighthouse scores 100 on all 33 pages (one page 99 for performance, which varies run to run). Details: `docs/PROJECT-STATE.md`.

**Phase 5 and PR #37 (21 Dec 2026):** published and verified live (cache v20). The score stays **94.5**: the link points wait for FoodSafety.gov to be opened by a person, and the reflow defect was found on the live site and fixed in the same release. Release details and tests: `docs/PROJECT-STATE.md`. Rollback: revert `f68809a`, then `32e17d8`.

**Phase 4:** the live score was 94.25 at the PR #32 release. Phase 4 found the keyboard gap in largest-text mode, so the score was re-measured at 94.0. PR #34 fixed it and was published on 21 Dec 2026 (merge `96d2981`). The first IndexNow notice was accepted, so the live score is now **94.5**.

**Live checks after the PR #34 deploy:**
- cache `sos-content-v18`; the IndexNow key file is served;
- the `indexnow` workflow sent 33 pages: HTTP 202 Accepted;
- monitor 19 ok, including the new stuck-deploy check;
- `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48, `offline-test` 8/8, `a11y-tree-test` 12/12, `axe-modes-test` 4/4, devices OK;
- Lighthouse mobile: home and `guides/pantry.html` 100 in every category;
- the new descriptions are served.

Rollback: revert merge `96d2981` (previous live `ea06b53`).

The live site was scored 93.5 at the PR #28 release. Phase 2 found two problems on the live site at that time: the Poison Help 911 line left out "can't be awakened", and the text-spacing failure. The score was therefore re-measured at 92.5. Both are now fixed on the live site. Phase 2 was published on 20 Dec 2026 (PR #30, merge `3358e10`), and the live score is now **94.25**. The steps in "To reach 98–99" close the rest.

**Live checks after the PR #30 deploy** (automated Chromium, not physical devices): cache `sos-content-v16`; the live Emergency Help page has the corrected Poison Help line; monitor 19 ok, including both emergency checks; `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48 (including text spacing); devices OK. Offline on Pixel 7 and iPhone 13: home and all 32 in-app sections, all 33 standalone pages after one online visit, saved data survives a reload. (An early offline script used a text-length threshold and wrongly flagged 4 short sections; phase 3 replaced it with `tools/qa/offline-test.cjs`, which compares each section offline with its online render.) Lighthouse mobile: home and `guides/help.html` 100 in every category. Rollback for PR #30: revert merge `3358e10`.

**Live checks after the PR #32 deploy (21 Dec 2026):** cache `sos-content-v17`; monitor 19 ok; `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48, `offline-test` 8/8, `a11y-tree-test` 10/10, devices OK; Lighthouse mobile 100 in every category on home and `guides/help.html`. Rollback: revert merge `86fe025` (previous live `4b00a20`).

## Phase 4 (PR #34, published 21 Dec 2026, merge `96d2981`)

**Search engine and AI visibility**
1. **Descriptions.** Search-result descriptions are now 90 to 160 characters on every page.
   - Before, Emergency Pantry had 23 characters ("Shop your pantry first!"), Practical Skills 38 and Specialty Kits 68. Each now has a short description built only from its own visible headings.
   - The home description was 238 characters, so results cut it off. It now has 154, in the same wording.
   - The descriptions are kept in `tools/site-identity.json`.
2. **Last-changed dates in the sitemap.** Every page now has a `<lastmod>` date. The build keeps a fingerprint of each page's content in `tools/page-dates.json`, and a page's date changes only when what it shows changes. The home page's fingerprint covers the app files that make up its content. The starting dates come from git history.
3. **IndexNow (Bing, Yandex, Seznam, Naver and others).** These engines accept "this page changed" notices from a site that publishes a key file. Google does not take them.
   - The build publishes the key (public by design) as a `.txt` file.
   - A new workflow, `.github/workflows/indexnow.yml`, waits after each publish until GitHub Pages serves the new sitemap. It then sends the pages whose date changed (`tools/indexnow.mjs`).
   - It needs no account and no secrets, and it can send nothing before a publish. The first publish sends all 33 pages, so Bing gets the sitemap without Bing Webmaster Tools.
   - Bing Webmaster Tools verification is still the owner's step, for reports and control.
4. **Ready for the verification codes.** `tools/site-identity.json` has empty slots for the Google and Bing verification codes. Once the owner has the codes, filling them in and rebuilding adds the tags to the home page only. This is ported from draft PR #15, along with the Organization note "Not affiliated with any government agency."
5. **New test `tools/qa/seo-test.mjs`** (in `run-all` and CI):
   - robots rules for 11 search and AI crawlers;
   - sitemap addresses and dates;
   - the IndexNow key file;
   - canonicals;
   - title and description lengths, with no duplicates;
   - structured data that matches the visible text;
   - brand consistency;
   - no personal data in addresses or crawlable pages.

   Removing one description makes it fail, as it should.

**Accessibility**
6. **Every section, every display mode.** The new test `tools/qa/axe-modes-test.cjs` runs axe (WCAG 2.0, 2.1 and 2.2, A and AA) on all 36 sections, with folded lists opened. It covers standard, largest text, high contrast, and both together, at phone size, and checks first that each mode is really applied. A first version of the test changed only the `#` address, so the saved display setting never took effect; the test now reloads.
7. **Wide tables are keyboard-reachable.** The test found the WCAG 2.1.1 gap: in largest-text mode on a phone, the portion tables on Food and Emergency Pantry are about 30 px too wide and scroll sideways, but a keyboard could not reach them.
   - Such a table now becomes a named region ("Build a 7- or 14-day pantry, table, scrolls sideways") that Tab reaches and the arrow keys scroll.
   - A table that fits stays out of the tab order, and a table inside a closed folded list is re-checked when the list opens.
   - Nothing looks different until the table has keyboard focus.
   - `a11y-tree-test` checks both cases.

**Reliability**
8. **Stuck deploys now raise an alert.** The hourly monitor compared the live offline cache with the repository but only warned on a mismatch. It now also compares the sitemap, which changes whenever any page changes. If a change is more than 45 minutes old and still not live, the scheduled run fails and opens the alert issue. Pull-request runs only warn, because a branch is expected to differ. The failure path was tested with a shortened threshold.

**Security review, no change needed:** secret scanning, push protection and Dependabot security updates are on. Workflows have read-only permissions, plus issue writing for the monitor alert only. The new IndexNow workflow is read-only and uses no secrets. One owner decision: `main` has no branch protection rule (see `docs/HUMAN-CHECKS.md`, step 7).

**Design:** full-page screenshots of the live site and the branch match at 7 widths on 4 pages. The only differences were render noise, which the live site also shows against itself.

## Phase 3 (PR #32, published 21 Dec 2026, merge `86fe025`)

Phase 3 changes no points. The remaining 5.75 points all need a person or an owner decision, now gathered in one final checklist, `docs/HUMAN-CHECKS.md`. Phase 3 strengthens the evidence behind the existing points, and narrows what those people have to check.

1. **Offline test rebuilt** (mobile usability, emergency links). `tools/qa/offline-test.cjs` replaces the old scratch script, whose text-length threshold flagged 4 short but working sections (Singles and Families, First Response Bin, Practical Skills, Budget Kits).
   - The new test compares every in-app section offline with its online render: same heading, same text.
   - It reads the section list from the app itself, so it covers all 35 sections; the old script covered 32.
   - Each offline load is a full page load with the browser's HTTP cache cleared, so only the site's offline storage can answer. The old script changed only the `#` address, so nothing reloaded, and the browser cache could answer too. It could not have caught a broken offline mode.
   - `OFFLINE_SELFTEST=1` wipes the offline storage first. 6 of the 8 checks then fail, which proves the test catches a real break.
   - The test is now part of `run-all`, so it runs in CI on every pull request.
2. **What a screen reader is given** (accessibility). `tools/qa/a11y-tree-test.cjs` reads Chromium's accessibility tree at phone size: landmarks; one level-1 heading; a spoken name for every control and image; the menu's collapsed and expanded state, and focus returning to the Menu button on Escape; every Emergency Help call and text link spoken with its number and purpose; no skipped heading levels; checklist items exposed as checkboxes whose state changes when toggled. It found one gap: the app had no level-1 heading.
3. **Level-1 heading** (accessibility). The app's pages started at level 2. A visually hidden "SOS Emergency Solutions" heading now opens the page for screen readers. Full-page screenshots of the live site and the branch match at 7 widths on 4 pages; the only differences were render noise, and the live site differs from itself the same way.
4. **Safety register: no statement left unverified** (safety content). Source pages opened on 21 Dec 2026:
   - fire extinguishers (previously "Not verified"): USFA;
   - candles in an outage: USFA and Red Cross;
   - damaged cans: FDA;
   - lithium batteries: USFA, plus state fire services.

   The register now reads: 27 consistent, 3 corrected and live, 5 partly verified and 3 for professional review. Those 8, and one new question (USFA advises that older adults not use fire extinguishers), are in Pat's part of the checklist.
5. **Maintenance.** Cache `sos-content-v17`. The monitor workflow's `actions/upload-artifact` moves from v4 to v7, the same change as Dependabot's PR #17: v4 runs on Node 20, which GitHub is retiring.

## Phase 2 fixes (PR #30, published 20 Dec 2026, merge `3358e10`)

1. **Poison Help: when to call 911** (safety content). The official guidance from National Capital Poison Center (poison.org, an accredited U.S. poison center) is: "If the individual collapses, has a seizure, has trouble breathing, or can't be awakened: Call 911 IMMEDIATELY." Before PR #30 the site's line left out "can't be awakened". The live site now reads: "Call 911 instead if someone collapses, has a seizure, has trouble breathing, or can't be awakened." The rest of the row was checked and is unchanged:
   - 1-800-222-1222 (poison.org, America's Poison Centers, MedlinePlus);
   - "free" and "confidential" (MedlinePlus, poison.org);
   - "24/7" ("24 hours a day, 7 days a week", MedlinePlus; "24/7/365 at no cost", America's Poison Centers).

   *Pat to review.*
2. **Text spacing (WCAG 1.4.12)** (accessibility). When a user applies the WCAG text-spacing settings on a 320 px phone, the "Living Independently 55+" home card cut off "Independently" and pushed its › arrow out of the card. The label column can now shrink, and a long word breaks only when it cannot fit. At normal spacing the home page is pixel-identical at 320, 360, 390, 430, 768, 1024 and 1366 px.
3. **Hourly monitor now watches the emergency numbers** (emergency links). `tools/monitor/live-check.mjs` fails if the published Emergency Help page loses any quick-number call or text link, if a link carries anything but a plain number, or if the Poison Help 911 line changes. Before publication it flagged the missing "can't be awakened" wording on the live site; since publication both checks pass.
4. **Outside links verified** (emergency links). After the owner allowed those sites in the AI environment, 10 of the 12 previously unverified links loaded with the expected page. The site's facts taken from them match their sources:
   - Asheville lifted its boil-water notice system-wide on November 18, 2024;
   - Census: 38.5 million one-person households (29%) in 2024, and 40.5 million (30%) in 2026;
   - University of Michigan poll (2019): 29% of adults 50 to 80 had a stocked emergency kit.

**Deeper accessibility audit, no other failures:**
- keyboard: every stop shows a visible focus marker, there are no traps, and Emergency Help is reachable;
- reflow: no sideways scroll on any page at 320 px or at the 200% zoom equivalent (640 px);
- reduced motion: no animation runs when the device asks for reduced motion;
- call links: each is announced with its number and its purpose;
- checkboxes: each sits inside a clickable row of about 239×73 px, above the WCAG 2.2 target-size minimum.

**New tests:** text spacing on the home cards (`handoff-test`), the Poison Help 911 wording on the static page (`launch-test`), and the monitor's two emergency checks.

## Phase 1 fixes (PR #28, published 20 Dec 2026)

1. **Poison Control number missing** (emergency links, safety content). Two checklists tell people to print contacts "including poison control", but the number appeared nowhere. Emergency Help's Quick Numbers now include **Poison Help, 1-800-222-1222**, tap to call, with a "call 911 instead" line for collapse, seizure or trouble breathing. The section summary lists it too. *Needs Pat's review: new safety wording.*
2. **Static Emergency Help page had no quick numbers** (emergency links, SEO). `guides/help.html`, the page search engines index, did not show 911, 2-1-1, 988, Poison Help or Eldercare as links: the page builder skipped that part of the section and its number list ignored the section's real numbers. It now shows the same cards and links as the app.
3. **Phone numbers split across lines** (mobile usability). On phones "2-1-1" broke into "2- / 1- / 1" and the 800 numbers into four lines; at tablet width the 800 numbers split in two. Each number now stays on one line from 320 px to desktop. A long number sits above its description on phones; 911, 2-1-1 and 988 look as before.
4. **No structured data on guide pages** (SEO, AI visibility). Only the home page had it. Every guide now carries Article and BreadcrumbList data, the guide index CollectionPage, and privacy WebPage, all generated from the visible text. Taken from draft PR #15 without its new Common Questions page, which needs content approval.

Not changed: design, colours, wording (apart from the Poison Help row and summary), product lists, saved-data keys and app behaviour.

## Evidence

**Live site before PR #28 (20 Dec 2026):**
- Lighthouse 13.9 mobile on all 33 sitemap pages: 100/100/100/100 (performance, accessibility, best practices, SEO) on every page.
- `site-test` (72), `launch-test` (27), `devices` (5 profiles): all passed against the live site.
- Live-site monitor: 17 ok, 0 failed. All 80 published files returned 200; no 503s.
- Offline (desktop, Pixel 7 and iPhone 13 emulation): home and all 32 in-app sections load with no connection; the 33 standalone pages load offline after one online visit (they are cached on first view, by design); saved data survives an offline reload.
- Safety statements: 82 numeric or rule statements checked against USDA/FoodSafety.gov (outage food safety), CDC (carbon monoxide, generators, water, handwashing), NWS (lightning, vehicle), NIA (indoor temperature for older adults) and AAP (safe sleep). No errors found.
- Phone links: every `tel:` and `sms:` link is a plain number (test added with PR #26).
- Workflows: read-only permissions, no secrets, no `pull_request_target`.

**PR #28 and PR #30:** see "Test results" in each pull request; `run-all`, the upgrade tests and the new checks are listed there. Live checks after each release are in `docs/PROJECT-STATE.md`.

Automated checks added with PR #28:
- Emergency Help must have call links for 2-1-1, 988 (call and text), Poison Help and Eldercare (call and text), and no number may split across lines at 320, 390 or 768 px. Before PR #28 the live site failed this check (missing Poison Help link, wrapped numbers); it passes now.
- The static Emergency Help page must carry every quick-number link.
- Every guide, index and privacy page must have valid structured data, and each guide's Article headline must match its visible heading.

## To reach 98–99

Each step is described in the final checklist, `docs/HUMAN-CHECKS.md`.

| Step | Who | Points |
| --- | --- | ---: |
| Real iPhone and Android check | Owner | 1.0 |
| Screen-reader pass (VoiceOver or TalkBack) | Owner or tester | 1.0 |
| Verify the site in Google Search Console and Bing, and submit the sitemap | Owner | 0.5 |
| Custom domain on a host that sends security headers | Owner decision | 1.25 |

From 96.25:
- the first three steps bring the evidence-supported score to 98.75, inside the 98–99 target;
- with the custom domain, 100.
