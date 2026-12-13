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
//  - Florida-only items start with "Florida:".
//  - `review` names the professional review an item still needs before publication.
//  - Anything not verified goes in PENDING (not rendered), never in the guide.
export const CHECKED = "2026-12-13";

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
  flDEM: { label: "Florida Division of Emergency Management: Individual Assistance", url: "https://www.floridadisaster.org/dem/recovery/recovery-programs/Ia/", by: "Florida DEM (state)", quote: "1-800-621-FEMA (3362)" }
};

// Every phone number or text code in the guide, with the source that states it.
export const PHONES = {
  "911": ["femaIA"],
  "1-800-621-3362": ["femaIA", "femaRumor", "femaFraud", "flDEM"],
  "43362": ["daShelter"],
  "1-800-985-5990": ["samhsaDDH"],
  "988": ["lifeline988"],
  "1-844-782-9441": ["rcLoved"],
  "800-772-1213": ["femaDocs"],
  "800-633-4227": ["femaDocs"],
  "800-829-1040": ["femaDocs"],
  "1-877-693-5236": ["flDFS"]
};

export const GUIDE = {
  title: "After a Disaster: First Steps",
  lede: "If you have just been through a disaster, you do not have to do everything today. Take it one step at a time. This page lists the first steps and the free, official places to turn.",
  urgent: "If anyone is hurt or in danger, call 911.",
  sections: [
    {
      heading: "1. Right now: stay safe", when: "First hours",
      items: [
        { text: "If anyone is hurt or in danger, call 911. Have injuries checked by a medical professional.", src: ["femaIA", "rcAftermath"] },
        { text: "If you left your home, go back only when local officials say it is safe. Bring a photo ID: officials may only let residents back in.", src: ["readyRecover", "rcAftermath"] },
        { text: "Do not go inside if you smell gas, if floodwater is still around the building, or if officials have not said it is safe.", src: ["readyRecover"] },
        { text: "If you smell gas or hear hissing, leave right away and get far from the building. Call the fire department once you are safe.", src: ["rcStructure"] },
        { text: "Watch for downed power lines, washed-out roads, broken glass, damaged wiring and slippery floors. If you are unsure whether a building is safe, have it inspected before you go in.", src: ["readyRecover"] },
        { text: "If you see sparks or broken wires, turn off the power at the main breaker only if you can reach it without standing in water. Otherwise, call an electrician.", src: ["rcUtilities"], review: "Fire safety" },
        { text: "Never walk or drive through floodwater. Keep children away from storm drains and ditches.", src: ["rcAftermath"], ref: ["VR-023"] },
        { text: "Run generators outdoors only, at least 20 feet from doors, windows and vents. If a carbon monoxide alarm sounds, get everyone out and call 911.", src: [], ref: ["VR-001", "VR-006"], see: "sos17" },
        { text: "Keep phone lines free for emergencies. Send text messages: they may go through when calls cannot.", src: ["rcAftermath", "rcLoved"] },
        { text: "Listen to local radio, TV or officials for updates. Information can change quickly.", src: ["rcAftermath", "readyRecover"] }
      ]
    },
    {
      heading: "2. A safe place to stay", when: "First days",
      items: [
        { text: "Options include staying with family or friends, a hotel, or a public shelter outside the danger area.", src: ["daShelter"] },
        { text: "To find an open shelter, text SHELTER and your ZIP code to 43362 (for example: SHELTER 32801), or use the Red Cross shelter map. Standard text rates apply.", src: ["daShelter", "rcShelter"] },
        { text: "Red Cross shelters are free. They offer a safe place to sleep, meals and water. The Red Cross shelter map also shows places that offer other disaster help, not only overnight shelter.", src: ["rcShelter"] },
        { text: "Red Cross shelters are accessible to people with disabilities, and service animals are welcome. The Red Cross says pets are welcome at its shelters; shelters run by other groups may have different rules, so ask first.", src: ["rcShelter"], region: "Pet rules vary by shelter operator and county." }
      ]
    },
    {
      heading: "3. Food and water", when: "First days",
      items: [
        { text: "When in doubt, throw it out. Never taste food to decide if it is safe.", src: ["cdcFood"] },
        { text: "With the doors kept closed, food stays safe for about 4 hours in a refrigerator, 48 hours in a full freezer and 24 hours in a half-full freezer.", src: ["cdcFood"] },
        { text: "Throw out food that touched floodwater or storm water, and food in cardboard containers, including juice, milk and baby formula boxes.", src: ["cdcFood"] },
        { text: "Follow your local health department's instructions about tap water. Until it is safe, use bottled, boiled or treated water for drinking, cooking, brushing teeth and washing.", src: ["cdcWater"] },
        { text: "To boil water: bring clear water to a rolling boil for 1 minute (3 minutes above 6,500 feet), let it cool, and store it in clean covered containers.", src: ["cdcWater"] },
        { text: "Boiling cannot make water safe if it may contain fuel or chemicals. Use bottled water and ask your health department.", src: ["cdcWater"] }
      ]
    },
    {
      heading: "4. Medicines and health", when: "First days",
      items: [
        { text: "If your prescriptions or records were lost, contact your doctor, clinic or pharmacy. Prescription records are kept electronically.", src: ["femaDocs"] },
        { text: "Florida: state-regulated health insurers must allow an early refill of at least a 30-day supply if you have refills left. This applies when your county is under a hurricane warning or a state of emergency, or has opened its emergency operations center. Ask your pharmacist whether this applies to your plan.", src: ["flRefill"], region: "Florida law; applies to plans regulated by the Florida Office of Insurance Regulation.", review: "Emergency medicine or pharmacy" },
        { text: "If a medicine that must stay cold got warm, ask a pharmacist or doctor before you use it.", src: [], ref: ["VR-030"], review: "Emergency medicine or pharmacy" }
      ]
    },
    {
      heading: "5. Finding family and friends", when: "First days",
      items: [
        { text: "Try text messages, calls at quieter times, email and social media. Call friends, neighbors, employers, schools and places of worship who may have heard from them.", src: ["rcLoved"] },
        { text: "The Red Cross can help search for a missing loved one in some situations. Examples: the person is older, has a disability or medical condition, or has trouble with English; lived with you before the disaster; or is in a military family. Contact your local Red Cross chapter.", src: ["rcLoved"] },
        { text: "For family outside the United States, call the Red Cross Restoring Family Links helpline at 1-844-782-9441 (free).", src: ["rcLoved"] },
        { text: "Children may react right away or weeks later. Watch for changes in behavior, and keep daily routines as normal as you can.", src: ["rcEmotional", "readyCoping"], review: "Mental health" }
      ]
    },
    {
      heading: "6. Write it down: photos, receipts and documents", when: "First week",
      items: [
        { text: "Before you clean up, take photos of the damage and make a list. Keep every receipt for repairs, clean-up and lodging.", src: ["readyRecover", "rcFinancial"] },
        { text: "If you have insurance, contact your insurance company as soon as you can to file a claim. If possible, keep damaged items until the adjuster has seen them, and keep copies of everything you send.", src: ["readyRecover", "rcFinancial"] },
        { text: "Replacing documents: Social Security card at SSA.gov or 800-772-1213; Medicare card at 800-633-4227; tax records from the IRS at 800-829-1040. Ask your insurer for a copy of your policy. A recent utility bill can show your address. If your passport was lost in a disaster, you may be eligible for a free replacement.", src: ["femaDocs"] }
      ]
    },
    {
      heading: "7. Money and assistance", when: "First weeks",
      items: [
        { text: "FEMA assistance is for people affected by a presidentially declared disaster. Apply online at DisasterAssistance.gov, by phone at 1-800-621-3362, or in person at a Disaster Recovery Center. Tell FEMA if anyone in your home has a disability or language need.", src: ["femaIA", "flDEM"] },
        { text: "Have ready: a Social Security number for someone in the household, your insurance details, a description of the damage, your household income before taxes, and how to reach you. Bank details for direct deposit are optional.", src: ["daChecklist"] },
        { text: "FEMA cannot pay for anything your insurance covers, but you can still apply if insurance is delayed or does not cover your essential needs. FEMA help is meant for basic needs and does not replace insurance.", src: ["femaIA"] },
        { text: "FEMA reviews each application on its own; there is no single set payment. If you disagree with FEMA's decision, you can appeal within 60 days of the date on the letter.", src: ["femaRumor", "femaAppeals"] },
        { text: "The U.S. Small Business Administration offers low-interest disaster loans to homeowners and renters, not only businesses.", src: ["sba"] },
        { text: "The IRS posts tax relief, such as postponed deadlines, for declared disaster areas. Check its disaster relief page for your state.", src: ["irs"] },
        { text: "Call your lenders and creditors before a payment is due and ask for more time. If your home cannot be lived in, ask utility and phone companies to stop billing.", src: ["rcFinancial"] },
        { text: "The Consumer Financial Protection Bureau has a free guide to recovering your finances after a disaster.", src: ["cfpb"] },
        { text: "Florida: for help with an insurance claim, call the Department of Financial Services consumer helpline at 1-877-693-5236. The department also runs a mediation program for disputed claims.", src: ["flDFS"], region: "Florida only." }
      ]
    },
    {
      heading: "8. Protect yourself from scams", when: "First weeks",
      items: [
        { text: "Applying for FEMA help is free. FEMA and other federal agencies never charge to apply or to help you fill out an application. Anyone who asks for money to get you FEMA aid is running a scam.", src: ["femaFraud", "ftcScams"] },
        { text: "FEMA inspectors wear an official badge, never ask for your registration number or bank information, and never charge a fee.", src: ["femaFraud"] },
        { text: "Hire licensed and insured contractors, get a written contract and estimate, and do not pay more than half before the work. Never sign your insurance check over to a contractor.", src: ["femaFraud", "ftcScams"] },
        { text: "Never pay by wire transfer, gift card, payment app, cryptocurrency or cash. Pay by check or credit card.", src: ["ftcScams"] },
        { text: "If you get a FEMA letter but did not apply, someone may have used your information. Call the FEMA Helpline at 1-800-621-3362.", src: ["femaFraud"] }
      ]
    },
    {
      heading: "9. The weeks ahead: take care of yourself", when: "Weeks and months",
      items: [
        { text: "Recovery is usually gradual. Make sure your family is safe, then take things one step at a time.", src: ["readyRecover"] },
        { text: "Sadness, grief and anger are normal reactions to an abnormal event. Accepting help is healthy.", src: ["readyCoping"] },
        { text: "Talk to someone. The Disaster Distress Helpline is free, available 24/7, and multilingual: call or text 1-800-985-5990. For any mental health crisis, call or text 988 (free and confidential, 24/7).", src: ["samhsaDDH", "lifeline988"], review: "Mental health" },
        { text: "Crisis counseling may help if you notice signs like trouble sleeping, a short attention span, headaches or stomach problems, or using more alcohol or drugs.", src: ["readyCoping"], review: "Mental health" },
        { text: "When you can, restock your supplies and update your plan. Our guides can help you start small.", src: ["readyCoping"] }
      ]
    }
  ]
};

