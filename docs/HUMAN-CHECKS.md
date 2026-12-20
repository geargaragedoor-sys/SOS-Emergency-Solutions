# Checks that need a person

Everything else is automated (`tools/qa/run-all.mjs`, the live-site monitor and `docs/QUALITY-SCORECARD.md`). These need a real person, a real phone or an owner decision. Each one, once recorded in `docs/PROJECT-STATE.md`, releases the points shown in the scorecard.

## 1. Pat: content review (about 20 minutes)
Review on the live site:
- Emergency Help → Quick Numbers → the **Poison Help** card: "Poison Help. Free, confidential expert advice 24/7 for a possible poisoning, including medicines, household chemicals, and carbon monoxide. Call 911 instead if someone collapses, has a seizure, has trouble breathing, or can't be awakened." (The 911 conditions follow National Capital Poison Center, poison.org.)
- Babies & Kids → the restored infant safe-sleep wording.

Record "approved" or the changes wanted.

## 2. Two official links (2 minutes)
These two federal sites block automated checks. Open each on any computer or phone and confirm it shows outage food-safety guidance:
- https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage
- https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/keeping-food-safe-during

## 3. Real phones: one iPhone, one Android (10 minutes each)
1. Open https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/#help.
2. Tap **2-1-1** and **1-800-222-1222**. The phone's dialler should open with the number filled in. Do not place the call.
3. Tap **Text 988**. Messages should open addressed to 988. Do not send.
4. Open any checklist, tick two items, close the browser, reopen: the ticks are still there.
5. Turn on airplane mode, reload, open Emergency Help and the Water guide: both load.
6. Add to Home Screen, open it from the icon: it opens without the browser bar.

## 4. Screen reader (15 minutes; VoiceOver on iPhone or TalkBack on Android)
On Home, Emergency Help and one checklist:
- Swipe through the page: every number card is read as a link with its number and purpose.
- A checklist item is read with its checked or unchecked state, and double-tap toggles it.
- The menu opens, and closing it returns you to where you were.

## 5. Owner decisions
- **Search Console and Bing:** create the properties and submit `sitemap.xml`. The steps are in draft PR #15 (`docs/launch/SEARCH-CONSOLE-SETUP.md`). Verification codes go in that PR's `tools/site-identity.json`.
- **Custom domain:** a domain on a host that sends security headers (HSTS, framing protection) also makes `robots.txt` count for search and AI crawlers. Options are in `docs/security/HOSTING-AND-DOMAIN.md`.
