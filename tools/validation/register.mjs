#!/usr/bin/env node
// Builds the permanent validation register from the entries below and the content inventory.
//   node tools/validation/inventory.mjs   (refresh docs/validation/content-inventory.csv first)
//   node tools/validation/register.mjs
// Each entry names a phrase that must appear in the current site text. The exact statement and its
// inventory ids are taken from the inventory, so the register always quotes the live wording.
// If the wording changes, this script stops and names the entry to re-check.
// Sources: only pages returned by a web search on the verification date. "Method" says how each was read.
import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const INV = path.join(ROOT, "docs/validation/content-inventory.csv");
const OUT_CSV = path.join(ROOT, "docs/validation/VALIDATION-REGISTER.csv");
const OUT_MD = path.join(ROOT, "docs/validation/VALIDATION-REGISTER.md");
const DATE = "2026-12-13";
const SEARCH = "Web search result summary of the cited page; full page not opened";

// Reviewer codes match docs/validation/review-packages/.
const R = { EM: "Emergency management", MED: "Emergency medicine", EMS: "EMS", FIRE: "Fire safety", CYB: "Cybersecurity", LAW: "Privacy law", UNI: "University preparedness" };

const S = {
  cdcGen: ["CDC, Use a Generator Safely", "https://www.cdc.gov/natural-disasters/psa-toolkit/use-a-generator-safely.html"],
  cdcCoInfo: ["CDC, Carbon Monoxide Danger infographic", "https://www.cdc.gov/nceh/multimedia/infographics/carbon_monoxide_danger.html"],
  cpscGen: ["CPSC, What to Know: Generators (2022)", "https://cpsc.gov/s3fs-public/468-WhattoKnowGenerators_2022.pdf"],
  cdcCoPsa: ["CDC, Avoiding Carbon Monoxide Poisoning", "https://www.cdc.gov/natural-disasters/psa-toolkit/avoiding-carbon-monoxide-poisoning.html"],
  cdcOutage: ["CDC, What to Do to Protect Yourself During a Power Outage", "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html"],
  epaOutage: ["EPA, Power Outages and Indoor Air Quality", "https://epa.gov/emergencies-iaq/power-outages-and-indoor-air-quality-iaq"],
  cpscCoQa: ["CPSC, Carbon Monoxide Questions and Answers", "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/Carbon-Monoxide-Questions-and-Answers"],
  orCo: ["Oregon State Fire Marshal, Carbon monoxide", "https://www.oregon.gov/osfm/education/Pages/carbon-monoxide.aspx"],
  rcAlarm: ["American Red Cross, Fire safety equipment", "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire/fire-safety-equipment.html"],
  mnAlarm: ["Minnesota State Fire Marshal, Smoke and CO alarm tips", "https://dps.mn.gov/divisions/sfm/fire-safety/fire-safety-tips/smoke-and-carbon-monoxide-alarm-tips"],
  usfaExt: ["USFA, Choosing and using fire extinguishers", "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/fire-extinguishers/"],
  usfaCandle: ["USFA, Candle fire safety", "https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/candle/"],
  usfaStorm: ["USFA, Severe weather fire safety", "https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/severe-weather/"],
  usfaBatt: ["USFA, Battery fire safety", "https://www.usfa.fema.gov/prevention/home-fires/prevent-fires/batteries/"],
  rcOutage: ["American Red Cross, Power outage safety", "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/power-outage.html"],
  fdaCans: ["FDA, Surplus, salvaged and donated foods", "https://www.fda.gov/food/buy-store-serve-safe-food/surplus-salvaged-and-donated-foods"],
  readyPower: ["Ready.gov, Power outages", "https://www.ready.gov/power-outages"],
  usfaOxygen: ["USFA, Pictograph: Oxygen Tank Safety", "https://www.usfa.fema.gov/gallery/pictographs/pictograph45.html"],
  fdaDevices: ["FDA, Tips about medical devices and natural disasters (content current as of 16 Apr 2024)", "https://www.fda.gov/medical-devices/emergency-situations-medical-devices/fda-offers-tips-about-medical-devices-and-natural-disasters"],
  fdaLens: ["FDA, Contact lens risks", "https://www.fda.gov/medical-devices/contact-lenses/contact-lens-risks"],
  maDfsLi: ["Massachusetts Department of Fire Services, Lithium-ion battery safety", "https://www.mass.gov/doc/lithium-ion-battery-safety/download"],
  usfaAlarm: ["USFA, Smoke alarms", "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/"],
  readyHeat: ["Ready.gov, Portable heater fire safety flyer", "https://ready.gov/sites/default/files/2023-12/ready-gov_winterready_portable-heater-fire-safety_flyer.pdf"],
  cpscHeat: ["CPSC, Tips to prevent home fires from space heaters", "https://www.cpsc.gov/Newsroom/News-Releases/2004/CPSC-Offers-Tips-to-Prevent-Home-Fires-From-Space-Heaters"],
  usfaCampus: ["USFA, Campus fire safety flyers", "https://www.usfa.fema.gov/downloads/pdf/publications/campus_fire_safety_flyers.pdf"],
  usfaCollege: ["USFA, College students", "https://www.usfa.fema.gov/prevention/home-fires/at-risk-audiences/college-students/"],
  readyKit: ["Ready.gov, Build a kit", "https://www.ready.gov/build-a-kit"],
  readyWater: ["Ready.gov, Water", "https://ready.gov/water"],
  cdcWater: ["CDC, How to create and store an emergency water supply", "https://cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html"],
  fsis: ["USDA FSIS, Keep your food safe during emergencies", "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/emergencies/keep-your-food-safe-during-emergencies"],
  cdcSan: ["CDC, Hand sanitizer use", "https://cdc.gov/clean-hands/about/hand-sanitizer.html"],
  fdaSan: ["FDA, Safely using hand sanitizer", "https://www.fda.gov/consumers/consumer-updates/safely-using-hand-sanitizer"],
  fdaMeth: ["FDA, Hand sanitizers and methanol", "https://www.fda.gov/drugs/drug-safety-and-availability/fda-updates-hand-sanitizers-methanol"],
  waToilet: ["Washington State DOH, If my toilet doesn't work", "https://doh.wa.gov/node/5926"],
  wayneSan: ["Wayne County (MI) Emergency Management, Sanitation in an emergency", "https://www.waynecountymi.gov/Government/Departments/Homeland-Security-Emergency-Management/Homeland-Security/Sanitation-in-an-Emergency"],
  nwsLight: ["NWS, Lightning safety tips", "https://www.weather.gov/safety/lightning-tips"],
  nwsLightIn: ["NWS, Indoor lightning safety", "https://www.weather.gov/safety/lightning-indoors"],
  nwsTadd: ["NWS, Turn Around Don't Drown", "https://www.weather.gov/ffc/flood_awareness_tadd"],
  nwsFlood: ["NWS, Flood safety during", "https://www.weather.gov/safety/flood-during"],
  vdemZone: ["VDEM, Know Your Zone", "https://www.vdem.virginia.gov/know-your-zone/"],
  vaZone: ["Virginia, Hurricane evacuation zone lookup", "https://vaemergency.gov/hurricane-evacuation-zone-lookup/"],
  cdcHeat: ["CDC, Heat and low income", "https://cdc.gov/heat-health/risk-factors/heat-and-low-income.html"],
  epaHeat: ["EPA, Extreme heat and indoor air quality", "https://epa.gov/emergencies-iaq/extreme-heat-and-indoor-air-quality"],
  cdcHypo: ["CDC, Preventing hypothermia", "https://cdc.gov/winter-weather/prevention/index.html"],
  cdcHypoPsa: ["CDC, Recognizing hypothermia", "https://cdc.gov/natural-disasters/psa-toolkit/recognizing-hypothermia.html"],
  nwsCar: ["NWS, Winter safety one-pager", "https://www.weather.gov/media/twc/WinterSafety-OnePager-2-27-19.pdf"],
  nwsSurv: ["NWS, Winter survivor", "https://weather.gov/safety/winter-survivor"],
  maineCar: ["Maine Emergency Management Agency, Stranded with car", "https://www.maine.gov/mema/hazards/natural-hazards/severe-winter-storms/stranded-with-car"],
  cdcInsulin: ["CDC, Managing insulin in an emergency", "https://www.cdc.gov/diabetes/articles/managing-insulin-in-emergency.html"],
  fdaInsulin: ["FDA, Insulin storage in an emergency", "https://www.fda.gov/drugs/emergency-preparedness-drugs/information-regarding-insulin-storage-and-switching-between-products-emergency"],
  fdaDrug: ["FDA, Safe drug use after a natural disaster", "https://www.fda.gov/drugs/emergency-preparedness-drugs/safe-drug-use-after-natural-disaster"],
  adaPower: ["ADA National Network, Emergency power planning", "https://adata.org/factsheet/emergency-power"],
  larimer: ["Larimer County (CO), Power outage preparedness for energy-dependent medical needs", "https://www.larimer.gov/sites/default/files/power-outage-preparedness-individuals-energy-dependent-medical-needs.pdf"],
  houstonPower: ["City of Houston, Power-operated medical equipment", "https://www.readyhoustontx.gov/wp-content/uploads/POWER-OPERATED-MEDICAL-EQUIPMENT.pdf"],
  ccWound: ["Cleveland Clinic newsroom, Why hydrogen peroxide is not recommended (2026)", "https://newsroom.clevelandclinic.org/2026/08/27/treating-wounds-why-hydrogen-peroxide-is-not-recommended"],
  uuWound: ["University of Utah Health, Should you use hydrogen peroxide", "https://healthcare.utah.edu/the-scope/health-library/all/2023/04/should-you-use-hydrogen-peroxide-clean-wound"],
  cdcLens: ["CDC, Water and contact lenses", "https://www.cdc.gov/contactlenses/water-and-contact-lenses.html"],
  readyPets: ["Ready.gov, Pets", "https://ready.gov/pets"],
  femaPets: ["FEMA blog, Pet preparedness items", "https://fema.gov/blog/pet-preparedness-10-items-youll-need-your-pets-hurricane-emergency-kit"],
  ilPets: ["University of Illinois College of Veterinary Medicine, Never give medications for people to pets", "https://vetmed.illinois.edu/?p=42141"],
  merckPets: ["Merck Veterinary Manual, Poisoning from human over-the-counter drugs", "https://www.merckvetmanual.com/special-pet-topics/poisoning/poisoning-from-human-over-the-counter-drugs"],
  accc: ["Australian ACCC Product Safety, Power banks guide (non-US)", "https://www.productsafety.gov.au/consumers/be-safe-around-the-home/safely-use-batteries-and-technology/power-banks-guide"],
  cpscCasely: ["CPSC recall, Casely power banks (2026)", "https://cpsc.gov/Recalls/2026/Casely-Reannounces-Recall-of-Wireless-Portable-Power-Banks-Due-to-Risk-of-Serious-Injury-or-Death-from-Fire-and-Burn-Hazards-One-Fatality-Reported-After-2025-Recall"],
  buSterno: ["Boston University EHS, Sterno safety guidelines", "https://www.bu.edu/ehs/ehs-topics/fire-safety/sterno-safety-guidelines"],
  berkSterno: ["UC Berkeley EHS, Sterno chafing fuel guidelines", "https://ehs.berkeley.edu/sterno-chafing-fuel-guidelines"],
  sternoMfr: ["Sterno, safety materials (manufacturer)", "https://www.sterno.com/media/PDFs/safety_multipg.pdf"],
  readyFire: ["Ready.gov, Home fires (Words to Know page as indexed)", "https://ready.gov/ru/node/11961"],
  ncEscape: ["North Carolina OSFM, Home escape plan", "https://www.ncosfm.gov/community-risk-reduction/fire-prevention-education/home-escape-plan"],
  epaHelene: ["EPA news release, Asheville lifts boil water notice", "https://epa.gov/newsreleases/city-asheville-lifts-systemwide-boil-water-notice-issued-after-hurricane-helene"],
  femaKit: ["FEMA, supply list (print)", "https://www.fema.gov/print/pdf/node/503732"],
  rcKit: ["American Red Cross, Anatomy of a first aid kit", "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/anatomy-of-a-first-aid-kit"],
};

