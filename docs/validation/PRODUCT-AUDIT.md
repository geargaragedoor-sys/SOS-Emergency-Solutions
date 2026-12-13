# Product audit, 2026-12-13

Generated data: `product-audit.csv` (one row per product) and `product-audit-summary.json`, from `node tools/validation/product-audit.mjs`.

## How links work today
Retailer links are **searches** (Amazon and Walmart search pages, plus "Dollar Tree, check locally"), not specific models. The site therefore never recommends a model, but a search can show recalled or unsuitable models. Affiliate tagging is off (`js/config.js`, `affiliate.enabled: false`).

## Counts
| | Products |
|---|---|
| Total | 260 |
| Held (no links, by safety policy) | 12 |
| Links pending | 27 |
| Search links live | 221 |
| In a category with recent recall or enforcement history, links live | 32 |
| Recall-category products without a safety note | 0 |
| Brand names in product text | 4 (EC-STERNO, EC-FONDUE: Sterno; EC-VESTA: Vesta; SH-BWIPE: DUDE) |

## Categories with recall history (evidence)
| Category | Products (live links) | Evidence found 2026-12-13 |
|---|---|---|
| Power banks / lithium | 7 (7) | CPSC: [Casely recall reannounced 2026, one death](https://cpsc.gov/Recalls/2026/Casely-Reannounces-Recall-of-Wireless-Portable-Power-Banks-Due-to-Risk-of-Serious-Injury-or-Death-from-Fire-and-Burn-Hazards-One-Fatality-Reported-After-2025-Recall); [Yiisonger warning, sold on Amazon](https://www.cpsc.gov/Warnings/2025/CPSC-Warns-Consumers-to-Immediately-Stop-Using-Yiisonger-Power-Banks-Due-to-Fire-and-Burn-Hazards-Risk-of-Serious-Injury-or-Death-Sold-on-Amazon-com) |
| Space heaters | 1 (1) | CPSC 2026: [Vornado SRTH](https://cpsc.gov/Recalls/2026/Vornado-Air-Recalls-SRTH-Small-Room-Tower-Heaters-Due-to-Fire-Hazard); DREO DR-HSH015 (October 2026, news reports of the CPSC notice); [CPSC electric heater recalls list](https://www.cpsc.gov/Recall-Products/Electric-Heaters) |
| Generators | 0 listed for sale | CPSC 2026: [Generac portable generators](https://cpsc.gov/Recalls/2026/Generac-Power-Systems-Recalls-Portable-Generators-Due-to-Risk-of-Serious-Injury-or-Death-from-Burn-and-Fire-Hazards) |
| Fire extinguishers | 1 (1) | CPSC: [Kidde plastic-handle extinguishers, 37.8 million units, one death](https://www.cpsc.gov/Recalls/2018/kidde-recalls-fire-extinguishers-with-plastic-handles-due-to-failure-to-discharge-and-nozzle-detachment-one-death-reported) |
| Hand sanitizer | 1 (1) | FDA: [methanol and subpotent hand sanitizers](https://www.fda.gov/drugs/drug-safety-and-availability/fda-updates-hand-sanitizers-methanol); FDA points to its recalls database for current items |
| Smoke / CO alarms | 4 (4) | Life-safety devices; check the CPSC database per model |
| Heated blankets, hand warmers | 5 (5) | Burn risk for people with reduced sensation; product notes already warn |
| Fuel-burning equipment (keyword match) | 14 (5 live) | All 5 with live links were read: 3 are battery items matched by the keyword (LP-02, LP-10 LED lanterns; WM-HBLANK battery blanket). 2 are chafing pans without fuel (EC-CHAF, EC-RECHAF) whose cards say fuel links are held. No fuel-burning device has a live link. See PA-2 |
| Medication / medical supplies | 11 (9) | Medical claims risk only; see LEGAL-AND-STORE.md |

## Claims and wording
- Pattern search for claim words (best, guarantee, proven, certified, approved, FDA, military-grade, 100%, purifies, listed, NOAA…) hit 29 products. Every hit was read. All are **cautionary or descriptive** (e.g., "does not guarantee a safe temperature", "approved fuel", "listed smoke alarm", "NOAA weather bands"). No unsupported performance or health claims were found.
- MD-PEROX (hydrogen peroxide) is listed with the note "Listed so it is not confused with a wound wash", consistent with the guide's wound-cleaning position (VR-032, pending medical review).
- VH-PEPPER (pepper spray) says it is legal "only where your state and city allow it". State law varies; flagged for counsel (LEGAL-AND-STORE.md L-9).
- VH-FLARE (combustible road flares): fire hazard in storage and use; fire-safety reviewer to confirm whether to hold its links.

## Open items
| Id | Action | Owner |
|---|---|---|
| PA-1 | Before affiliate links or any model-specific link: check each of the 32 recall-category products against the CPSC and FDA recall databases for the exact model, record the check date, and repeat quarterly. | Before revenue activation |
| PA-2 | Chafing pans (EC-CHAF, EC-RECHAF) have live links while their fuel is held. Confirm with a fire-safety reviewer that selling the pans alone is acceptable. | Fire-safety reviewer |
| PA-3 | Brand mentions (Sterno, Vesta, DUDE): keep descriptive use only; no logos; no implied endorsement. | Counsel (L-8) |
| PA-4 | Consider a standing line near shopping links: "Check the CPSC recall list (cpsc.gov/Recalls) before you buy." | Owner decision (content change) |
