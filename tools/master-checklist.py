#!/usr/bin/env python3
"""Source of the consolidated Master Preparedness Checklist (Dec 2026 site-wide simplification).

Each item lists the original checklist ids it replaces ("from"). The app treats an item and its original ids as one:
a tick saved under any original id shows on the merged item, and ticking the merged item also ticks every original id,
so saved ticks survive this change and a rollback to the previous version.

Wording is taken from the approved checklists. Merged items combine those phrases; no new safety guidance is added.

    python3 tools/master-checklist.py          # check coverage and rewrite js/master-checklist.js
    python3 tools/master-checklist.py --check  # check only (fails if the file is out of date)
"""
import json, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# (group title, [ (list id, list title, pages it serves, blanks-from-page or None, [ (sub heading or "", [ (text, [old ids]) ]) ]) ])
MASTER = [
 ("Household essentials for everyone", [
  ("core-home", "At home", ["about", "why", "resources", "firstbin", "families"], "checklist", [("", [
   ("Start with what you already own: blankets, flashlights, batteries and pantry staples.",
    ["ff-1", "about-h1", "resources-h1", "homeowners-c1", "homeowners-c2"]),
   ("Listed smoke alarms and carbon monoxide alarms with fresh battery backup in bedrooms, outside sleeping areas and on each level, tested monthly.",
    ["s17-1", "s17-2", "about-h2", "ff-3", "s01-5", "s04-1", "s04-2", "s05-6", "s06-3", "heat-h7", "s09-10", "apt-8", "fam-7", "resources-h3", "care-h1", "bk-h10"]),
   ("Household fire extinguisher reachable along your exit path with the doorway clear.",
    ["s17-3", "s04-3", "s11-5"]),
   ("Battery LED lights: a headlamp by the bed, plus a lantern or flashlight.",
    ["s01-1", "s01-2", "fr-1", "fr-2", "why-h1", "fam-10", "s17-8", "heat-h6", "s05-8", "stu-3", "apt-4", "bk-h3", "s07-3"]),
   ("Matching spare batteries for each light, thermometer, radio and alarm, kept in their original packaging.",
    ["s01-3", "fr-3", "master-h2"]),
   ("Charged USB power bank, labeled charging cables and a wall adapter.",
    ["s01-4", "fr-4", "s11-2", "fam-12", "winter-ice-c1"]),
   ("Battery or hand-crank NOAA weather radio for alerts if cell service drops.",
    ["s01-8", "fr-5", "s11-1", "s07-1"]),
   ("Whistle or personal alarm within reach of the bed.",
    ["fr-6", "s11-3"]),
   ("At least one gallon of safe water per person per day, for three days.",
    ["s02-1", "s02-4", "s02-5", "about-h4", "master-h3", "s04-7", "heat-h1", "s07-4", "stu-2", "apt-3", "fam-1", "fr-8"]),
   ("Three days of familiar, ready-to-eat, no-cook food per person.",
    ["s03-1", "s03-5", "ff-4", "master-h4", "s04-4", "heat-h3", "fam-2", "apt-5", "stu-8", "fr-9", "s09-12"]),
   ("Tested manual can opener, plus pull-tab cans and easy-open pouches where possible.",
    ["s03-2", "s04-5", "fam-9", "bk-h4"]),
   ("Dry blankets, warm layers, socks and hats. Warm the body, not the whole unit.",
    ["about-h3", "master-h5", "why-h4", "resources-h4", "fam-11", "s05-2", "s05-4", "stu-9", "s07-9", "s17-10", "winter-ice-c2", "microclimate-c1", "apt-6", "fr-10", "s09-14", "care-h11", "bk-h11", "bk-h7"]),
   ("Battery room thermometer and refrigerator thermometer, plus an appliance thermometer in the freezer.",
    ["s03-4", "s05-3", "s06-i3", "fam-8", "apt-10", "bk-h1", "s09-9", "s07-10"]),
   ("Basic first aid supplies in date and stored in one easy-to-reach spot.",
    ["s10-1", "fam-13", "stu-11"]),
   ("Emergency medication supply and refill timing confirmed with your pharmacist, plus a printed list of doses.",
    ["s10-7", "why-h2", "s07-5", "master-h8"]),
   ("Toilet backup: a lidded bucket with heavy-duty liners, plus toilet paper, soap and hand sanitizer with at least 60% alcohol.",
    ["master-h7", "s08-1", "s08-2", "s08-7", "apt-7", "s08-3", "s08-4", "s08-8", "stu-10"]),
   ("Printed emergency contacts at home and in the go bag: family, an out-of-area contact, doctors, pharmacy, building management or utility outage line, poison control, 911 and 2-1-1.",
    ["ff-5", "fr-7", "s01-9", "s02-9", "s03h-8", "s04-10", "s05-10", "s06-i4", "s08-11", "s11-4", "s17-9", "apt-2", "stu-5", "care-h2", "master-h9"]),
   ("Pick an interior storm room and map two exits if available. Plan for elevator outages. In a fire, use stairs unless firefighters direct otherwise.",
    ["ff-2", "s14h-1"]),
   ("First Response Bin within reach of the bed, separate from the go bag.",
    ["stu-6", "apt-11", "master-h1", "resources-h2"]),
  ])]),
  ("core-go", "Go bag", ["sos14", "about", "why", "resources", "firstbin"], None, [("", [
   ("Lightweight backpack or duffel you can carry or roll on your exit route.",
    ["s14-1", "frg-1", "about-g1", "why-g1", "master-g1", "resources-g1"]),
   ("Copies of IDs, insurance cards, housing information and your medical list in a waterproof pouch.",
    ["s14-2", "about-g3", "s07g-2", "heat-g4", "help-g1", "s11g-4", "stug-4", "aptg-4", "s10g-2", "s09g-4", "care-g2", "why-g2"]),
   ("Small bills or coins and spare keys.",
    ["s14-3", "frg-2", "help-g4"]),
   ("A 3–7-day supply of prescriptions if your pharmacist agrees, plus a printed dose and allergy list.",
    ["s14-4", "frg-3", "s07g-1", "heat-g3", "s10g-1", "resources-g2", "fam-3", "s05g-2", "s09g-1", "s17g-4", "stug-5"]),
   ("Printed emergency contacts, including 911 and 2-1-1.",
    ["s14-5", "s01g-3", "s02g-3", "s03g-4", "s04g-4", "s05g-4", "s08g-5", "s11g-3", "s17g-3", "stug-6", "aptg-5"]),
   ("Bottled water and easy-to-eat protein bars or other snacks.",
    ["s14-6", "s02g-1", "s03g-1", "s04g-1", "s07g-4", "heat-g1", "stug-1", "aptg-1", "about-g2"]),
   ("Electrolyte packets and drinking-water purification tablets.",
    ["s02g-2", "s03g-2", "s04g-2"]),
   ("Manual can opener, travel spoon or spork, and napkins or wipes.",
    ["s03g-3", "s04g-3"]),
   ("Headlamp or small LED flashlight with matching spare batteries, kept in their packaging away from loose coins and metal.",
    ["s14-7", "s01g-1", "s01g-4", "s07g-5"]),
   ("Charged power bank and labeled charging cable.",
    ["s14-8", "s01g-2", "s11g-1", "heat-g5", "help-g2", "s10g-4", "s05g-3", "stug-3", "aptg-3", "s17g-2", "frg-5"]),
   ("Whistle or personal alarm.",
    ["s14-9", "s11g-2", "s17g-1"]),
   ("Compact first aid kit with easy-open bandages and basic wound care.",
    ["s14-10", "s10g-3"]),
   ("Reflective emergency blanket and an extra dry layer.",
    ["s14-11"]),
   ("Rain poncho.",
    ["s14-12"]),
   ("Change of clothing, underwear and socks in a zip-top bag.",
    ["s14-13", "s07g-3", "s05g-1", "stug-2", "aptg-2", "s09g-2", "s17g-5", "care-g5", "frg-4", "s08g-4"]),
   ("Travel-size sanitizer with at least 60% alcohol, bathing wipes, toothbrush, toothpaste and tissues.",
    ["s14-14", "s08g-1", "s08g-2"]),
   ("Battery or NOAA weather radio for local updates.",
    ["help-g3"]),
  ])]),
 ]),
 ("Add for your household", [
  ("homeowners", "Homeowners", ["homeowners"], None, [("", [
   ("Write down utility and qualified repair service contacts.", ["homeowners-c3"]),
   ("Keep insurance information and important documents together.", ["homeowners-c4"]),
   ("Prepare a go-bag and a backup place to stay for your household and pets.", ["homeowners-c5"]),
  ])]),
  ("apartments", "Apartments & Condos", ["apartments"], None, [("", [
   ("Walk the building exit routes and stairs. Pick an outside meeting point. Use stairs in a fire unless firefighters direct otherwise.", ["apt-1"]),
   ("Secure loose balcony items before a storm.", ["s07-2"]),
   ("Clear exits that open from inside without a key.", ["s11-7"]),
  ])]),
  ("students", "Dorms", ["students"], None, [("", [
   ("Campus housing rules checked before buying appliances, heaters or sanitation gear.", ["stu-1"]),
   ("Smoke detector checked, plus a fridge thermometer if you have a mini-fridge.", ["stu-7"]),
   ("Housing-approved pop-up tent or removable hooks or clamps for drafts, clear of sprinklers, detectors, vents and exits.", ["stu-12"]),
  ])]),
  ("seniors", "Living Independently 55+", ["seniors"], "seniors", [("", [
   ("Usual cane, walker or rollator within reach, with spare tips if used.", ["s09-1"]),
   ("Nonslip footwear beside the bed, with rugs and cords clear of walkways.", ["s09-2"]),
   ("Battery motion lights or easy-grip flashlights along the path to the bathroom and exit.", ["s09-11", "s01-7", "s08-10"]),
   ("Ergonomic manual can and jar openers, plus lightweight cookware.", ["s09-13"]),
   ("Large-print list of medications, dosages, pharmacy and doctor numbers.", ["s09-3"]),
   ("Emergency medication supply and cold-storage plan confirmed with your pharmacist.", ["s09-4"]),
   ("Spare glasses, hearing-aid batteries, chargers, and a personal whistle or medical alert device.", ["s09-15", "s09g-3"]),
   ("Bedside commode if needed, liners, hygiene and incontinence supplies.", ["s09-16"]),
   ("Large-print emergency contacts, a check-in buddy, and 2-1-1 written down for help finding local rides or shelter.", ["s09-6"]),
   ("Walking aid, personal alarm or whistle, and essential medical gear in the go bag.", ["s09g-5", "master-g3"]),
  ])]),
  ("athomecare", "At-Home Care", ["athomecare"], None, [("", [
   ("Multi-day supply of medications confirmed with the doctor or pharmacist, with dosing instructions.", ["care-h4", "care-g1"]),
   ("Utility notified of power-dependent equipment and local voluntary medical or disability registry checked.", ["care-h7"]),
   ("Spare glasses, hearing-aid batteries, chargers and a charged power bank.", ["care-h8", "care-g3"]),
   ("Multi-day supply of personal-care, wound-care and hygiene items.", ["care-h9", "care-g4"]),
   ("Easy-to-eat food and drinking water for the person receiving care and the caregiver.", ["care-h10"]),
   ("Spare key and building access instructions shared with a trusted backup caregiver.", ["care-h12"]),
   ("Mobility aids, device chargers or batteries, and supplies for service animals or pets in the go bag.", ["care-g6"]),
  ])]),
  ("babies", "Babies & Littles", ["babies"], "babies", [("", [
   ("Usual feeding supplies, clean bottles and nipples, ready-to-feed formula and manual pump (if used).", ["bk-h5"]),
   ("Diapers or pull-ups, wipes, diaper cream, soap and disposal bags.", ["bk-h6", "s08-9"]),
   ("Dry layers, warm pajamas, socks and spare outfits in current sizes.", ["bk-t6"]),
   ("For babies: fitted sleep sack, portable crib and fitted sheet.", ["bk-h8"]),
   ("Water, food, feeding supplies, medicines, diapers and wipes in the go bag.", ["bk-t1", "master-g2", "resources-g3"]),
   ("Favorite stuffed animal, blanket or “comfy” (for babies, awake time only).", ["bk-t2"]),
   ("Small toys, games, playing cards, books or coloring supplies.", ["bk-t3"]),
   ("Paper contacts, allergies, care instructions and a recent photo of each child.", ["bk-t4"]),
   ("Phone, charger, light, baby carrier (if used) and appropriate car seat for each child.", ["bk-t5"]),
  ])]),
  ("families", "Singles & Families", ["families"], None, [("", [
   ("One go bag per person, with water bottles, snacks, a light and an emergency whistle for each.", ["famg-1", "famg-2", "famg-5"]),
   ("Reflective emergency blanket and an extra dry layer for each person.", ["famg-4"]),
  ])]),
  ("sos13", "Pets", ["sos13"], "sos13", [
   ("At home", [
    ("Separate bottled drinking water for pets. Ask your vet how much each animal needs daily.", ["s13-1"]),
    ("Up to two weeks of familiar dry food or single-serving wet food.", ["s13h-2"]),
    ("Three to seven days of familiar food and bottled water in manageable portions for the pet go bag.", ["s13-6"]),
    ("Dedicated manual opener tested on pet food cans.", ["s13h-3"]),
    ("Extra litter, pads, waste bags, paper towels and a dedicated scoop, with some packed for travel.", ["s13h-4", "s13g-4"]),
    ("Dry towels and blankets for the crate or carrier.", ["s13h-5"]),
    ("Carrier within reach that you can move safely.", ["s13-2"]),
   ]),
   ("Pet go bag", [
    ("Collapsible food and water bowls. Wash them with safe water.", ["s13g-2"]),
    ("Leash, fitted collar or harness, and ID tags with current contact information.", ["s13-3", "master-g4"]),
    ("Vet-approved reserve of prescriptions and preventives, plus basic pet first aid.", ["s13-5"]),
    ("Familiar toy or small blanket from home.", ["s13g-6"]),
   ]),
   ("Records and contacts", [
    ("Printed vet contacts, rabies and vaccine records, and prescription list.", ["s13-4"]),
    ("Microchip ID, registry contact, and copies of adoption or ownership papers.", ["s13p-2"]),
    ("Recent printed photos of you with each pet.", ["s13p-3"]),
    ("Backup caregiver briefed on food, medicines and access.", ["s13p-4"]),
    ("Two pet-friendly places to stay or board outside your area, plus 2-1-1 for local shelter referrals.", ["s13-7"]),
   ]),
  ]),
  ("sos12", "Vehicle", ["sos12"], "sos12", [("", [
   ("Reflective vest and warning triangles or rechargeable LED road lights, reachable from the driver’s seat.", ["s12-1", "master-g5"]),
   ("LED flashlight or headlamp, spare batteries, and a whistle or personal alarm.", ["s12-2"]),
   ("Phone cable, car adapter and charged USB power bank.", ["s12-8"]),
   ("Bottled water and shelf-stable snacks, rotated as temperatures change.", ["s12-3"]),
   ("Small first aid kit, tissues, hand sanitizer with at least 60% alcohol, body wipes and zip-top disposal bags.", ["s12-9"]),
   ("Spare glasses, a little cash, and offline maps downloaded to your phone.", ["s12-10"]),
   ("Printed contacts in the glovebox: family, roadside assistance, insurance, 911, Virginia 511 and 2-1-1.", ["s12-11"]),
   ("Seasonal clothing bag checked and rotated each spring and fall.", ["s12-7"]),
   ("Wool or fleece blanket or sleeping bag.", ["s12-4"]),
   ("Windshield cover or clean tarp, scraper or brush, folding shovel, and traction sand or cat litter.", ["s12-5", "s06-6"]),
   ("Removable ice cleats for outdoor use. Take them off before walking on smooth indoor floors.", ["s12w-1", "s06-4"]),
   ("Lock de-icer kept at home or in a coat pocket.", ["s12w-2", "s06-o1"]),
   ("Fuel tank at least half full during winter weather.", ["s12w-3"]),
  ])]),
 ]),
 ("Add for your needs", [
  ("sos02", "Water", ["sos02"], None, [("", [
   ("Reusable water bottles, a clean pitcher and electrolyte packets.", ["s02-6"]),
   ("Food-grade drinking-water bladder to fill before a predicted storm.", ["s02-7"]),
   ("Drinking-water purification tablets or plain, unscented household bleach with a dropper and printed CDC dosing instructions.", ["s02-8"]),
  ])]),
  ("sos03", "Food & Cooking", ["sos03", "sos04"], None, [("", [
   ("Single-serving portions to avoid leftovers that need refrigeration.", ["s03h-3"]),
   ("Food stored within easy reach.", ["s03h-7"]),
   ("Disposable plates, bowls, cups, utensils, napkins and heavy-duty trash bags to save water on dishes.", ["s03h-6", "s04-8"]),
   ("Insulated thermos to fill with hot water or a hot drink before a predicted outage.", ["s04-6", "s05-9"]),
   ("Cooler and ice packs for the refrigerator and freezer.", ["s04-9"]),
  ])]),
  ("sos05", "Warmth & Weatherproofing", ["sos05", "sos06", "microclimate"], None, [("", [
   ("One small, accessible main room chosen to seal first, with a clear path to the bathroom and exit.", ["s05-1", "s06-1"]),
   ("Rolled towels, draft stoppers or spare blankets for drafty doors and windows.", ["s06-i1", "master-h6"]),
   ("Removable window film, weatherstripping, or a tension rod and curtain if needed.", ["s06-i2"]),
   ("Escape windows, air vents, radiators and sprinklers clear and usable.", ["s06-2"]),
   ("Traction sand or pet-safe ice melt for small personal areas if building rules allow it.", ["s06-5"]),
   ("Help or a ride arranged if parking lots or walkways ice over.", ["s06-7"]),
   ("Review the household warmth checklist.", ["microclimate-c2"]),
   ("Identify a nearby alternative place to stay.", ["microclimate-c3"]),
   ("Write down local assistance contacts.", ["microclimate-c4"]),
  ])]),
  ("sos08", "Sanitation & Hygiene", ["sos08"], None, [("", [
   ("Dedicated covered container for sealed waste bags, away from food, children and pets.", ["s08-5"]),
   ("Menstrual supplies, incontinence items, or baby diapers and wipes as needed.", ["s08g-3"]),
  ])]),
  ("sos10", "Medical & First Aid", ["sos10"], None, [("", [
   ("Current medication list with doses, allergies, conditions, and medical device model and serial numbers.", ["s10-2", "care-h3"]),
   ("Cooler, ice packs and appliance thermometer for refrigerated medications.", ["s10-3", "care-h5", "bk-h2"]),
   ("Supplier-approved backup power plan for CPAP, oxygen, powered beds, lifts or mobility devices, plus a manual backup. Ask your utility about medical registration.", ["s10-8", "s09-5", "care-h6", "why-h3"]),
   ("Familiar over-the-counter medicines checked for expiration dates and interactions.", ["s10-9"]),
   ("Spare glasses, contact-lens solution, denture supplies and extra hearing-aid batteries.", ["s10-10"]),
   ("Medical thermometer, children’s medicines, a marked dosing syringe, and written allergy and care instructions.", ["s10-11", "bk-h9"]),
   ("Large-print Medical Information Form and Emergency Contacts at home and in the go bag.", ["s10-4"]),
  ])]),
  ("sos17", "Fire Safety & Check-ins", ["sos17", "sos11"], None, [("", [
   ("Everyone knows to keep outdoor stoves, grills and charcoal outdoors.", ["s17-4"]),
   ("Everyone knows to keep fuel-burning heat out of tents and dorms and turn it off before sleeping.", ["s17-5"]),
   ("Battery-only backup or generator outdoors at least 20 feet from buildings, doors, windows and vents.", ["s17-6"]),
   ("Everyone knows the emergency plan: get outside, call 911, and stay out.", ["s17-7"]),
   ("Daily check-in buddy and a plan for a missed check-in.", ["s11-6"]),
  ])]),
  ("sos07", "Severe Weather", ["sos07", "winter-ice"], None, [("", [
   ("Check local weather and road alerts.", ["winter-ice-c3"]),
   ("Arrange rides, check-ins, and a plan for pets.", ["s07-6"]),
   ("Plan where to stay and who to contact if conditions worsen.", ["winter-ice-c4"]),
   ("Review your plan to leave promptly if officials order evacuation.", ["s07-7"]),
  ])]),
  ("extreme-heat", "Extreme Heat", ["extreme-heat"], None, [("", [
   ("Optional electrolyte packets for heavy sweating. Check with your clinician if you limit fluids or sodium.", ["heat-h2"]),
   ("Damp cloth or cooling towel, spray bottle, light clothing, and a battery fan for indoor temperatures below 90°F.", ["heat-h4"]),
   ("Blinds or curtains and ice packs.", ["heat-h5"]),
   ("Cooling towel and wide-brim hat in the go bag.", ["heat-g2"]),
  ])]),
  ("help", "Alerts, Records & Evacuation", ["help", "sos14"], "help", [("", [
   ("Turn on Wireless Emergency Alerts in your phone settings.", ["help-h1"]),
   ("Sign up for local city or county alerts, or ask 2-1-1 how to find your local program.", ["help-h2"]),
   ("Print the Emergency Help directory and keep it near the bed or inside your First Response Bin.", ["help-h3"]),
   ("Write down nearby warming and cooling options and check which ones are open before leaving.", ["help-h4"]),
   ("Store go bags near the door or bed with the walking path clear.", ["s14h-2"]),
   ("Keep backup copies of IDs and medical papers safely at home.", ["s14h-3"]),
   ("Plan your ride or transit route and your outside meeting spot.", ["s14h-4"]),
  ])]),
  ("skills", "Practice Skills", ["skills"], None, [("", [
   ("Filled and labeled one drinking-water container.", ["sk-1"]),
   ("Opened one can with the manual opener.", ["sk-2"]),
   ("Walked the warm-room plan and the exit.", ["sk-3"]),
  ])]),
  ("sos15", "Budget Kits", ["sos15"], None, [("", [
   ("I looked at what I already own before using a tier.", ["s15-0"]),
   ("I am using the $25 tier as a first purchase target.", ["s15-25"]),
   ("I am using the $50 tier (includes the $25 items).", ["s15-50"]),
   ("I am using the $100 tier (includes earlier tiers).", ["s15-100"]),
   ("I am using the $200 tier (includes earlier tiers).", ["s15-200"]),
  ])]),
 ]),
]

