# Final checklist: the checks that need a person

This is the only list of open human checks for SOS. Everything else is automated:
- `tools/qa/run-all.mjs`: functional, offline, accessibility tree, security, layout and device tests;
- the hourly live-site monitor;
- the sourced safety register, `docs/validation/VALIDATION-REGISTER.md`.

When a step is done, record the result and date in `docs/PROJECT-STATE.md`. That releases the points shown in `docs/QUALITY-SCORECARD.md`.

| # | Check | Who | Time | Points |
| --- | --- | --- | --- | ---: |
| 1 | Content review | Pat | about 30 min | 1.5 |
| 2 | Open the FoodSafety.gov link | Anyone | 1 min | 0.25 |
| 3 | Real iPhone and Android | Owner | 10 min each | 1.0 |
| 4 | Screen reader on a phone | Owner or tester | 15 min | 1.0 |
| 5 | Search Console and Bing | Owner | 20 min | 0.5 |
| 6 | Custom domain | Owner decision | n/a | 1.25 |

Steps 1 to 5 bring the evidence-supported score to 98.75. Step 6 brings it to 100.

**Outstanding until confirmed:** Pat's final content review (step 1) and the physical phone check (step 3).

**Pat's approval (21 Dec 2026):** Christopher reports that Pat has already approved. No written record says what Pat reviewed or when. To release step 1, record which items below (A, B and C) Pat's approval covered and its date; items it did not cover stay open.

## 1. Pat: content review (about 30 minutes)

Review on the live site, https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/. For each item, record "approved" or the change wanted.

**A. Wording added or restored since Pat's last review**
- Emergency Help → Quick Numbers → **Poison Help**: "Poison Help. Free, confidential expert advice 24/7 for a possible poisoning, including medicines, household chemicals, and carbon monoxide. Call 911 instead if someone collapses, has a seizure, has trouble breathing, or can't be awakened." The 911 conditions follow National Capital Poison Center (poison.org).
- Babies & Littles → the restored infant safe-sleep wording.

**B. One question from the latest source check**

Safety First → fire extinguishers. The U.S. Fire Administration says young children and older adults should not use fire extinguishers. The site says: "Fight a small fire only if you are trained and the way out is clear. Otherwise leave and call 911." Should the 55+ pages also say that older adults should leave and call 911 rather than use an extinguisher?

**C. Statements that need professional judgment**

Each of these was checked against official sources, and none conflicts with them. Each is still a safety judgment rather than a quoted rule. Keep or change each one:

| Page | Statement | Why it needs a person |
| --- | --- | --- |
| Safety First | "A carbon monoxide alarm does not make unsafe equipment safe." | A safety position; CPSC supports the idea |
| Vehicle | "Never use candles or fuel-burning heaters in a vehicle." | Federal carbon monoxide guidance names homes, tents and campers, not cars |
| Medical | "Do not skip, ration, share, or change doses on your own." (with the pharmacist emergency supply) | Medication advice |
| Medical | "Alcohol and peroxide are not for routine open-wound cleaning in this guide." | First-aid advice |
| Medical | Powered medical equipment plan | Should it mention the electric utility's medical or life-support registry? |
| Medical | "Prefer glasses when hygiene is limited." | Reasonable, but not a quoted rule (FDA: never expose lenses to any water) |
| Sanitation | Two lined toilets, one for urine and one for solid waste, "if local guidance allows it" | Not found in public-health sources; the site already qualifies it |
| Specialty Kits | "a safe hot-water bottle" | Should burn precautions be added (wrap it in a towel; take care with reduced sensation)? |

Sources and notes for each are in `docs/validation/VALIDATION-REGISTER.md` (VR-007, VR-004, VR-029, VR-032, VR-031, VR-033, VR-021, VR-027).

## 2. FoodSafety.gov link (1 minute)

Published 21 Dec 2026 (PR #36): the Emergency Pantry now links to CDC "Keep Food Safe After a Disaster or Emergency", in the app and on the standalone page. An independent fetch loaded that CDC page (HTTP 200, expected title and content), so it needs nothing more.

FoodSafety.gov blocks automated checks (HTTP 403 to both fetchers used). On any phone or computer, open the link below and confirm that the power-outage food chart appears. Then record "loads" and the date in `docs/PROJECT-STATE.md`:
- https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage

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

## Optional owner decisions (no points)

7. **Protect the `main` branch** (2 minutes, recommended). Today `main` has no protection rule. In GitHub, go to Settings → Branches → Add rule for `main`: require the `static` and `browser` checks to pass before merging, and block force pushes and deletion. Then no change can reach the website without passing the automated tests.
8. **Common Questions page** (draft PR #15). This new page would have 13 question-and-answer pairs, taken word for word from guide text that the safety register marks Consistent, with FAQ structured data for search and AI answers. It is a new public page, so it needs Pat's review and your approval. Claude can update it to the current site once you want it.
