# Site-wide simplification (v27), 28 Dec 2026, for review

Branch `design/site-simplification`, starting from live v26 (`f95e62c`). Recovery point: `recovery/production-2026-12-28-v26` (live verified 90/90 files identical before work began). Nothing is published.

No visual concept image arrived with the request, so the written standard was used. Christopher's review notes (screenshots of the findings list) were addressed point by point below.

## What changed

| Finding | Change |
|---|---|
| Master Checklist: 383 items, many repetitive | Consolidated to **152 items on 22 lists**: household essentials for everyone (at home 19, go bag 17), additions for each household (Homeowners, Apartments & Condos, Dorms, 55+, At-Home Care, Babies & Littles, Singles & Families, Pets, Vehicle) and additions by need (Water, Food & Cooking, Warmth & Weatherproofing, Sanitation, Medical, Fire Safety & Check-ins, Severe Weather, Extreme Heat, Alerts/Records/Evacuation, Practice Skills, Budget Kits). Smoke and CO alarms were listed 18 times and printed contacts 20 times; each is now one item. |
| Household pages: repeated introductions | One short line under the title; the tagline and the repeated "purpose" paragraph are no longer printed on every page. |
| Recommended supplies: long descriptions competing with guidance | Each topic shows up to three tips, then its own products as compact rows (icon, name, estimated price, one-line benefit) with Amazon / Walmart / Dollar Tree buttons beside them. Longer notes are behind "Details"; extra tips behind "More about …"; groups with more than three products show "More … (n)". Thin dividers instead of nested boxes. |
| Be Prepared repeats Guides and Resources | Be Prepared: households, supply categories (Lighting, Water, Food, Cooking, Warmth, Weatherproofing, Sanitation, Medical, Communication), kits. Emergency Guides: Safety First, Severe Weather, Winter & Ice, Extreme Heat, Heating One Room, Practical Skills, Master Checklist. Resources: help directories, Pantry, printable forms. About: company pages. The menu lists each page once. |
| Resources became a site directory | Now only Find help, Printable planning forms and the checklist line. |
| Emergency Guides descriptions too long | One short line per guide. |
| Home | Welcome and household choice; the "Popular Resources" directory was removed. |

Kept as is: branding, logo, photos, product selections and every retailer link (affiliate tracking still off; held fuel-burning products still have no links), safety warnings (always visible, at the top), emergency numbers and the 911/211 lines, accessibility controls, offline use, privacy, planning tools, page addresses.

### Saved checklist ticks
Each merged item lists the original ids it replaces (`tools/master-checklist.py`, which also proves every one of the 383 old items is carried over exactly once). A tick saved under any original id shows on the merged item; ticking a merged item also stores every original id, so the previous version still sees the tick after a rollback. Shopping ticks on product pages stay in step.

### Page length at phone width (390 px, every page)
Total **244,093 → 173,630 px (-29%)**. Examples: Dorms 18,661 → 4,431; Lighting 10,340 → 5,922; Living Independently 55+ 8,715 → 5,245; Severe Weather 6,322 → 2,930; Resources 4,858 → 1,972; Emergency Guides 3,848 → 2,009; Emergency Pantry 4,650 → 4,006. Food is still the longest (11,370; 12 product groups, 30 products) and Safety First barely changed (safety wording kept whole).

## Verified results (28 Dec)
- Full automated suite (`run-all`, including the live upgrade from v26 and a rollback rehearsal): all steps passed. Functional 76/76, Dec 17 review 56/56, rollback 8/8, launch 30/30, security 17/17 + 12/12, offline 8/8, accessibility tree 12/12, axe in every display mode 4/4, coverage 7/7, devices (Pixel 7, iPhone 13, iPad, iPad landscape, desktop) all OK, no overflow, header overlap OK, safety register current, static pages current.
- Upgrade v26 → v27: 9/9, all nine saved-data keys unchanged, offline after update.
- Every page, live vs branch with all sections opened: retailer links 578 = 578, none lost; product counts identical on every page; no phone or text links lost; 0 broken images; 0 errors; no sideways scrolling.
- Old ticks (fictional test data) show on the merged items; a new tick stores the merged and original ids.
- Static checklist page (`guides/checklist.html`) lists exactly the 152 items.

