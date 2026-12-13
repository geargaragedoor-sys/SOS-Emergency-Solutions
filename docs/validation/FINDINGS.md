# Validation findings, 2026-12-13

Scope: the 29 sections, 260 products, checklists, calculator text, First Five, the personal-information forms and the native app wrapper, on branch `validation/program` (based on `launch/prep`, PR #5). The live site (main at 84e1085) was not changed.

## 1. Verified findings (with evidence)

### Content inventory
- 2,207 user-facing statements extracted. Keyword triage: 379 Critical, 460 High, 185 Medium, 1,183 Low. This is a keyword sort to set review order. It is not a risk judgment.
- 260 products: 12 held (no links), 27 pending links, 221 with retailer **search** links (not specific models).

### Safety recommendations (38 in the register)
- **23 consistent** with official sources: generators (CDC, CPSC), fuel-burning devices indoors (CDC, EPA), tents (CDC), CO alarm placement and response (Red Cross, CPSC, state fire marshals), smoke alarms (USFA, Red Cross), elevators in fire (Ready.gov), electric space heaters (Ready.gov, CPSC), dorm flame rules (USFA), water quantity and storage (Ready.gov, CDC), refrigerated food (USDA FSIS), hand sanitizer (CDC, FDA), lightning (NWS), floodwater (NWS), Virginia evacuation zones (VDEM), extreme heat (CDC, EPA), hypothermia signs (CDC), insulin storage (CDC, FDA), pets (Ready.gov; veterinary schools for human medicines), radios (FEMA).
- **3 corrected on this branch** (see section 2).
- **8 partially verified**, **1 not verified**, **3 need professional review**. See section 4.

### Automated tests after the corrections
`node tools/qa/run-all.mjs` (Playwright and Chromium, device emulation; **not** physical devices):
- build up to date;
- functional suite 57/57, including the upgrade from the live version (84e1085) with saved data kept;
- launch readiness 27/27, including a new check that the medical form's Erase button keeps data on Cancel and erases it on OK, also after reload;
- header overlap: none at 24 widths × 3 text sizes;
- devices: desktop, Pixel 7, iPhone 13, iPad portrait and landscape all OK;
- home hero never flashes.

## 2. Corrections made on `validation/program` (not published)
| Where | Before | After | Why |
|---|---|---|---|
| SOS-12 (two places) | Exhaust and "do not sleep with the engine running" only | Adds: "If you run the engine for heat, the National Weather Service advises about 10 minutes each hour, with the exhaust clear and a window slightly open." | Omission against NWS winter guidance (VR-028). |
| SOS-17 warning | "This is a working draft… before… this page is treated as final guidance." | "Follow each appliance's manual, its approved fuel, its safety listing, and local fire rules. Retailer links for fuel-burning equipment stay off until those are verified for the exact model. A carbon monoxide alarm does not make unsafe equipment safe." | An internal editorial note was showing to the public. The safety restriction is kept. |
| About | "The Helene account is a family story in this draft… should be checked…" | Names the account as the family's experience and adds the public record: Asheville's boil water notice lifted November 18, 2024, about seven weeks after the storm (EPA). | Editorial note showing to the public; the public part is now sourced (VR-037). |
| SOS-11 | "Use the free contact form (SOS-09) and the medical form (SOS-10)." | "Use the free Contacts and Medical Form pages in this app." | SOS-09 is the Seniors page, not the contact form (VR-038). |
| Medical form | Save and Print only; no way to erase except blanking each field | Adds "Erase this form" with a confirmation | Deletion control for medical data (PRIVACY-AUDIT.md P-3). |
| Android app | `android:allowBackup="true"` | Backup off; `data_extraction_rules.xml` excludes cloud backup and device transfer | The medical form could have been copied to Google backup, contrary to "stays on this device" (PRIVACY-AUDIT.md P-5). |
| Privacy page and store disclosures | — | States the Erase button, the Android backup setting, and that iPhone/iPad backups may include app data | Accuracy. |
| Store listing | — | Adds "not a medical device and does not diagnose or treat any condition; ask a healthcare professional" | Google Play health content policy (LEGAL-AND-STORE.md L-6). |
| Offline cache | `sos-content-v5` | `sos-content-v6` | So returning visitors receive the corrected text. |

## 3. Assumptions (not verified, stated so they are not mistaken for facts)
- Search-result summaries reflect the cited pages accurately. Full pages were not opened. A reviewer should open each URL before sign-off.
- "Prefer glasses when hygiene is limited" (VR-033), "a CO alarm does not make unsafe equipment safe" (VR-007) and "no combustion in a vehicle" (VR-004) are reasonable extensions of official guidance, not quoted rules.
- The family Helene account is owner-attested. Only the public water-outage record was verified.
- Retailer search links show whatever the retailer returns today, which may include recalled or unsuitable models. The site does not control that.
- Store fees and costs in COMMERCIALIZATION-PLAN.md are the commonly published amounts, to reconfirm at enrollment.

## 4. Unresolved questions (need a source or a professional)
| Id | Item | Needed |
|---|---|---|
| VR-009 | Fire extinguisher use ("only if you are trained and the way out is clear") | USFA/NFPA source; fire-safety reviewer |
| VR-012 | Candles as outage lighting (general household source) | USFA/NFPA source |
| VR-015 | "Keep charging away from bedding" for power banks: only an Australian regulator found | US source (CPSC/USFA) or fire-safety review |
| VR-018 | 2-hour rule for perishables above 40°F not seen in the retrieved FSIS summary | Open the FSIS page |
| VR-019 | Damaged cans: no direct FSIS consumer page retrieved | FSIS source |
| VR-021 | Separating urine and solid waste in emergency toilets | Public-health or emergency-management review |
| VR-027 | Hot-water bottles: no burn precautions on the site | Medical review; consider adding "wrap in a cloth; not for people with reduced sensation" |
| VR-029 | Emergency medication supply wording | Pharmacist / emergency-medicine review |
| VR-031 | Powered medical equipment: utility medical registries not mentioned | Emergency-management and EMS review |
| VR-032 | Wound cleaning without alcohol or peroxide: academic medical centers only | Emergency-medicine sign-off |
| VR-008 | Smoke alarms: the site omits "replace every 10 years" | Fire-safety review; simple to add |
| — | 2,169 inventory statements are not in the register (mostly Low/Medium triage, product prices, checklist labels) | Reviewers to sample per package; register grows as they find items |
| — | Ready.gov notes its pages are being updated; cited text may change | Re-verify before publication |

## 5. Owner decisions needed (no spending was authorized or made)
1. Approve or change the content corrections in section 2 before any merge.
2. Decide whether to engage the professional reviewers in `review-packages/` (paid or volunteer). Nothing has been arranged.
3. Android backup: the branch now keeps medical data off Google backup. The trade-off is that a user moving to a new Android phone must re-enter data or print it. Confirm.
4. Privacy counsel on the questions in LEGAL-AND-STORE.md before any app store submission or affiliate activation.
5. The Android SDK license (from the launch phase) still has to be accepted by you personally.
