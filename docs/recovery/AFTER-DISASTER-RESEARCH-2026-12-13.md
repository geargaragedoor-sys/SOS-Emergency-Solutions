# After a Disaster: First Steps — Phase 1 research record

**Status:** DRAFT for review. Not published. Not linked from the site, the app, the sitemap or any guide page.
**Researched and verified:** 2026-12-13 (UTC).
**Authorized by:** Christopher Gear, "Phase 1 research authorized". This covers research and development preparation only. It does not cover publication, spending, outreach, fundraising or monetization.
**Founding principle:** People Before Profit. Every resource listed is free to use. Nothing is sold, and no paid service is suggested.

> **Second pass, 2026-12-14:** held-back topics researched, Virginia partly added, corrections to FEMA eligibility, insurance and medicine guidance, the "I don't know where to start" path, and review packages for 11 items. See `docs/recovery/RELEASE-READINESS.md`, which supersedes the counts below (now 65 items, 43 sources and 11 review items), and the "Not included yet" list (now `PENDING` in the draft file).

## Where things are

| What | File |
|---|---|
| Guide text, sources, phone list, pending topics (single source of truth) | `tools/drafts/after-disaster.mjs` |
| Rendered preview (noindex, under `docs/`, which the website does not publish) | `docs/drafts/after-a-disaster-preview.html` (built by `node tools/build.mjs`) |
| Automated checks (part of `tools/qa/run-all.mjs`) | `tools/qa/draft-guide-test.mjs` |
| Online re-check of every source quote | `tools/drafts/verify-sources.mjs` |
| Test plan | `docs/recovery/AFTER-DISASTER-TEST-PLAN.md` |

## How the guide is organized

The guide puts immediate emergencies first and longer-term recovery last. Each section carries a time label.

| # | Section | When | Items |
|---|---|---|---|
| 1 | Right now: stay safe | First hours | 911 first; gas, power lines, floodwater, carbon monoxide, re-entry |
| 2 | A safe place to stay | First days | free shelters, text-to-find, accessibility, pets |
| 3 | Food and water | First days | when in doubt throw it out, the 4-hour and 48/24-hour rules, boiling water |
| 4 | Medicines and health | First days | replacing prescriptions, Florida early refill, warm medicines |
| 5 | Finding family and friends | First days | text instead of call, Red Cross reunification, children |
| 6 | Write it down | First week | photos before cleanup, receipts, replacing documents |
| 7 | Money and assistance | First weeks | insurance first, FEMA, SBA, IRS, creditors, Florida insurance help |
| 8 | Protect yourself from scams | First weeks | no fees, inspectors' badges, contractors, insurance checks |
| 9 | The weeks ahead | Weeks and months | stress is normal, Disaster Distress Helpline, 988 |

There are 49 items in total. Every item cites at least one official source or an existing entry in the site's validation register.

Reading level, from the automated estimate:
- about 13 words per sentence;
- Flesch-Kincaid grade 7.0;
- no sentence over 40 words.

This is an estimate, not a user test.

## Verified sources (27)

All are free public pages from federal, state or nonprofit bodies:
- federal: FEMA and Ready.gov, CDC, SAMHSA, SBA, IRS, FTC, CFPB;
- state: Florida Legislature, Florida DFS, Florida DEM;
- nonprofit: American Red Cross; 988 Lifeline, a federally funded network.

Each source is recorded in `SOURCES` with:
- the URL;
- the publisher;
- the page's own "last updated" date, where the page shows one;
- a short phrase from the page that proves it still says what the guide relies on.