Tests changed to follow the new structure (same intent): checklist checks use the merged item that replaced each old id; the Babies list now has 9 babies-only items; the home-page check now confirms the resource directory is gone; the AAP-reference check reads the new "Official sources" line.

## Outstanding
- **Cache numbers**: this release uses v27. PR #39 and PR #43 will take the next numbers in publishing order.
- Products are grouped where the content already grouped them. Pages whose products sit in one group (for example 55+) show that group as its own topic after the tips; finer placement needs a product-to-topic decision for Pat.
- Homeowners and At-Home Care still have no product lists (content decision for Pat).
- Real Safari, VoiceOver and TalkBack checks; Pat's content review and physical phone verification remain outstanding.

---

## Corrections round 2 (28 Dec): Standing AI Directive and PR #58 corrections

The Standing AI Directive is saved as `docs/SOS-STANDING-AI-DIRECTIVE.md`; `CLAUDE.md` points every AI developer to it (both excluded from the public site).

| # | Correction | Status |
|---|---|---|
| 1 | Product photographs instead of icons | **Blocked: needs a photo source decision.** The site has no product photos; retailer images belong to the retailers or manufacturers, stock photos cost money, and generated "product photos" could mislead. Product rows now show a photo automatically when one is supplied (`photo` on a product, 160 × 160 WebP in `assets/products/`); icons show until then. |
| 2 | Household and needs filters with accurate progress | Done. Household buttons on the master checklist; needs inside a collapsed "Filter by need". Selecting shows household essentials plus the chosen lists; progress counts only those items; the choice is saved on the device; "Show all lists" clears it. |
| 3 | One legacy tick must not complete distinct requirements | Done. Each original item is classed as the same requirement (315, tick carries over) or only part of it (68, tick stays saved untouched but does not complete the merged item). Four merged items that bundled two requirements were split (152 → 156 items). Unticking a carried-over item sticks. Rollback still sees the same-requirement ticks. |
| 4 | One expandable Trusted Resources section per page | Done on every in-app page (collapsed, book icon, one-line subtitle). Babies & Littles: "Trusted Resources for Parents — Verified guidance from trusted health and child safety organizations." Topic "See also" cross-reference lines removed site-wide. |
| 5 | Products beside their topics | Done where pages already grouped products by topic, and by hand on Babies & Littles. Automatic matching was tried and rejected (it misplaced products). Remaining one-group pages (55+, Dorms, Apartments, Water, Weather, Communication) keep their products together until placed by hand after approval of the representative page. |
| 6 | Retailer links accessible; held links and affiliate settings kept | Verified: 578 = 578 retailer links on every page; held products still have no links; affiliate tracking still off. |
| 7 | Editorial standards on every page | **Representative page first, as the directive requires:** Babies & Littles rewritten into Feeding & formula, Diapers & hygiene, Safe sleep, Staying warm, Medications & first aid, Evacuation essentials (two-line introduction, two-sentence callouts, three visible bullets per topic, the rest under "More about…"). Site-wide now: product rows show one sentence (the rest moves to Details), Trusted Resources, no cross-reference lines, one-sentence guide descriptions. The text rewrite of the other pages waits for approval of Babies & Littles. |
| 8 | Testing | See below. |

### For Pat's review on Babies & Littles
- The two yellow callouts were shortened to two sentences with every fact kept:
  - "Hypothermia signs: cold, bright red skin and low energy in babies; shivering, confusion or clumsiness in children. Call 911 if you suspect it."
  - "Carbon monoxide is invisible and poisonous: never use candles or warm your home with gas ovens, camp stoves, grills or generators. If a CO alarm sounds, get kids outside and call 911."
