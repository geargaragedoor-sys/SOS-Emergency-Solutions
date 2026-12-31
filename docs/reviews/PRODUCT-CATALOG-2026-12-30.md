# Product catalog on the approved v36 site (v37), for review

_31 Dec 2026: each product now shows its own generic illustration from the owner's 180-picture package, labelled "Illustration". The category drawings remain as the fallback. This replaces any statement below that cards show category drawings._

Branch `feature/product-catalog`. Not published. Live is v27 (`c001482`).

## Version correction (31 Dec 2026)
The first version of this branch was built on live v27. The approved design is v36, which was only on its review host. The branch now starts from v36.

| Discrepancy in the earlier preview | Now |
|---|---|
| 911 / 211 block at the foot of every guide | Gone, as in v36. Numbers inside the guides, Resources and the 511 / 711 lines stay as v36 has them |
| Old menu names and order | Home, How to Prepare, Guides, Products, Resources, About Us |
| Old home page, guide wording and footer | v36's |
| Public checklist and Practical Skills pages | Retired, as in v36; saved ticks are kept |
| Separate "Preparedness Products" page, menu, Be Prepared and footer links | Removed. The catalog is on v36's own Products page (`#supplies`) |
| Extra cautions added to guides | Removed from the guides; see below |

Checked: 42 page addresses at 390 and 1280 px have the same page markup, menu, footer, title and height as v36, and the 36 plain guide pages are byte-identical. Only the Products page, one privacy paragraph (Amazon links and commission) and four guide lines about fuel links (see Links) differ.

## What changed on the Products page
- The 261 old product records and their store links are gone. Pat's 180 products are under 17 headings, with search and a category filter.
- Each guide's Product Recommendations link still opens a shorter list for that guide, now by category (`catalog` in `js/sections.js`). These guide-to-category choices are ours; Pat to check.
- Cautions that v36 showed on its product cards now sit under the matching category heading (`CAUTIONS` in `tools/import-catalog.py`). Cautions for products no longer listed (for example electric space heaters) went with those products.
- Source: `SOS_Affiliate_Product_Catalog (1).xlsx`, imported by `tools/import-catalog.py` into `js/catalog.js`. `tools/qa/catalog-test.cjs` compares names, categories, order and links with a fingerprint of the spreadsheet (short links resolved as below).
- One original line drawing per category, labelled "Illustration". Authorized photos can be added per product (`PHOTOS` in the import script).

## The two short links (resolved 31 Dec 2026)
Both open Amazon product pages carrying Pat's tracking ID, `prepguide010b-20`. The site links straight to those pages with the same ID.
- Entry 1, IDEAPLAY: `B0HLRMBJT7`, "IDEAPLAY Portable Power Station 300W, 296Wh".
- Entry 32, Liquid I.V.: the spreadsheet link has two extra letters at the end (`ix`) and is dead. Without them it opens `B0BQ4ZFNZV`, the Sugar-Free White Peach, 14 count. Pat to confirm that is the intended flavor.

## Links
All 180 products are listed and all 180 links are on. The ten fuel-burning links (77, 78, 79, 80, 81, 82, 83, 124, 125, 164) were off from 30 Dec 2026 and turned on by Christopher on 31 Dec 2026. The guide lines in Food Preparation and Safety First that said such links were on hold now tell people to verify the exact model, fuel and ventilation first; the other safety advice is unchanged.

Concerns for Christopher and Pat to decide: `docs/reviews/PRODUCT-CONCERNS.md`.

## Rollback
Branch `recovery/production-2026-12-29-v27` (same commit as live). Revert the merge commit on `main`; the site republishes by itself. The rehearsal kept ticks, contacts, medical form and inventory in both directions.

## Outstanding
Christopher's approval; the decisions above; authorized product photos; Pat's final corrections; real phones, Safari, VoiceOver and TalkBack. Amazon pages block automated visits, so stock was not checked.