// match: phrase in current site text. status: Consistent | Consistent (corrected and published) | Partially verified | Not verified | Requires professional review
const ENTRIES = [
  { topic: "Generators / carbon monoxide", risk: "Critical", match: "Use generators outdoors at least 20 feet from buildings, doors, windows, and vents", src: ["cdcGen", "cdcCoInfo", "cpscGen"], status: "Consistent", note: "CDC and CPSC: outdoors only, at least 20 feet from windows, doors and vents; never in a home, garage or carport.", review: ["FIRE", "EM"] },
  { topic: "Fuel-burning devices indoors", risk: "Critical", match: "Keep generators, grills, camp stoves, and outdoor heaters outside.", src: ["cdcCoPsa", "cdcOutage", "epaOutage"], status: "Consistent", note: "CDC: never use a gas range or oven to heat a home; never use a charcoal grill, camp stove or generator indoors. EPA notes vented appliances whose vent needs no power can be used to cook; the site is stricter, which is acceptable.", review: ["FIRE"] },
  { topic: "Combustion in tents", risk: "Critical", match: "Do not use a fuel heater or flame inside any tent or bag shelter.", src: ["cdcCoPsa"], status: "Consistent", note: "CDC: never use a charcoal grill, hibachi, lantern or portable camping stove inside a home, tent or camper.", review: ["FIRE"] },
  { topic: "Combustion in vehicles", risk: "Critical", match: "Keep candles, Sterno, and camp stoves out of the car.", src: ["cdcCoPsa"], status: "Partially verified", note: "The CDC text retrieved names homes, tents and campers, not cars. The vehicle rule is a reasonable extension; confirm wording with a fire-safety reviewer. Wording on the live site since 17 Dec 2026 (was: never use candles or fuel-burning heaters in a vehicle); same meaning, same CDC basis.", review: ["FIRE", "EMS"] },
  { topic: "Carbon monoxide alarms", risk: "Critical", match: "Working smoke alarms and carbon monoxide alarms with fresh battery backup", src: ["rcAlarm", "mnAlarm"], status: "Consistent", note: "Red Cross and Minnesota SFM: CO alarms outside sleeping areas and on every level. Battery backup is consistent with the site's outage focus; no source text on battery backup was retrieved.", review: ["FIRE"] },
  { topic: "Carbon monoxide alarm sounds", risk: "Critical", match: "If a smoke or carbon monoxide alarm sounds, get everyone outside to fresh air and call 911 from outside.", src: ["cpscCoQa", "orCo"], status: "Consistent", note: "CPSC: get to fresh air, then call 911 or the fire department; Oregon OSFM: call from outside and stay out until responders say it is safe.", review: ["FIRE", "EMS"] },
  { topic: "Alarms do not make equipment safe", risk: "Critical", match: "A CO alarm does not make outdoor cooking equipment safe indoors.", src: ["cpscCoQa"], status: "Requires professional review", note: "Safety position, not a quoted rule. CPSC says opening doors and windows or running fans is inadequate ventilation, which supports it. Fire-safety reviewer to confirm. The 'working draft' note that preceded this text was removed on validation/program. Live wording since 17 Dec 2026 is narrower (outdoor cooking equipment indoors) and directly follows CDC/CPSC: never use grills or camp stoves indoors.", review: ["FIRE"] },
  { topic: "Smoke alarms", risk: "Critical", match: "Listed smoke alarms in bedrooms, outside sleeping areas, and on each level, tested monthly", src: ["usfaAlarm", "rcAlarm"], status: "Consistent", note: "USFA and Red Cross: inside bedrooms, outside sleeping areas, every level; test monthly. Omission: the site does not say to replace alarms every 10 years (Red Cross).", review: ["FIRE"] },
  { topic: "Fire extinguishers", risk: "Critical", match: "Use an extinguisher only if you know how, the fire is small and contained, and your exit is clear.", src: ["usfaExt", "usfaAlarm"], status: "Consistent", note: "Re-checked 21 Dec 2026, source page opened: USFA says to choose a UL-listed extinguisher (multipurpose A-B-C for most home fires), keep it easy to reach, use it only if the fire is small and contained, you are physically able, safe from smoke and have a clear escape route, get training from the fire department, and otherwise alert others, leave and call 911. USFA also says young children and older adults should not use fire extinguishers; Pat to decide whether the 55+ pages should say so. Product note: Kidde plastic-handle extinguishers were recalled (CPSC 2017/2018); any extinguisher link needs a model-level recall check (see PRODUCT-AUDIT.md).", review: ["FIRE"] },
  { topic: "Elevators in a fire", risk: "Critical", match: "Plan for stairs during a fire unless firefighters direct otherwise", src: ["readyFire", "ncEscape"], status: "Consistent", note: "Ready.gov: do not use the elevator unless the fire department says it is safe. Sources were indexed copies; a current USFA page was not retrieved.", review: ["FIRE", "EM"] },
  { topic: "Electric space heaters", risk: "Critical", match: "Keep at least 3 feet from anything that can burn. Turn it off before sleep", src: ["readyHeat", "cpscHeat"], status: "Consistent", note: "Ready.gov and CPSC: 3 feet clearance, plug directly into a wall outlet, turn off when leaving or sleeping. Recall exposure: DREO DR-HSH015 (Oct 2026) and Vornado SRTH (Jun 2026) heaters were recalled; links need model-level checks.", review: ["FIRE"] },
  { topic: "Candles and outage lighting", risk: "Critical", match: "Choose battery LEDs for routine outage lighting to reduce fire and burn risks.", src: ["usfaCandle", "usfaStorm", "rcOutage", "usfaCampus"], status: "Consistent", note: "Re-checked 21 Dec 2026, source page opened: USFA: use flashlights, not candles, if you have a power outage, and never use candles for emergency lighting; Red Cross: use flashlights, not candles.", review: ["FIRE"] },
  { topic: "Dorm fuel and flame rules", risk: "Critical", match: "keep candles, Sterno, camp stoves, and fuel heaters out of dorm rooms and indoor tents", src: ["usfaCampus", "usfaCollege"], status: "Consistent", note: "USFA: candles banned at most colleges; cook only where permitted. University policies (e.g., BU, Berkeley) restrict chafing fuel to approved, attended use.", review: ["UNI", "FIRE"] },
  { topic: "Canned heat links held", risk: "Critical", match: "Shopping links are held for Sterno gel, wick canned heat, stands, fondue sets, and liquid fuels", src: ["buSterno", "berkSterno", "sternoMfr"], status: "Consistent", note: "Manufacturer: use in well-ventilated areas, never blow out the flame; universities restrict use. Holding the links is the conservative choice. No federal source on canned-heat CO was retrieved.", review: ["FIRE"] },
  { topic: "Lithium batteries and power banks", risk: "Critical", match: "Stop using a pack that is swollen, damaged, or hot. Keep charging away from bedding and exits.", src: ["usfaBatt", "maDfsLi", "accc", "cpscCasely"], status: "Consistent", note: "Re-checked 21 Dec 2026, source page opened: USFA: stop using lithium-ion batteries that show an odor, color change, too much heat, a change in shape, leaking or odd noises; choose certified products. Charging away from beds, couches and pillows: Massachusetts DFS and other state and city fire services (search summary) and Australia's ACCC. 'Away from exits' is a safety position. Red Cross: generators outdoors only, at least 20 feet from windows. Many CPSC power bank recalls and warnings exist (Casely 2026 with a fatality; Yiisonger, NEWDERY sold on Amazon). Model-level recall checks are required before any link.", review: ["FIRE"] },
  { topic: "Water quantity", risk: "High", match: "Plan at least one gallon per person per day", src: ["readyWater", "cdcWater"], status: "Consistent", note: "Ready.gov and CDC: at least 1 gallon per person per day; at least 3 days; 2 weeks if possible.", review: ["EM"] },
  { topic: "Water storage", risk: "Critical", match: "replace home-filled water every six months", src: ["readyWater", "cdcWater"], status: "Consistent", note: "Food-grade containers; never containers that held toxic substances; replace every 6 months; follow commercial dates; store cool and dark.", review: ["EM"] },
  { topic: "Refrigerated and frozen food", risk: "Critical", match: "An unopened refrigerator generally stays cold about four hours.", src: ["fsis"], status: "Consistent", note: "FSIS: 4 hours refrigerator; 48 hours full freezer, 24 hours half full. The 2-hour above 40°F rule was not visible in the retrieved summary; confirm on the FSIS page.", review: ["MED", "EM"] },
  { topic: "Damaged cans", risk: "Critical", match: "Discard leaking, bulging, or badly damaged cans.", src: ["fdaCans"], status: "Consistent", note: "Re-checked 21 Dec 2026, source page opened: FDA: a swollen or bulging can, a can dented along its seams, a leaking can or a can with rust on its seams may let in or contain dangerous bacteria. The FSIS page itself blocks automated access.", review: ["EM"] },
  { topic: "Hand sanitizer", risk: "High", match: "Hand sanitizer with at least 60% alcohol and alcohol-based hand wipes as backups", src: ["cdcSan", "fdaSan"], status: "Consistent", note: "CDC/FDA: soap and water preferred; at least 60% alcohol when unavailable; not effective on visibly dirty hands. Product risk: FDA methanol and subpotent sanitizer list (see PRODUCT-AUDIT.md).", review: ["MED"] },
  { topic: "Emergency toilets", risk: "High", match: "If local guidance allows, use one labeled lined toilet for urine and another lined toilet, commode, or bucket for solid waste.", src: ["waToilet", "wayneSan"], status: "Partially verified", note: "State/local health sources support bag-lined toilets, absorbent and bagged disposal. Separating urine and solid waste was not found in retrieved sources; the site already says 'if local guidance allows it'. Public-health review recommended.", review: ["EM", "MED"] },
  { topic: "Lightning", risk: "High", match: "Shelter in a sturdy building away from windows, plumbing, and plugged-in devices.", src: ["nwsLight", "nwsLightIn"], status: "Consistent", note: "NWS: wait 30 minutes after the last thunder; avoid plumbing, corded phones and electrical equipment.", review: ["EM"] },
  { topic: "Floodwater", risk: "Critical", match: "Keep out of floodwater and flooded basements.", src: ["nwsTadd", "nwsFlood"], status: "Consistent", note: "NWS Turn Around Don't Drown: 6 inches of moving water can knock a person down; vehicles can be swept away in 12 to 24 inches (thresholds vary by office).", review: ["EM"] },
  { topic: "Hurricane evacuation zones", risk: "Critical", match: "Know your evacuation zone, route, and destination.", src: ["vdemZone", "vaZone"], status: "Consistent", note: "Virginia's Know Your Zone tool gives zones A to D for coastal Virginia; local officials announce which zones evacuate. Suggest linking it in Virginia-specific material.", review: ["EM"] },
  { topic: "Extreme heat", risk: "High", match: "Fans alone are not", src: ["cdcHeat", "epaHeat"], status: "Consistent", note: "CDC/EPA: fans may not prevent heat illness in high heat; use air conditioning or cooling centers. 'Drink water unless a clinician has restricted fluids' needs medical review.", review: ["MED", "EM"] },
  { topic: "Hypothermia", risk: "High", match: "Call 911 for suspected hypothermia, including new confusion, slurred speech, unusual drowsiness, or loss of coordination.", src: ["cdcHypo", "cdcHypoPsa"], status: "Consistent", note: "CDC signs include shivering, exhaustion, confusion, fumbling hands, memory loss, slurred speech, drowsiness; below 95°F needs immediate medical attention.", review: ["MED", "EMS"] },
  { topic: "Hot-water bottles", risk: "High", match: "a safe hot-water bottle", src: ["cdcHypoPsa"], status: "Partially verified", note: "Retrieved guidance: wrap a hot water bottle or chemical pack in a towel before applying. The site does not give burn precautions for hot-water bottles; consider adding them (older adults, reduced sensation).", review: ["MED"] },
  { topic: "Stranded vehicle", risk: "Critical", match: "the National Weather Service advises running the engine about 10 minutes each hour", src: ["nwsCar", "nwsSurv", "maineCar"], status: "Consistent (corrected and published)", note: "Omission found: NWS advises running the engine about 10 minutes each hour for heat with the exhaust clear and a window cracked. Added on validation/program (SOS-12, two places), now live.", review: ["EM", "EMS"] },
  { topic: "Medication supply", risk: "Critical", match: "Ask your doctor or pharmacist about an emergency supply, refill timing, and insurance limits.", src: ["fdaDrug"], status: "Requires professional review", note: "Consistent in direction with FDA emergency drug guidance; specific supply amounts are not stated on the site. Pharmacist and emergency-medicine review. Live wording since 17 Dec 2026 says to follow the prescribed doses; the earlier 'do not skip, ration, share, or change doses' line is no longer on the site.", review: ["MED"] },
  { topic: "Refrigerated medicines", risk: "Critical", match: "Ask a pharmacist how to keep each medicine within its labeled temperature range.", src: ["cdcInsulin", "fdaInsulin"], status: "Consistent", note: "CDC/FDA: keep insulin cool, not frozen; after an outage check storage instructions or ask a pharmacist.", review: ["MED"] },
  { topic: "Powered medical equipment", risk: "Critical", match: "Confirm voltage, wattage, battery runtime, and approved backup power for CPAP, oxygen, powered beds, and mobility devices with your supplier.", src: ["adaPower", "larimer", "houstonPower", "rcOutage"], status: "Partially verified", note: "Red Cross (page opened 21 Dec 2026): plan backup and non-power alternatives for medical devices with your provider, and evacuate if devices need power. Consistent with disability and local guidance (contact the supplier, backup batteries or tanks). Omission: utility medical-baseline or life-support registries are not mentioned. Ready.gov text was not retrieved directly.", review: ["MED", "EMS", "EM"] },
  { topic: "Wound cleaning", risk: "Critical", match: "Not recommended in this guide for routine open-wound cleaning. Use safe running water or sterile saline instead.", src: ["ccWound", "uuWound"], status: "Requires professional review", note: "Supported by academic medical centers. No American Red Cross or CDC text was retrieved. Emergency-medicine sign-off required. Live wording since 17 Dec 2026 (product cards); adds the safe running water or sterile saline alternative.", review: ["MED", "EMS"] },
  { topic: "Contact lenses", risk: "High", match: "Prefer glasses when clean water or hygiene is limited.", src: ["cdcLens", "fdaLens"], status: "Partially verified", note: "FDA (page opened 21 Dec 2026): never expose lenses to any water, including tap, bottled or distilled water. CDC: never rinse or store lenses in tap water (Acanthamoeba). 'Prefer glasses' is a reasonable assumption, not a quoted rule. The same card now also says never to use tap water, bottled water or homemade saline on lenses, matching FDA.", review: ["MED"] },
  { topic: "Pets in evacuation", risk: "Critical", match: "Take pets with you when you evacuate if you can do so safely.", src: ["readyPets", "femaPets"], status: "Consistent", note: "Ready.gov: take pets with you if practical; know pet-friendly lodging in advance; many shelters do not accept pets.", review: ["EM"] },
  { topic: "Human medicine for pets", risk: "Critical", match: "Never give a human medicine to a pet unless a veterinarian tells you to", src: ["ilPets", "merckPets"], status: "Consistent", note: "Veterinary schools and the Merck Veterinary Manual: acetaminophen and ibuprofen are dangerous to pets. No FDA page was retrieved; sources are non-government.", review: ["MED"] },
  { topic: "Radio", risk: "High", match: "A basic radio is not automatically a NOAA alert radio.", src: ["readyKit", "femaKit"], status: "Consistent", note: "FEMA/Ready.gov kit lists a battery-powered or hand-crank radio; a NOAA weather radio is a separate device.", review: ["EM"] },
  { topic: "Helene account", risk: "Medium", match: "Asheville lifted its systemwide boil-water notice on November 18, 2024", src: ["epaHelene"], status: "Consistent (corrected and published)", note: "The public editorial note ('family story in this draft... should be checked') was replaced with a sourced public record. The family experience itself is owner-attested and cannot be independently verified.", review: [] },
  { topic: "Cross-reference", risk: "Low", match: "The app’s Emergency Contacts and Medical Information entries stay on this device.", src: [], status: "Consistent (corrected and published)", note: "SOS-11 pointed to 'the free contact form (SOS-09)', but SOS-09 is the Seniors page. Corrected to name the Contacts and Medical Form pages.", review: [] },
  { topic: "Older adults and fire extinguishers", risk: "Critical", match: "advises that older adults should not use fire extinguishers", src: ["usfaExt"], status: "Consistent", note: "Added 22 Dec 2026 on Pat's approval of question B (reported by Christopher). USFA page opened 22 Dec 2026: 'Young children and older adults should not use fire extinguishers.' The rest follows the same page: alert others, leave, call 911. Fire-safety reviewer to confirm the phrasing for this audience.", review: ["FIRE"] },
  { topic: "Power outage plan for medical devices", risk: "Critical", match: "Tell your electric company and fire department that you have a medical device that needs power.", src: ["readyPower", "fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. Ready.gov (independent fetch, 22 Dec 2026): 'Talk to your medical provider about a power outage plan for medical devices powered by electricity and refrigerated medicines.' FDA (opened 22 Dec 2026): 'Notify your electric company and fire department to let them know you have a medical device that needs power.' The earlier draft's 'ask about its outage programs' had no federal source and was removed.", review: ["MED", "EM"] },
  { topic: "Contact lenses and water", risk: "High", match: "Never rinse or store contact lenses in any water, including tap, bottled, or distilled water.", src: ["fdaLens", "cdcLens"], status: "Consistent", note: "Added 22 Dec 2026. FDA page opened 22 Dec 2026: 'Do not expose your contact lenses to any water: tap, bottled, distilled, lake or ocean water.'", review: ["MED"] },
  { topic: "Life-sustaining device without power", risk: "Critical", match: "If you depend on a device to stay alive and cannot keep it running, call 911 right away.", src: ["fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'If you depend on your device to keep you alive, seek emergency services immediately.' Narrowed to when the device cannot be kept running.", review: ["MED"] },
  { topic: "Device backup power and generator placement", risk: "Critical", match: "Keep any generator outdoors, never in a home, basement, or garage, even with doors or windows open.", src: ["fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'Read your user instructions or call your distributor or device manufacturer to find out if your device can be used with batteries or a generator.' and 'Never run a generator ... inside a basement, garage, or other enclosed structure, even if the doors or windows are open'. Matches the site's 20-foot generator wording elsewhere.", review: ["FIRE"] },
  { topic: "Wet cords and devices", risk: "High", match: "Before plugging in, check for water. Do not plug in a cord or device that is wet.", src: ["fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'Make sure you check for water before plugging in your device. Do not plug in a power cord if the cord or the device is wet.'", review: ["MED"] },
  { topic: "Device settings after power returns", risk: "High", match: "When the power comes back, check that the device settings have not changed.", src: ["fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'When the power is restored, check to make sure the settings on your medical device have not changed (often medical devices reset to a default mode when power is interrupted).'", review: ["MED"] },
  { topic: "Lighting when oxygen is in use", risk: "Critical", match: "When oxygen is in use, use battery-powered flashlights or lanterns, never candles, gas lights, or torches.", src: ["fdaDevices", "usfaOxygen"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'Always use battery powered flashlights or lanterns rather than gas lights or torches when oxygen is in use (to minimize the risk of fire).' USFA (opened 22 Dec 2026, source supplied by Christopher): 'Never use a candle, match, lighter or other open flame near medical oxygen.' Together they support every part of the sentence. Fire-safety reviewer sign-off still required, as for all new safety wording.", review: ["FIRE", "MED"] },
  { topic: "Glucose meters in heat and humidity", risk: "High", match: "Heat and humidity can damage glucose meters and test strips and make results inaccurate", src: ["fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'Heat and humidity can damage blood glucose meters and test strips.' ... 'Test results may not be accurate.' ... 'Perform quality-control checks to make sure that your home glucose testing is accurate and reliable.'", review: ["MED"] },
  { topic: "Wet sterile packaging and single-use items", risk: "High", match: "Do not use sterile supplies if the packaging is wet or damaged, and do not reuse items made for single use.", src: ["fdaDevices"], status: "Consistent", note: "Added 22 Dec 2026. FDA: 'Check sterile packaging to make sure it is dry and intact ... If the packaging is wet or damaged, do not use the product inside.' and 'Do not reuse a medical device intended for single use.'", review: ["MED"] },
];

function parseCsv(text) {
  const rows = []; let row = [], cur = "", q = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (q) { if (c === '"' && text[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
    else if (c === '"') q = true;
    else if (c === ",") { row.push(cur); cur = ""; }
    else if (c === "\n") { row.push(cur); rows.push(row); row = []; cur = ""; }
    else if (c !== "\r") cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
const [head, ...inv] = parseCsv(fs.readFileSync(INV, "utf8"));
const col = Object.fromEntries(head.map((h, i) => [h, i]));

const out = []; const problems = [];
ENTRIES.forEach((e, i) => {
  const hits = inv.filter((r) => r[col.text] && r[col.text].includes(e.match));
  if (!hits.length) { problems.push(`VR-${String(i + 1).padStart(3, "0")} "${e.match}" not found in current site text`); return; }
  out.push({
    id: "VR-" + String(i + 1).padStart(3, "0"),
    inventory_ids: hits.map((h) => h[col.id]).join(" "),
    locations: [...new Set(hits.map((h) => h[col.location]))].join(" "),
    recommendation: hits[0][col.text],
    topic: e.topic,
    risk: e.risk,
    sources: e.src.map((k) => S[k][0]).join(" | "),
    source_urls: e.src.map((k) => S[k][1]).join(" "),
    verified: DATE,
    method: e.src.length ? SEARCH : "Internal check of site text",
    status: e.status,
    discrepancy_notes: e.note,
    correction_status: /corrected/i.test(e.status) ? "Corrected and published" : (/Not verified|Partially|Requires/.test(e.status) ? "Open" : "None needed"),
    professional_review: e.review.map((r) => R[r]).join("; ") || "None",
  });
});
if (problems.length) { console.error(problems.join("\n")); process.exit(1); }

const keys = Object.keys(out[0]);
const csv = [keys.join(",")].concat(out.map((r) => keys.map((k) => '"' + String(r[k]).replace(/"/g, '""') + '"').join(","))).join("\n") + "\n";
fs.writeFileSync(OUT_CSV, csv);

const counts = out.reduce((m, r) => ((m[r.status] = (m[r.status] || 0) + 1), m), {});
let md = `# Validation register\n\nGenerated by \`node tools/validation/register.mjs\` from the current site text. Do not edit by hand; edit the entries in the script and rerun.\n\n` +
  `Verification date: ${DATE}. Method: ${SEARCH.toLowerCase()} unless stated. A "Consistent" status means the site's wording agrees with what the cited source said in that search result. It is not a professional approval.\n\n` +
  `Status counts: ${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ")}. Total ${out.length}.\n\n`;
for (const r of out) {
  md += `## ${r.id} · ${r.topic} · ${r.risk}\n\n` +
    `> ${r.recommendation}\n\n` +
    `- Where: ${r.locations} (inventory ${r.inventory_ids})\n` +
    `- Status: **${r.status}**. Correction: ${r.correction_status}.\n` +
    `- Notes: ${r.discrepancy_notes}\n` +
    `- Sources: ${r.sources ? r.sources.split(" | ").map((s, j) => `[${s}](${r.source_urls.split(" ")[j]})`).join("; ") : "none retrieved"}\n` +
    `- Professional review: ${r.professional_review}\n\n`;
}
fs.writeFileSync(OUT_MD, md);
console.log(`register: ${out.length} entries`, counts);