- "Warmth and cooling": the page has approved warmth guidance but no approved infant cooling guidance, so the topic is "Staying warm". Cooling content needs Pat's source before it is added.
- "Diapers & hygiene" uses the approved checklist wording only.

### Verified (round 2)
- `run-all`: all 17 steps pass (functional 77/77, Dec 17 review 56/56, rollback 8/8, launch 30/30, security 17/17 + 12/12, offline 8/8, a11y tree 12/12, axe 4/4, coverage 7/7, devices, overlap, SEO, register). New step "master checklist: carry-over, filters, products by topic" 21/21.
- Functional suite 77/77 (adds: a partial legacy tick does not complete a merged item and stays saved).
- Upgrade live v26 → branch 9/9, all nine saved keys unchanged.
- Every page, live vs branch: retailer links 578 = 578, product counts identical, no tel/sms lost, 0 broken images, no overflow.

---

## Corrections round 3 (28 Dec)

| # | Correction | Status |
|---|---|---|
| 1 | Product photographs | **Partly done.** 15 of 138 products (53 of 301 product rows) use pictures cropped from the approved home banner. The other 123 keep icons until pictures are supplied. The mobile concept image did not arrive with the request. Wikimedia Commons (public domain and CC0 only) was tried: the service limited this connection and few results were usable, so none are used. |
| 2, 3, 4 | Filters, saved ticks, Trusted Resources | Done in round 2, re-tested. All 315 carried-over old ids map to exactly one item. |
| 5 | Products beside their topics | Done. Placed by hand on 55+, Dorms, Apartments, Warmth, Cooking, Extreme Heat and Vehicle. Tested: none lost, none repeated. |
| 6 | Retailer links | Same links as the live site on every page. Held products still have none; the held notice prints once. Affiliate tracking still off. |
| 7 | Editorial standards | Introductions are two sentences at most. Internal editing notes removed from 32 product descriptions. **Waiting for approval of Babies & Littles:** the tips and safety callouts on the other pages. |
| 8 | Testing | Full suite, upgrade from live v26 and rollback pass. Not done: real Safari, VoiceOver, TalkBack, physical phones, Pat's content review. |

Owner to confirm: the source of the home banner (`assets/pat-home.webp`), which has no entry in `docs/ASSET-REGISTER.md`.

---

## Corrections round 4 (29 Dec): the Babies & Littles treatment on the other pages

Christopher approved Babies & Littles as the model on 29 Dec. Applied to the other guide pages (`js/sections.js`):
- Yellow callouts are two sentences at most. Every warning and number was compared with the old wording by hand.
- Paragraphs became short bullets. Three show first; the rest are under "More about…".
- Repeated reminders and "See SOS-…" pointers were removed. "Warm the body, not the whole unit" stays in the Warmth & Shelter introduction and was taken out of most other tips.
- Not changed: checklist items, saved data, product lists, retailer links, Trusted Resources, the family story, the "why" page and policy pages.

### For Pat to read closely
- **Emergency Pantry**: the callout keeps the 4/48/24-hour, 40°F/2-hour and 90°F/1-hour limits. Thermometer settings, refreezing and moving food to a cooler are now bullets under "Accessibility and food safety"; the cooler tip is under "More about…".
- **Extreme Heat**: the heat stroke callout now opens with the symptoms.
- **Adults 55+**: the hypothermia callout uses the wording that was repeated lower on the page; the definition sentence was dropped.
- **Medical**: "Move to a powered location before backup power runs out" is now its own bullet, so it covers all powered equipment, not only oxygen.

### Verified (round 4)
Build, safety register, SEO, static security 17/17, browser security 12/12, functional 75/75, Dec 17 review 56/56, launch 30/30, checklist 35/35 (adds: callouts two sentences at most; no tip repeated on a page), axe 4/4, accessibility tree 12/12, coverage 7/7, devices, header overlap, no-flash, offline 8/8, upgrade v26 to v27 9/9, rollback 8/8, retailer links live vs branch 632 = 632.
Not done: real Safari, VoiceOver, TalkBack, physical phones, Pat's content review.
