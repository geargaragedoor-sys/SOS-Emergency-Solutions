# After a Disaster: First Steps — test plan

The guide is a DRAFT. Passing these tests does not approve it for publication; Christopher decides that after professional review. Automated browser checks are not physical-device tests, and this plan keeps them separate.

## A. Automated (every run: `tools/qa/run-all.mjs`, step "draft recovery guide")

`tools/qa/draft-guide-test.mjs` makes no network calls. It fails the run if any of the following is false.

| Area | Check |
|---|---|
| Sources | Every source is https on an official government, Red Cross or 988 domain. Each has a label, a publisher and a short verification quote. Every cited source exists, and every listed source is used. |
| Evidence | Every item has a source or a site register reference, and register references are "Consistent". |
| Phone numbers | Every number or text code in the text is on the verified list and is cited to a source that states it. |
| Safety | 911 comes first. The Disaster Distress Helpline and 988 are included. Immediate items (first hours) come before long-term ones (weeks and months). |
| Honesty | No promises of aid, approval or amounts. No sales, products or donations. No claim of partnership or endorsement. |
| Region | Items whose only sources are Florida sources start with "Florida:". |
| Unverified | Nothing in `PENDING` appears in the guide. |
| Readability | Average sentence 20 words or fewer; Flesch-Kincaid grade 8 or lower; no sentence over 40 words. Currently 13.1 words and grade 7.0. |
| Region (2026-12-14) | Items citing a Virginia source start with "Virginia:". Every Florida and Virginia item has a region note. |
| Start path (2026-12-14) | "I don't know where to start" has 4 to 7 questions. Every link reaches a real section, the first is safety and 911, and its numbers are verified. The preview has the in-page links and no script of its own. |
| Review packages (2026-12-14) | Every review label maps to a package with questions. The packages in `docs/recovery/review-packages/` match the draft and say that no reviewer was engaged. |
| Privacy of the draft | The preview is marked DRAFT and noindex, with no canonical link. It lives under `docs/`, which `_config.yml` excludes from the website. It is not in the sitemap or the app. Every review item shows "Needs review". |

The build check (`tools/build.mjs --check`) also fails if the preview is out of date with the draft file.

**The test was itself tested.** On 2026-12-14 these breakages were also caught: a start-path link to a missing section, a Virginia item without its label, a wrong Virginia hotline digit, and "A lawyer is guaranteed". On 2026-12-13: Each of these deliberate breakages made it fail, and restoring the file made it pass:
- an invented phone number;
- a Florida item without its label;
- a promise wording ("guaranteed payment").

## B. Online source re-check (before each review and before any release)

```bash
PLAYWRIGHT_MODULE=… CHROMIUM_PATH=… node tools/drafts/verify-sources.mjs
```

The script confirms that each page loads and still contains its quote. A 403 means the site refuses automated access; check that page by hand.

2026-12-13 result: 17 of 27 pages confirmed live. The other 10 were confirmed earlier the same day from saved copies:
- the 7 Red Cross pages, SAMHSA and FTC returned 403 to the automated browser;
- flsenate.gov timed out.

2026-12-14 result: 35 of 43 confirmed:
- 32 by the script;
- 2 by the web-fetch tool (FTC and the Florida statute);
- 1 by direct download (the CDC wound PDF).

8 remain blocked: 7 Red Cross pages and SAMHSA. The SAMHSA number is corroborated by two pages that loaded the same day. The Florida legal aid number is in an image on the FDEM page and was read visually.

## C. Manual checks before publication (not done; each needs a person)

1. Open the 10 pages listed in B in a normal browser and confirm each quote.
2. Get professional review of the 11 "Needs review" items (packages in `docs/recovery/review-packages/`), plus a read-through by someone with emergency management experience. Record the reviewer, credential and date. Do not record an approval that was not given.
3. Research Virginia resources, or show a clear "Florida resources only" note.
4. Have two or three people who were not involved read it on a phone. Ask whether they could find the shelter, FEMA and helpline steps in under a minute.
5. Test on physical devices: at least one iPhone and one Android phone, both on a slow connection. Until this is done, report only the automated browser emulation results.
6. Call or text each phone number once during business hours to confirm it reaches the stated service (no personal details given). This counts as outreach: it needs Christopher's approval first.
7. Confirm the publication plan: placement in the app, offline caching (test it before claiming it), and any service worker version change.

## D. Production protection (every change on this branch)

- Full suite `tools/qa/run-all.mjs`: all steps pass.
- Pixel comparison of production pages against the parent branch at desktop 1366 px and mobile 390 px:
  - home;
  - a guide section;
  - a guide page;
  - About;
  - questions;
  - privacy.

  All must be identical, because the draft does not touch them.
- `git diff` against the parent branch touches only:
  - `tools/drafts/`;
  - `tools/build.mjs` (the preview block and noindex support);
  - `tools/qa/draft-guide-test.mjs` and `run-all.mjs`;
  - `docs/drafts/` and `docs/recovery/`.
