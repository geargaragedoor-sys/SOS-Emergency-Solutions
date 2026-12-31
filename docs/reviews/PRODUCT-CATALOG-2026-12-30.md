# Preparedness Products page (v28), for review

Branch `feature/product-catalog`. Not published. Live is v27 (`c001482`).

## What changed
- The 261 old product records and their store links are gone. Guides, checklists and safety warnings stay; cautions that lived only on old product cards are now in the guides.
- New page `#products`: Pat's 180 products under 17 headings, with search, category filter and sorting. Reached from the menu, Be Prepared, the footer and site search.
- Source: `SOS_Affiliate_Product_Catalog (1).xlsx`, imported by `tools/import-catalog.py` into `js/catalog.js`. `tools/qa/catalog-test.cjs` compares names, categories, order and links with a fingerprint of the spreadsheet (short links resolved as below).
- One original line drawing per category, labelled "Illustration". Authorized photos can be added per product (`PHOTOS` in the import script).

## The two short links (resolved 31 Dec 2026)
Both open Amazon product pages carrying Pat's tracking ID, `prepguide010b-20`. The site links straight to those pages with the same ID.
- Entry 1, IDEAPLAY: `B0HLRMBJT7`, "IDEAPLAY Portable Power Station 300W, 296Wh".
- Entry 32, Liquid I.V.: the spreadsheet link has two extra letters at the end (`ix`) and is dead. Without them it opens `B0BQ4ZFNZV`, the Sugar-Free White Peach, 14 count. Pat to confirm that is the intended flavor.

## Links that are off (13 of 180; every record is kept)
| Entry | Product | Why |
|---|---|---|
| 77, 78, 79, 80, 81, 82, 83, 124, 125, 164 | Heaters, camping stoves, fuels, oil lantern, lamp fuel | Christopher, 30 Dec 2026: stay off pending verification |
| 148 | Fire-Resistant Document Bag (AVINLI) | Fire and water resistance are seller claims; no test report found |
| 161 | Flameless Self-Heating Lunch Box (Lava Gel Oven) | The maker's site says it can be used indoors, but the instructions themselves could not be read |
| 162 | Flameless Lava Gel Heating Packs | These are catering pads for half-size buffet pans, not lunch box refills |

## Safety checks Pat's notes ask for (from listings and spec sheets found by web search; Amazon and the makers' sites block automated visits)
| Entry | Found | Result |
|---|---|---|
| 104 | First Alert CO400; 9V battery; the maker lists it to UL 2034 | OK |
| 105 | Kidde COB; two AA batteries; data sheet cites UL 2034 | OK |
| 106 | First Alert SMI100, two pack; 9V battery; retailers state UL 217. Ionization sensor | OK |
| 142 | Kidde FA110G, 1-A:10-B:C. The 2017 recall covered plastic-handle units made through 15 Aug 2017; metal-handle units are not affected | OK for new stock |
| 163 | Lava Gel Oven recharge kit: 10 pads and 10 waters, made for entry 161 | Compatible |
| 109 | Emgykit AM/FM/NOAA radio; crank, solar and USB-C charging | OK |
| 172 | Beaiguna scissor jack, 2 tons (about 4,400 lb) | Heavier vehicles need another jack |
| 4 | 20 W panel, 18 V DC and USB | Compatibility with entry 1 not confirmed; slow for a 296 Wh station |
| 29 | Food-grade claim is the seller's; no independent potable-water rating found | Open |
| 131 | Stalwart 12 V blanket; fuse and outlet rating not found | Open |
| 178 | AgChimp Chimpy's, magnesium chloride, "pet-conscious" (maker's wording) | Open: no independent pet-safety testing found |

No recall was found for the products above other than the older Kidde units; recall searches were not exhaustive.

## Rollback
Branch `recovery/production-2026-12-29-v27` (same commit as live). Revert the merge commit on `main`; the site republishes by itself. The rehearsal kept ticks, contacts, medical form and inventory in both directions.

## Outstanding
Christopher's approval; the decisions above; authorized product photos; Pat's final corrections; real phones, Safari, VoiceOver and TalkBack. Amazon pages block automated visits, so stock was not checked.
