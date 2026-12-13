# Prelaunch audit — SOS Emergency Solutions

Audited 13 Dec 2026 on branch `launch/prep`, which builds on draft PR #4 `design/photo-match`.
"Fixed" means changed on this branch and tested; nothing is live until Christopher approves a merge.
All tests were automated (Chromium, Playwright). No physical phones or tablets were used.

## Summary

| Area | Result |
|---|---|
| Emergency guidance | 1 blocker fixed (unverified notes were public). 11 guides flagged for qualified review before wide promotion. |
| Privacy | Pass. No accounts, cookies, analytics or uploads. One data-loss risk on iPhone Safari, mitigated. Privacy page added. |
| Security | Pass. No script injection through any form, search or address. Content Security Policy added. |
| Personal information | Pass. No personal data in the code or pages. Internal docs removed from the public site. |
| Links | Pass for every internal link and file. External links exist, but status codes could not be checked from here. |
| Offline | Pass. The site works offline after the first visit, and the upgrade from the live version keeps saved data. The apps bundle every file. |
| Existing functionality | Pass. 55/55 portable functional checks, 57/57 with the upgrade test, and 26/26 launch checks. |

## 1. Emergency guidance

### Fixed: internal editorial notes were visible to the public (live site too)
The live site shows content-pack notes meant for editors:
- SOS-12: "Historical note, not yet cleared for publication … The pack says to verify that account before publication."
- SOS-03: "These time rules should be checked against current USDA or CDC guidance before publication."
- Why Preparedness Matters: "Figures carried from the earlier framework. Verify them before publication." and "Source check needed before release."
- Product EF-19: "Confirm these time rules with current USDA or CDC guidance before you rely on them."

Each claim was checked against published sources and rewritten with its source:

| Claim | Verified source | Action |
|---|---|---|
| 38.5 million one-person households, 29% (2024) | U.S. Census Bureau, *America's Families and Living Arrangements: 2024* press release | Kept, source named |
| Older adults without an emergency kit ("71%") | U of Michigan National Poll on Healthy Aging, Sept 2019: "fewer than a third" of adults 50–80 had a kit | Reworded to match the source |
| 75% of powered-medical-equipment users lack backup power | Same poll: "only about a quarter" had backup power | Reworded to match the source |
| "50% of renters had no emergency plan" (FEMA 2024) | No 2024 FEMA renter figure found | **Removed** (in git history if a source turns up) |
| I-95 near Fredericksburg, Jan 2022, "more than 24 hours" | News reports (AccuWeather, WJLA, Jan 4 2022): hundreds stranded overnight, some 20 hours or more | Reworded to "20 hours or more" |
| Fridge 4 h, full freezer 48 h, half 24 h, 40°F, 2 h | USDA FSIS and FoodSafety.gov power-outage guidance | Kept, source named |

Remaining internal wording, left unchanged because it is editorial and needs the owner's choice:
- "the pack" appears 58 times, e.g. "Planning figures from the pack".
- "Not a finished shopping card" appears 23 times.

Suggested replacements are "planning estimates" and "Not a finished purchase card", which is already the in-app label.

### Needs qualified professional review before wide promotion
The guidance is carefully hedged. It defers to labels, local officials, pharmacists and vets, and fuel-burning products have no shopping links. Even so, these topics carry injury or health risk and should be reviewed by a qualified professional. List the reviewer's name and date on the About page once done.

| Guide | Topic and risk | Reviewer |
|---|---|---|
| SOS-10 Medical and First Aid | Over-the-counter medicines, first-aid supplies, contact lenses, dentures | Pharmacist or physician |
| SOS-09 Senior and Mobility | Powered medical equipment, oxygen, mobility and falls | Physician, nurse or occupational therapist |
| SOS-17 Safety First | Carbon monoxide, generators (20 ft rule), batteries and charging, fire | Fire marshal or fire-safety professional |
| SOS-04 Emergency Cooking | Butane, canned heat and fondue stands indoors | Fire marshal |
| SOS-05 Warmth | Space heaters (3 ft rule), indoor tents, hypothermia | Fire marshal; physician for cold exposure |
| SOS-02 Water and SOS-08 Sanitation | Purification tablets, bleach, human waste handling | Local public-health office |
| SOS-03 Emergency Food | Food-safety time rules (now sourced to USDA) | Covered by source; optional dietitian |
| SOS-07 Weather-Specific | Lightning (30-minute rule), storm shelter actions | Emergency manager or National Weather Service material |
| SOS-12 Vehicle | Stranded-vehicle advice, exhaust and carbon monoxide | Emergency manager |
| SOS-13 Pets | Pet medicines, cleaners | Veterinarian |
| Students and Dorm Rooms | Housing rules, appliances | Campus housing or safety office |

