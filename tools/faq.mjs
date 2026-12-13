// Common questions page (guides/questions.html), built by tools/build.mjs.
//
// Rules for every answer (checked by the build; it refuses to write the page otherwise):
//  - `vr` names an entry in docs/validation/VALIDATION-REGISTER.csv whose status is exactly "Consistent".
//  - every source URL is one the register already lists for that entry (no new, unchecked citations).
//  - every phrase in `site` appears word for word in the current guide text (js/sections.js or js/products.js),
//    so the answer only repeats guidance the site already gives.
//  - `guide` is an existing guide page.
// Do not add answers from entries marked Partially verified, Requires professional review, Not verified
// or "corrected on branch". Do not add medical dosing, product claims or anything the register does not support.
export const FAQ_UPDATED = "December 13, 2026";

export const FAQ = [
  {
    q: "How much water should I store for an emergency?",
    a: "Plan for at least one gallon per person per day for drinking and basic sanitation. Start with three days and work toward 14 days. Allow extra for pets, heat, illness and individual needs.",
    vr: "VR-016", guide: "sos02",
    site: ["at least one gallon per person per day", "Start with three days and work toward 14 days"],
    sources: [["Ready.gov: Water", "https://ready.gov/water"], ["CDC: How to create and store an emergency water supply", "https://cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html"]]
  },
  {
    q: "How should I store emergency drinking water?",
    a: "Keep water cool and away from sunlight, fuel and chemicals. Follow the dates on commercial bottles, and replace water you bottled yourself every six months. Never reuse a container that held toxic substances. Do not drink floodwater or water you suspect of chemical contamination: boiling and disinfection cannot make that water safe. Follow local boil-water notices.",
    vr: "VR-017", guide: "sos02",
    site: ["Replace home-filled stored water every six months", "Never reuse a container that held toxic substances", "Boiling and disinfection cannot make that water safe"],
    sources: [["Ready.gov: Water", "https://ready.gov/water"], ["CDC: How to create and store an emergency water supply", "https://cdc.gov/water-emergency/about/how-to-create-and-store-an-emergency-water-supply.html"]]
  },
  {
    q: "How long does food stay cold in the refrigerator and freezer during a power outage?",
    a: "An unopened refrigerator generally keeps food cold for about four hours. A full freezer holds for about 48 hours, and a half-full freezer for about 24 hours. Never taste food to decide whether it is safe, and follow local health instructions if they differ.",
    vr: "VR-018", guide: "sos03",
    site: ["an unopened refrigerator generally keeps food cold for about four hours", "A full freezer is about 48 hours, and a half-full freezer about 24 hours", "Never taste food to decide if it is safe"],
    sources: [["USDA Food Safety and Inspection Service: Keep your food safe during emergencies", "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/emergencies/keep-your-food-safe-during-emergencies"]]
  },
  {
    q: "Where is it safe to run a portable generator?",
    a: "Outdoors only, at least 20 feet from buildings, windows, doors and vents, with the exhaust pointed away. Never run a generator inside a home or garage, and never on an apartment balcony.",
    vr: "VR-001", guide: "sos17",
    site: ["Generators belong outdoors, at least 20 feet from buildings and openings, with the exhaust pointed away", "Never in a garage", "Never on an apartment balcony"],
    sources: [["CDC: Use a generator safely", "https://www.cdc.gov/natural-disasters/psa-toolkit/use-a-generator-safely.html"], ["CPSC: What to know about generators", "https://cpsc.gov/s3fs-public/468-WhattoKnowGenerators_2022.pdf"]]
  },
  {
    q: "Can I use a gas oven, grill or camp stove to heat my home during a power outage?",
    a: "No. Never use outdoor heaters, grills, ovens, candles or improvised flame heaters to warm a room, and never run fuel-burning equipment while you sleep or inside a tent. They can cause carbon monoxide poisoning.",
    vr: "VR-002", guide: "sos05",
    site: ["Never use outdoor heaters, grills, ovens, candles, or improvised flame heaters to warm a room", "Never run combustion equipment while you sleep or inside a tent"],
    sources: [["CDC: Avoiding carbon monoxide poisoning", "https://www.cdc.gov/natural-disasters/psa-toolkit/avoiding-carbon-monoxide-poisoning.html"], ["CDC: What to do to protect yourself during a power outage", "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html"]]
  },
  {
    q: "What should I do if my carbon monoxide alarm goes off?",
    a: "Get everyone out to fresh air, call 911 from outside, and stay out until emergency responders say it is safe to go back in.",
    vr: "VR-006", guide: "sos17",
    site: ["everyone out, call 911, stay out"],
    sources: [["CPSC: Carbon monoxide questions and answers", "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center/Carbon-Monoxide-Questions-and-Answers"], ["Oregon State Fire Marshal: Carbon monoxide", "https://www.oregon.gov/osfm/education/Pages/carbon-monoxide.aspx"]]
  },
  {
    q: "Where should smoke alarms go, and how often should I test them?",
    a: "Keep smoke alarms in bedrooms, outside sleeping areas and on every level of the home. Test them monthly.",
    vr: "VR-008", guide: "sos17",
    site: ["Maintain listed smoke alarms in bedrooms, outside sleeping areas, and on each level", "Test monthly"],
    sources: [["U.S. Fire Administration: Smoke alarms", "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/"], ["American Red Cross: Fire safety equipment", "https://www.redcross.org/get-help/how-to-prepare-for-emergencies/types-of-emergencies/fire/fire-safety-equipment.html"]]
  },
  {
    q: "How do I use an electric space heater safely?",
    a: "Plug it directly into a wall outlet, not a thin extension cord. Keep it at least 3 feet from anything that can burn. Turn it off before you sleep and before you leave.",
    vr: "VR-011", guide: "sos05",
    site: ["Plug into a wall outlet, not a thin extension cord", "Keep at least 3 feet from anything that can burn", "Turn it off before sleep and before you leave"],
    sources: [["Ready.gov: Portable heater fire safety (PDF)", "https://ready.gov/sites/default/files/2023-12/ready-gov_winterready_portable-heater-fire-safety_flyer.pdf"], ["CPSC: Tips to prevent home fires from space heaters", "https://www.cpsc.gov/Newsroom/News-Releases/2004/CPSC-Offers-Tips-to-Prevent-Home-Fires-From-Space-Heaters"]]
  },
  {
    q: "How long should I wait after thunder before going back outside?",
    a: "Wait at least 30 minutes after the last thunder. During lightning, stay inside a substantial building and keep away from windows, plumbing and corded electrical equipment.",
    vr: "VR-022", guide: "sos07",
    site: ["Wait at least 30 minutes after the last thunder before you go outside", "Stay away from windows, plumbing, and corded electrical equipment during lightning"],
    sources: [["National Weather Service: Lightning safety tips", "https://www.weather.gov/safety/lightning-tips"], ["National Weather Service: Indoor lightning safety", "https://www.weather.gov/safety/lightning-indoors"]]
  },
  {
    q: "Is it safe to walk or drive through floodwater?",
    a: "No. Never walk or drive through floodwater. Move to higher ground when told to, do not enter a flooded basement or touch wet electrical equipment, and return only when officials say the area is clear.",
    vr: "VR-023", guide: "sos07",
    site: ["Never walk or drive through floodwater", "Do not enter a flooded basement or touch wet electrical equipment"],
    sources: [["National Weather Service: Turn Around Don't Drown", "https://www.weather.gov/ffc/flood_awareness_tadd"], ["National Weather Service: Flood safety", "https://www.weather.gov/safety/flood-during"]]
  },
  {
    q: "Can hand sanitizer replace washing my hands in an emergency?",
    a: "Washing with soap and safe water comes first: scrub for at least 20 seconds, rinse and dry with a clean towel. If you cannot wash, a sanitizer with at least 60% alcohol is a stopgap until you can, especially when hands are visibly dirty.",
    vr: "VR-020", guide: "sos08",
    site: ["Scrub all surfaces for at least 20 seconds", "sanitizer with at least 60% alcohol is interim"],
    sources: [["CDC: Hand sanitizer use", "https://cdc.gov/clean-hands/about/hand-sanitizer.html"], ["FDA: Safely using hand sanitizer", "https://www.fda.gov/consumers/consumer-updates/safely-using-hand-sanitizer"]]
  },
  {
    q: "Should I take my pets with me if I evacuate?",
    a: "Do not leave animals behind if you can evacuate with them safely. Find pet-friendly lodging and shelters before an emergency, and pack food, water, bowls, waste supplies, medications, records, a leash and a comfort item.",
    vr: "VR-034", guide: "sos13",
    site: ["Do not leave animals behind if you can evacuate with them safely", "Find pet-friendly lodging and shelters before the event"],
    sources: [["Ready.gov: Pets", "https://ready.gov/pets"], ["FEMA: Pet preparedness items", "https://fema.gov/blog/pet-preparedness-10-items-youll-need-your-pets-hurricane-emergency-kit"]]
  },
  {
    q: "Is a basic battery radio the same as a NOAA weather radio?",
    a: "Not necessarily. A battery or hand-crank radio belongs in a basic kit, but a basic radio is not necessarily a NOAA alert radio. Check what you already own before you buy.",
    vr: "VR-036", guide: "sos11",
    site: ["A basic radio is not necessarily a NOAA alert radio"],
    sources: [["Ready.gov: Build a kit", "https://www.ready.gov/build-a-kit"]]
  }
];