# Original items that are only part of the merged requirement (or a different requirement listed with it).
# Their saved ticks stay on the device untouched, but they do not mark the merged item done, and ticking the
# merged item does not tick them. Every other listed original id is the same requirement: its tick carries over.
PARTIAL = {
 "homeowners-c1", "homeowners-c2",
 "s17-1", "s17-2", "ff-3", "s04-1", "s04-2", "apt-8", "s11-5", "master-h9",
 "s01-1", "s01-2", "fr-1", "fr-2", "why-h1", "fam-10",
 "winter-ice-c1",
 "s02-4", "s02-5", "s04-7", "s07-4", "fr-8", "ff-4",
 "s03-5", "fr-9", "s07-5",
 "s05-2", "s05-4", "fr-10", "bk-h11", "bk-h7",
 "s03-4", "s05-3", "s06-i3", "bk-h1", "s07-10",
 "s08-1", "s08-2", "s08-7", "s08-3", "s08-4", "s08-8", "stu-10",
 "fr-7",
 "s11g-4", "help-g4",
 "s03g-2", "s04g-2", "s01g-4",
 "s07g-3", "s05g-1", "stug-2", "aptg-2", "s09g-2", "s17g-5", "care-g5", "frg-4", "s08g-4",
 "s08g-1", "s08g-2",
 "s09g-3", "resources-g3", "famg-1", "famg-2", "famg-5",
 "s13g-4", "s06-6", "s06-4",
}

