// DRAFT guide: "After a Disaster: First Steps". NOT PUBLISHED.
// Rendered only as a preview (docs/drafts/after-a-disaster-preview.html, which GitHub Pages does not publish)
// by tools/build.mjs, and checked by tools/qa/draft-guide-test.mjs.
// Research record: docs/recovery/AFTER-DISASTER-RESEARCH-2026-12-13.md
//
// Rules:
//  - Every item cites at least one source below, or `ref` names validation-register entries marked Consistent.
//    Every source was opened and read on CHECKED.
//  - Wording is our own plain-language summary. Do not copy long passages, especially from non-federal sources.
//  - Every phone number or text code must be listed in PHONES with the source that states it.
//  - Florida-only items start with "Florida:", Virginia-only items with "Virginia:".
//  - Sources checked on 2026-12-14 carry checked: "2026-12-14". A source whose key fact is only in an image
//    or PDF says so in `note`.
//  - `review` names the professional review an item still needs before publication.
//  - Anything not verified goes in PENDING (not rendered), never in the guide.
export const CHECKED = "2026-12-13"; // first research pass; second pass 2026-12-14 (see `checked`)

export const SOURCES = {
  readyRecover: { label: "Ready.gov: Recovering from disaster", url: "https://www.ready.gov/recovering-disaster", by: "FEMA (federal)", pageDate: "2026-05-11", quote: "do not return home before local officials say it is safe to return" },
  readyCoping: { label: "Ready.gov: Coping with disaster", url: "https://www.ready.gov/coping-disaster", by: "FEMA (federal)", pageDate: "2026-03-10", quote: "Profound sadness, grief and anger are normal reactions to an abnormal event" },
  femaIA: { label: "FEMA: Individual Assistance", url: "https://www.fema.gov/assistance/individual", by: "FEMA (federal)", pageDate: "2026-12-11", quote: "Apply for disaster assistance online, by phone at 1-800-621-3362 or in person at a Disaster Recovery Center" },
  femaFraud: { label: "FEMA: Disaster fraud", url: "https://www.fema.gov/assistance/individual/disaster-fraud", by: "FEMA (federal)", pageDate: "2026-06-26", quote: "will never charge applicants for disaster assistance or help in filling out applications" },
  femaRumor: { label: "FEMA: Common disaster-related rumors", url: "https://www.fema.gov/disaster/recover/rumor-response", by: "FEMA (federal)", pageDate: "2025-11-18", quote: "FEMA reviews each disaster assistance application individually" },
  femaAppeals: { label: "FEMA: Appeals", url: "https://www.fema.gov/assistance/individual/after-applying/appeals", by: "FEMA (federal)", pageDate: "2026-06-26", quote: "you may appeal within 60 days of the date of the letter" },
  femaDocs: { label: "FEMA: Replacing vital documents", url: "https://www.fema.gov/disaster/recover/replacing-vital-documents", by: "FEMA (federal)", pageDate: "2026-06-25", quote: "Medical and prescription records: Contact your doctor, clinic or pharmacy" },
  daChecklist: { label: "DisasterAssistance.gov: Application checklist", url: "https://www.disasterassistance.gov/get-assistance/application-checklist", by: "FEMA (federal)", pageDate: "2026-04-20", quote: "Provide your total annual household income, before taxes, at the time of the disaster" },
  daShelter: { label: "DisasterAssistance.gov: Emergency shelter", url: "https://www.disasterassistance.gov/information/immediate-needs/emergency-shelter", by: "FEMA (federal)", pageDate: "2026-04-20", quote: "texting SHELTER and your ZIP code to 43362" },
  rcShelter: { label: "American Red Cross: Find an open shelter", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/find-an-open-shelter.html", by: "American Red Cross (nonprofit)", quote: "always provided at no cost" },
  rcAftermath: { label: "American Red Cross: Staying safe after a disaster", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/safety-immediate-aftermath.html", by: "American Red Cross (nonprofit)", quote: "Bring a photo ID" },
  rcUtilities: { label: "American Red Cross: Checking utilities and systems", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/utilities-major-systems.html", by: "American Red Cross (nonprofit)", quote: "do not step or stand in water" },
  rcStructure: { label: "American Red Cross: Checking structural elements", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/home-structural-elements.html", by: "American Red Cross (nonprofit)", quote: "leave the property immediately" },
  rcLoved: { label: "American Red Cross: Contact loved ones", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/contact-and-locate-loved-ones.html", by: "American Red Cross (nonprofit)", quote: "Send a text message, which may go through when phone calls cannot" },
  rcEmotional: { label: "American Red Cross: Recovering emotionally", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/recovering-emotionally.html", by: "American Red Cross (nonprofit)", quote: "Others may be fine for weeks or months" },
  rcFinancial: { label: "American Red Cross: Recovering financially", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/recovering-financially.html", by: "American Red Cross (nonprofit)", quote: "Call any creditors and ask for more time to pay" },
  cdcFood: { label: "CDC: Keep food safe after an emergency", url: "https://www.cdc.gov/food-safety/foods/keep-food-safe-after-emergency.html", by: "CDC (federal)", quote: "When in doubt, throw it out" },
  cdcWater: { label: "CDC: Making water safe in an emergency", url: "https://www.cdc.gov/water-emergency/about/index.html", by: "CDC (federal)", quote: "Bring clear water to a rolling boil for 1 minute" },
  samhsaDDH: { label: "SAMHSA: Disaster Distress Helpline", url: "https://www.samhsa.gov/find-help/helplines/disaster-distress-helpline", by: "SAMHSA (federal)", quote: "1-800-985-5990" },
  lifeline988: { label: "988 Suicide & Crisis Lifeline", url: "https://988lifeline.org/", by: "988 Lifeline (federally funded network)", quote: "available 24/7/365" },
  sba: { label: "SBA: Disaster assistance", url: "https://www.sba.gov/funding-programs/disaster-assistance", by: "SBA (federal)", quote: "homeowners, renters" },
  irs: { label: "IRS: Tax relief in disaster situations", url: "https://www.irs.gov/newsroom/tax-relief-in-disaster-situations", by: "IRS (federal)", quote: "Disaster relief by state" },
  ftcScams: { label: "FTC: How to avoid scams after weather emergencies", url: "https://consumer.ftc.gov/articles/how-avoid-scams-after-weather-emergencies-and-natural-disasters", by: "FTC (federal)", quote: "never sign your insurance check over to a contractor" },
  cfpb: { label: "CFPB: Dealing with disasters and emergencies", url: "https://www.consumerfinance.gov/consumer-tools/disasters-and-emergencies/", by: "CFPB (federal)", pageDate: "2026-09-22", quote: "recover from a hurricane, flood, wildfire" },
  flRefill: { label: "Florida Statutes § 252.358: Emergency-preparedness prescription refills", url: "https://www.flsenate.gov/Laws/Statutes/2025/252.358", by: "Florida Legislature (state law)", quote: "at least a 30-day supply" },
  flDFS: { label: "Florida Department of Financial Services: Disaster insurance help", url: "https://www.myfloridacfo.com/division/consumers/storm/resources", by: "Florida DFS (state)", quote: "1-877-693-5236" },
  flDEM: { label: "Florida Division of Emergency Management: Individual Assistance", url: "https://www.floridadisaster.org/dem/recovery/recovery-programs/Ia/", by: "Florida DEM (state)", quote: "1-800-621-FEMA (3362)" },
  // ---- second pass, 2026-12-14 ----
  daFAQ: { label: "DisasterAssistance.gov: Frequently asked questions", url: "https://www.disasterassistance.gov/help/faqs", by: "FEMA (federal)", pageDate: "2026-09-28", checked: "2026-12-14", quote: "By law, FEMA can't provide benefits for losses covered by your insurance" },
  daFood: { label: "DisasterAssistance.gov: Emergency food and water", url: "https://www.disasterassistance.gov/information/immediate-needs/emergency-food-and-water", by: "FEMA (federal)", pageDate: "2026-04-20", checked: "2026-12-14", quote: "Disaster Supplement Nutrition Assistance Program (D-SNAP)" },
  daMedical: { label: "DisasterAssistance.gov: Emergency medical", url: "https://www.disasterassistance.gov/information/immediate-needs/emergency-medical", by: "FEMA (federal)", pageDate: "2026-04-20", checked: "2026-12-14", quote: "Emergency Wound Care After a Natural Disaster" },
  cdcWound: { label: "CDC: Emergency wound care after a natural disaster (PDF)", url: "https://www.cdc.gov/disasters/hurricanes/pdf/woundcare.pdf", by: "CDC (federal)", pageDate: "2017-10-26", checked: "2026-12-14", quote: "you should be evaluated for a tetanus immunization", note: "One-page PDF from 2017, linked from DisasterAssistance.gov in 2026. Older guidance: the reviewer should confirm it is current." },
  fdaDrugs: { label: "FDA: Safe drug use after a natural disaster", url: "https://www.fda.gov/drugs/emergency-preparedness-drugs/safe-drug-use-after-natural-disaster", by: "FDA (federal)", pageDate: "2026-09-01", checked: "2026-12-14", quote: "it may be used until you can get a new supply" },
  readyPower: { label: "Ready.gov: Power outages", url: "https://www.ready.gov/power-outages", by: "FEMA (federal)", checked: "2026-12-14", quote: "discard any medication that should be refrigerated, unless the drug" },
  readyDisab: { label: "Ready.gov: People with disabilities", url: "https://www.ready.gov/people-disabilities", by: "FEMA (federal)", checked: "2026-12-14", quote: "priority power restoration" },
  dolDUA: { label: "U.S. Department of Labor: Disaster Unemployment Assistance", url: "https://oui.doleta.gov/unemploy/disaster.asp", by: "U.S. Department of Labor (federal)", checked: "2026-12-14", quote: "who are not eligible for regular unemployment insurance benefits" },
  u211: { label: "211 (United Way)", url: "https://211.org/", by: "United Way 211 (nonprofit network)", checked: "2026-12-14", quote: "Every call is completely confidential" },
  dcfCope: { label: "Florida Department of Children and Families: Project COPE", url: "https://www.myflfamilies.com/projectcope", by: "Florida DCF (state)", checked: "2026-12-14", quote: "1-800-985-5990" },
  flLegal: { label: "Florida Division of Emergency Management: Florida Disaster Legal Aid Helpline", url: "https://www.floridadisaster.org/dem/Executive-directors-office/legal/florida-disaster-legal-aid-helpline/", by: "Florida DEM (state), helpline run by Bay Area Legal Services", checked: "2026-12-14", quote: "Florida Disaster Legal Aid Helpline", note: "The number, (833) 514-2940, the 24-hour availability and \"all legal assistance is free; representation is not guaranteed\" appear in the card image on this page, read on 2026-12-14. The automated quote check can only see the page title." },
  flDBPR: { label: "Florida DBPR: MyFloridaLicense.com (verify a license)", url: "https://www2.myfloridalicense.com/", by: "Florida Department of Business and Professional Regulation (state)", checked: "2026-12-14", quote: "VERIFY A LICENSE" },
  vaDPOR: { label: "Virginia DPOR: License lookup", url: "https://www.dpor.virginia.gov/", by: "Virginia Department of Professional and Occupational Regulation (state)", checked: "2026-12-14", quote: "Lookup a License" },
  vaOAG: { label: "Virginia Office of the Attorney General", url: "https://www.oag.state.va.us/", by: "Virginia Attorney General (state)", checked: "2026-12-14", quote: "Consumer Protection Hotline: 804-786-2042" },
  vaVEC: { label: "Virginia Employment Commission: Unemployment", url: "https://www.vec.virginia.gov/unemployment", by: "Virginia Employment Commission (state)", checked: "2026-12-14", quote: "APPLY FOR UNEMPLOYMENT" },
  vaDSS: { label: "Virginia Department of Social Services: Food assistance", url: "https://www.dss.virginia.gov/relief/food-assistance/", by: "Virginia DSS (state)", checked: "2026-12-14", quote: "Apply for SNAP online through CommonHelp" }
};

// Every phone number or text code in the guide, with the source that states it.
export const PHONES = {
  "911": ["femaIA"],
  "1-800-621-3362": ["femaIA", "femaRumor", "femaFraud", "flDEM"],
  "43362": ["daShelter"],
  "1-800-985-5990": ["samhsaDDH", "daFAQ", "dcfCope"],
  "988": ["lifeline988"],
  "1-844-782-9441": ["rcLoved"],
  "800-772-1213": ["femaDocs"],
  "800-633-4227": ["femaDocs"],
  "800-829-1040": ["femaDocs"],
  "1-877-693-5236": ["flDFS"],
  "211": ["u211", "daFAQ"],
  "1-833-514-2940": ["flLegal"],
  "804-786-2042": ["vaOAG"]
};

export const GUIDE = {
  title: "After a Disaster: First Steps",
  lede: "If you have just been through a disaster, you do not have to do everything today. Take it one step at a time. This page lists the first steps and the free, official places to turn.",
  urgent: "If anyone is hurt or in danger, call 911.",
  // "I don't know where to start": a short, calm path through the guide. Each answer links to a section below.
  // Plain links only: no script, no data saved, works anywhere the page is open.
  start: {
    heading: "I don't know where to start",
    intro: "That is all right. Many people feel this way after a disaster. You do not need a plan for everything today. Read these questions in order. Start with the first one where your answer is no.",
    steps: [
      { q: "Is everyone safe and out of danger right now?", no: "If anyone is hurt or in danger, call 911 now.", to: "safe" },
      { q: "Do you have a safe place to sleep tonight?", no: "To find an open shelter, text SHELTER and your ZIP code to 43362.", to: "shelter" },
      { q: "Do you have safe food, safe water and the medicines you need?", no: "When in doubt, throw food out. Use bottled or boiled water until officials say tap water is safe.", to: "food", also: "medicine" },
      { q: "Do the people who care about you know where you are?", no: "Send a text message: it may go through when a call cannot.", to: "family" },
      { q: "Have you taken photos of the damage and contacted your insurance company?", no: "Take photos before you clean up, then contact your insurance company.", to: "records" },
      { q: "Have you looked into help with money, housing or work?", no: "Applying for FEMA help is free.", to: "money" }
    ],
    after: "If you answered yes to all of these, you have done the hardest part. Next, take care of yourself.",
    afterTo: "weeks"
  },
  sections: [
    {
      id: "safe", heading: "1. Right now: stay safe", when: "First hours",
      items: [
        { text: "If anyone is hurt or in danger, call 911. Have injuries checked by a medical professional.", src: ["femaIA", "rcAftermath"] },
        { text: "If you left your home, go back only when local officials say it is safe. Bring a photo ID: officials may only let residents back in.", src: ["readyRecover", "rcAftermath"] },
        { text: "Do not go inside if you smell gas, if floodwater is still around the building, or if officials have not said it is safe.", src: ["readyRecover"] },
        { text: "If you smell gas or hear hissing, leave right away and get far from the building. Call the fire department once you are safe.", src: ["rcStructure"] },
        { text: "Watch for downed power lines, washed-out roads, broken glass, damaged wiring and slippery floors. If you are unsure whether a building is safe, have it inspected before you go in.", src: ["readyRecover"] },
        { text: "If you see sparks or broken wires, turn off the power at the main breaker only if you can reach it without standing in water. Otherwise, call an electrician.", src: ["rcUtilities"], review: "Fire safety", ask: ["Is it safe advice for a lay person to turn off the main breaker when they see sparks or broken wires, if they can reach it without standing in water?", "Should the item instead say to leave and call the utility or fire department first?", "Is 'call an electrician' the right fallback, or should it be the utility company?"] },
        { text: "Never walk or drive through floodwater. Keep children away from storm drains and ditches.", src: ["rcAftermath"], ref: ["VR-023"] },
        { text: "Run generators outdoors only, at least 20 feet from doors, windows and vents. If a carbon monoxide alarm sounds, get everyone out and call 911.", src: [], ref: ["VR-001", "VR-006"], see: "sos17" },
        { text: "Keep phone lines free for emergencies. Send text messages: they may go through when calls cannot.", src: ["rcAftermath", "rcLoved"] },
        { text: "Listen to local radio, TV or officials for updates. Information can change quickly.", src: ["rcAftermath", "readyRecover"] },
        { text: "Keep cuts and open wounds out of floodwater, and keep them clean and covered. Get medical care soon for a deep or dirty wound, a puncture, an animal bite, or signs of infection such as redness, swelling, fever or growing pain. Ask a health professional whether you need a tetanus shot.", src: ["cdcWound", "daMedical"], review: "Emergency medicine", ask: ["Is this lay wound guidance correct and complete for floodwater exposure?", "The CDC source is a 2017 sheet still linked by DisasterAssistance.gov in 2026. Is it current?", "Should the item list signs that need 911 rather than 'medical care soon' (for example sepsis signs)?"] },
        { text: "If someone depends on medical equipment that needs electricity, such as oxygen, and the power is out, contact their doctor or equipment supplier. Ask your power company about its priority restoration list. If a life is at risk, call 911.", src: ["readyDisab", "readyPower"], review: "Emergency medicine", ask: ["Is this the right first action for oxygen and other powered equipment users during an outage?", "Should the item mention backup batteries, oxygen supplier emergency lines or going to a shelter with power?", "Register entry VR-031 (powered medical equipment) is only partially verified. Does this wording resolve your concerns?"] }
      ]
    },
    {
      id: "shelter", heading: "2. A safe place to stay", when: "First days",
      items: [
        { text: "Options include staying with family or friends, a hotel, or a public shelter outside the danger area.", src: ["daShelter"] },
        { text: "To find an open shelter, text SHELTER and your ZIP code to 43362 (for example: SHELTER 32801), or use the Red Cross shelter map. Standard text rates apply.", src: ["daShelter", "rcShelter"] },
        { text: "Red Cross shelters are free. They offer a safe place to sleep, meals and water. The Red Cross shelter map also shows places that offer other disaster help, not only overnight shelter.", src: ["rcShelter"] },
        { text: "Red Cross shelters are accessible to people with disabilities, and service animals are welcome. The Red Cross says pets are welcome at its shelters; shelters run by other groups may have different rules, so ask first.", src: ["rcShelter"], region: "Pet rules vary by shelter operator and county." }
      ]
    },
    {
      id: "food", heading: "3. Food and water", when: "First days",
      items: [
        { text: "When in doubt, throw it out. Never taste food to decide if it is safe.", src: ["cdcFood"] },
        { text: "With the doors kept closed, food stays safe for about 4 hours in a refrigerator, 48 hours in a full freezer and 24 hours in a half-full freezer.", src: ["cdcFood"] },
        { text: "Throw out food that touched floodwater or storm water, and food in cardboard containers, including juice, milk and baby formula boxes.", src: ["cdcFood"] },
        { text: "Follow your local health department's instructions about tap water. Until it is safe, use bottled, boiled or treated water for drinking, cooking, brushing teeth and washing.", src: ["cdcWater"] },
        { text: "To boil water: bring clear water to a rolling boil for 1 minute (3 minutes above 6,500 feet), let it cool, and store it in clean covered containers.", src: ["cdcWater"] },
        { text: "Boiling cannot make water safe if it may contain fuel or chemicals. Use bottled water and ask your health department.", src: ["cdcWater"] },
        { text: "Food benefits: after some disasters, a disaster food program called D-SNAP is offered. Call 211 or your state's social services agency to ask whether it is available where you live.", src: ["daFood", "u211"] },
        { text: "Virginia: apply for SNAP food benefits through the Virginia Department of Social Services (CommonHelp).", src: ["vaDSS"], region: "Virginia only." }
      ]
    },
    {
      id: "medicine", heading: "4. Medicines and health", when: "First days",
      items: [
        { text: "If your prescriptions or records were lost, contact your doctor, clinic or pharmacy. Prescription records are kept electronically.", src: ["femaDocs"] },
        { text: "If you may not be able to reach a pharmacy, ask your pharmacist about early refills and your state's emergency refill rules.", src: ["fdaDrugs"] },
        { text: "Florida: state-regulated health insurers must allow an early refill of at least a 30-day supply if you have refills left. This applies when your county is under a hurricane warning or a state of emergency, or has opened its emergency operations center, and for a limited time after. Ask your pharmacist whether this applies to your plan.", src: ["flRefill"], region: "Florida law; applies to plans regulated by the Florida Office of Insurance Regulation.", review: "Pharmacy", ask: ["Is this an accurate plain-language summary of Florida Statutes 252.358?", "Which common plans are NOT covered (for example self-funded employer plans, Medicare Part D, Medicaid)? Should the item say so?", "Are controlled substances treated differently in practice?"] },
        { text: "If a medicine that must stay cold got warm, check its label and ask a pharmacist or doctor whether it is still safe. If it keeps someone alive, such as insulin, and you cannot replace it yet, the FDA says it may be used until you get a new supply.", src: ["fdaDrugs", "readyPower"], ref: ["VR-030"], review: "Pharmacy", ask: ["Is the FDA's life-sustaining exception (for example insulin) stated safely for lay readers?", "Should the item give any time or temperature guidance, or only 'check the label and ask'?"] },
        { text: "Throw away medicines that touched floodwater or unsafe water, even in closed bottles. If a life-saving medicine looks unchanged and you cannot replace it yet, the FDA says it may be used until you can. Replace it as soon as possible.", src: ["fdaDrugs"], review: "Pharmacy", ask: ["Is the FDA exception for life-saving medicines stated safely?", "Should inhalers, eye drops or injectables be called out separately?"] }
      ]
    },
    {
      id: "family", heading: "5. Finding family and friends", when: "First days",
      items: [
        { text: "Try text messages, calls at quieter times, email and social media. Call friends, neighbors, employers, schools and places of worship who may have heard from them.", src: ["rcLoved"] },
        { text: "The Red Cross can help search for a missing loved one in some situations. Examples: the person is older, has a disability or medical condition, or has trouble with English; lived with you before the disaster; or is in a military family. Contact your local Red Cross chapter.", src: ["rcLoved"] },
        { text: "For family outside the United States, call the Red Cross Restoring Family Links helpline at 1-844-782-9441 (free).", src: ["rcLoved"] },
        { text: "Children may react right away or weeks later. Watch for changes in behavior, and keep daily routines as normal as you can.", src: ["rcEmotional", "readyCoping"], review: "Mental health", ask: ["Is this guidance on children's reactions accurate and appropriately gentle?", "Should it list specific warning signs that mean a parent should seek professional help?"] }
      ]
    },
    {
      id: "records", heading: "6. Write it down: photos, receipts and documents", when: "First week",
      items: [
        { text: "Before you clean up, take photos of the damage and make a list. Keep every receipt for repairs, clean-up and lodging.", src: ["readyRecover", "rcFinancial"] },
        { text: "If you have insurance, contact your insurance company as soon as you can to file a claim. If possible, keep damaged items until the adjuster has seen them, and keep copies of everything you send.", src: ["readyRecover", "rcFinancial"] },
        { text: "Replacing documents: Social Security card at SSA.gov or 800-772-1213; Medicare card at 800-633-4227; tax records from the IRS at 800-829-1040. Ask your insurer for a copy of your policy. A recent utility bill can show your address. If your passport was lost in a disaster, you may be eligible for a free replacement.", src: ["femaDocs"] }
      ]
    },
    {
      id: "money", heading: "7. Money and assistance", when: "First weeks",
      items: [
        { text: "FEMA help for individuals is offered only where a presidential disaster declaration includes Individual Assistance for your area. If your area is not listed, check again: areas are sometimes added later. Your state emergency management agency can tell you about other help.", src: ["daFAQ"] },
        { text: "Apply online at DisasterAssistance.gov, by phone at 1-800-621-3362, or in person at a Disaster Recovery Center. Tell FEMA if anyone in your home has a disability or language need.", src: ["femaIA", "flDEM"] },
        { text: "For FEMA housing and household help, someone in the household must be a U.S. citizen, a non-citizen national or a qualified alien. A parent can apply for a child who qualifies. Shelters, crisis counseling and disaster legal services are available whatever your immigration status.", src: ["daFAQ"], review: "Legal", ask: ["Is this an accurate summary of FEMA's citizenship rules for the Individuals and Households Program?", "Is 'available whatever your immigration status' safe and accurate for shelters, crisis counseling and disaster legal services?", "Should the item tell people they can call a legal aid line before applying?"] },
        { text: "Have ready: a Social Security number for someone in the household, your insurance details, a description of the damage, your household income before taxes, and how to reach you. Bank details for direct deposit are optional.", src: ["daChecklist"] },
        { text: "File your insurance claim first. By law, FEMA cannot pay for losses your insurance covers, and it does not pay deductibles. FEMA help is meant for basic needs and does not replace insurance.", src: ["daFAQ", "femaIA"] },
        { text: "If your insurance payment is delayed more than 30 days after you filed, or does not cover your basic needs, you can still ask FEMA for help. Keep proof of your claim. Money FEMA gives during an insurance delay is an advance that you repay when your settlement arrives.", src: ["daFAQ"] },
        { text: "FEMA housing and household help usually does not have to be repaid. SBA disaster help is a loan, which you repay.", src: ["daFAQ", "sba"] },
        { text: "FEMA reviews each application on its own; there is no single set payment. If you disagree with FEMA's decision, you can appeal within 60 days of the date on the letter.", src: ["femaRumor", "femaAppeals"] },
        { text: "The U.S. Small Business Administration offers low-interest disaster loans to homeowners and renters, not only businesses.", src: ["sba"] },
        { text: "The IRS posts tax relief, such as postponed deadlines, for declared disaster areas. Check its disaster relief page for your state.", src: ["irs"] },
        { text: "Call your lenders and creditors before a payment is due and ask for more time. If your home cannot be lived in, ask utility and phone companies to stop billing.", src: ["rcFinancial"] },
        { text: "The Consumer Financial Protection Bureau has a free guide to recovering your finances after a disaster.", src: ["cfpb"] },
        { text: "If you lost work because of a presidentially declared disaster and cannot get regular unemployment benefits, ask your state unemployment agency about Disaster Unemployment Assistance.", src: ["dolDUA"] },
        { text: "Virginia: apply for unemployment benefits, including disaster benefits when they are offered, through the Virginia Employment Commission.", src: ["vaVEC", "dolDUA"], region: "Virginia only." },
        { text: "Call 211 to find local help with food, housing, utilities and more. Every call is confidential.", src: ["u211", "daFAQ"] },
        { text: "Florida: the Florida Disaster Legal Aid Helpline, 1-833-514-2940, is available 24 hours for disaster-related legal problems such as FEMA or SBA help, insurance claims, contractors and eviction. Legal help is free, but having a lawyer represent you is not guaranteed.", src: ["flLegal"], region: "Florida only.", review: "Legal", ask: ["Is the Florida Disaster Legal Aid Helpline (1-833-514-2940, run by Bay Area Legal Services) active and statewide outside of an active disaster?", "Is the list of covered problems accurate?", "Is 'legal help is free, but having a lawyer represent you is not guaranteed' a fair summary?"] },
        { text: "Florida: for help with an insurance claim, call the Department of Financial Services consumer helpline at 1-877-693-5236. The department also runs a mediation program for disputed claims.", src: ["flDFS"], region: "Florida only." }
      ]
    },
    {
      id: "scams", heading: "8. Protect yourself from scams", when: "First weeks",
      items: [
        { text: "Applying for FEMA help is free. FEMA and other federal agencies never charge to apply or to help you fill out an application. Anyone who asks for money to get you FEMA aid is running a scam.", src: ["femaFraud", "ftcScams"] },
        { text: "FEMA inspectors wear an official badge, never ask for your registration number or bank information, and never charge a fee.", src: ["femaFraud"] },
        { text: "Hire licensed and insured contractors, get a written contract and estimate, and do not pay more than half before the work. Never sign your insurance check over to a contractor.", src: ["femaFraud", "ftcScams"] },
        { text: "Never pay by wire transfer, gift card, payment app, cryptocurrency or cash. Pay by check or credit card.", src: ["ftcScams"] },
        { text: "Florida: check a contractor's license at MyFloridaLicense.com (Verify a License).", src: ["flDBPR"], region: "Florida only." },
        { text: "Virginia: check a contractor's license with the Department of Professional and Occupational Regulation (License Lookup). Report scams to the Attorney General's Consumer Protection Hotline at 804-786-2042.", src: ["vaDPOR", "vaOAG"], region: "Virginia only." },
        { text: "If you get a FEMA letter but did not apply, someone may have used your information. Call the FEMA Helpline at 1-800-621-3362.", src: ["femaFraud"] }
      ]
    },
    {
      id: "weeks", heading: "9. The weeks ahead: take care of yourself", when: "Weeks and months",
      items: [
        { text: "Recovery is usually gradual. Make sure your family is safe, then take things one step at a time.", src: ["readyRecover"] },
        { text: "Sadness, grief and anger are normal reactions to an abnormal event. Accepting help is healthy.", src: ["readyCoping"] },
        { text: "Talk to someone. The Disaster Distress Helpline is free, available 24/7, and multilingual: call or text 1-800-985-5990. For any mental health crisis, call or text 988 (free and confidential, 24/7).", src: ["samhsaDDH", "daFAQ", "dcfCope", "lifeline988"], review: "Mental health", ask: ["Is the description of the Disaster Distress Helpline and 988 accurate (who they serve, call or text, 24/7)?", "Is 'for any mental health crisis' the right framing for 988?", "Is anything missing for someone at risk of suicide (for example, call 911 if in immediate danger)?"] },
        { text: "Crisis counseling may help if you notice signs like trouble sleeping, a short attention span, headaches or stomach problems, or using more alcohol or drugs.", src: ["readyCoping"], review: "Mental health", ask: ["Are these signs accurate and worded without alarming or stigmatizing?", "Should the item name the Crisis Counseling Program or Florida's Project COPE?"] },
        { text: "When you can, restock your supplies and update your plan. Our guides can help you start small.", src: ["readyCoping"] }
      ]
    }
  ]
};

// Researched but NOT verified, or not suitable without professional review. Never rendered.
export const PENDING = [
  // Resolved on 2026-12-14 and now in the guide: Florida legal aid number, Florida license lookup, D-SNAP (general),
  // Disaster Unemployment Assistance (federal), wound care, powered medical equipment, 211, and part of Virginia.
  { topic: "FEMA application deadline", why: "No general deadline is published on the FEMA or DisasterAssistance.gov pages read; each disaster sets its own. The guide states no deadline." },
  { topic: "Emergency Prescription Assistance Program (EPAP) for people without insurance", why: "The HHS ASPR page refused automated access (403) on 2026-12-14. Verify by hand before adding." },
  { topic: "D-SNAP details (who qualifies, when it runs)", why: "USDA FNS pages refused automated access (403). The guide only says it is offered after some disasters and to ask 211 or the state." },
  { topic: "Florida Disaster Unemployment Assistance details", why: "FloridaCommerce could not be reached (no connection) and floridajobs.org refused automated access (403). The guide points to the state agency in general terms." },
  { topic: "Virginia Department of Emergency Management", why: "vaemergency.gov refused automated access (403)." },
  { topic: "Virginia Bureau of Insurance consumer help", why: "scc.virginia.gov redirects to www.scc.virginia.gov, which this research environment does not allow. Needs that host, or a check by hand." },
  { topic: "Virginia 211 and Virginia legal aid", why: "211virginia.org and valegalaid.org redirect to hosts this environment does not allow (211virginia.org, www.virginialawhelp.org)." },
  { topic: "Virginia emergency prescription refill law", why: "Not found in this pass; the guide uses the FDA's nationwide advice to ask your pharmacist about your state's rules." },
  { topic: "Other states", why: "Only federal, Florida and part of Virginia were researched." }
];
