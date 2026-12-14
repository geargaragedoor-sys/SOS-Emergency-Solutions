# "After a Disaster: First Steps": release-readiness report

**Status:** DRAFT, not published. Stable checkpoint for handing primary development to BaseHawk.
**Branch:** `content/after-disaster` (draft PR #18, stacked on PR #16 `content/founder-story`, which is stacked on PR #15 `seo/ai-discovery`).
**Research passes:** 2026-12-13 (first) and 2026-12-14 (second). This report covers both.
**Authorized:** research and development preparation; on 2026-12-14 Christopher also authorized voluntary professional-review outreach (official channels, no fees, no endorsement claims). Still not authorized: publication, merging, production changes, spending, contracts, fundraising or monetization.

## 1. Bottom line

The guide is **not release-ready**. Content research and automated testing are complete for this stage. Three things block release, and each needs a person:

1. **Professional review** of 11 flagged items plus 31 further safety-critical items, in 6 packages. Reviewers are chosen and their credentials checked, and the messages are written. **Nothing has been sent yet.** This session has no email tool, and Christopher's address is not shared with outside services, so Christopher sends the messages from his own email (`docs/recovery/outreach/`).
2. **A manual check in a normal browser** of 8 source pages that refuse automated access: 7 American Red Cross pages and the SAMHSA helpline page.
3. **Testing on physical devices.** Only automated browser emulation has been done.

Christopher also has to decide where the guide goes in the app (section 6).

## 2. Readiness at a glance

| Area | Status | Evidence |
|---|---|---|
| Content: 9 sections, 65 items, a "where to start" path | Done (draft) | `tools/drafts/after-disaster.mjs`; preview `docs/drafts/after-a-disaster-preview.html` |
| Every item cites an official source or a Consistent register entry | Pass | `tools/qa/draft-guide-test.mjs` (in `run-all`) |
| Every phone number cited to a source that states it | Pass | same test |
| Reading level | Pass: grade 7.3, 12.9 words per sentence (automated estimate) | same test |
| Sources re-checked live | 35 of 43 confirmed on 2026-12-14; 8 blocked (section 4) | `tools/drafts/verify-sources.mjs` and the web-fetch tool |
| Professional review | **Outreach prepared, not sent**: 6 packages (42 items, 11 flagged), reviewers credential-checked, messages ready for Christopher to send | `docs/recovery/review-packages/`, `docs/recovery/outreach/` |
| Physical devices | **Not done** | Automated emulation only (desktop, Pixel 7, iPhone 13, iPad) |
| Production site unchanged | Pass | Pixel comparison against PR #16; generated site files unchanged (section 7) |
| Full test suite | Pass | `tools/qa/run-all.mjs` (section 7) |
| Publication | **Not authorized** | — |

## 3. Second-pass results (2026-12-14)

### The nine held-back topics

| Topic | Result | Source |
|---|---|---|
| Florida Disaster Legal Aid Helpline | **Resolved.** 1-833-514-2940, 24 hours, free help; representation not guaranteed; run by Bay Area Legal Services. The number appears only in the card image on the FDEM page, which was read visually. Added with Legal review. | FDEM helpline page |
| Florida contractor license lookup | **Resolved.** "Verify a License" at MyFloridaLicense.com. Added. | Florida DBPR |
| D-SNAP | **Partly resolved.** DisasterAssistance.gov lists D-SNAP under emergency food. Added in general terms: "after some disasters … ask 211 or your state". USDA FNS details refused automated access (403). | DisasterAssistance.gov, 211 |
| Disaster Unemployment Assistance | **Resolved (federal).** Covers people who lost work because of a presidentially declared disaster and cannot get regular unemployment; apply through the state agency. Florida's agency could not be reached; Virginia's (VEC) was. | U.S. Department of Labor, VEC |
| FEMA application deadline | **Still open.** No general deadline is published; each disaster sets its own. The guide states none. | DisasterAssistance.gov FAQ |
| Wound care | **Resolved, needs review.** CDC sheet (2017, still linked by DisasterAssistance.gov in 2026). Added with Emergency medicine review. | CDC, DisasterAssistance.gov |
| Powered medical equipment and oxygen | **Resolved, needs review.** Contact the doctor or supplier; ask the power company about priority restoration; 911 if a life is at risk. Added with Emergency medicine review. | Ready.gov |
| 211 | **Resolved.** 211.org (confidential) and DisasterAssistance.gov ("Call 2-1-1 from any phone"). Added. | 211.org, DisasterAssistance.gov |
| Virginia | **Partly resolved.** Added: VEC unemployment, VDSS food benefits, DPOR license lookup, and the Attorney General's Consumer Protection Hotline 804-786-2042. **Not reached:** VDEM (403); the Bureau of Insurance, 211 Virginia and Virginia legal aid (their hosts are not allowed in this environment); a Virginia emergency refill law (not found). | Virginia state sites |

### Corrections to inaccurate, incomplete or misleading guidance

| Area | Before (2026-12-13 draft) | Problem | Now | Source |
|---|---|---|---|---|
| FEMA eligibility | "FEMA assistance is for people affected by a presidentially declared disaster." | Incomplete: the declaration must include Individual Assistance for your area. People in an undeclared area were not told what to do. | Help only where the declaration includes Individual Assistance for your area. Check again, since areas are added later. Ask the state emergency management agency about other help. | DisasterAssistance.gov FAQ |
| FEMA eligibility | No citizenship information | Missing: households could apply and be denied, or not apply when a child qualifies. | A household member must be a citizen, a non-citizen national or a qualified alien. A parent can apply for a qualifying child. Shelters, crisis counseling and legal services are open whatever the immigration status. **Legal review.** | DisasterAssistance.gov FAQ |
| Insurance | "You can still apply if insurance is delayed or does not cover your essential needs." | Incomplete and could mislead. It left out filing the claim first, what counts as a delay (more than 30 days), the proof needed, that money during a delay is an advance to repay, and that deductibles are not covered. | All five points now stated. | DisasterAssistance.gov FAQ |
| Repayment | Not stated | People may avoid applying for fear of debt. | FEMA housing and household help usually does not have to be repaid; SBA help is a loan. | DisasterAssistance.gov FAQ, SBA |
| Warm medicines | "Ask a pharmacist or doctor before you use it." | Potentially unsafe: someone without access to a pharmacist might go without insulin. | Check the label and ask. If it is life-sustaining and can't be replaced yet, the FDA says it may be used until a new supply is available. **Pharmacy review.** | FDA, Ready.gov |
| Floodwater medicines | Not stated | Missing safety step. | Discard medicines that touched floodwater, even in closed bottles, with the FDA's life-saving exception. **Pharmacy review.** | FDA |
| Emergency refills | Florida only | Gave nothing to anyone outside Florida. | Nationwide: ask your pharmacist about early refills and your state's rules. Florida item now adds "for a limited time after" (the statute's 30-day window, which OIR can extend). | FDA; Fla. Stat. 252.358 |

