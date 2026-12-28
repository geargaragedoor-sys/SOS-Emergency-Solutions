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