| Publisher | Pages used |
|---|---|
| Ready.gov / FEMA | Recovering from disaster (page updated 2026-05-11); Coping with disaster (2026-03-10) |
| FEMA | Individual Assistance (2026-12-11); Disaster fraud (2026-06-26); Rumor response (2025-11-18); Appeals (2026-06-26); Replacing vital documents (2026-06-25) |
| DisasterAssistance.gov | Application checklist (2026-04-20); Emergency shelter (2026-04-20) |
| American Red Cross | Find an open shelter; Safety in the immediate aftermath; Utilities; Structural elements; Contact and locate loved ones; Recovering emotionally; Recovering financially |
| CDC | Keep food safe after an emergency; Making water safe in an emergency |
| SAMHSA | Disaster Distress Helpline |
| 988 Lifeline | Home page |
| SBA | Disaster assistance |
| IRS | Tax relief in disaster situations |
| FTC | Avoiding scams after weather emergencies |
| CFPB | Disasters and emergencies (2026-09-22) |
| Florida | Statutes § 252.358 (2025); DFS storm resources; FDEM Individual Assistance |

**How each was verified:**
- **Live re-check at 22:09 UTC with `verify-sources.mjs`:** 17 of 27 pages loaded and still contain their quoted phrase.
- **Saved copies:** these 10 sources were checked against pages fetched the same day between 21:58 and 22:02 UTC, when each returned status 200 and contained the quote:
  - the 7 Red Cross pages;
  - SAMHSA;
  - FTC;
  - Florida § 252.358.

  On the live re-check, those sites returned 403 to the automated browser (they refuse automated access), and flsenate.gov timed out. They were not forced through. **Before review, open these 10 pages in a normal browser and confirm the quotes. The test plan lists this as a manual step.**

### Phone numbers and text codes (each checked against the page that states it)

| Number | What | Source |
|---|---|---|
| 911 | Emergencies | — |
| 1-800-621-3362 | FEMA Helpline (Florida DEM lists TTY 1-800-462-7585) | FEMA IA, Rumor response, Fraud; FDEM |
| Text SHELTER or DRC and your ZIP to 43362 | Find shelters and recovery centers | DisasterAssistance.gov |
| 1-800-985-5990 | Disaster Distress Helpline, call or text, 24/7, multilingual | SAMHSA |
| 988 | Suicide & Crisis Lifeline, free, 24/7/365 | 988 Lifeline |
| 1-844-782-9441 | Red Cross Restoring Family Links | Red Cross |
| 800-772-1213 / 800-633-4227 / 800-829-1040 | Social Security / Medicare / IRS | FEMA vital documents |
| 1-877-693-5236 | Florida DFS insurance consumer helpline | Florida DFS |

The automated test fails if any number appears in the guide text that is not in this list. It also fails if a number is cited to a source that does not state it.

## Verified findings that shaped the guide

These are paraphrased; see the sources for exact wording.

- **Re-entry:** don't go home until officials say it is safe. Don't enter if you smell gas, floodwater remains around the building, or authorities haven't declared it safe (Ready.gov). If you smell gas, leave immediately and call the fire department from a safe place (Red Cross). Take photos before cleanup and keep receipts (Ready.gov).
- **Floodwater:** six inches of moving water can make a vehicle float. Keep children away from storm drains (Red Cross). The site's existing register entries VR-001, VR-006 and VR-023 (generators, CO alarms, floodwater) are reused as they stand.
- **Shelter:** Red Cross shelters are free and accessible, and service animals are welcome. The Red Cross shelter map also shows sites offering other disaster relief services, not only overnight shelter. Pet rules vary by shelter, so the guide says to ask. Text SHELTER plus your ZIP to 43362.
- **Food:**
  - When in doubt, throw it out.
  - Refrigerated food is safe for about 4 hours without power.
  - A full freezer keeps about 48 hours; a half-full one about 24.
  - Throw away food in cardboard containers that touched floodwater, including baby formula (CDC).
- **Water:**
  - Use a rolling boil for 1 minute (3 minutes above 6,500 feet).
  - Boiling does not make water with fuel or chemicals safe (CDC).
- **FEMA:**
  - File with insurance first.
  - Apply online, by phone or at a Disaster Recovery Center.
  - Assistance applies only where there is a presidential disaster declaration.
  - Each application is reviewed on its own; there is no set payment.
  - You can appeal within 60 days of the letter date.