Every item was checked against its source again. No other inaccuracy was found. The 2026-12-13 corrections are recorded in the research record.

### "I don't know where to start"

There is a new calm path at the top of the guide: six yes-or-no questions in order of urgency. Each "no" gives one sourced action and a link to the right section:
1. safety and 911;
2. a safe place to sleep;
3. food, water and medicine;
4. family;
5. photos and insurance;
6. money, housing and work.

It ends with "you have done the hardest part" and a link to self-care.

Built for distress and for low connectivity:
- plain in-page links;
- no script;
- nothing stored;
- it works wherever the page is open.

Tests check that every link reaches a real section, that 911 comes first and that every number in it is verified.

## 4. Source verification status (43 sources)

| Result | Count | Sources |
|---|---|---|
| Live, automated script, 2026-12-14 | 32 | All FEMA/Ready.gov, DisasterAssistance.gov, CDC (web), 988, SBA, IRS, CFPB, FDA, DOL, 211, Florida DFS/DEM/DCF/DBPR, Virginia DPOR/AG/VEC/VDSS |
| Live, web-fetch tool, 2026-12-14 | 2 | FTC scams page; Florida Statutes § 252.358 |
| Downloaded and read directly, 2026-12-14 | 1 | CDC wound care PDF |
| **Blocked: needs a person in a normal browser** | 8 | 7 American Red Cross pages (shelter, aftermath, utilities, structure, loved ones, emotional, financial); SAMHSA helpline page |

The blocked sites refused automated access (403). Their restrictions were respected: no change of browser identity and no retries.
- All 8 matched their quotes in copies fetched on 2026-12-13.
- The SAMHSA number (1-800-985-5990, call or text) is also confirmed live on DisasterAssistance.gov and Florida DCF.
- Red Cross-only facts, which a person must confirm:
  - shelters are free, accessible and welcome pets;
  - bring a photo ID;
  - don't stand in water at the breaker;
  - gas: leave the property immediately;
  - text instead of calling;
  - Restoring Family Links 1-844-782-9441;
  - children may react weeks later;
  - ask creditors for more time.

## 5. Professional review (outreach prepared 2026-12-14, nothing sent yet)

There are 6 packages under `docs/recovery/review-packages/`, generated from the draft; a test fails if they fall out of date. Each package lists:
- the flagged items first;
- then "Also please check": safety-critical items that are not flagged;
- for each item, its exact text, sources, key phrases and questions;
- a decision box and a record form (reviewer, credential, license number, date, conflicts).

