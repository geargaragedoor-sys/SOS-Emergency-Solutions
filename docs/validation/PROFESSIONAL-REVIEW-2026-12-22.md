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
| NEW-1 | Medical Needs (PR #43, not yet live) | "Talk to your medical provider about a power outage plan for powered medical devices and refrigerated medicines. Tell your electric company and fire department that you have a medical device that needs power." | Ready.gov and FDA, near word for word. Keep? |
| NEW-3 | Medical Needs (PR #43) | "If you depend on a device to stay alive and cannot keep it running, call 911 right away." | FDA: "seek emergency services immediately". Is 911 the right instruction, or should it say "your emergency plan or 911"? |
| NEW-4 | Medical Needs (PR #43) | "Check your device instructions, or call your supplier or manufacturer, to find out whether it can run on batteries or a generator. Keep any generator outdoors, never in a home, basement, or garage, even with doors or windows open." | FDA. Keep? |
| NEW-5 | Medical Needs (PR #43) | "Before plugging in, check for water. Do not plug in a cord or device that is wet." | FDA. Keep? |
| NEW-6 | Medical Needs (PR #43) | "When the power comes back, check that the device settings have not changed. Many devices reset to their default settings when the power goes out." | FDA. Keep? |
| NEW-7 | Medical Needs (PR #43) | "Heat and humidity can damage glucose meters and test strips and make results inaccurate, so follow the package insert and run a quality-control check if they got hot or damp." | FDA. Is "quality-control check" clear to lay readers, or should it say "test with control solution"? |
| NEW-8 | Medical Needs, first aid (PR #43) | "Do not use sterile supplies if the packaging is wet or damaged, and do not reuse items made for single use." | FDA. Keep? |
| VR-027 | Specialty Kits (hidden page, not shown in version 1) | "…a safe hot-water bottle…" | Should the site add burn precautions, for example "fill with hot, not boiling, water; cover it; check skin often, especially with reduced feeling"? No federal page found says this (CDC and Ready.gov were checked on 22 Dec 2026), so it was not added. |

## Fire safety

| # | Where | Exact wording now live | Question |
| --- | --- | --- | --- |
| VR-007 | Emergency Cooking | "A CO alarm does not make outdoor cooking equipment safe indoors." | Agree? (CDC/CPSC: never use grills or camp stoves indoors.) |
| VR-004 | Vehicle | "Keep candles, Sterno, and camp stoves out of the car." | CDC names homes, tents and campers; is this extension to cars right? |
| NEW-9 | Medical Needs, oxygen (PR #43) | "When oxygen is in use, use battery-powered flashlights or lanterns, never candles, gas lights, or torches." | FDA (battery lights, not gas lights or torches) and USFA Pictograph 45 ("Never use a candle, match, lighter or other open flame near medical oxygen"). Phrasing right for lay readers? |
| NEW-2 | Living Independently 55+ (PR #43, not yet live) | "Fire: The U.S. Fire Administration advises that older adults should not use fire extinguishers. If there is a fire, alert others, get out, and call 911 from outside." | USFA: "Young children and older adults should not use fire extinguishers." Is the phrasing right for this audience? |

## Public health / emergency management

| # | Where | Exact wording now live | Question |
| --- | --- | --- | --- |
| VR-021 | Sanitation and Hygiene | "If local guidance allows, use one labeled lined toilet for urine and another lined toilet, commode, or bucket for solid waste. This helps keep bags lighter. Both still need safe handling and disposal." | State and local sources support bag-lined toilets, but none found separating urine and solid waste. Keep with the qualifier, or remove? |

## Pre-review of wording and sources (Claude, 22 Dec 2026; not a professional sign-off)

Each statement above was checked against its source page on 22 Dec 2026, for accuracy, plain language and consistency with the rest of the site. Suggested answers save the reviewer time. They are not approvals: the reviewer's own judgment decides.

| # | Source check | Suggested answer |
| --- | --- | --- |
| VR-029 | Consistent with CDC and Ready.gov medication advice; adds nothing they contradict | Keep |
| VR-032 | No federal page found that endorses peroxide or alcohol for wound cleaning; CDC wound-care pages recommend clean water | Keep |
| VR-033 | First two sentences match FDA and CDC; "prefer glasses" is a judgment | Keep; the reviewer decides on "prefer glasses" |
| VR-031 | Matches FDA's "call your distributor or device manufacturer" advice | Keep |
| VR-027 | Hidden page; no federal source for hot-water-bottle burn precautions | Leave as is until a reviewer supplies wording |
| VR-007 | CDC and CPSC: never use grills or camp stoves indoors; the sentence only restates that an alarm doesn't change this | Keep |
| VR-004 | CDC names enclosed spaces; a car is one | Keep |
| VR-021 | Only "bag-lined toilet" is sourced; separating urine and solids is not | Reviewer to decide; removing the separation sentence is the cautious option |
| NEW-1 to NEW-8 | Each matches FDA or Ready.gov closely (exact quotes in the register) | Keep |
| NEW-9 | FDA plus USFA Pictograph 45; every part of the sentence is now sourced | Keep |
| NEW-2 | Matches USFA; the "call 911 from outside" step follows USFA home-fire advice | Keep |

Wording is plain (most sentences under 25 words, second person, no jargon except "quality-control check", NEW-7).

## After the review

Record each answer in `tools/validation/register.mjs` (status and note for each entry). Then run `node tools/validation/inventory.mjs && node tools/validation/register.mjs`. Any wording change goes through a pull request for owner approval.