// Researched but NOT verified, or not suitable without professional review. Never rendered.
export const PENDING = [
  { topic: "Florida Disaster Legal Aid Helpline phone number", why: "The FDEM page (floridadisaster.org) loaded but its text shows no number. Confirm with FDEM or The Florida Bar before use." },
  { topic: "Florida contractor license lookup (DBPR)", why: "myfloridalicense.com redirects to a host this research environment could not reach. FTC guidance to check licenses with the state or county is verified and used instead." },
  { topic: "Disaster SNAP (D-SNAP) food benefits", why: "USDA FNS pages could not be reached. D-SNAP runs only in some declared disasters; verify before adding." },
  { topic: "Disaster Unemployment Assistance", why: "The U.S. Department of Labor page tried returned 404; in Florida this is run through the state workforce agency. Verify both before adding." },
  { topic: "FEMA application deadline", why: "No general deadline statement was found on the pages read; deadlines are set per disaster. Do not state a number." },
  { topic: "Wound care after a disaster", why: "The Red Cross gives basic wound advice, but the site's register (VR-032) requires professional review for wound cleaning. Left out." },
  { topic: "Powered medical equipment and oxygen", why: "Register VR-031 is only partially verified. Left out until reviewed." },
  { topic: "211", why: "211.org redirects to a host this environment could not reach. 211 is widely used for local help; verify before adding." },
  { topic: "Virginia and other states", why: "Only Florida state resources were researched. The Virginia equivalents (VDEM, Bureau of Insurance) are needed before this is shown to Virginia users as complete." }
];
