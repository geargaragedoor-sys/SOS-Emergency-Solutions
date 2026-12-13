# Launch roadmap — SOS Emergency Solutions

Updated 2026-12-13: the current blockers and approval request are in `LAUNCH-BLOCKERS.md`; strategy in `LAUNCH-STRATEGY.md`; domain in `DOMAIN-AND-TRADEMARK.md` and `DOMAIN-MIGRATION-PLAN.md`. Rows 1–2 are now one release of PRs #4–#7 (`RELEASE-RUNBOOK.md`).

Ordered by priority. Costs are out-of-pocket only. "OWNER" marks the approvals, accounts or decisions that only Christopher can give; everything else is done by Claude.

| # | Milestone | Depends on | Est. cost | OWNER needed | Done when (measurable) | Status |
|---|---|---|---|---|---|---|
| 1 | Release the photo redesign (PR #4) | — | $0 | Approve the release | Live `main` contains PR #4; live checks pass (functional, devices, cache v4) | **Ready, awaiting approval** |
| 2 | Release launch prep (launch PR) | 1 | $0 | Same approval | `privacy.html`, `sitemap.xml` and 25 guide pages return 200; internal docs return 404; launch checks 26/26 on live | **Ready, awaiting approval** |
| 3 | Contact email and publisher decision | — | $0 | Provide the email; choose the publishing entity | Email on the privacy page; entity recorded in PROJECT-STATE | Waiting |
| 4 | Search indexing | 2 | $0 | Google login for Search Console verification | Sitemap accepted with 28 URLs; home and 10+ guides indexed within 4 weeks | Prepared |
| 5 | Professional review of flagged guides | — | $0–$500 (volunteer or paid hourly review) | Choose reviewers | Each of 11 flagged guides reviewed; reviewer and date on the About page | Not started |
| 6 | Editorial cleanup ("the pack" wording) | — | $0 | Approve wording | 0 occurrences of internal wording on public pages (a test is added) | Proposed |
| 7 | Android test build | — | $0 | Accept the Android SDK License | Debug APK builds; installs and runs offline on 1 physical phone | Blocked on licence acceptance |
| 8 | Developer accounts | 3 | $25 Google (once) + $99/yr Apple; D-U-N-S free | Pay; enrol; get D-U-N-S if publishing as a company | Both accounts active | Not started |
| 9 | Google Play closed test → production | 7, 8 | $0 | Recruit 12 testers (personal account only); approve the listing | 12 testers for 14 days; production approved | Not started |
| 10 | iOS build and App Store review | 8, Mac access | $0 with own Mac; ~$1–2/hr for a rented cloud Mac | Xcode signing with the Apple account; approve the listing | Build on TestFlight; App Store approval | Not started |
| 11 | Privacy-friendly visitor statistics | 2 | $0 | Cloudflare account and site token | Dashboard shows visits; no cookies (tested) | Built, off |
| 12 | Affiliate links | 2, traffic | $0 | Join Amazon Associates and Walmart/Impact; approve | Links tagged; disclosure shown; held products still have no links (tested) | Built, off |
| 13 | Custom domain (optional) | 2 | ~$10–20/yr | Choose and buy the domain | Site on the domain over HTTPS; canonical, sitemap and robots updated by `tools/build.mjs` | Not started |
| 14 | Brand awareness | 2, 4 | $0 to start | Approve the channels and voice | Google Business or Facebook page and a seasonal content calendar; measured by statistics (11) | Not started |
| 15 | Institutional pilot | 2, 3 | $0 | Pick a pilot partner; set terms | One signed pilot (school housing or senior community) | Switch built, off |
| 16 | Premium extras | 9/10 if in-app | Store fees 15% | Decide the product and price | First paid extra live; free core unchanged (tested) | Switch present |

## Critical path to the stores
Owner email and entity (3) → accounts and D-U-N-S (8, which can take up to about 30 days) → Android build (7) → closed test with 12 testers × 14 days (9, personal accounts only) → production. iOS (10) can run in parallel once the Apple account exists.

## Website launch (fastest value)
Items 1–2 need one approval and cost nothing. Item 4 needs one Google login. These three put the brand, the free guide and the search pages live within a day.