// Questions about SOS Emergency Solutions itself. Answers repeat the privacy page, site footer and About Us page
// (founder story confirmed by the owner on 2026-12-13; do not add personal details beyond the About Us page).
export const ABOUT = [
  {
    q: "What is SOS Emergency Solutions?",
    a: "A free, independent emergency preparedness guide for apartments, condos, dorms, seniors and smaller homes, with checklists, a water calculator, budget starter kits and printable contact and medical forms. Its founding commitment is People Before Profit: preparedness should not be a luxury; it should be accessible to everyone."
  },
  {
    q: "Why was SOS Emergency Solutions started?",
    a: "In 2004, our founder experienced firsthand the devastation of Hurricanes Charley, Frances and Jeanne, lost everything and faced starting over. Separately, in 2024, we assisted family members affected by Hurricane Helene in Western North Carolina. These experiences shaped its purpose: to give individuals, families and communities somewhere to turn before, during and after a disaster."
  },
  {
    q: "Does SOS Emergency Solutions collect my personal information?",
    a: "No. There is no sign-up and no cookies. Checklists, contacts, the medical form and your inventory are saved only on your own device and are not sent to SOS Emergency Solutions or anyone else."
  },
  {
    q: "Is SOS Emergency Solutions a government agency or medical service?",
    a: "No. It is an independent guide and is not affiliated with any government agency. It is general preparedness information, not medical, legal or professional advice. For an immediate emergency in the United States, call 911."
  }
];
