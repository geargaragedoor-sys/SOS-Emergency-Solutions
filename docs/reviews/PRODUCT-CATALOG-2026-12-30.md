# Preparedness Products page (v28), for review

Branch `feature/product-catalog`. Not published. Live is v27 (`c001482`).

## What changed
- The 261 old product records and their store links are gone. Guides, checklists and safety warnings stay; cautions that lived only on old product cards are now in the guides.
- New page `#products`: Pat's 180 products under 17 headings, with search, category filter and sorting. Reached from the menu, Be Prepared, the footer and site search.
- Source: `SOS_Affiliate_Product_Catalog (1).xlsx`, imported by `tools/import-catalog.py` into `js/catalog.js`. `tools/qa/catalog-test.cjs` compares names, categories, order and links with a fingerprint of the spreadsheet.
- One original line drawing per category, labelled "Illustration". Authorized photos can be added per product (`PHOTOS` in the import script).

## Links that are off (12 of 180)
| Entry | Product | Why |
|---|---|---|
| 1, 32 | IDEAPLAY Portable Power Station; Liquid I.V. Hydration Mix | Short links; destination and tracking ID not verified |
| 77, 78, 79, 80, 81, 82, 83, 124, 125, 164 | Heaters, camping stoves, fuels, oil lantern, lamp fuel | Standing rule: fuel-burning links stay off until the exact product is verified |

The approved preview showed the ten fuel-burning links switched on. Christopher decides.

## Spreadsheet notes that ask for a check before publication
161, 162, 163 (flameless lunch box and heat packs); 104, 105 (carbon monoxide alarms); 106 (smoke alarms); 148 (fire-resistant document bag).

## Rollback
Branch `recovery/production-2026-12-29-v27` (same commit as live). Revert the merge commit on `main`; the site republishes by itself. The rehearsal kept ticks, contacts, medical form and inventory in both directions.

## Outstanding
Christopher's approval; the decisions above; authorized product photos; Pat's final corrections; real phones, Safari, VoiceOver and TalkBack. Amazon pages themselves were not opened, so stock and exact match are not confirmed.
