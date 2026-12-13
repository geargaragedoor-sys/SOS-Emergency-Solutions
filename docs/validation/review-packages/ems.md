# Review package: EMS

Prepared 2026-12-13 for SOS Emergency Solutions. **No reviewer has been engaged and no review has taken place.** Nothing in this package is an approval.

## Purpose
An independent, qualified review of the items below before the guide is offered commercially. The reviewer's findings will be recorded in the validation register as written, including disagreements.

## Reviewer qualifications
Paramedic (NRP or state license) with EMS education or community risk-reduction experience. The reviewer should disclose any conflict of interest (for example, ties to product makers or retailers).

## Where to find a reviewer
See `REVIEWER-SOURCING.md` for where to find qualified people, how to verify the credential, and a request template.

## Scope
- Pages: SOS-10, SOS-12, Medical Form, Contacts, Seniors (SOS-09)
- Version to review: commit `2ef23fe` (branch `security/hardening`, which contains all earlier work). The reviewer receives a pinned preview link of that commit, not the live site.

## Register items for this review (6)
| Id | Topic | Status | Site text |
|---|---|---|---|
| VR-004 | Combustion in vehicles | Partially verified | Silver mylar blankets and bivy sacks are separate. Never use candles or fuel-burning heaters in a vehicle. |
| VR-006 | Carbon monoxide alarm sounds | Consistent | If an alarm sounds: everyone out, call 911, stay out |
| VR-026 | Hypothermia | Consistent | Plan a heated destination, transportation, pet arrangements, and check-ins. Older adults and people with medical conditions may become dangerously cold sooner. Seek warmth early. Confusion, slurred speech, or unusual dro… |
| VR-028 | Stranded vehicle | Consistent (corrected on branch) | Keep your face uncovered. Keep ventilation. Insulate under you and over you. If snow blocks the exhaust, do not run the engine until it is clear. If you run the engine for heat, the National Weather Service advises about… |
| VR-031 | Powered medical equipment | Partially verified | Plan backup power for CPAP, powered mobility devices, and other prescribed equipment with the supplier. Confirm voltage, wattage, runtime, and compatibility. Keep hearing-aid batteries, glasses, and spare supplies where … |
| VR-032 | Wound cleaning | Requires professional review | Alcohol and peroxide are not for routine open-wound cleaning in this guide. |

Full text, sources and notes: `docs/validation/VALIDATION-REGISTER.md`. Every other statement on the pages in scope is in `docs/validation/content-inventory.csv` (filter by location).

## Questions
1. Does the guidance tell people clearly when to call 911 and when to leave a building?
2. Is the medical form laid out so a responder could use a printed copy quickly? What should be on it, and what should not?
3. Is the powered-medical-equipment advice (CPAP, oxygen) complete; should it mention utility medical registries?
4. Is the stranded-vehicle guidance (stay with the vehicle, 10 minutes of engine per hour, clear exhaust) correct?

## Materials
- `docs/validation/VALIDATION-REGISTER.md`, `FINDINGS.md`, `content-inventory.csv`
- The relevant audit file (`PRODUCT-AUDIT.md`, `PRIVACY-AUDIT.md` or `LEGAL-AND-STORE.md`)
- Preview link and printed copies of the pages in scope

## Sign-off (blank until a qualified reviewer completes it)

| Field | Entry |
|---|---|
| Reviewer name | |
| Credential and licence number | |
| Organization | |
| Conflicts of interest | |
| Date of review | |
| Version reviewed (commit) | |
| Items accepted as written | |
| Items requiring change (with required wording) | |
| Items outside reviewer's expertise | |
| May SOS name the reviewer publicly? (yes / no) | |
| Signature | |

SOS will not describe this review as an endorsement or certification unless the reviewer agrees in writing to the exact words.