def old_items():
    js = "global.window={};require(%r);const o=[];for(const s of window.SOS_SECTIONS){if(s.hidden||!s.checklist)continue;for(const c of s.checklist)o.push([s.id,c.id,c.text]);}console.log(JSON.stringify(o))" % os.path.join(ROOT, "js/sections.js")
    return json.loads(subprocess.check_output(["node", "-e", js]))

def build():
    old = old_items()
    old_ids = [o[1] for o in old]
    seen, problems, out_groups, n_new = {}, [], [], 0
    for gtitle, lists in MASTER:
        g = {"title": gtitle, "lists": []}
        for lid, ltitle, pages, blanks_from, subs in lists:
            lst = {"id": lid, "title": ltitle, "pages": pages, "blanksFrom": blanks_from, "subs": []}
            k = 0
            for sub, items in subs:
                s_out = {"title": sub, "items": []}
                for text, frm in items:
                    k += 1; n_new += 1
                    nid = "m-%s-%d" % (lid, k)
                    for f in frm:
                        if f in seen: problems.append("%s used twice (%s, %s)" % (f, seen[f], nid))
                        seen[f] = nid
                        if f not in old_ids: problems.append("%s is not an existing checklist id" % f)
                    s_out["items"].append({"id": nid, "text": text, "from": [f for f in frm if f not in PARTIAL], "partial": [f for f in frm if f in PARTIAL]})
                lst["subs"].append(s_out)
            g["lists"].append(lst)
        out_groups.append(g)
    for f in PARTIAL:
        if f not in seen: problems.append("PARTIAL lists %s, which no item uses" % f)
    missing = [i for i in old_ids if i not in seen]
    if missing: problems.append("not carried over: " + ", ".join(missing))
    dup_ids = sorted({i for i in old_ids if old_ids.count(i) > 1})
    return out_groups, problems, len(old_ids), len(set(old_ids)), n_new, dup_ids

if __name__ == "__main__":
    groups, problems, n_old, n_old_unique, n_new, dup_ids = build()
    print("before: %d checklist items (%d unique ids) on %d lists" % (n_old, n_old_unique, len({o[0] for o in old_items()})))
    print("after:  %d items on %d lists" % (n_new, sum(len(g["lists"]) for g in groups)))
    if problems:
        print("\n".join(problems)); sys.exit(1)
    body = ("// Generated by tools/master-checklist.py. Edit that file, not this one.\n"
            "// The consolidated Master Preparedness Checklist. Each item lists the original checklist ids it replaces.\n"
            "window.SOS_MASTER_CHECKLIST = " + json.dumps(groups, ensure_ascii=False, indent=1) + ";\n")
    path = os.path.join(ROOT, "js/master-checklist.js")
    if "--check" in sys.argv:
        cur = open(path, encoding="utf8").read() if os.path.exists(path) else ""
        if cur != body: print("js/master-checklist.js is out of date"); sys.exit(1)
        print("js/master-checklist.js is up to date")
    else:
        open(path, "w", encoding="utf8").write(body); print("wrote js/master-checklist.js")
