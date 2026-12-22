# Final checklist: the checks that need a person

This is the only list of open human checks for SOS. Everything else is automated:
- `tools/qa/run-all.mjs`: functional, backup, offline, accessibility, security, privacy, layout, device and safety-register checks;
- `tools/qa/coverage-test.cjs`: every page and section for privacy, accessibility, duplicate ids and broken internal links;
- `tools/qa/external-links.mjs`: every outside link (run on demand);
- the hourly live-site monitor;
- the sourced safety register, `docs/validation/VALIDATION-REGISTER.md`, which now must match the live wording or the tests fail.

**Website testing of PR #39 needs no setup:** a temporary HTTPS test site (link on PR #39) and the simple checklist `docs/PR39-TEST-CHECKLIST.md` for Christopher and Pat.

**All hands-on checks are gathered into one session: `docs/FINAL-TEST-SESSION.md`** (about 2½ hours, $0, one iPhone, one Android and a computer). It covers steps 3, 4 and 5 below and the PR #39 backup test on physical devices, with one results sheet (`docs/FINAL-TEST-SESSION-RESULTS.csv`). The sections below explain each step's purpose.

When a step is done, record the result and date in `docs/PROJECT-STATE.md`. That releases the points shown in `docs/QUALITY-SCORECARD.md`.

| # | Check | Who | Time | Points |
| --- | --- | --- | --- | ---: |
| 3 | Real iPhone and Android | Owner | 10 min each | 1.0 |
| 4 | Screen reader on a phone | Owner or tester | 15 min | 1.0 |
| 5 | Search Console and Bing | Owner | 20 min | 0.5 |
| — | Backup on physical phones (PR #39, before publication) | Owner | 75 min | none |
| 6 | Custom domain | Owner decision | n/a | 1.25 |

Steps 3 to 5 bring the evidence-supported score from 96.25 to 98.75. Step 6 brings it to 100.

**Outstanding until confirmed:** the physical phone check (step 3).

## Done

**1. Pat's content review: approved, recorded 22 Dec 2026.** Christopher reported on 22 Dec 2026 that Pat approved categories A, B and C:
- A: the Poison Help card and the restored infant safe-sleep wording;
- B: yes, the 55+ pages should say that older adults should not use fire extinguishers. The wording is prepared on branch `safety/refinements-2026-12-22` and published only on approval;
- C: keep the eight statements that need professional judgment. Five of them were reworded on the live site in the 16–17 Dec revisions, so the checklist quoted older wording. The safety register now quotes the live wording (`docs/validation/VALIDATION-REGISTER.md`, VR-004, VR-007, VR-021, VR-027, VR-029, VR-031, VR-032, VR-033). The meaning is unchanged or narrower, and Pat reviewed the live site.

Pat's approval is a content review, not a professional one. The professional review is listed under "Approvals and reviews" below.

**2. FoodSafety.gov link: loads, recorded 22 Dec 2026.** Christopher reported that ChatGPT independently opened https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage and it loaded. Earlier, an independent fetch loaded the CDC pantry link (HTTP 200, "Keep Food Safe After a Disaster or Emergency").

## 3. Real phones: one iPhone, one Android (10 minutes each)

1. Open https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/#help.
2. Tap **2-1-1** and **1-800-222-1222**. The dialler should open with the number filled in. Do not place the call.
3. Tap **Text 988**. Messages should open addressed to 988. Do not send.
4. Open any checklist, tick two items, then close and reopen the browser. The ticks are still there.
5. Turn on airplane mode, reload, then open Emergency Help and the Water guide. Both load.
6. Add the site to the Home Screen and open it from the icon. It opens without the browser bar.

## 4. Screen reader on a phone (15 minutes; VoiceOver on iPhone or TalkBack on Android)

The automated accessibility-tree test already confirms the names, roles and states that screen readers receive. A person still needs to confirm what is actually spoken on a real device, and how the gestures work:
- On Home, swipe from the top. The first heading read is "SOS Emergency Solutions", and the home cards follow in a sensible order.
- On Emergency Help, each number card is read as a link with its number and purpose.
- On a checklist, each item is read with its checked or unchecked state, and double-tap toggles it.
- The menu opens, and closing it returns you to the Menu button.

## 5. Search Console and Bing (owner, about 20 minutes)

Google has no automatic way to receive the sitemap: it needs Search Console. Bing and the other IndexNow engines already get every page change automatically (the first notice was accepted on 21 Dec 2026). Bing Webmaster Tools still gives reports and control, and it can import the Google property in one step.

1. In Google Search Console, add a URL-prefix property for https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/, choose the **HTML tag** method, and copy only the code inside `content="..."`.
2. In Bing Webmaster Tools, choose **Import from Google Search Console**, or add the site with the **HTML meta tag** method and copy its code.
3. Send both codes to Claude. They go into `tools/site-identity.json` (empty slots are ready), and after one small publish you click **Verify** in each tool.
4. In each tool, submit `sitemap.xml`.

The full steps are in draft PR #15, `docs/launch/SEARCH-CONSOLE-SETUP.md`.

## 6. Custom domain (owner decision)

A domain on a host that sends security headers (HSTS, framing protection) also makes `robots.txt` count for search and AI crawlers. GitHub Pages can do neither on the github.io project address. Options are in `docs/security/HOSTING-AND-DOMAIN.md`. Once a domain and host are chosen, Claude can do the migration.

## Approvals and reviews (no points; each needs a person)

7. **Publish the prepared pull requests.** Each is tested and unpublished. Details are in each PR.
   - PR #39, encrypted backup and restore (replaces PR #11): a new feature.
   - PR #43, safety refinements: the B wording on the 55+ page, FDA medical-device outage guidance on Medical Needs, and the FDA contact-lens water warning. Pat should see the exact wording (quoted in the PR, with phone screenshots).
8. **Professional review** (`docs/validation/PROFESSIONAL-REVIEW-2026-12-22.md`; the PR #43 version adds the FDA items and a source pre-review with a suggested answer for each line). A licensed emergency-medicine clinician or paramedic, a fire-safety professional and a public-health professional each sign off their own section. **Required before PR #43 is published.** Claude checked every statement against its source but is not a licensed reviewer. Choose reviewers (candidates are in draft PR #13) and send the packet. Claude cannot contact them.
9. **Protect the `main` branch** (2 minutes, recommended). Today `main` has no protection rule. In GitHub, go to Settings → Branches → Add rule for `main`: require the `static` and `browser` checks to pass before merging, block force pushes and deletion, and require a pull request. Then no change can reach the website without passing the automated tests.
10. **Optional: tag the recovery point** (1 minute). This environment cannot create tags. The recovery point is commit `9d1e183`, also held by branch `recovery/production-2026-12-22-v20` (`docs/RECOVERY.md`). If you want a permanent tag: GitHub → Releases → Draft a new release → tag `production-2026-12-22-v20`, target that branch.
11. **Backup feature on real devices, before PR #39 is published:** part 3 of `docs/FINAL-TEST-SESSION.md` (website on both phones over local HTTPS, Android app, iOS app via Xcode). The automated phone-emulation test passes 22/22, but it runs Chromium only; Safari, the Files app, the Android file picker and the app share sheets need real phones.
12. **Common Questions page** (draft PR #15). This new page would have 13 question-and-answer pairs, taken word for word from guide text that the safety register marks Consistent, with FAQ structured data for search and AI answers. It is a new public page, so it needs Pat's review and your approval.
