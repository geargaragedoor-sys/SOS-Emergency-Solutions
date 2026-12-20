# SOS Emergency Solutions: quality scorecard

Measured 20 Dec 2026 on the live site (`main` at `d8ea107`, cache v14) and on branch `quality/program-20261220` (cache v15).

**Published 20 Dec 2026 in PR #28 (merge `cc84dca`). The live site now scores 93.5**; the live re-checks are in `docs/PROJECT-STATE.md`.
Every point below rests on a test, a measurement or a source check listed under "Evidence". Where evidence needs a person or a device the AI does not have, the points are withheld, not assumed.

## Score

| Area | Weight | Before (live `d8ea107`) | After (branch) | Points withheld after the branch, and why |
| --- | ---: | ---: | ---: | --- |
| Emergency link reliability | 20 | 17.0 | 19.0 | 1.0: 12 official outside links could not be opened from the AI environment (network blocks or bot protection). A person needs to click them once. |
| Safety content validation | 20 | 18.5 | 18.5 | 1.5: Pat's final content review of the live site is outstanding, including the restored infant safe-sleep wording. |
| Security | 15 | 14.5 | 14.5 | 0.5: GitHub Pages cannot send HTTP security headers, so the policy is a page meta tag and framing by other sites cannot be blocked. Needs a custom domain behind a host that sets headers. |
| Accessibility | 15 | 14.0 | 14.0 | 1.0: automated checks only (axe and Lighthouse). No screen-reader pass (VoiceOver or TalkBack) by a person. |
| Mobile usability | 15 | 13.5 | 14.0 | 1.0: no check on a physical phone (emulation only). |
| SEO | 10 | 8.5 | 9.0 | 1.0: on the github.io project address, `robots.txt` is ignored (crawlers read it only at the host root) and the sitemap has not been submitted to Google Search Console or Bing. Owner steps. |
| AI visibility | 5 | 4.0 | 4.5 | 0.5: same robots and submission limit as SEO. |
| **Total** | **100** | **90.0** | **93.5** | **6.5** |

"Before" also withheld points for the four deficiencies fixed on the branch: Poison Help missing (1.0) and no quick numbers on the static Emergency Help page (1.0) under emergency links; numbers splitting on phones (0.5) under mobile; no structured data on guide pages (0.5 SEO, 0.5 AI visibility).

98–99 is reachable, but only with the steps in "To reach 98–99", which need a person, a device or an owner decision. The score is not raised until they are done.

## Deficiencies found and corrected on the branch

1. **Poison Control number missing** (emergency links, safety content). Two checklists tell people to print contacts "including poison control", but the number appeared nowhere. Emergency Help's Quick Numbers now include **Poison Help, 1-800-222-1222**, tap to call, with a "call 911 instead" line for collapse, seizure or trouble breathing. The section summary lists it too. *Needs Pat's review: new safety wording.*
2. **Static Emergency Help page had no quick numbers** (emergency links, SEO). `guides/help.html`, the page search engines index, did not show 911, 2-1-1, 988, Poison Help or Eldercare as links: the page builder skipped that part of the section and its number list ignored the section's real numbers. It now shows the same cards and links as the app.
3. **Phone numbers split across lines** (mobile usability). On phones "2-1-1" broke into "2- / 1- / 1" and the 800 numbers into four lines; at tablet width the 800 numbers split in two. Each number now stays on one line from 320 px to desktop. A long number sits above its description on phones; 911, 2-1-1 and 988 look as before.
4. **No structured data on guide pages** (SEO, AI visibility). Only the home page had it. Every guide now carries Article and BreadcrumbList data, the guide index CollectionPage, and privacy WebPage, all generated from the visible text. Taken from draft PR #15 without its new Common Questions page, which needs content approval.

Not changed: design, colours, wording (apart from the Poison Help row and summary), product lists, saved-data keys and app behaviour.

## Evidence

**Live site, before the branch (20 Dec 2026):**
- Lighthouse 13.9 mobile on all 33 sitemap pages: 100/100/100/100 (performance, accessibility, best practices, SEO) on every page.
- `site-test` (72), `launch-test` (27), `devices` (5 profiles): all passed against the live site.
- Live-site monitor: 17 ok, 0 failed. All 80 published files returned 200; no 503s.
- Offline (desktop, Pixel 7 and iPhone 13 emulation): home and all 32 in-app sections load with no connection; the 33 standalone pages load offline after one online visit (they are cached on first view, by design); saved data survives an offline reload.
- Safety statements: 82 numeric or rule statements checked against USDA/FoodSafety.gov (outage food safety), CDC (carbon monoxide, generators, water, handwashing), NWS (lightning, vehicle), NIA (indoor temperature for older adults) and AAP (safe sleep). No errors found.
- Phone links: every `tel:` and `sms:` link is a plain number (test added with PR #26).
- Workflows: read-only permissions, no secrets, no `pull_request_target`.

**Branch:** see "Test results" in the pull request; `run-all`, the upgrade test from live v14 and the new checks are listed there.

New automated checks on the branch:
- Emergency Help must have call links for 2-1-1, 988 (call and text), Poison Help and Eldercare (call and text), and no number may split across lines at 320, 390 or 768 px. Against the live site this check fails, as expected, on the missing Poison Help link and on wrapped numbers at all three widths.
- The static Emergency Help page must carry every quick-number link.
- Every guide, index and privacy page must have valid structured data, and each guide's Article headline must match its visible heading.

## To reach 98–99

| Step | Who | Points |
| --- | --- | ---: |
| Pat reviews the live site, including infant safe sleep and the new Poison Help row | Pat | 1.5 |
| One person clicks the 12 unverified official links (listed in `docs/PROJECT-STATE.md`) | Owner or Pat | 1.0 |
| Check on a physical iPhone and Android phone (Emergency Help numbers dial, offline, saving) | Owner | 1.0 |
| Screen-reader pass of Home, Emergency Help and one checklist (VoiceOver and TalkBack) | Owner or tester | 1.0 |
| Submit the sitemap in Google Search Console and Bing Webmaster Tools (steps in draft PR #15, `docs/launch/SEARCH-CONSOLE-SETUP.md`) | Owner | 0.75 (SEO 0.5, AI 0.25) |
| Custom domain on a host that sends security headers (also makes `robots.txt` count) | Owner decision | 1.25 (security 0.5, SEO 0.5, AI 0.25) |

With every step but the custom domain, the evidence would support about 98.75; with all of them, 100.