Legal review before commercial launch:
- Terms of use and disclaimer. A short disclaimer is in the footer and on every guide page.
- Affiliate disclosure wording.
- Trademark clearance for "SOS Emergency Solutions" (no ® is shown, as required).
- Which legal entity publishes the apps.

## 2. Privacy
- **Data stays local.** Checklists, contacts, the medical form, inventory and settings are kept in `localStorage` on the device and are never uploaded. A test confirmed no requests go to any other website with default settings.
- **No tracking.** There are no cookies, ads, trackers or third-party fonts.
- **Analytics are off.** The hook (Cloudflare Web Analytics) is cookieless and skips visitors who send Do Not Track or Global Privacy Control. Both behaviours are tested.
- **Risk fixed: iPhone Safari may delete website storage after 7 days without a visit.** WebKit caps script-written storage for sites not added to the Home Screen.
  - Mitigation: the app now asks the browser for persistent storage on the first save.
  - The native iPhone app and Home Screen installs are not affected.
  - Recommended (owner wording): a one-line tip on the contacts and medical pages: "On iPhone, add this guide to your Home Screen or print a copy so your plan is never cleared."
- **Medical form.** It is not encrypted on the device. Anyone using the device can read it, and the in-app warning already says so. Suggested future improvement, kept free: an optional on-device PIN. Its trade-off is that a forgotten PIN means lost data.
- **Privacy page added.** `privacy.html` is generated from `js/config.js`, so it always matches the actual settings. A **contact email is still needed**; both app stores require one.

## 3. Security
- **Script injection test.** Payloads went into every contact, medical and inventory field, the search box and the URL hash. Nothing executed. All user text is escaped before display.
- **Content Security Policy.** Only the site's own scripts can run, plus one hashed line. Nothing loads from other websites, and plugins and form posts are blocked.
  - Guide and privacy pages allow no scripts at all.
  - `tools/build.mjs` keeps the hash current, and the tests fail if it is stale.
- **Other protections.** A referrer policy is set. Outbound links use `noopener noreferrer`, plus `sponsored` when affiliate links are switched on.
- **Platform limit.** GitHub Pages cannot send security headers such as clickjacking protection (`frame-ancestors`). A custom domain behind a CDN could add them later. Low risk: the site has no login or actions to hijack.
- **Dependencies.** There are none at runtime. The app wrapper uses `@capacitor/*` 9.2.0, and `npm audit` finds 0 vulnerabilities. I removed `@capacitor/assets` (it had 4 moderate advisories) and generate icons with our own script.

## 4. Personal information
- No names, emails, phone numbers or keys appear in the code or pages. Test data is fictional ("TEST …", 555 numbers).
- **Internal documents were public.** The live site serves `UPGRADE-NOTES.html` and `docs/MOBILE-APP-REQUIREMENTS.html`. `_config.yml` now keeps `docs/`, `tools/`, `app/`, `store/` and the notes off the website. A local Jekyll build confirmed this.
- **Approved-mockup screenshot.** The cropped mockup in `docs/visual-review` contains no browser tabs. The uncropped original was never committed.

## 5. Links
- Internal links, routes and files: all pass (no 404s on any page, guide page or the sitemap).
- External links:
  - Amazon, Walmart and Dollar Tree search links.
  - `cdc.gov/water-emergency/` and `ready.gov/water`. Both pages exist and match the site's guidance (1 gallon per person per day, 3 days, 2 weeks if possible).
  - The GitHub privacy statement link on the privacy page.
  - The network here blocks those hosts, so their live status codes were not checked.
- Ready.gov currently shows a notice that the site is being updated, so recheck that link at launch.

## 6. Offline
- **Website:** works offline after the first visit. Tested: home, photos and the water calculator with no connection.
- **Upgrade:** moving from the live version keeps ticks, owned items and contacts. Tested 84e1085 → v5.
- **Native apps:** every file ships inside the app, so they work offline from the first launch. The service worker is skipped inside the app to avoid stale copies after app updates.

## 7. Existing functionality
- **Portable functional suite:** 55/55 checks (`tools/qa/site-test.cjs`), plus the upgrade test, 57/57 when its setup is available. It covers saved data, menus, search, print, the water calculator, offline use, six device sizes, links and axe WCAG 2 A/AA.
- **Launch checks:** 26/26 (`tools/qa/launch-test.cjs`). They cover the security policy, no outside requests, affiliate on and off, analytics opt-outs, the institution line, guide pages, the sitemap and the privacy page.
- **Layout:** no header overlap at 24 widths × 3 text sizes, and the device checks pass on desktop, Pixel 7, iPhone 13 and iPad in both orientations.
