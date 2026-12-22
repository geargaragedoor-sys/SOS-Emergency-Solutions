# Professional review packet, 22 December 2026

**For:** a licensed emergency-medicine clinician or paramedic, a fire-safety professional (fire marshal or fire-department educator), and a public-health or emergency-management professional. Each can review only their own section.

**What we ask:** for each item, reply "keep", "change to: …", or "remove", with your name, credential and date. Every item has already been checked against official sources, and none conflicts with them. Each is a safety judgment, or a reasonable extension, that no source states word for word. Pat (content reviewer) approved keeping all of them on 22 Dec 2026, which is not a professional review.

The live site is https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/. Sources and notes for each item are in `VALIDATION-REGISTER.md` under the VR number.

## Emergency medicine / EMS

| # | Where | Exact wording now live | Question |
| --- | --- | --- | --- |
| VR-029 | Medical Needs | "Keep a current prescription and dose list. Ask your doctor or pharmacist about an emergency supply, refill timing, and insurance limits. Rotate stock by expiration date, keep original labels, and follow the prescribed doses." | Adequate and safe as medication advice for lay readers? |
| VR-032 | Medical Needs (product cards) | "Not recommended in this guide for routine open-wound cleaning. Use safe running water or sterile saline instead." (about hydrogen peroxide and alcohol) | Agree with this first-aid position? |
| VR-033 | Medical Needs (product cards) | "Never use tap water, bottled water, or homemade saline on lenses. Sterile saline alone does not disinfect lenses. Prefer glasses when clean water or hygiene is limited." | The first sentence follows FDA. Is "prefer glasses" appropriate? |
| VR-031 | Medical Needs | "Confirm voltage, wattage, battery runtime, and approved backup power for CPAP, oxygen, powered beds, and mobility devices with your supplier." | Complete enough for power-dependent equipment? |
| NEW-1 | Medical Needs (proposed, not yet live) | "Talk to your medical provider about a power outage plan for powered medical devices and refrigerated medicines. Tell your electric utility about power-dependent equipment and ask about its outage programs." | The first sentence follows Ready.gov. The utility sentence matches the live At-Home Care page and local guidance, but no federal page says it. Keep? |
| VR-027 | Specialty Kits (hidden page, not shown in version 1) | "…a safe hot-water bottle…" | Should the site add burn precautions, for example "fill with hot, not boiling, water; cover it; check skin often, especially with reduced feeling"? No federal page found says this (CDC and Ready.gov were checked on 22 Dec 2026), so it was not added. |

## Fire safety

| # | Where | Exact wording now live | Question |
| --- | --- | --- | --- |
| VR-007 | Emergency Cooking | "A CO alarm does not make outdoor cooking equipment safe indoors." | Agree? (CDC/CPSC: never use grills or camp stoves indoors.) |
| VR-004 | Vehicle | "Keep candles, Sterno, and camp stoves out of the car." | CDC names homes, tents and campers; is this extension to cars right? |
| NEW-2 | Living Independently 55+ (proposed, not yet live) | "Fire: The U.S. Fire Administration advises that older adults should not use fire extinguishers. If there is a fire, alert others, get out, and call 911 from outside." | USFA: "Young children and older adults should not use fire extinguishers." Is the phrasing right for this audience? |

## Public health / emergency management

| # | Where | Exact wording now live | Question |
| --- | --- | --- | --- |
| VR-021 | Sanitation and Hygiene | "If local guidance allows, use one labeled lined toilet for urine and another lined toilet, commode, or bucket for solid waste. This helps keep bags lighter. Both still need safe handling and disposal." | State and local sources support bag-lined toilets, but none found separating urine and solid waste. Keep with the qualifier, or remove? |

## After the review

Record each answer in `tools/validation/register.mjs` (status and note for each entry). Then run `node tools/validation/inventory.mjs && node tools/validation/register.mjs`. Any wording change goes through a pull request for owner approval.
