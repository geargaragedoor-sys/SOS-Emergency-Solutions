# SOS Emergency Solutions: quality scorecard

Every point rests on a test, a measurement or a source check listed below. Where evidence needs a person, a real device or an owner decision, the points are withheld, not assumed. Those checks are listed in `docs/HUMAN-CHECKS.md`.

## Current score (phase 2 published, 20 Dec 2026)

| Area | Weight | Before phase 2 (`cc84dca`, v15), re-measured | Live now (`3358e10`, v16) | Points still withheld, and why |
| --- | ---: | ---: | ---: | --- |
| Emergency link reliability | 20 | 19.0 | 19.75 | 0.25: FoodSafety.gov and USDA FSIS block automated checks, so a person must open those 2 links. The other 10 previously unverified links now load and show the expected topic. |
| Safety content validation | 20 | 18.0 | 18.5 | 1.5: Pat's content review is outstanding. The Poison Help 911 line, which left out "can't be awakened" before phase 2, was corrected and published with PR #30 (0.5 restored). |
| Security | 15 | 14.5 | 14.5 | 0.5: GitHub Pages cannot send HTTP security headers. Needs a custom domain on a host that sets them. |
| Accessibility | 15 | 13.5 | 14.0 | 1.0: no screen-reader pass by a person. The text-spacing failure found in phase 2 was fixed and published with PR #30 (0.5 restored). |
| Mobile usability | 15 | 14.0 | 14.0 | 1.0: no check on a physical phone. |
| SEO | 10 | 9.0 | 9.0 | 1.0: sitemap not submitted to Search Console or Bing; `robots.txt` ignored on the github.io project address. |
| AI visibility | 5 | 4.5 | 4.5 | 0.5: same submission and robots limit. |
| **Total** | **100** | **92.5** | **94.25** | **5.75** |

The live site was scored 93.5 at the PR #28 release. Phase 2 found two problems on the live site at that time: the Poison Help 911 line left out "can't be awakened", and the text-spacing failure. The score was therefore re-measured at 92.5. Both are now fixed on the live site. Phase 2 was published on 20 Dec 2026 (PR #30, merge `3358e10`), and the live score is now **94.25**. The steps in "To reach 98–99" close the rest.

**Live checks after the PR #30 deploy** (automated Chromium, not physical devices): cache `sos-content-v16`; the live Emergency Help page has the corrected Poison Help line; monitor 19 ok, including both emergency checks; `site-test` 72/72, `launch-test` 30/30, `handoff-test` 48/48 (including text spacing); devices OK. Offline on Pixel 7 and iPhone 13: home and all 32 in-app sections, all 33 standalone pages after one online visit, saved data survives a reload. The offline script's length threshold flagged 4 short sections, but their text is identical online and offline. Lighthouse mobile: home and `guides/help.html` 100 in every category. Rollback: revert merge `3358e10` (previous live `055105d`).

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

Each step is described in `docs/HUMAN-CHECKS.md`.

| Step | Who | Points |
| --- | --- | ---: |
| Pat reviews the Poison Help card and the infant safe-sleep wording | Pat | 1.5 |
| Open the 2 federal food-safety links | Anyone | 0.25 |
| Real iPhone and Android check | Owner | 1.0 |
| Screen-reader pass (VoiceOver or TalkBack) | Owner or tester | 1.0 |
| Submit the sitemap in Search Console and Bing | Owner | 0.75 |
| Custom domain on a host that sends security headers | Owner decision | 1.25 |

With phase 2 live:
- with every step except the custom domain, the evidence would support 98.75;
- with every step, 100.