- **Scams:** federal agencies never charge to apply. FEMA inspectors carry photo ID and never ask for bank information. Don't pay more than half up front; pay by credit card or check; never sign over an insurance check. A 3-day cancellation right applies to some contracts signed at home (FEMA, FTC).
- **Money:** ask creditors for more time; keep damaged items for the adjuster (Red Cross). SBA offers low-interest disaster loans to homeowners and renters, not only businesses. The IRS lists tax deadline relief by state.
- **Emotional recovery:** strong reactions are normal, and some people feel fine for weeks before reacting. The Disaster Distress Helpline and 988 are free and confidential.
- **Florida law (§ 252.358):** under a hurricane warning, a state of emergency or an activated county emergency operations center, state-regulated insurers must allow an early refill of at least a 30-day supply when refills remain.

## Regional limitations

- **United States only.** Federal programs apply only where they run.
  - FEMA Individual Assistance needs a presidential major disaster declaration that includes Individual Assistance for your county.
  - D-SNAP and Disaster Unemployment Assistance run only in some disasters.
- **Florida only:**
  - the early-refill law (and only for plans regulated by the Florida Office of Insurance Regulation; employer self-funded plans may not be covered: **review needed**);
  - the DFS helpline and mediation.

  These items start with "Florida:" and carry a region note. The test enforces this.
- **Not researched:** Virginia and every other state. The guide must not be shown as complete for Virginia users until VDEM and Virginia Bureau of Insurance resources are verified. Virginia matters because of the Helene account.
- **Language:** English only. The Disaster Distress Helpline is multilingual; no translated guide was prepared.

## Items requiring professional review before publication

Six items are marked "Needs review" in the preview. The test counts them.

| Item | Reviewer needed |
|---|---|
| Turning off power at the breaker when there are sparks or broken wires (and never standing in water) | Fire safety / licensed electrician |
| Florida early prescription refill | Pharmacist (also confirm which plans it covers) |
| Medicine that must stay cold and got warm | Pharmacist or physician |
| Children's reactions after a disaster | Licensed mental health professional |
| Talking to someone: Disaster Distress Helpline and 988 wording | Licensed mental health professional |
| Signs that crisis counseling may help | Licensed mental health professional |

Before publication, the whole guide also needs a read-through by someone with emergency management experience. The same is true of the existing reviewer packages: no professional approval has been given, and none is claimed.

## Not included yet (needs verification first)

These are listed in `PENDING` in the draft file and are never rendered. The test fails if any of them appears in the guide text.

1. **Florida Disaster Legal Aid Helpline number:** the FDEM page loaded but shows no number.
2. **Florida contractor license lookup (DBPR):** the site could not be reached. The FTC's "check licenses with your state or county" advice is used instead.
3. **D-SNAP:** the USDA FNS pages could not be reached.
4. **Disaster Unemployment Assistance:** the Department of Labor page returned 404. In Florida it runs through the state workforce agency.
5. **FEMA application deadline:** set per disaster, so no number is stated.
6. **Wound care:** VR-032 requires professional review.
7. **Powered medical equipment and oxygen:** VR-031 is only partly verified.
8. **211:** the site redirects to a host that could not be reached.
9. **Virginia and other states:** see Regional limitations.

## Honesty and safety constraints applied

- No promise of aid, approval, amounts or timelines. The test blocks "guarantee", "will receive", "you qualify" and dollar amounts.
- No implied affiliation. The preview states the site is not affiliated with any government agency or the American Red Cross. The test blocks partnership and endorsement wording.
- No sales, products, affiliate links, donations or fundraising appear in the guide.
- No personal or medical information is collected. The guide is plain text.
- The existing site is unchanged: the draft is not in `js/sections.js`, the sitemap or any published page, and the production screenshots match (see the test plan).