PDF copies for attaching are in `docs/recovery/outreach/pdf/`. Every page is marked "DRAFT — not published — not approved".

| Package | Items | Primary reviewer (credential checked) | Alternate |
|---|---|---|---|
| Fire safety | 5 | Orlando Fire Department Fire Life Safety Division | Orange County Fire Rescue Community Risk Reduction |
| Emergency medicine | 8 | Christian Zuver, MD (DOH ME97144, Clear/Active) | Tracy MacIntosh, MD (ME119255) |
| Pharmacy | 5 | Lisa S. Miller, PharmD (PS30352, Clear/Active) | Lisa Vandervoort, PharmD (PS30599) |
| Mental health | 6 | Anuja Mehta, MD (ME114148, Clear/Active) | Martin Klapheke, MD (**not verified yet**) |
| Legal | 10 | Jason Susalla, Esq. (Florida Bar #72902, good standing) | John Lawless, Esq. (#76544) |
| Emergency management | 8 | Bill Litton, CEM (IAEM list) | Carlos Durden, CEM |

The packages cover the safety-critical areas Christopher named: medication exceptions (Pharmacy), electrical hazards (Fire safety), FEMA eligibility (Legal and Emergency management) and shelter guidance (Emergency management).

The outreach files are in `docs/recovery/outreach/`:
- `REVIEWERS-2026-12-14.md`: who, why, the credential checks and the official channels;
- `OUTREACH-MESSAGES-2026-12-14.md`: six ready-to-send messages, the BALS phone script, and follow-up, acceptance and decline templates;
- `OUTREACH-LOG.csv`: one row per candidate. Record sends, replies, corrections and open questions here.

No one is named publicly, and no approval is claimed, without the reviewer's written consent to the exact wording.

## 6. Remaining work before any release (in order)

| # | Task | Who | Needs approval? |
|---|---|---|---|
| 1 | Open the 8 blocked pages in a normal browser and confirm each quote (list in section 4) | Christopher or a delegate (about 15 minutes) | No |
| 2 | Send the 6 prepared messages from Christopher's email (fill in contact details, attach the 2 PDFs), log each send; follow up once after 10 business days, then try the alternate | Christopher | Authorized 2026-12-14 |
| 3 | Apply reviewers' changes, rerun `run-all`, regenerate the packages | Development | No |
| 4 | Decide placement: a new guide in the app, a static guide page, or both. Then the full design review against the approved mockup. | Christopher | **Yes: design** |
| 5 | If it goes in the app: add it to `js/sections.js`, bump the service-worker cache version, and test offline in the app. **Offline use must not be claimed until tested.** | Development | No (part of 4) |
| 6 | Physical-device test: at least one iPhone and one Android phone, on a slow connection, including the start-path links | Christopher or a delegate | No |
| 7 | Readers' check: two or three people not involved find shelter, FEMA and helpline steps in under a minute | Christopher | **Yes: outreach** |
| 8 | Call or text each helpline number once to confirm it reaches the stated service | Christopher | **Yes: outreach** |
| 9 | Virginia completion: Bureau of Insurance, VDEM, 211 Virginia and legal aid. Needs `www.scc.virginia.gov`, `211virginia.org` and `www.virginialawhelp.org` allowed, or a person to check, plus an answer on whether Virginia has an emergency refill law. | Development or a person | Environment change |
| 10 | Publication | Christopher | **Yes** |

Smaller open items (in `PENDING`, never shown):
- the FEMA deadline (none stated, by design);
- the EPAP uninsured prescription program (HHS page 403);
- D-SNAP details (USDA 403);
- Florida DUA details (agency site unreachable);
- other states.

## 7. Evidence that nothing else changed

- The draft lives only in `tools/drafts/` and `docs/`. `_config.yml` excludes `docs/` and `tools/` from the website.
- The preview is noindex and has no canonical link.
- It is not in `js/sections.js`, the sitemap or any published page. Tests enforce this.
- Generated files (`index.html`, `privacy.html`, `sitemap.xml`, `robots.txt`, `guides/*`) are unchanged.
- Pixel comparison against `content/founder-story`, at desktop 1366 and mobile 390, of home, `#about`, `#sos02`, About, questions and SOS-17: identical. Results are in PR #18.
- The service worker is unchanged (cache `sos-content-v7`), and no new third-party requests were added.

## 8. Handoff (resuming later)

- Run `node tools/qa/draft-guide-test.mjs`. For the online check, run `node tools/drafts/verify-sources.mjs` with `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH` set.
- After editing the draft, run `node tools/build.mjs` and `node tools/drafts/review-packages.mjs`, then `run-all`.
- The order to merge, when approved: PR #15, then #16, then #18. All three are drafts. PR #11 (encrypted backup) and PR #8 stay separate.
