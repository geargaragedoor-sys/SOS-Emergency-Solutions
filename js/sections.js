/* Section copy from the SOS content pack. Product cards are reused by id. */
(function () {
  const S = window.SOS_SECTIONS = [];

  function add(section) { S.push(section); }

  add({
    id: "home",
    kind: "home",
    nav: "Home",
    menu: "Start",
    title: "SOS Emergency Solutions"
  });

  add({
    id: "about",
    nav: "About Us",
    menu: "Start",
    title: "About Us · Our Story",
    lede: "Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.",
    purpose: "A standalone story of why this guide exists: practical preparedness for apartments, condos, dorms, seniors, students, and smaller homes.",
    buying: "Nothing on this page is for sale. Safety guidance and printable forms in the rest of the guide stay free.",
    checklist: [],
    blocks: [
      { type: "p", text: "SOS Emergency Solutions was born out of personal experience, concern for family and friends, and the realization that emergency preparedness doesn't have to be complicated, expensive, or intimidating." },
      { type: "p", text: "Living in Virginia, we have experienced winter storms, ice storms, and unexpected weather events that reinforced the importance of being prepared." },
      { type: "p", text: "In 2024, Hurricane Helene devastated Western North Carolina. While assisting family members affected by the storm, we gained a greater understanding of the challenges of living without electricity, running water, and internet access for two weeks or longer. Food shortages and limited gasoline supplies made everyday living even more difficult, including keeping generators running." },
      { type: "p", text: "Even after water service was restored, water still had to be boiled for days." },
      { type: "p", text: "Imagine having to boil water, wait for it to cool, and then use a bucket to wash your hair or bathe. Imagine not being able to flush your toilet, take a hot shower, prepare a normal meal, or simply connect to the internet to find out what was happening around you." },
      { type: "p", text: "Everyday conveniences we take for granted suddenly became daily challenges. These were not hypothetical situations. They were real-life experiences that affected people we love." },
      { type: "p", text: "Much emergency preparedness information is geared toward homeowners with garages, generators, outdoor cooking equipment, and ample storage. But what about apartments, condominiums, college dormitories, and smaller homes? Seniors living independently, students away from home, single adults, and families working within limited budgets?" },
      { type: "p", text: "We wanted to create something different. SOS Emergency Solutions brings together practical, affordable, and resourceful ideas designed for everyday people living in everyday spaces. Our goal is to help you use what you already own, make informed decisions, and gradually build your emergency supplies at a pace that works for you." },
      { type: "p", text: "You don't have to prepare for everything today. Every small step makes you a little more prepared than you were yesterday." },
      { type: "p", text: "We believe preparedness should build confidence, not create anxiety." },
      { type: "tip", text: "Maintaining dignity. Preserving independence. Building confidence. Simple Prepping. Own Pace. Safer Home. Be prepared, not scared." },
      { type: "p", text: "The Helene account is our family’s experience. Public records show the scale of the water outage: the City of Asheville lifted its systemwide boil water notice on November 18, 2024, about seven weeks after the storm (U.S. Environmental Protection Agency news release)." }
    ]
  });

  add({
    id: "firstbin",
    nav: "First Response Bin",
    menu: "Start",
    title: "First Response Bin · Your First Five Minutes",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "A small, labeled bin for the first minutes of an outage or storm. It is not a go bag and it is not a two-week supply.",
    buying: "Start with lights and a power bank you may already own. Prices on the cards are planning estimates.",
    checklist: [
      { id: "fr-1", text: "Headlamp", productId: "LP-01" },
      { id: "fr-2", text: "Flashlight or lantern", productId: "LP-03" },
      { id: "fr-3", text: "Spare batteries", productId: "LP-04" },
      { id: "fr-4", text: "Charged power bank and cable", productId: "LP-07" },
      { id: "fr-5", text: "Emergency radio", productId: "CM-NOAA" },
      { id: "fr-6", text: "Whistle", productId: "CM-WHISTLE" },
      { id: "fr-7", text: "Written emergency contacts" },
      { id: "fr-8", text: "Drinking water", productId: "WS-02" },
      { id: "fr-9", text: "Snack", productId: "EF-10" },
      { id: "fr-10", text: "Emergency blanket", productId: "WM-MYLAR" }
    ],
    blocks: [
      { type: "p", text: "Gather immediate essentials in a clearly labeled, easy-open bin. Keep it near the front of a bedroom closet or under the bed. Use a waist-height shelf if bending is difficult. Keep a separate light within reach of the bed." },
      { type: "tip", text: "Check charges and batteries periodically. Return items after use. This is not a Go Bag or an extended home supply kit." },
      { type: "group", title: "Bin supplies", lead: "The same stable product records used in the modules.", open: true, productIds: ["LP-01", "LP-03", "LP-02", "LP-04", "LP-05", "LP-07", "LP-08", "CM-NOAA", "CM-AMFM", "CM-WHISTLE", "WS-02", "EF-10", "WM-MYLAR"] }
    ]
  });

  add({
    id: "checklist",
    kind: "checklist",
    nav: "Overall Checklist",
    menu: "Start",
    title: "Overall Checklist",
    lede: "Short lists from every section, in one place.",
    purpose: "A single printable pass across the guide. Each module still stands on its own.",
    buying: "Checking an item here means it is on your plan. “I already own this” on a product card is a separate saved choice."
  });

  add({
    id: "sos01",
    nav: "SOS-01 Lighting",
    menu: "Modules",
    title: "SOS-01 · Lighting and Power",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "See and move safely when the power fails, then keep a phone charged. Battery lighting comes first.",
    buying: "Twenty-one lighting and safety records. Prices are planning estimates, not live quotes. Retailer results are searches, not endorsements. Dollar Tree stock varies. Use its homepage for basic supplies and check locally.",
    checklist: [
      { id: "s01-1", text: "Headlamp within reach of the bed", productId: "LP-01" },
      { id: "s01-2", text: "Room lantern and a backup flashlight", productId: "LP-02" },
      { id: "s01-3", text: "Spare batteries that match those devices", productId: "LP-04" },
      { id: "s01-4", text: "Power bank charged, with the right cable", productId: "LP-07" },
      { id: "s01-5", text: "Smoke alarm and carbon monoxide alarm tested", productId: "LP-19" },
      { id: "s01-6", text: "Candles and oil lamps are not the routine lighting plan" }
    ],
    blocks: [
      { type: "p", text: "Start with battery-operated lighting, then add rechargeable equipment and backup charging. Keep a hands-free headlamp within reach of your bed. Avoid candles and oil lanterns as routine outage lighting because of fire and burn risks." },
      { type: "group", title: "Essential lights and charging", productIds: ["LP-01", "LP-02", "LP-03", "LP-04", "LP-05", "LP-07", "LP-08"] },
      { type: "group", title: "Additional lights and charging", productIds: ["LP-06", "LP-09", "LP-10", "LP-11", "LP-12", "LP-13", "LP-14"] },
      { type: "group", title: "Advanced power", lead: "Power stations are not automatically suitable for heaters or medical devices.", productIds: ["LP-15", "LP-16"] },
      { type: "h", text: "Battery inventory example" },
      { type: "p", text: "Example only. Your devices will differ. Record the device, battery type, quantity, spare sets, expiration, and charging cable." },
      { type: "list", items: ["Headlamp — AAA — 3", "Lantern — AA — 4", "Flashlight — AA — 2", "Radio — AA — 3", "Thermometer — AAA — 2", "Carbon monoxide detector — AA — 2", "Example total — AA 11 / AAA 5"] },
      { type: "p", text: "Store batteries cool and dry, away from metal objects. Do not mix old and new cells or different chemistries. Follow the device instructions. Check lights, expiration dates, and charge levels regularly and before storms. Recharge power banks as the manufacturer says. Use compatible chargers. Stop using swollen, damaged, or overheating batteries. Keep charging equipment away from bedding and exits." },
      { type: "warn", text: "Never use a fuel-burning generator indoors, in a garage, or on an apartment balcony. Keep solar equipment and cables clear of exits." },
      { type: "h", text: "A $50 illustration, not a calculator" },
      { type: "p", text: "One example from the pack: a headlamp about $12, batteries about $6, a phone power bank about $22, and five individual gallons of water about $10, for about $50 before tax. The $100 tier adds supplies. It does not replace this set. Five gallons is only a starting water supply. Mark ownership on each card. The prices stay estimates." },
      { type: "group", title: "Safety equipment, including fuel lamps with links held", lead: "See Safety First (SOS-17) before any fuel-burning product. No specific fuel-burning model is endorsed.", productIds: ["LP-19", "LP-20", "LP-21", "LP-17", "LP-18"] }
    ]
  });

  add({
    id: "sos02",
    nav: "SOS-02 Water",
    menu: "Modules",
    title: "SOS-02 · Water and Storage",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "Store enough drinking water to start, without counting wash water as drinking water.",
    buying: "Fifteen water records. Prices are planning estimates. One gallon weighs about 8.3 pounds. Five gallons weighs about 42 pounds, not counting the container.",
    checklist: [
      { id: "s02-1", text: "Plan at least 1 gallon of drinking water per person per day", productId: "WS-01" },
      { id: "s02-2", text: "Start with three days and work toward 14 when you can" },
      { id: "s02-3", text: "Five gallons is a useful first purchase, not a complete supply" },
      { id: "s02-4", text: "Label drinking water and the fill date", productId: "WS-15" },
      { id: "s02-5", text: "Keep sanitation-only water in a different, labeled container", productId: "WS-13" }
    ],
    blocks: [
      { type: "p", text: "Plan for at least one gallon per person per day for drinking and basic sanitation needs that truly require potable water. Start with three days and work toward 14 days. Allow extra for pets, heat, illness, and individual needs. The calculator below counts a drinking-water minimum only. Add pet and heat needs yourself. Do not type sanitation-only gallons into the drinking total." },
      { type: "calc" },
      { type: "group", title: "Start with a manageable supply", open: true, productIds: ["WS-01", "WS-02", "WS-03"] },
      { type: "group", title: "Storage and dispensing", productIds: ["WS-04", "WS-05", "WS-06", "WS-07", "WS-08"] },
      { type: "group", title: "Emergency reserves and treatment", productIds: ["WS-09", "WS-10", "WS-11", "WS-12"] },
      { type: "group", title: "Sanitation and organization", productIds: ["WS-13", "WS-14", "WS-15"] },
      { type: "h", text: "Safe storage and treatment" },
      { type: "p", text: "Keep water cool, away from sunlight, fuel, and chemicals. Follow commercial bottle dates. Replace home-filled stored water every six months. Never reuse a container that held toxic substances. Do not drink floodwater or water you suspect of chemical contamination. Boiling and disinfection cannot make that water safe. Follow local boil-water notices." },
      { type: "p", text: "Expandable storage note: a five-gallon collapsible potable container with a spigot stores empty and can be filled in place before a storm. A full container weighs about 42 pounds. Five stored gallons plus three empty five-gallon containers is 20 gallons of potential capacity, not water you already have." },
      { type: "links", items: [
        { label: "CDC emergency water guidance", url: "https://www.cdc.gov/water-emergency/" },
        { label: "Ready.gov water", url: "https://www.ready.gov/water" }
      ] },
      { type: "tip", text: "Cross-reference Seniors (SOS-09) for lifting limits and Safety First (SOS-17) before any fuel-based boiling plan." }
    ]
  });

  add({
    id: "sos03",
    nav: "SOS-03 Food",
    menu: "Modules",
    title: "SOS-03 · Emergency Food",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "Familiar food you can eat with little or no cooking, grouped by what it is and labeled by how you prepare it.",
    buying: "Buy locally when that is cheaper. Card prices are illustrative, not verified. Common seasonings and snack extras stay on the checklists without their own prices.",
    checklist: [
      { id: "s03-1", text: "Three days of food you can eat if the stove is off" },
      { id: "s03-2", text: "Manual can opener tested", productId: "EF-18" },
      { id: "s03-3", text: "Each food marked ready to eat, add hot water, heat and serve, or stovetop" },
      { id: "s03-4", text: "Appliance thermometer for the refrigerator and freezer", productId: "EF-19" },
      { id: "s03-5", text: "Allergy and medical diets accounted for" }
    ],
    blocks: [
      { type: "p", text: "Start with familiar foods that can be eaten without heat or refrigeration before opening. Choose single portions and easy-open packages when you can. Preparation labels used here: Ready to eat, Add hot water, Heat and serve, Stovetop cooking, or Check the label." },
      { type: "group", title: "Protein", lead: "Ready-to-eat protein first.", productIds: ["EF-01", "EF-02", "EF-04", "EF-09", "EF-12"], items: [
        { id: "s03-pro-1", text: "Shelf-stable meats for later sandwiches — ready to eat only if the label says shelf-stable before opening." }
      ] },
      { type: "group", title: "Breakfast", productIds: ["EF-13", "EF-08", "EF-08P"], items: [
        { id: "s03-br-1", text: "Dry cereal — ready to eat with shelf-stable milk if you have it." }
      ] },
      { type: "group", title: "Ready meals", productIds: ["EF-03", "EF-03S", "EF-17", "EF-15"], items: [
        { id: "s03-meal-1", text: "Instant noodle or soup cups — prep varies (add hot water or stovetop). Follow the package. No open flame in a dorm." }
      ] },
      { type: "group", title: "Produce", productIds: ["EF-06", "EF-07"], items: [
        { id: "s03-pr-1", text: "Fresh fruit before a predicted storm — ready to eat. Use it first. It will not keep like cans." }
      ] },
      { type: "group", title: "Milk alternatives", lead: "Shelf-stable dairy milk and plant milk are separate records.", productIds: ["EF-08", "EF-08P"] },
      { type: "group", title: "Supplements", lead: "Nutrition shakes and electrolyte packets. Not a medical nutrition plan.", productIds: ["EF-09", "VH-ELEC"] },
      { type: "group", title: "Pantry staples", productIds: ["EF-14", "EF-15", "EF-18"] },
      { type: "group", title: "Beverages", productIds: ["EF-16"], items: [
        { id: "s03-bev-1", text: "Cocoa and powdered cider — add hot water, only with safe water and a safe way to heat it." }
      ] },
      { type: "group", title: "Snacks", productIds: ["EF-05", "EF-10", "EF-11", "EF-12"], items: [
        { id: "s03-sn-1", text: "Sweets and salty snacks you already like, ready to eat: milk or dark chocolate, candy, cookies, mints, shelf-stable gelatin or pudding cups, chips, pretzels, popcorn, savory crackers, snack mixes. No individual prices in the pack." }
      ] },
      { type: "group", title: "Seasonings", lead: "Common household items. No individual prices or retailer cards.", items: [
        { id: "s03-se-1", text: "Sugar or other sweetener — ready to use." },
        { id: "s03-se-2", text: "Honey — ready to use." },
        { id: "s03-se-3", text: "Spices you already cook with." },
        { id: "s03-se-4", text: "Bouillon — add hot water. Needs safe water." },
        { id: "s03-se-5", text: "Condiment packets — ready to use." },
        { id: "s03-se-6", text: "Instant flavored coffee, powdered creamer, tea, and cocoa — add hot water." }
      ] },
      { type: "group", title: "No-cook sandwich supplies", productIds: ["EF-04", "EF-02", "EF-05"], items: [
        { id: "s03-sw-1", text: "Bread — ready to eat. Buy fresh before a storm and use it first." },
        { id: "s03-sw-2", text: "Tortillas — ready to eat if they are still good at room temperature per the package." },
        { id: "s03-sw-3", text: "Jam — ready to eat." },
        { id: "s03-sw-4", text: "Shelf-stable cheese — ready to eat only if the package says it is shelf-stable before opening." }
      ] },
      { type: "h", text: "Build a 7- or 14-day pantry" },
      { type: "p", text: "Example for one adult: plan three meals and snacks per day. This is a shopping framework, not a prescribed diet. Adjust for energy, medical, and dietary needs." },
      { type: "list", items: ["Breakfast portions — 7 days: 7 · 14 days: 14", "Lunch portions — 7 · 14", "Dinner portions — 7 · 14", "Fruit or vegetable sides — 14 · 28", "Snack portions — 14 · 28"] },
      { type: "h", text: "Example no-cook day" },
      { type: "p", text: "Breakfast: shelf-stable milk, cereal, and a fruit cup. Lunch: tuna pouch, crackers, and applesauce. Dinner: ready-to-eat beans, canned vegetables, and crackers. Snacks: nut butter, a nutrition shake, or bars. Adjust the amounts to the person eating." },
      { type: "h", text: "Food safety" },
      { type: "p", text: "Use easy-open single servings, familiar textures, and foods that match allergies or medical diets. Store food within easy reach. Rotate stock. Follow package dates. Discard leaking, bulging, or badly damaged cans. Refrigerate opened perishable food promptly, or throw leftovers out if you cannot keep them cold." },
      { type: "warn", text: "During an outage, an unopened refrigerator generally keeps food cold for about four hours. A full freezer is about 48 hours, and a half-full freezer about 24 hours. Discard refrigerated perishable food after 4 hours without power, or once it has been above 40°F for 2 hours or more. Never taste food to decide if it is safe. Use safe refrigerated food first. Source: USDA Food Safety and Inspection Service and FoodSafety.gov power-outage guidance. Follow local health instructions if they differ." },
      { type: "group", title: "Cold-storage thermometer", productIds: ["EF-19"] }
    ]
  });

  add({
    id: "sos04",
    nav: "SOS-04 Cooking",
    menu: "Modules",
    title: "SOS-04 · Emergency Cooking and Food Preparation",
    lede: "Carbon monoxide safety first. Cooking only. This page is not a room-heating guide.",
    purpose: "Heat water or food only with equipment that is actually allowed in your home. Ready-to-eat food remains the simplest backup.",
    buying: "Fuel-burning stoves, canned heat, lamp-style fuels, and the Vesta cooker have no retailer links until residential suitability and the approved fuel are verified. Electric options keep search links.",
    checklist: [
      { id: "s04-1", text: "Carbon monoxide alarm that works in an outage", productId: "LP-19" },
      { id: "s04-2", text: "Smoke alarm tested", productId: "LP-20" },
      { id: "s04-3", text: "Fire extinguisher location known — leave if the fire is not small", productId: "EC-EXT" },
      { id: "s04-4", text: "No-cook meals available", productId: "EF-03" },
      { id: "s04-5", text: "Manual can opener", productId: "EF-18" },
      { id: "s04-6", text: "Thermos, if you will heat water once", productId: "EC-THERMOS" },
      { id: "s04-7", text: "Safe drinking water", productId: "WS-01" },
      { id: "s04-8", text: "Disposable dining supplies, if you want to save wash water" },
      { id: "s04-9", text: "Cooler and appliance thermometer", productId: "EF-19" }
    ],
    blocks: [
      { type: "warn", text: "Use only equipment and fuel expressly approved for the residential indoor use you intend, and only where housing rules permit. Follow ventilation and clearance instructions. Alarms do not make outdoor-only equipment safe indoors. Never leave fuel burning unattended. If carbon monoxide rises, stop use if you can do that safely and move to fresh air. If an alarm sounds, evacuate and call 911 from outside. Never use outdoor-only combustion indoors, in a tent, or in a dorm. Room heating belongs on SOS-05, not here." },
      { type: "group", title: "1. Safety equipment first", open: true, productIds: ["LP-19", "EC-MON", "LP-21", "LP-20", "EC-EXT"] },
      { type: "group", title: "2. Canned heat and related equipment — links held", lead: "Sterno is a brand of canned heat. Gel and wick fuels are separate. These links stay off.", productIds: ["EC-STERNO", "EC-WICK", "EC-STAND", "EC-CHAF", "EC-RECHAF", "EC-FONDUE", "EC-THERMOS"] },
      { type: "group", title: "3. Portable stoves — links held", lead: "Butane, alcohol, and Vesta equipment stay unlinkable until the exact model and fuel are verified. The stove and the fuel are separate records.", productIds: ["EC-BUTANE", "EC-BUTFUEL", "EC-ALC", "EC-ALCFUEL", "EC-VESTA"] },
      { type: "group", title: "4. Electric and no-cook alternatives", productIds: ["EC-KETTLE", "EC-PLATE", "LP-15", "EF-18", "EF-03"] },
      { type: "p", text: "A manual can opener and, only if you already have a safe stovetop method, a compatible stovetop coffee percolator are mentioned in the pack. No price or link was supplied for a percolator, so it is not a finished product card. Check what you already own before you buy anything." },
      { type: "h", text: "5. Make the most of hot water" },
      { type: "p", text: "Instant coffee, tea, hot chocolate, powdered cider, instant oatmeal, grits, instant potatoes, bouillon, and instant soups. Follow the package. Some of these still need cooking beyond hot water. Use safe drinking water. See SOS-03 for preparation labels." },
      { type: "h", text: "6. Conserve water and protect food" },
      { type: "p", text: "Disposable dining supplies, with no individual prices: paper plates, bowls, cups suitable for hot or cold drinks, plastic utensils, napkins, paper towels, and heavy-duty garbage bags. Disposable aluminum pans reduce cleanup. Shop Dollar Tree, Walmart, or Amazon and check what is actually on the shelf." },
      { type: "p", text: "Keep a cooler, ice packs, and an appliance thermometer. An unopened refrigerator generally stays cold about four hours. A full freezer is about 48 hours, and a half-full freezer about 24 hours. Keep perishable food at or below 40°F. Never taste food to test it." },
      { type: "group", title: "Cooler supplies", productIds: ["EC-COOLER", "EC-ICE", "EF-19"] },
      { type: "tip", text: "See Safety First (SOS-17) before you purchase or use any fuel-burning product." }
    ]
  });

  add({
    id: "sos05",
    nav: "SOS-05 Warmth",
    menu: "Modules",
    title: "SOS-05 · Warmth & Shelter",
    lede: "Room warmth and body warmth only. Cooking fuel is on SOS-04. Safety rules are on SOS-17.",
    purpose: "Keep people warm in one accessible room. Do not try to heat the whole apartment. Do not use outdoor or fuel-burning heaters for this job.",
    buying: "Start with what you already own. Prices are planning estimates.",
    checklist: [
      { id: "s05-4", text: "Hat, dry socks, and loose layers", productId: "WM-HAT" },
      { id: "s05-1", text: "Choose one accessible room and keep the exit clear" },
      { id: "s05-2", text: "Layer bedding you already own, then add a bag or blanket only if you need it", productId: "WM-BLANKET" },
      { id: "s05-3", text: "Room thermometer with a large display", productId: "WM-THERM" },
      { id: "s05-5", text: "A backup heated place to go, plus a way to get there" },
      { id: "s05-6", text: "Smoke and carbon monoxide alarms working", productId: "LP-19" },
      { id: "s05-7", text: "No fuel-burning heater, oven, grill, or candle used as heat" }
    ],
    blocks: [
      { type: "p", text: "Concentrate on keeping people warm, not on heating every room. Close unused rooms. Gather bedding, water, lighting, medications, and a phone in the room you chose. See SOS-06 for draft control." },
      { type: "group", title: "1. Dress for warmth first", open: true, lead: "Start with thermal layers, warm socks, slippers, hats, gloves, scarves and outerwear. Dry, loose layers keep body heat in; change damp clothing promptly.", productIds: ["WM-BASE", "WM-SOCKS", "WM-HAT", "OW-GLOVE", "WM-HAND", "WM-TOE"] },
      { type: "h", text: "Start with what you already own" },
      { type: "p", text: "Gather blankets, quilts, dry cardboard only where it is suitable, storage containers, warm clothing, socks, hats, and a thermometer if you have one. Use a thermos you already own for a warm drink. Identify the warm room and a backup heated location. Keep a clear walking path and a headlamp within reach. Start with what you already own." },
      { type: "tip", text: "Build gradually. A $25 illustration from the pack: draft stopper about $8, warm socks about $7, reflective blanket about $5, thermometer about $5. A $50–$100 illustration adds a sleeping bag or more bedding, thermal curtains, or a covered hot water bottle if you actually need them. Buy the gap, not the whole list. Dollar Tree may carry basic hats, gloves, and reflective blankets in season. Check locally." },
      { type: "group", title: "2. Create a warm room", productIds: ["WM-THERM", "WM-DRAFT", "WM-CURTAIN"] },
      { type: "h", text: "3. Winterize the sleeping space" },
      { type: "p", text: "Insulate below. Layer above. Shelter around. Dress for warmth. Warm from within. A resting adult produces roughly 70–100 watts of metabolic heat. A small ventilated shelter may hold some of that heat, but the gain varies. It is not a substitute for a safe indoor temperature." },
      { type: "list", items: [
        "Insulate below — a dry wool blanket, fleece, or quilt under you, secured under the fitted sheet if you can. Optional dry, flat cardboard between mattress and foundation only if the manufacturer allows it. Under-bed storage may cut a draft, but the thermal benefit is uncertain. Keep ventilation, mattress support, and exits. Keep combustibles away from heaters.",
        "Layer above — quilts and blankets you own, plus a sleeping bag, wool or fleece, or a reflective blanket if you need them. Keep reflective material off the face and away from flames.",
        "Shelter around — a substantial double-wall cold-weather tent only after you verify it. Never seal vents. Never use a flame or heater inside any tent.",
        "Bed placement — preferred for many older adults when the shelter is made for a bed and you can get in and out at bed height by yourself. Check mattress fit, ceiling-fan clearance, assembly, and the path to the bathroom. Do not improvise an unstable camping tent on a bed.",
        "Floor placement — only if you can get up from the floor safely. Cold air and cold floors pull heat away. Use rugs, dry cardboard, foam, or an insulated pad under bedding. An ordinary air mattress alone may not insulate."
      ] },
      { type: "group", title: "Sleeping supplies", productIds: ["WM-BAG", "WM-BLANKET", "WM-MYLAR", "WM-TENT", "WM-BED", "WM-PAD"] },
      { type: "group", title: "4. Localized warmth", productIds: ["WM-BOTTLE", "WM-HCLOTH", "WM-HBLANK"] },
      { type: "h", text: "5. Warm from within" },
      { type: "p", text: "Warm drinks and a normal meal give modest, temporary comfort and energy for the heat your body already makes. Sip warm tea, coffee, cocoa, broth, or cider. Eat soup, oatmeal, or grits if you can prepare them safely. Stay hydrated. Do not use alcohol as a warming strategy. A warm drink cannot fix an unsafe room temperature. See SOS-04 before you heat water." },
      { type: "group", title: "Thermos", productIds: ["EC-THERMOS"] },
      { type: "group", title: "6. Electric heating and power", lead: "Fuel-burning heaters are not listed as products. Do not buy one from this guide.", productIds: ["LP-15", "WM-EHEAT"] },
      { type: "warn", text: "Fuel-burning heaters: no product and no purchase link until an indoor-use listing, the instructions, the building rules, and the ventilation requirements are verified for that exact heater. Never use outdoor heaters, grills, ovens, candles, or improvised flame heaters to warm a room. Never run combustion equipment while you sleep or inside a tent. See Safety First (SOS-17)." },
      { type: "group", title: "7. Alarms and the decision to leave", productIds: ["LP-20", "LP-19"] },
      { type: "p", text: "Plan a heated destination, transportation, pet arrangements, and check-ins. Older adults and people with medical conditions may become dangerously cold sooner. Seek warmth early. Confusion, slurred speech, or unusual drowsiness can be hypothermia: call 911." },
      { type: "h", text: "Senior and mobility notes" },
      { type: "p", text: "Prefer bed-height sleeping, easy zippers, lightweight bedding, storage you can reach, and a large-display thermometer. Avoid trip hazards, heavy lifting, a hard tent setup, and hot items on fragile skin. Arrange a check-in and help moving before the apartment is unsafe." },
      { type: "h", text: "Babies and children" },
      { type: "p", text: "Babies lose heat quickly. Watch the room thermometer and how your child is doing, and go to a heated place while travel is safe. The sleeping bags, emergency blankets, bed tents and heated items on this page are for older children and adults, not for babies under one." },
      { type: "p", text: "For every sleep, place a baby on their back in their own crib, bassinet or portable play yard with a firm, flat mattress and only a fitted sheet. A properly fitted, unweighted sleep sack can add warmth. Keep the sleep space free of soft objects and loose bedding." },
      { type: "xref", items: [["babies", "Babies & Kids"]] },
    ]
  });

  add({
    id: "sos06",
    nav: "SOS-06 Weatherproofing",
    menu: "Modules",
    title: "SOS-06 · Weatherproofing",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "Keep the warmth or coolness you already have, with removable, renter-friendly steps. Start with the room you use most.",
    buying: "Illustrative US estimates, not verified offers. Outdoor winter access supplies from the supplement are included here and repeated on SOS-07, SOS-09, SOS-12, and SOS-16.",
    checklist: [
      { id: "s06-1", text: "Treat the room you actually use before you buy for every window" },
      { id: "s06-2", text: "Escape windows, vents, and sprinklers stay usable", productId: "WP-FILM" },
      { id: "s06-3", text: "Smoke and carbon monoxide alarms still work", productId: "LP-19" },
      { id: "s06-4", text: "Locate ice cleats, boots, and gloves", productId: "OW-CLEAT" },
      { id: "s06-5", text: "Shovel, approved ice melt, and traction sand only for small areas you are allowed to treat", productId: "OW-SHOVEL" },
      { id: "s06-6", text: "Windshield cover or a safely secured tarp, plus scraper and de-icer, before a storm", productId: "OW-COVER" },
      { id: "s06-7", text: "Read management notices. Arrange help if you cannot reach the vehicle safely" }
    ],
    blocks: [
      { type: "h", text: "Start with what you already own" },
      { type: "p", text: "Use curtains, rugs, rolled towels at draft gaps that are not exits, and spare blankets as removable curtains. A $25 illustration: about $10 of weatherstripping, an $8 draft stopper, and a $5 shower liner or clips, about $23 before tax. Buy only what solves a real draft. Start with what you already own." },
      { type: "group", title: "1. Windows", productIds: ["WM-CURTAIN", "WP-FILM", "WP-STRIP", "WP-WCOVER"] },
      { type: "group", title: "2. Doors", productIds: ["WM-DRAFT", "WP-SWEEP", "WP-DCURT"] },
      { type: "group", title: "3. Cold closets and exterior walls", productIds: ["WP-CLOSET", "WP-PANEL"] },
      { type: "p", text: "Report persistent cold spots, leaks, condensation, or mold to management. Do not install salvaged packaging foam or exposed combustible insulation on walls." },
      { type: "group", title: "4. Floors", productIds: ["WP-RUG", "WP-RPAD", "WP-FOAM"] },
      { type: "group", title: "5. Temporary draft barriers", productIds: ["WP-SHOWER", "WP-CLOTH", "WP-ROD", "WP-CLIP"] },
      { type: "p", text: "Dollar Tree may carry shower liners, tablecloths, and clips. Check the local store." },
      { type: "group", title: "6. Summer weatherproofing", productIds: ["WP-BLACK", "WP-SHADE", "WP-SFILM"] },
      { type: "group", title: "Multipurpose supplies", lead: "Cord, tape, clamps, and hooks. Different jobs, separate records. Follow load limits and housing rules.", productIds: ["WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK"] },
      { type: "warn", text: "Never seal required ventilation, combustion-air openings, or escape routes. Avoid loose rugs, cords, and climbing on furniture. Ask for help with high windows. Weatherproofing cannot make an unsafe temperature safe. Relocate when you need heat or cooling. See SOS-05 and SOS-17." },
      { type: "h", text: "Outdoor winter access" },
      { type: "p", text: "Apartment and condominium residents may depend on property management for snow and ice removal. During a severe storm, crews may not clear sidewalks, stairs, parking lots, and drive lanes quickly. A few personal supplies can make your own access safer. They do not make you responsible for common areas." },
      { type: "p", text: "Avoid unnecessary trips on ice. Remove ice cleats before indoor floors. Follow ice-melt directions and keep melt away from pets. Avoid strenuous shoveling if it is unsafe for you. Report hazardous common areas to management. Do not try to clear drive lanes or work near moving vehicles." },
      { type: "group", title: "Sidewalks, entrances, and a small personal area", productIds: ["OW-CLEAT", "OW-SHOVEL", "OW-MELT", "OW-SPREAD", "OW-SAND", "OW-GLOVE", "OW-BOOT"] },
      { type: "group", title: "Vehicle glass before the storm", lead: "Also used on the vehicle page.", productIds: ["OW-COVER", "OW-TARP", "OW-DEICE", "OW-LOCK", "OW-SCRAPE"] },
      { type: "tip", text: "The $3 tarp: a small clean waterproof tarp may cover a windshield if the doors still close and latch on the thin edges only, grommets stay off the paint, and you remove it completely before driving. Skip it in high wind. It may not cover mirrors. Never pour hot water on frozen glass. A cover does not make icy roads safe. Keep lock de-icer in the home, not locked in the car." }
    ]
  });

  add({
    id: "sos07",
    nav: "SOS-07 Weather",
    menu: "Modules",
    title: "SOS-07 · Weather-Specific Emergencies",
    lede: "Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.",
    purpose: "What to do for ice, snow, heat, hurricanes, tornadoes, flooding, and severe thunderstorms in an apartment, condo, dorm, or smaller home.",
    buying: "Follow local emergency instructions first. A watch means prepare. A warning means take protective action promptly. Outdoor winter supplies are repeated in the ice and snow sections.",
    checklist: [
      { id: "s07-1", text: "Emergency alerts on, and the local forecast checked" },
      { id: "s07-2", text: "Shelter and evacuation destination identified" },
      { id: "s07-3", text: "Phones, power banks, and lights charged or located", productId: "LP-07" },
      { id: "s07-4", text: "Drinking-water containers filled while the tap is safe", productId: "WS-01" },
      { id: "s07-5", text: "Ready-to-eat food and medications gathered" },
      { id: "s07-6", text: "Pets, rides, and check-ins arranged" },
      { id: "s07-7", text: "If an evacuation order comes, leave. Do not stay to finish this list." }
    ],
    blocks: [
      { type: "p", text: "Enable emergency alerts and check the local forecast. Identify your shelter and where you would evacuate. Charge phones, power banks, and rechargeable lights. Locate battery lights and a radio. Fill clean food-grade water containers before service stops. Gather ready-to-eat food and medications. Check on pets. Arrange help, transportation, and check-ins for anyone who needs them. Follow evacuation orders promptly." },
      { type: "h", text: "1. Ice storms" },
      { type: "p", text: "Before: prepare for a long outage. Charge devices, store water and food, and arrange a heated backup location. Set out ice cleats, boots, and gloves. Use a small shovel, approved ice melt, or traction sand only on areas you are allowed to treat. Do not clear drive lanes. During: avoid travel and downed lines. Layer clothing and bedding. Never use outdoor cooking equipment indoors. Leave before the indoor cold is dangerous. After: avoid falling ice and damaged trees. Report downed lines and uncleared common areas. Check food temperatures. Related sections: SOS-01, SOS-02, SOS-03, SOS-05, SOS-06, SOS-17." },
      { type: "group", title: "Ice access supplies", productIds: ["OW-CLEAT", "OW-BOOT", "OW-GLOVE", "OW-MELT", "OW-SAND", "OW-SCRAPE", "OW-TARP"] },
      { type: "h", text: "2. Snowstorms" },
      { type: "p", text: "Before: refill medications, gather supplies, and plan for blocked entrances or delayed help. During: stay inside when that is safe, and keep exits usable. Avoid strenuous snow removal if it is medically unwise. After: check building access and icy walks. Follow management instructions. Related sections: SOS-05, SOS-06, SOS-09, SOS-12." },
      { type: "p", text: "Management may not clear common areas quickly. Report hazards. Do not take responsibility for drive lanes. Arrange a ride or an escort if you cannot reach your vehicle safely." },
      { type: "h", text: "3. Extreme heat" },
      { type: "p", text: "Before: identify an air-conditioned place and a way to get there. Prepare water, light clothing, and a thermometer. During: drink water unless a clinician has restricted fluids. Cool showers or damp cloths help. Fans alone are not enough in dangerous heat. Move to air conditioning early. Confusion or collapse may be heat stroke: call 911 and begin cooling. After: check on neighbors and pets, refill water, and review the cooling plan. Related sections: SOS-02, SOS-09, SOS-10, SOS-13." },
      { type: "group", title: "Heat supplies named in this guide", productIds: ["WS-01", "VH-ELEC", "WM-THERM", "SF-FAN", "VH-CTOWEL", "WP-BLACK"] },
      { type: "h", text: "4. Hurricanes" },
      { type: "p", text: "Before: know your evacuation zone, route, and destination. Secure balcony items if you can do that safely. Gather documents and medications. During: follow evacuation orders. If you are sheltering, stay away from windows, use a safe interior area, and heed flood warnings. After: return only when officials say it is safe. Avoid damaged buildings, floodwater, and downed lines. Related sections: SOS-01, SOS-02, SOS-11, SOS-13, SOS-14." },
      { type: "h", text: "5. Tornadoes" },
      { type: "p", text: "Before: identify a basement or the lowest accessible interior room away from windows. Coordinate an accessible shelter with management. During: when warned, shelter immediately. Protect your head and neck with your arms, a pillow, or a helmet if you have one. Do not use elevators during an outage. After: watch for debris, gas odors, and damaged wiring. Leave an unsafe building and call emergency services when you need them. Related sections: SOS-09, SOS-11, SOS-14." },
      { type: "h", text: "6. Flooding" },
      { type: "p", text: "Before: know the flood risk and the route to higher ground. Move essential items higher if you have time. During: move to higher ground when told. Never walk or drive through floodwater. Do not enter a flooded basement or touch wet electrical equipment. After: return only when cleared. Discard contaminated food and follow water advisories. Report damage to management. Related sections: SOS-02, SOS-10, SOS-14." },
      { type: "h", text: "7. Severe thunderstorms" },
      { type: "p", text: "Before: secure loose balcony items before the wind arrives. Charge devices and identify interior shelter. During: go inside a substantial building. Stay away from windows, plumbing, and corded electrical equipment during lightning. Wait at least 30 minutes after the last thunder before you go outside. After: avoid downed lines and damaged trees. Report hazards and check outage supplies. Related sections: SOS-01, SOS-11, SOS-17." }
    ]
  });

  add({
    id: "sos08",
    nav: "SOS-08 Sanitation",
    menu: "Modules",
    title: "SOS-08 · Sanitation and Hygiene",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "Stay clean and contain waste with dignity when water or sewer service stops. Adapt the home you have. Do not turn it into a campsite.",
    buying: "Use supplies you already own first. Prices are planning estimates. A $25 illustration is an example list, not a complete system and not a calculator.",
    checklist: [
      { id: "s08-1", text: "Know what you will do if you cannot flush", productId: "SH-LINER" },
      { id: "s08-2", text: "Bags, a lid, gloves, and an absorbent that fits that plan", productId: "SH-BAG" },
      { id: "s08-3", text: "Soap and a way to wash hands for 20 seconds", productId: "SH-SPRAY" },
      { id: "s08-4", text: "Sanitizer with at least 60% alcohol as a backup only", productId: "SH-SANI" },
      { id: "s08-5", text: "Waste kept away from food, children, and pets" },
      { id: "s08-6", text: "Local disposal rules checked before you put waste out" }
    ],
    blocks: [
      { type: "group", title: "1. Emergency toilet options", open: true, lead: "If flushing is prohibited or the sewer has failed, do not flush. If sewage is backing up, stop and follow public-health instructions.", productIds: ["SH-LINER", "SH-COMMODE", "SH-BUCKET", "SH-SEAT"] },
      { type: "tip", text: "Two bathrooms, two purposes: if local guidance allows it, use one lined toilet for urine and another for solid waste. Label both. A commode or bucket can be the second toilet in a one-bathroom home. Separation can reduce how fast bags soak through. It does not disinfect waste." },
      { type: "group", title: "2. Waste containment and absorbents", lead: "Each absorbent is its own record because dust, scent, and suitability differ.", productIds: ["SH-BAG", "SH-LITTER", "SH-PELLET", "SH-SAW", "SH-PINE", "SH-POWDER", "SH-CLINER"] },
      { type: "p", text: "Do not let liners get heavy. Wear gloves, seal without squeezing, and use a second bag if needed. Store bags in a dedicated covered container away from food, children, and pets. Do not assume normal trash pickup will take this waste." },
      { type: "group", title: "3. Personal hygiene", productIds: ["SH-HWIPE", "SH-BWIPE", "SH-SANI", "SH-DRYSH", "SH-MENST"] },
      { type: "list", title: "Babies and children", items: ["Diapers or pull-ups, wipes, diaper cream, soap and disposal bags", "Spare outfits in current sizes"] },
      { type: "list", title: "Household hygiene to gather, without individual cards", items: ["Soap", "Toilet paper", "Toothbrush and toothpaste (cards are on SOS-10)", "Clean towels", "Deodorant", "Paper towels"] },
      { type: "p", text: "Wash hands with soap and safe water after the toilet and before food. Scrub all surfaces for at least 20 seconds, rinse, and dry with a clean towel. If you cannot wash, sanitizer with at least 60% alcohol is interim, especially until you can wash visibly soiled hands. Alcohol-based hand wipes with at least 60% alcohol are also interim. Never use surface wipes on skin. Do not flush wipes." },
      { type: "h", text: "Two-bottle handwashing station" },
      { type: "p", text: "Label one continuous-spray bottle SOAP and the other RINSE. Put safe water and a small amount of mild liquid soap in the first, if the bottle can handle it. Put safe water only in the second. Mix diluted soap fresh. Do not store it. Wet, soap, scrub 20 seconds, rinse, and dry. If misting cannot remove dirt and soap, use a small dispenser with a spigot. Use the sink you have. If the sewer is down, catch the wastewater and follow local disposal rules." },
      { type: "group", title: "Handwashing bottles", productIds: ["SH-SPRAY"] },
      { type: "p", text: "Sanitizing is not washing. Sanitizer does not remove dirt or grease. Washing is preferred after the toilet, after waste handling, and before food. Sanitizer after a good wash is generally unnecessary. If you cannot wash, sanitizer is a stopgap, not proof that dirty hands are clean." },
      { type: "group", title: "4. Senior personal care", productIds: ["SH-IPAD", "SH-IUND", "SH-GWIPE", "SH-BARRIER", "SH-CLINER"] },
      { type: "p", text: "Keep a headlamp nearby, keep the path clear, and arrange caregiver help if you need it. See Seniors (SOS-09)." },
      { type: "group", title: "5. Cleaning and disinfection", productIds: ["SH-GLOVE", "SH-SWIPE", "SH-DISINF", "SH-BIN"] },
      { type: "warn", text: "Never mix cleaning chemicals. Keep them away from food and drinking water. If sewage backs up, avoid contact, notify management, and follow public-health instructions." },
      { type: "h", text: "A $25 illustration" },
      { type: "p", text: "Example, not a cart total and not a calculator: heavy-duty bags about $6, absorbent about $5, gloves about $3, soap about $2, toilet paper about $3, antibacterial hand wipes about $3, sanitizer about $3. About $25 before tax. Reuse a lidded container you already have. Dollar Tree may carry basic hygiene items. Check local prices. This is a starter, not a complete sanitation system." }
    ]
  });

  add({
    id: "seniors",
    nav: "Living Independently 55+",
    menu: "Who it's for",
    title: "SOS-09 · Living Independently 55+",
    lede: "Senior and mobility preparedness. Prepare for independence. Plan for assistance.",
    purpose: "Build around your abilities, not a generic checklist. Keep daily routines possible in an outage, and arrange help before you need it.",
    buying: "Start with what you already own: mobility aids, glasses, medications, chargers, flashlights, and printed contacts. A sample addition in the pack is a motion light about $8, batteries about $5, a jar opener about $7, and a whistle about $5, before tax.",
    checklist: [
      { id: "s09-1", text: "Usual cane, walker, or rollator within reach, with spare tips if they fit", productId: "SN-TIP" },
      { id: "s09-2", text: "Clear path to the bathroom and the exit. Nonslip footwear on.", productId: "SN-SHOE" },
      { id: "s09-3", text: "Medication list, pharmacy, and clinician numbers written large" },
      { id: "s09-4", text: "Ask the pharmacist about an emergency supply and about medicines that need cold storage" },
      { id: "s09-5", text: "Powered medical equipment has a supplier-approved backup plan, not an improvised one" },
      { id: "s09-6", text: "Printed contacts in large type, plus a check-in person", productId: "CM-WHISTLE" },
      { id: "s09-7", text: "Accessible transportation and a heated or cooled destination chosen" },
      { id: "s09-8", text: "Ice plan: cleats off indoors, no strenuous shoveling, help arranged", productId: "OW-CLEAT" },
      { id: "s09-9", text: "Room thermometer you can read easily, and a refrigerator thermometer", productId: "WM-THERM" }
    ],
    blocks: [
      { type: "h", text: "Mobility and fall prevention" },
      { type: "p", text: "Keep your usual walking aid within reach. Check tips, brakes, and wheels. For a powered mobility device, arrange manufacturer-approved charging and a backup way to move. Do not change walking aids without a fitting. Clear routes. Secure cords and rugs. Keep glasses and the walking aid beside the bed. Avoid sleeping on the floor if getting up is difficult." },
      { type: "group", title: "Mobility supplies", open: true, productIds: ["SN-TIP", "SN-REACH", "SN-SHOE", "LP-01", "LP-11", "LP-03"] },
      { type: "h", text: "Hands, food, and the bathroom" },
      { type: "p", text: "Test packaging before an outage. Keep a manual backup for any electric opener. Use smaller water bottles or gallon jugs instead of lifting a full five-gallon container (about 42 pounds). Keep supplies between waist and shoulder height when you can. Ask for help moving heavy items. Do not improvise grab bars. See SOS-08 for waste and hygiene." },
      { type: "group", title: "Opening food and reaching the toilet", productIds: ["EF-18", "SN-JAR", "SH-COMMODE", "SN-RAISE", "SN-FRAME", "WS-01", "WS-02"] },
      { type: "h", text: "Health, communication, and evacuation" },
      { type: "p", text: "Keep a current medication list, a refill plan, pharmacy and clinician contacts, spare glasses, and hearing-aid batteries. For CPAP, oxygen, or other powered equipment, confirm approved backup power, runtime, and an alternate powered location with the supplier. Do not change a prescribed treatment on your own. Oxygen stays away from flames and ignition sources." },
      { type: "p", text: "Keep a charged phone, a power bank, a whistle, printed contacts, and a medical alert device if that is appropriate for you. Confirm the alert works in an outage. Agree on a check-in and on what happens if you do not answer." },
      { type: "p", text: "Ask management about evacuation and accessible exits. Do not rely on elevators in a fire. Plan for the walking aid, medications, pets, and essential equipment. Call emergency services if you need immediate help." },
      { type: "group", title: "Communication and medical backups", productIds: ["LP-07", "CM-WHISTLE", "CM-ALARM", "SN-ALERT", "MD-KIT", "MD-PILL"] },
      { type: "h", text: "Paper contacts that work offline" },
      { type: "p", text: "Do not depend on the internet or a charged phone. Keep a large-print paper copy in an agreed place, a copy in the kit, and a wallet card. Include family, trusted friends, neighbors, caregivers, doctors, pharmacy, medical-equipment suppliers, apartment management, emergency maintenance, utilities, local non-emergency police and fire, accessible transportation, and the veterinarian. In the United States, 911 is for immediate emergencies." },
      { type: "p", text: "Also save numbers in the phone’s contacts, a screenshot or PDF stored on the device itself rather than only in the cloud, and lock-screen emergency information if you want it. Lock-screen details may be visible to anyone holding the phone. Test in airplane mode with Wi-Fi off, then turn connections back on. Offline storage does not mean a call will go through." },
      { type: "tip", text: "Use the free Contacts and Medical form pages in this app. They stay on this device." },
      { type: "h", text: "Staying warm at home in winter" },
      { type: "p", text: "Aim to keep your room at least 68–70°F. If the heat fails and the room is cooling, arrange a ride to a heated place early. Even 60–65°F indoors can put older adults at risk of hypothermia. Leave sooner if you feel cold, need help getting out or expect icy roads. If you cannot travel safely, call for help." },
      { type: "warn", text: "Call 911 for suspected hypothermia, including new confusion, slurred speech, unusual drowsiness or loss of coordination. Do not wait for a specific temperature." },
      { type: "links", items: [{ label: "Indoor temperatures and older adults (National Institutes of Health)", url: "https://wellnessatnih.ors.od.nih.gov/news/Pages/Hypothermia-Staying-Safe-in-Cold-Weather.aspx" }, { label: "Recognizing hypothermia (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/recognizing-hypothermia.html" }] },
      { type: "h", text: "Outdoor winter and accessibility" },
      { type: "p", text: "Ice cleats come off before indoor floors. Choose slip-resistant boots. Skip shoveling that is unsafe for you. Report icy common areas. Ask for an escort to the vehicle rather than crossing an uncleared lot alone. See SOS-06 and SOS-12." },
      { type: "group", title: "Winter access", productIds: ["OW-CLEAT", "OW-BOOT", "OW-GLOVE", "OW-SHOVEL", "WM-THERM"] },
      { type: "h", text: "Short senior kit list (also on SOS-16)" },
      { type: "list", items: [
        "Water in jugs you can lift, and easy-open ready-to-eat food",
        "Headlamp, motion lights, batteries, power bank, and radio",
        "Ergonomic can and jar openers, lightweight cookware",
        "Warm bedding, thermal clothing, and a plan for unsafe temperatures",
        "Mobility aids, nonslip footwear, and clear paths",
        "Commode or another accessible toilet option, liners, hygiene, and incontinence supplies",
        "Medications, medical-equipment backup, glasses, and hearing supplies",
        "Printed medical and contact information, a personal alarm, and an assistance plan"
      ] }
    ]
  });

  add({
    id: "sos10",
    nav: "SOS-10 Medical",
    menu: "Modules",
    title: "SOS-10 · Medical and First Aid",
    lede: "Maintain everyday healthcare when normal services are interrupted.",
    purpose: "Stock what you already use, keep a written record, and know when to call 911. This page does not replace a clinician or a pharmacist.",
    buying: "Shop your own medicine cabinet first. Check dates and batteries. Example $25 piece list, not a calculator and not a complete kit: bandages about $5, gauze about $5, tape about $3, gloves about $5, saline about $4, scissors about $3, before tax.",
    checklist: [
      { id: "s10-1", text: "Basic first aid supplies located and in date", productId: "MD-KIT" },
      { id: "s10-2", text: "Medication list current. Pharmacist asked about refills and storage." },
      { id: "s10-3", text: "Refrigerated medicines have a cold plan", productId: "MD-CARRIER" },
      { id: "s10-4", text: "Offline medical form filled and printed" },
      { id: "s10-5", text: "Backup pharmacy, ride, and caregiver named" },
      { id: "s10-6", text: "911 for trouble breathing, stroke signs, chest pain, or bleeding you cannot stop" }
    ],
    blocks: [
      { type: "group", title: "1. Basic first aid", open: true, productIds: ["MD-KIT"] },
      { type: "list", title: "Babies and children", items: ["A medical thermometer, each child’s medicines and a dosing syringe", "Written allergies and medicine instructions for each child, with a copy for each regular caregiver"] },
      { type: "h", text: "2. Everyday medications" },
      { type: "p", text: "Keep a current list. Ask the pharmacist about an emergency supply, refill timing, and insurance limits. Rotate stock. Keep labeled containers. Do not skip, ration, share, or change doses on your own." },
      { type: "group", title: "Organizer", productIds: ["MD-PILL"] },
      { type: "h", text: "3. Over-the-counter medicines" },
      { type: "p", text: "Consider familiar pain relievers, allergy medicines, digestive aids, and oral rehydration supplies only if they fit your health. Ask a pharmacist about interactions, allergies, and duplicate ingredients. Follow labels. A planning budget in the pack is about $5–$15 per item. Do not buy medicines you do not need. This guide does not name brands and does not offer purchase links for drugs." },
      { type: "group", title: "4. Refrigerated medications", productIds: ["MD-CARRIER", "MD-THERM"] },
      { type: "group", title: "5. Monitoring devices", lead: "Only devices your clinician already recommends. Split because each one answers a different question.", productIds: ["MD-THERM", "MD-BP", "MD-GLU", "MD-OX"] },
      { type: "h", text: "6. Essential equipment" },
      { type: "p", text: "Plan backup power for CPAP, powered mobility devices, and other prescribed equipment with the supplier. Confirm voltage, wattage, runtime, and compatibility. Keep hearing-aid batteries, glasses, and spare supplies where you can reach them. Oxygen users need the supplier’s backup plan. Keep oxygen away from flames. Do not improvise power connections. Move to a powered location before backup power runs out." },
      { type: "h", text: "7. Written medical information" },
      { type: "p", text: "Large print: medications, doses, allergies, conditions, device settings as your clinician directed, doctors, pharmacy, emergency contacts, and insurance. Paper copy, wallet card, and a protected copy on the phone. Test airplane mode. Share only with people you trust. The form in this app is stored on this device only." },
      { type: "h", text: "8. Assistance" },
      { type: "p", text: "Name a backup pharmacy, transportation, a caregiver, and a heated or cooled destination. Ask what local emergency programs can and cannot do. Call 911 for emergencies. Do not wait for the power to return." },
      { type: "group", title: "9. Topical supplies", lead: "Alcohol and peroxide are not for routine open-wound cleaning in this guide.", productIds: ["MD-ALC", "MD-PEROX", "MD-SALINE", "MD-HCORT", "MD-CALAM", "MD-ABOINT", "MD-PETRO", "MD-AWIPE", "MD-ALOE", "MD-FUNGAL"] },
      { type: "group", title: "10. Vision and eye care", productIds: ["MD-CLSOL", "MD-CLCASE", "MD-CLENS", "MD-DROPS", "MD-EYEWASH", "MD-RXGLASS", "MD-READ", "MD-REPAIR", "MD-CLOTH"] },
      { type: "group", title: "11. Dental and denture care", productIds: ["MD-DENTADH", "MD-DTAB", "MD-DCUP", "MD-DBRUSH", "MD-TBRUSH", "MD-TPASTE", "MD-FLOSS", "MD-MOUTH", "MD-DREPAIR", "MD-WAX", "MD-DRYMOUTH"] },
      { type: "p", text: "The pack points non-medication searches at denture-care supplies and contact-lens solution as examples. Cards above use their own proposed searches. Prices and links are unverified. See SOS-08 for handwashing. Prefer glasses when hygiene is limited." }
    ]
  });

  add({
    id: "sos11",
    nav: "SOS-11 Communication",
    menu: "Modules",
    title: "SOS-11 · Communication and Home Safety",
    lede: "Stay informed. Stay connected. Stay secure.",
    purpose: "More than one way to get warnings, reach people, and leave if an alarm sounds.",
    buying: "A $25 illustration, not a calculator: battery AM/FM radio about $12, spare batteries about $5, whistle about $3, charging cable about $5. A basic radio is not necessarily a NOAA alert radio. Check what you own first.",
    checklist: [
      { id: "s11-1", text: "A radio you have tested at home", productId: "CM-AMFM" },
      { id: "s11-2", text: "Phone power bank and cable", productId: "LP-07" },
      { id: "s11-3", text: "Whistle or personal alarm by the bed", productId: "CM-WHISTLE" },
      { id: "s11-4", text: "Printed contact list", },
      { id: "s11-5", text: "Smoke alarm, carbon monoxide alarm, and extinguisher plan", productId: "LP-20" },
      { id: "s11-6", text: "Check-in person and a missed-check-in plan" },
      { id: "s11-7", text: "Exits unlocked from the inside. No barricade." }
    ],
    blocks: [
      { type: "group", title: "1. Emergency information", open: true, productIds: ["CM-NOAA", "CM-AMFM"] },
      { type: "p", text: "Enable local emergency alerts. Do not rely on a single source. Fully charge a crank or solar radio before a storm. Crank and solar power are supplements." },
      { type: "group", title: "2. Phone and offline access", productIds: ["LP-07", "CM-SOLARP", "LP-08", "LP-14", "LP-16"] },
      { type: "p", text: "Texts may go through when calls are congested. Download maps and contacts. Test airplane mode. Low-power mode helps. Separate solar panels are on SOS-01. Vehicle charging is on SOS-12. A small solar panel on a power bank is slow." },
      { type: "h", text: "3. Contact information" },
      { type: "p", text: "Large-print lists, a wallet card, and an offline phone copy. Include family, neighbors, pharmacy, doctors, building management, utilities, and local help. Use the free Contacts and Medical Form pages in this app. Put on the lock screen only what you are willing for a stranger to see." },
      { type: "group", title: "4. Signaling", productIds: ["CM-WHISTLE", "LP-01", "LP-03", "CM-ALARM"] },
      { type: "p", text: "Medical alert devices may need cellular service, a charge, or a subscription. Verify that with the provider. A whistle does not guarantee rescue." },
      { type: "group", title: "5. Home security", productIds: ["CM-DOOR", "LP-11", "LP-03"] },
      { type: "p", text: "Renter-friendly installs only. Keep exits usable. Confirm the identity of anyone who says they are there for utilities or repairs before you let them in." },
      { type: "group", title: "6. Household safety", lead: "Smoke alarms, carbon monoxide alarms, and extinguishers are separate records.", productIds: ["LP-20", "LP-19", "EC-EXT"] },
      { type: "warn", text: "If a fire or carbon monoxide alarm sounds, evacuate and call 911 from safety. Do not delay escape to fight a fire. See SOS-17." },
      { type: "h", text: "7. Backup communication plan" },
      { type: "p", text: "Agree on a check-in schedule, an out-of-area contact, a nearby neighbor, and a meeting place. Decide what a missed check-in means. If someone needs urgent help, call 911 when you can. If service fails, seek help through the neighbor or the meeting place you chose. Ask management about outage procedures and accessible evacuation. Do not assume an elevator will run." }
    ]
  });

  add({
    id: "sos12",
    nav: "Vehicle · SOS-12",
    menu: "Who it's for",
    title: "SOS-12 · Vehicle Preparedness",
    lede: "Prepare for 24 hours, even when you only planned a 20-minute trip.",
    purpose: "Supplies that live in the vehicle through the season, not only when a storm is already in the forecast.",
    buying: "A $25 illustration, not a calculator: reflective vest about $5, flashlight about $5, batteries about $5, whistle about $2, water about $3, wipes about $3, snacks about $2. Add blankets and clothing you already own. Dollar Tree may have wipes, tissues, bags, and basic supplies. Check locally.",
    checklist: [
      { id: "s12-1", text: "Reflective vest and a plan to stay out of traffic", productId: "VH-VEST" },
      { id: "s12-2", text: "Light, batteries, power bank, and whistle", productId: "LP-03" },
      { id: "s12-3", text: "Water and snacks that can handle heat and cold in a car", productId: "WS-02" },
      { id: "s12-4", text: "Blanket or sleeping bag, and a clear plan not to use flames", productId: "WM-BLANKET" },
      { id: "s12-5", text: "Winter: ice cleats, windshield cover or tarp, scraper, de-icer, and lock de-icer kept at home", productId: "OW-SCRAPE" },
      { id: "s12-6", text: "Someone knows your route and when you should arrive" },
      { id: "s12-7", text: "Seasonal clothing bag checked" }
    ],
    blocks: [
      { type: "warn", text: "In January 2022, a winter storm and a crash stranded hundreds of motorists overnight on I-95 near Fredericksburg, Virginia, some for 20 hours or more (news reports, January 4, 2022). A short routine drive can still become a long wait. Keep seasonal supplies in the vehicle before the storm, not only after the warning." },
      { type: "group", title: "Roadside safety", open: true, lead: "Combustible flares have no purchase link.", productIds: ["VH-VEST", "VH-TRI", "VH-FLARE", "VH-LED"] },
      { type: "group", title: "Vehicle essentials", productIds: ["VH-CABLE", "VH-JUMP", "VH-INFL", "VH-GAUGE"] },
      { type: "group", title: "Lighting and communication", productIds: ["LP-01", "LP-03", "LP-04", "LP-07", "LP-14", "CM-WHISTLE"] },
      { type: "p", text: "Keep offline maps and printed contacts in the vehicle." },
      { type: "group", title: "Winter warmth in the vehicle", lead: "Silver mylar blankets and bivy sacks are separate. Never use candles or fuel-burning heaters in a vehicle.", productIds: ["WM-BLANKET", "WM-BAG", "OW-SCRAPE", "WM-HAND", "WM-MYLAR", "VH-BIVY", "VH-12BL"] },
      { type: "p", text: "Keep your face uncovered. Keep ventilation. Insulate under you and over you. If snow blocks the exhaust, do not run the engine until it is clear. If you run the engine for heat, the National Weather Service advises about 10 minutes each hour, with the exhaust clear and a window slightly open. Do not sleep with the engine running. Never run an engine in a garage or other enclosed space." },
      { type: "group", title: "Before-the-storm vehicle cover", productIds: ["OW-COVER", "OW-TARP", "OW-DEICE", "OW-LOCK", "OW-SCRAPE", "OW-CLEAT", "OW-GLOVE"] },
      { type: "group", title: "Summer", productIds: ["VH-SHADE", "VH-CTOWEL", "WS-01"] },
      { type: "p", text: "Never stay in a dangerously hot parked vehicle. Seek a cooled place. Never leave a person or a pet in one." },
      { type: "h", text: "Food, sanitation, and personal items" },
      { type: "p", text: "Water, protein bars, crackers, and shelf-stable snacks. Rotate them. Cars freeze and they bake, so follow temperature limits on the food. Carry temperature-sensitive medicines with you. Do not leave them in the car." },
      { type: "group", title: "Hydration and sanitation", productIds: ["WS-02", "EF-10", "EF-05", "VH-ELEC", "VH-URINE", "VH-ALINER", "SH-HWIPE", "SH-BAG", "SH-SANI"] },
      { type: "list", title: "Also pack, as household items", items: ["Tissues", "A small first aid kit (see SOS-10)", "Spare glasses", "A little cash", "Printed emergency contacts"] },
      { type: "list", title: "Traveling with children", items: ["An appropriate car seat for each child", "Water, food, feeding supplies, diapers, wipes and a change of clothes", "A favorite stuffed animal, blanket or small game (for babies, awake time only)", "Arrange a ride early if roads may ice over"] },
      { type: "group", title: "Tools and personal safety", productIds: ["VH-TOOL", "VH-KNIFE", "VH-PEPPER", "CM-ALARM", "VH-CUTTER", "VH-WINDOW"] },
      { type: "h", text: "Seasonal clothing — checklist only" },
      { type: "p", text: "Keep a clothing bag in the vehicle and rotate it with the season. Start with clothes you already own. Pack a complete dry change." },
      { type: "list", title: "Winter clothing", items: ["Thermal top", "Thermal bottoms", "Extra jeans or warm trousers (fleece-lined if conditions are wet)", "Long-sleeved shirt", "Fleece or sweatshirt", "Backup insulated coat", "Waterproof outer layer", "Gloves", "Warm hat", "Scarf or neck warmer", "Extra warm socks", "Underwear", "Spare shoes or waterproof boots"] },
      { type: "list", title: "Summer clothing", items: ["Breathable shirt", "Lightweight trousers or shorts", "Underwear", "Socks", "Walking shoes", "Sun hat", "Rain jacket or poncho", "Cooling towel", "Sunglasses"] },
      { type: "h", text: "Before you drive, and if you are stranded" },
      { type: "p", text: "Check the forecast and the roads. Postpone a trip that is unsafe. Keep the fuel tank at least half full when you can. Charge devices. Check tires. Tell someone the route and when you should arrive." },
      { type: "p", text: "If you are stranded: pull off the road if that is safe, turn on hazard lights, call for help, and share your location. Stay with the vehicle when you are safely out of traffic and other hazards. Follow responders. If snow blocks the exhaust, do not run the engine until it is clear. If you run the engine for heat, the National Weather Service advises about 10 minutes each hour, with the exhaust clear and a window slightly open. Do not sleep with the engine running. Never run an engine in an enclosed space." },
      { type: "p", text: "A 12-volt kettle is optional and not a finished shopping card. Warm the person, not the whole vehicle. See SOS-17." },
      { type: "group", title: "Optional 12-volt kettle", productIds: ["VH-12KET"] },
      { type: "links", items: [
        { label: "Amazon vehicle kit search (broad)", url: "https://www.amazon.com/s?k=vehicle+emergency+kit" },
        { label: "Walmart vehicle kit search (broad)", url: "https://www.walmart.com/search?q=vehicle+emergency+kit" },
        { label: "Dollar Tree (check locally)", url: "https://www.dollartree.com/" }
      ] }
    ]
  });

  add({
    id: "sos13",
    nav: "Pets · SOS-13",
    menu: "Who it's for",
    title: "SOS-13 · Pet Preparedness",
    lede: "While you prepare for yourself, prepare for those who depend on you.",
    purpose: "Familiar food, water, a way to travel, and records for each animal. Build toward about two weeks where that is practical.",
    buying: "Start with supplies already at home. Estimates are illustrative. A $25 illustration: familiar food about $8, water about $4, waste bags about $3, a collapsible bowl about $5, litter or pads about $5. Reallocate for the species and for what you own. Not a complete kit and not a calculator.",
    checklist: [
      { id: "s13-1", text: "Familiar food and separate drinking water for each animal", productId: "PT-DRY" },
      { id: "s13-2", text: "Carrier you can move, including on stairs", productId: "PT-HARD" },
      { id: "s13-3", text: "Leash, collar or harness, and a current ID tag", productId: "PT-LEASH" },
      { id: "s13-4", text: "Printed vet records, rabies certificate, and microchip info" },
      { id: "s13-5", text: "Medications asked about with the veterinarian" },
      { id: "s13-6", text: "Pet go bag packed", productId: "PT-PBAG" },
      { id: "s13-7", text: "Backup caregiver and a pet-friendly destination" }
    ],
    blocks: [
      { type: "group", title: "1. Food and water", open: true, productIds: ["PT-DRY", "PT-CAN", "WS-01", "PT-BOWL", "PT-BIN", "EF-18", "PT-TREAT"] },
      { type: "p", text: "Extra drinking water is about $1–$2 per gallon in the pack and is stored on top of the human supply. Ask the vet what each animal needs. The human drinking-water calculator does not silently include pets." },
      { type: "group", title: "2. Sanitation", productIds: ["SH-LITTER", "PT-TRAY", "PT-WBAG", "PT-PAD", "PT-PWIPE", "PT-BOX", "PT-SCOOP", "PT-CLEAN"] },
      { type: "list", title: "Also have on hand", items: ["Paper towels", "A scoop you do not use for people food"] },
      { type: "h", text: "3. Medical needs" },
      { type: "list", items: [
        "Medications and prescription food — ask the vet about a reserve and temperature limits. Price varies.",
        "Medication instructions and routine preventives — ask about a two-week reserve.",
        "Printed vaccination records, prescriptions, and vet contacts. No purchase.",
        "Rabies tag and certificate where they apply.",
        "Microchip registration updated.",
        "Recent photos of you with each pet, printed and saved offline on the device.",
        "Ownership or adoption papers copied."
      ] },
      { type: "group", title: "Pet first aid and records pouch", productIds: ["PT-FAID", "PT-POUCH"] },
      { type: "group", title: "4. Warmth and cooling", productIds: ["PT-BLANK", "PT-SWEAT", "PT-JACK", "PT-COAT", "PT-BOOT", "PT-BALM", "PT-SMAT", "PT-FLEECE", "PT-BED", "PT-CMAT"] },
      { type: "group", title: "5. Transportation", productIds: ["PT-HARD", "PT-SOFT", "PT-CRATE", "PT-LINER", "PT-ROLL", "PT-LEASH", "PT-COLLAR", "PT-HARN", "PT-VREST"] },
      { type: "group", title: "6. Identification", productIds: ["PT-TAG", "PT-POUCH"] },
      { type: "group", title: "7. Comfort and 8. Pet go bag", productIds: ["PT-TOY", "PT-SCRATCH", "PT-PBAG"] },
      { type: "p", text: "Pack food, water, bowls, waste supplies, medications, records, a leash, and a comfort item. Find pet-friendly lodging and shelters before the event. Give a backup caregiver access instructions. Do not leave animals behind if you can evacuate with them safely. Keep carriers where you can grab them. Plan for stairs if elevators stop." },
      { type: "warn", text: "Use smaller food and litter packages. Store them where you can reach them. Test whether you can move a loaded carrier. Keep pets away from open flames, unsafe heaters, and extreme temperatures. Never leave them in a hot or cold parked vehicle. Never give human medicine unless a veterinarian directs it for that animal." }
    ]
  });

  add({
    id: "sos14",
    nav: "Go Bag · SOS-14",
    menu: "Who it's for",
    title: "SOS-14 · Evacuation and Go Bags",
    lede: "A little preparation today can bring peace of mind tomorrow.",
    purpose: "Leave quickly with a bag you can carry. The 14-item list below is the working checklist. Older detail lists are reference only.",
    buying: "Start with a bag and clothing you already own. A $25 illustration, not a calculator: waterproof pouch about $3, emergency blanket about $3, whistle about $2, flashlight and batteries about $7, water and snacks about $5, hygiene supplies about $5. Prices vary. This is not a complete kit.",
    checklist: [
      { id: "s14-1", text: "Lightweight backpack or duffel" },
      { id: "s14-2", text: "ID and important documents", productId: "PT-POUCH" },
      { id: "s14-3", text: "Emergency cash and spare keys" },
      { id: "s14-4", text: "Medications and medical information" },
      { id: "s14-5", text: "Written emergency contacts" },
      { id: "s14-6", text: "Bottled water and protein bars", productId: "WS-02" },
      { id: "s14-7", text: "Headlamp and spare batteries", productId: "LP-01" },
      { id: "s14-8", text: "Charged power bank and cable", productId: "LP-07" },
      { id: "s14-9", text: "Whistle or personal alarm", productId: "CM-WHISTLE" },
      { id: "s14-10", text: "Compact first aid kit", productId: "MD-KIT" },
      { id: "s14-11", text: "Silver emergency blanket", productId: "WM-MYLAR" },
      { id: "s14-12", text: "Rain poncho" },
      { id: "s14-13", text: "Change of clothing, underwear, and socks" },
      { id: "s14-14", text: "Travel-size hygiene supplies", productId: "SH-SANI" }
    ],
    blocks: [
      { type: "p", text: "Personalize the 14 items with seasonal clothing and footwear, glasses or contact supplies, hearing-aid batteries, denture supplies, incontinence supplies, and pet supplies. Last-minute grab, only if you still have time: phone, wallet, keys, the day’s medication, mobility aids, and pets when that is safe. Never delay an urgent evacuation to collect things. Know the route, the ride, and the meeting place. Pack it. Lift it. Walk with it." },
      { type: "group", title: "Products that match the 14-item list", open: true, productIds: ["PT-POUCH", "WS-02", "EF-10", "LP-01", "LP-04", "LP-07", "LP-08", "CM-WHISTLE", "CM-ALARM", "MD-KIT", "WM-MYLAR", "SH-SANI", "SH-BWIPE"] },
      { type: "list", title: "For each child, including Comfort & Play", items: ["Water, food, feeding supplies, medicines, diapers, wipes and a change of clothes", "Favorite stuffed animal, blanket or “comfy” (for babies, awake time only)", "Small toys, games, playing cards, books or coloring supplies", "Paper contacts, allergies, care instructions and a recent photo of each child", "Phone, charger, light, baby carrier if used and appropriate car seat for each child"] },
      { type: "xref", items: [["babies", "Babies & Kids"]] },
      { type: "p", text: "A rain poncho and a backpack were not given individual verified prices. Start with what you already own. A poncho is also on the summer clothing checklist. No separate purchase card is shown for them." },
      { type: "group", title: "Additional reference details (older lists)", lead: "Open only if you want the longer packing notes. The 14-item list above is the one to use first.", items: [
        { id: "s14-r-bag", text: "Bag options: backpack, lightweight duffel, or rolling backpack." },
        { id: "s14-r-doc", text: "Documents and money: ID copies, insurance cards and policies, emergency contacts, medical information, small bills, spare keys, waterproof pouch." },
        { id: "s14-r-med", text: "Medical and accessibility: essential medications, prescription list, first aid kit, spare eyeglasses, hearing-aid batteries, incontinence supplies." },
        { id: "s14-r-com", text: "Communication and safety: charged power bank, cables, headlamp, spare batteries, whistle, personal alarm." },
        { id: "s14-r-food", text: "Food and water: bottled water, protein bars or other shelf-stable snacks, electrolyte packets." },
        { id: "s14-r-cloth", text: "Clothing and warmth: change of clothing, underwear, socks, seasonal layers, silver emergency blanket, compact bivy sack." },
        { id: "s14-r-hyg", text: "Hygiene: toothbrush, toothpaste, personal wipes, hand sanitizer, tissues." },
        { id: "s14-r-plan", text: "Keep printed copies in a waterproof pouch and offline digital copies where that is practical. Know building exits and alternate routes. Arrange transportation, a meeting place, and an out-of-area contact. Plan for elevators that do not run and for mobility help. Follow official evacuation instructions. Pets: see SOS-13." },
        { id: "s14-r-grab", text: "Last-minute grab list to tape on the bag: daily medications, phone, wallet and ID, keys, eyeglasses, hearing aids, medical and mobility equipment, pets and their supplies when safe. Never delay escape for belongings." },
        { id: "s14-r-store", text: "Store the bag near your normal exit without blocking it. Keep it light enough to manage. Review it seasonally. Replace expired items. Pack it. Lift it. Walk with it." }
      ] },
      { type: "group", title: "Reference products from the older list", productIds: ["VH-ELEC", "VH-BIVY", "MD-READ", "SH-MENST", "PT-PBAG"] }
    ]
  });

  add({
    id: "sos15",
    nav: "Budget Kits · SOS-15",
    menu: "Start",
    title: "SOS-15 · Budget-Based Starter Kits",
    lede: "Choose a budget that works for you. Check what you already have before you buy.",
    purpose: "Four cumulative spending targets: $25, $50, $100, and $200. They are not complete kits. Start with what you already own. The tiers begin at $25.",
    buying: "Prices are illustrative, not verified. Dollar Tree availability and the $1.25 figures vary. Prioritize missing water, food, and medications. Mark “I already own this” on product cards. Checking a budget line only means it is on your plan.",
    checklist: [
      { id: "s15-0", text: "I looked at what I already own before using a tier" },
      { id: "s15-25", text: "I am using the $25 tier as a first purchase target" },
      { id: "s15-50", text: "I am using the $50 tier (includes the $25 items)" },
      { id: "s15-100", text: "I am using the $100 tier (includes earlier tiers)" },
      { id: "s15-200", text: "I am using the $200 tier (includes earlier tiers)" }
    ],
    blocks: [
      { type: "warn", text: "Do not treat these dollar amounts as a quote. Several $1.25 lines disagree with price ranges on the product cards. The card explains the conflict. Owning an item does not calculate a refund or a savings total in this app." },
      { type: "group", title: "$25 — Everyday essentials", open: true, lead: "Subtotal in the pack is $21.25, with $3.75 held back for tax or price differences.", productIds: ["WS-01", "LP-03", "LP-04", "LP-05", "SH-HWIPE", "SH-BWIPE", "SH-SANI", "SH-BAG", "SH-GLOVE", "WP-TAPE", "WP-CORD", "EF-18", "WP-SHOWER", "WP-HOOK", "MD-KIT"], items: [
        { id: "b25-1", text: "Water, three gallons — $3.75 planning figure" },
        { id: "b25-2", text: "Flashlight — $1.25 planning figure" },
        { id: "b25-3", text: "AA batteries — $1.25 planning figure" },
        { id: "b25-4", text: "AAA batteries — $1.25 planning figure" },
        { id: "b25-5", text: "Antibacterial hand wipes — $1.25 planning figure" },
        { id: "b25-6", text: "Body wipes — $1.25 planning figure" },
        { id: "b25-7", text: "Hand sanitizer — $1.25 planning figure" },
        { id: "b25-8", text: "Heavy-duty bags — $1.25 planning figure" },
        { id: "b25-9", text: "Gloves — $1.25 planning figure" },
        { id: "b25-10", text: "Duct tape — $1.25 planning figure" },
        { id: "b25-11", text: "Utility cord — $1.25 planning figure" },
        { id: "b25-12", text: "Manual can opener — $1.25 planning figure" },
        { id: "b25-13", text: "Plastic shower curtain — $1.25 planning figure" },
        { id: "b25-14", text: "Adhesive hooks — $1.25 planning figure" },
        { id: "b25-15", text: "Bandages — $1.25 planning figure" }
      ] },
      { type: "group", title: "$50 — Basic preparedness", lead: "Previous tier plus these additions.", productIds: ["LP-01", "LP-07"], items: [
        { id: "b50-1", text: "Headlamp — about $10 in this tier" },
        { id: "b50-2", text: "Power bank — about $15 in this tier" }
      ] },
      { type: "group", title: "$100 — Expanded preparedness", lead: "Previous tiers plus these additions.", productIds: ["LP-02", "MD-KIT", "WM-MYLAR", "WS-01", "WS-08", "LP-04"], items: [
        { id: "b100-1", text: "Lantern — about $12" },
        { id: "b100-2", text: "First aid kit — about $10" },
        { id: "b100-3", text: "Emergency blankets — about $5" },
        { id: "b100-4", text: "Additional water — about $8" },
        { id: "b100-5", text: "Collapsible water container — about $10" },
        { id: "b100-6", text: "Batteries — about $5" }
      ] },
      { type: "group", title: "$200 — Extended preparedness", lead: "Previous tiers plus these additions.", productIds: ["CM-NOAA", "LP-19", "WM-BAG", "WS-10", "CM-WHISTLE"], items: [
        { id: "b200-1", text: "Hand-crank solar radio — about $30" },
        { id: "b200-2", text: "Carbon monoxide alarm — about $25" },
        { id: "b200-3", text: "Cold-weather sleeping bag — about $30" },
        { id: "b200-4", text: "Water purification tablets — about $10" },
        { id: "b200-5", text: "Whistle — about $5" }
      ] }
    ]
  });

  const studentBlocks = [
    { type: "p", text: "Small space. Small budget. Smart preparation. Before you buy, ask college housing or residence life what appliances, heaters, sanitation options, storage, and emergency procedures are allowed. Rules differ by campus." },
    { type: "warn", text: "No open-flame stoves and no Sterno in dorm rooms. No combustion in a tent. Battery lighting and permitted electric kettles only. A carbon monoxide alarm does not make a prohibited fuel stove acceptable." },
    { type: "list", title: "Essentials checklist", items: [
      "Water and hydration",
      "Ready-to-eat food and a manual opener",
      "Sleeping bag and extra blankets",
      "Headlamp, batteries, and a power bank",
      "Personal hygiene and sanitation",
      "Medications and first aid",
      "Personal alarm or whistle",
      "Compact go bag and campus emergency contacts"
    ] },
    { type: "h", text: "Water and food" },
    { type: "p", text: "Planning figures from the pack: three gallon jugs about $5–$7, bottled water about $4–$7, a collapsible five-gallon potable container with spigot about $8–$15 (store it empty and fill it before a predicted disruption), a reusable bottle about $5–$15, purification tablets about $8–$15 if the label fits the water, electrolytes about $3–$10. Start with one gallon per person per day for three days. Store under the bed without blocking the exit. Food: ready-to-eat canned meals, protein bars, cereal, shelf-stable milk, and snacks, plus a manual opener." },
    { type: "h", text: "Hot water" },
    { type: "p", text: "If housing allows it: an auto-shutoff electric kettle about $15–$30. A thermos about $15–$25 filled before the outage. An insulated mug about $8–$15. A compatible power station about $150–$350 and a low-wattage kettle about $15–$30 only if both are permitted and the station can actually run the kettle. Know the campus warming location and dining backup. Instant oatmeal, grits, coffee, cocoa, noodles, and soup follow the package labels." },
    { type: "h", text: "Warmth" },
    { type: "p", text: "Sleeping bag about $30–$60. Extra fleece or wool blankets about $10–$30. Thermals about $15–$25. Socks about $5–$10. Sweatshirt you may already own, up to about $20 if you must buy one. Hat about $5–$10. Hand and toe warmers about $5–$10 as a group. Hot water bottle about $8–$15. Layer under and over you on the bed you have. Any temporary draft barrier must be secured and must stay clear of sprinklers, detectors, ventilation, and exits. Do not hang heavy blankets overhead. Move to a safe warm place if the room is unsafe. No combustion in a sleeping shelter." },
    { type: "h", text: "Hygiene" },
    { type: "p", text: "Body wipes (the pack mentions DUDE Wipes as an example, not an endorsement) about $3–$8. Antibacterial hand wipes about $2–$5. Sanitizer with at least 60% alcohol about $2–$5. Surface wipes about $2–$5, not for skin. Waterless shampoo about $5–$10. Toothbrush and paste about $2–$5. Deodorant about $3–$6. Menstrual supplies about $5–$10. Soap about $1.25–$3. Two-bottle handwashing supplies about $8–$15. Wash with safe water and soap for 20 seconds. Sanitizer does not replace washing dirty hands." },
    { type: "p", text: "Only if campus approves and the designated toilets are unavailable: bucket with storage lid about $5–$8, compatible snap-on seat with hinged lid about $10–$20, heavy-duty leak-resistant bags about $5–$10, absorbent or unscented litter about $5–$10, gloves about $2–$5, toilet paper about $3–$6. Store the supplies in the bucket until needed. Follow campus waste rules. Specialty urine bags are optional, not an extra requirement." },
    { type: "h", text: "Multipurpose tools and the rest" },
    { type: "p", text: "Multi-tool about $10–$25 if blades are allowed. Paracord about $1.25–$5. Duct tape about $1.25–$5. Whistle about $1.25–$5. Spring clamps about $3–$6. Removable hooks about $5–$12. Follow weight ratings. Do not climb or hang heavy loads overhead. Also: headlamp about $10–$20, spare batteries about $5–$10, lantern about $10–$20, power bank about $15–$30 and a cable, first aid kit about $10–$20, your medications, a personal alarm about $10–$25, cash, printed campus contacts, and a go bag. Keep a First Response Bin under the bed or on a reachable wardrobe shelf, and a separate light within reach of the bed." },
    { type: "tip", text: "Be prepared. Be responsible. Be campus compliant. Supplies should fit residence-hall rules and the campus emergency plan." },
    { type: "group", title: "Student product records", productIds: ["WS-01", "WS-02", "WS-08", "WS-10", "VH-ELEC", "EF-03", "EF-10", "EF-08", "EF-18", "EC-KETTLE", "EC-THERMOS", "LP-15", "WM-BAG", "WM-BLANKET", "WM-BASE", "WM-SOCKS", "WM-HAT", "WM-HAND", "WM-TOE", "WM-BOTTLE", "SH-BWIPE", "SH-HWIPE", "SH-SANI", "SH-SWIPE", "SH-DRYSH", "SH-MENST", "SH-SPRAY", "SH-BUCKET", "SH-SEAT", "SH-BAG", "SH-LITTER", "SH-GLOVE", "LP-01", "LP-04", "LP-02", "LP-07", "MD-KIT", "CM-ALARM", "CM-WHISTLE", "WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "VH-TOOL", "OW-CLEAT", "OW-GLOVE"] }
  ];

  add({
    id: "students",
    nav: "Dorms",
    menu: "Who it's for",
    title: "Students and Dorm Rooms",
    lede: "Small space. Small budget. Smart preparation.",
    purpose: "A standalone dorm plan. The same material is included inside SOS-16 Specialty Kits.",
    buying: "Housing rules outrank this list. If an item is prohibited, do not buy it. Fuel-burning stoves are not an option in a dorm in this guide.",
    checklist: [
      { id: "stu-1", text: "Asked housing what is allowed before buying appliances or sanitation gear" },
      { id: "stu-2", text: "Water and ready-to-eat food for three days started", productId: "WS-01" },
      { id: "stu-3", text: "Headlamp, batteries, and power bank", productId: "LP-01" },
      { id: "stu-4", text: "No open flame, no Sterno, no fuel heater" },
      { id: "stu-5", text: "Campus alerts, a go bag, and printed campus contacts", productId: "CM-WHISTLE" },
      { id: "stu-6", text: "First Response Bin separate from the go bag" },
      { id: "stu-7", text: "Room thermometer, and a refrigerator thermometer if you have a mini fridge", productId: "WM-THERM" }
    ],
    blocks: studentBlocks
  });

  add({
    id: "sos16",
    nav: "SOS-16 Specialty Kits",
    menu: "Modules",
    title: "SOS-16 · Specialty Preparedness Kits",
    lede: "Simple Prepping. Own Pace. Safer Home.",
    purpose: "Short kits for dorms, seniors, winter, summer, and sanitation. They repeat module records so each kit can stand alone.",
    buying: "Confirm rules and what you already own. Outdoor winter access items are part of the winter kit.",
    checklist: [
      { id: "s16-1", text: "Picked the kit that matches this season and this home" },
      { id: "s16-2", text: "Checked housing or building rules" },
      { id: "s16-3", text: "Water, light, and a way to stay warm or cool without prohibited fuel" }
    ],
    blocks: [
      { type: "h", text: "Student and dorm room preparedness" }
    ].concat(studentBlocks).concat([
      { type: "h", text: "Senior preparedness" },
      { type: "p", text: "The full senior module is SOS-09. This short list is the specialty-kit version: water you can lift, easy-open food, headlamp, motion lights, batteries, power bank, radio, ergonomic openers, lightweight cookware, warm bedding, thermal clothing, a temperature plan, mobility aids, nonslip footwear, clear paths, a commode or accessible toilet option, liners, hygiene and incontinence supplies, medications, medical-equipment backup, glasses, hearing supplies, printed information, a personal alarm, and an evacuation plan." },
      { type: "group", title: "Senior kit records", productIds: ["WS-01", "EF-03", "LP-01", "LP-11", "LP-07", "CM-NOAA", "EF-18", "SN-JAR", "WM-BAG", "SN-SHOE", "SH-COMMODE", "SH-IPAD", "MD-KIT", "CM-ALARM"] },
      { type: "h", text: "Winter preparedness" },
      { type: "p", text: "Water, ready-to-eat food, headlamp, batteries, power bank, radio, sleeping bag, wool or fleece blankets, thermals, hat, socks, gloves, a safe hot-water bottle, draft stoppers, thermal curtains, carbon monoxide and smoke alarms, and a place to go if the apartment gets too cold. Warm the body, not the whole apartment. No combustion in a sleeping shelter. Add outdoor access: cleats, boots, a small shovel only if shoveling is safe for you, and a vehicle cover plan." },
      { type: "group", title: "Winter kit records", productIds: ["WS-01", "EF-03", "LP-01", "LP-04", "LP-07", "CM-AMFM", "WM-BAG", "WM-BLANKET", "WM-BASE", "WM-HAT", "WM-SOCKS", "OW-GLOVE", "WM-BOTTLE", "WM-DRAFT", "WM-CURTAIN", "LP-19", "LP-20", "OW-CLEAT", "OW-BOOT", "OW-TARP", "OW-SCRAPE"] },
      { type: "h", text: "Summer preparedness" },
      { type: "p", text: "Water, electrolytes, ready-to-eat food, a battery fan, cooling towels, breathable clothing, shades, a thermometer, a power bank, medications, and a plan to reach air conditioning. Fans alone may be inadequate in extreme heat." },
      { type: "group", title: "Summer kit records", productIds: ["WS-01", "VH-ELEC", "EF-03", "SF-FAN", "VH-CTOWEL", "WP-BLACK", "WP-SHADE", "WM-THERM", "LP-07"] },
      { type: "h", text: "Emergency sanitation kit" },
      { type: "p", text: "An approved toilet alternative or a commode, compatible liners or heavy-duty bags, absorbent, gloves, toilet paper, soap and safe water, personal wipes, sanitizer, surface disinfectant, a covered waste container, and personal hygiene supplies. Follow local waste guidance. Full instructions are on SOS-08." },
      { type: "group", title: "Sanitation kit records", productIds: ["SH-LINER", "SH-COMMODE", "SH-BAG", "SH-LITTER", "SH-GLOVE", "SH-HWIPE", "SH-SANI", "SH-DISINF", "SH-BIN"] }
    ])
  });

  add({
    id: "sos17",
    nav: "SOS-17 Safety First",
    menu: "Modules",
    title: "SOS-17 · Safety First",
    lede: "Fire, fuel, and carbon monoxide. Read this before any fuel-burning purchase.",
    purpose: "The safety hub for the whole guide. Prefer no-cook food, battery lighting, and suitable electric equipment.",
    buying: "Retailer links for fuel-burning equipment stay off across the app until the exact model’s residential use and approved fuel are verified. Alarm and extinguisher links remain available because they are not fuel.",
    checklist: [
      { id: "s17-1", text: "Listed carbon monoxide alarms with battery backup, tested", productId: "LP-19" },
      { id: "s17-2", text: "Listed smoke alarms in bedrooms, outside sleeping areas, and on each level", productId: "LP-20" },
      { id: "s17-3", text: "Extinguisher accessible, but the exit comes first", productId: "EC-EXT" },
      { id: "s17-4", text: "No outdoor cooking equipment used indoors" },
      { id: "s17-5", text: "No combustion inside a tent, a dorm, or while sleeping" },
      { id: "s17-6", text: "Generator plan is outdoors only, far from openings — or no generator" },
      { id: "s17-7", text: "If an alarm sounds: everyone out, call 911, stay out" }
    ],
    blocks: [
      { type: "warn", text: "Follow each appliance’s manual, its approved fuel, its safety listing, and local fire rules. Retailer links for fuel-burning equipment stay off until those are verified for the exact model. A carbon monoxide alarm does not make unsafe equipment safe." },
      { type: "h", text: "1. Carbon monoxide alarms and monitors" },
      { type: "p", text: "Install listed residential carbon monoxide alarms with battery backup, following the manufacturer, on each level and outside sleeping areas. Test them. Replace them at end of life. A digital alarm may not show low readings. A supplemental continuous meter can show changes. Look for documented accuracy, 1 ppm resolution, and continuous operation. It never replaces an alarm, and it never proves that burning fuel indoors is safe." },
      { type: "group", title: "Alarms and meters", open: true, productIds: ["LP-19", "LP-21", "EC-MON"] },
      { type: "h", text: "2. Smoke alarms and fire extinguishers" },
      { type: "p", text: "These are separate devices. Maintain listed smoke alarms in bedrooms, outside sleeping areas, and on each level. Test monthly. Choose a suitable residential extinguisher, keep it reachable near an exit, and learn the instructions before a fire. Fight a small fire only if you are trained and the way out is clear. Otherwise leave and call 911." },
      { type: "group", title: "Smoke alarms and extinguishers", productIds: ["LP-20", "EC-EXT"] },
      { type: "h", text: "3. Fuel and appliance selection" },
      { type: "p", text: "Prefer no-cook food, battery lighting, and compatible electric equipment. Sterno, butane, alcohol, and Vesta products need an exact-model review. Do not assume catering fuel or an “indoor” label is right for an apartment. Propane camping stoves, charcoal grills, and outdoor cooking appliances stay outdoors. Never use a gas oven to heat a home." },
      { type: "p", text: "Links held in this app: liquid-fuel lamp (LP-17), lamp fuel (LP-18), Sterno gel, wick canned heat, canned-heat stand, fondue set, butane stove, butane fuel, alcohol stove, alcohol fuel, Vesta cooker, and combustible road flares. Fuel-burning heaters have no product card and no link." },
      { type: "h", text: "4. Ventilation and fuel storage" },
      { type: "p", text: "Follow the manufacturer’s requirements and the building’s rules. An open window, a larger room, or a zero reading on a meter does not prove safety. If carbon monoxide rises while something is burning, stop the combustion if you can do that safely and get fresh air. Keep fuel in original containers, away from heat, children, and pets, and within the amounts you are allowed to store. Never refill a hot or lit device." },
      { type: "h", text: "5. Open flames and warm rooms" },
      { type: "p", text: "Battery LEDs are preferred to candles and oil lamps. Never leave a flame unattended. Never burn fuel while you sleep. Never use a combustion device inside any tent. Keep exits clear. Do not block vents with draft barriers. Warmth guidance is on SOS-05. Cooking guidance is on SOS-04." },
      { type: "h", text: "6. Battery and generator safety" },
      { type: "p", text: "Use compatible chargers and listed equipment. Follow rated loads. Stop using swollen, damaged, or overheating batteries. Keep charging away from bedding and exits. Generators belong outdoors, at least 20 feet from buildings and openings, with the exhaust pointed away. Never in a garage. Never on an apartment balcony." },
      { type: "h", text: "7. Apartment and senior accessibility" },
      { type: "p", text: "Check the lease, dorm rules, condominium rules, and local fire requirements. Keep walking routes clear. Keep controls easy to reach. Consider alarms you can hear, see, or feel, and a plan for help with mobility. Keep a separate outage plan for medical equipment." },
      { type: "h", text: "8. Emergency response" },
      { type: "p", text: "If a carbon monoxide alarm sounds, or you suspect carbon monoxide poisoning, get everyone outside to fresh air and call 911. Do not go back in until responders say it is safe. If a fire starts, leave, close doors if you can do that safely, call 911 from outside, and stay out. Do not delay evacuation to collect supplies." },
      { type: "group", title: "Safer defaults already in the guide", productIds: ["LP-01", "LP-07", "EF-03", "EC-KETTLE", "WM-EHEAT"] }
    ]
  });

  add({
    id: "apartments",
    nav: "Apartments & Condos",
    menu: "Who it's for",
    title: "Apartments and Condos",
    lede: "Smaller homes. Shared buildings. Renter-friendly steps.",
    purpose: "A standalone starting point if you do not have a garage, a yard, or control over the sidewalks and the boiler.",
    buying: "Prefer battery lights, bottled or jug water you can lift, no-cook food, and removable draft fixes. Fuel equipment links stay held. Ask management before you attach anything.",
    checklist: [
      { id: "apt-1", text: "Building exits, stairs, and assembly point walked. Elevators are not the fire plan." },
      { id: "apt-2", text: "Management, maintenance, and a neighbor in the contact list" },
      { id: "apt-3", text: "Three days of drinking water you can actually move", productId: "WS-01" },
      { id: "apt-4", text: "Headlamp, lantern, and a charged power bank", productId: "LP-01" },
      { id: "apt-5", text: "No-cook food and a manual opener", productId: "EF-18" },
      { id: "apt-6", text: "One-room warmth plan with no outdoor heater indoors", productId: "WM-THERM" },
      { id: "apt-7", text: "Toilet plan if the stack cannot be flushed", productId: "SH-LINER" },
      { id: "apt-8", text: "Carbon monoxide and smoke alarms tested", productId: "LP-19" },
      { id: "apt-9", text: "Ice: report common-area hazards. Do not clear drive lanes.", productId: "OW-CLEAT" },
      { id: "apt-10", text: "Room thermometer and refrigerator thermometer", productId: "WM-THERM" }
    ],
    blocks: [
      { type: "p", text: "Most preparedness advice assumes a house, a generator, and outdoor cooking. This page repeats the parts that matter in an apartment or condo: storage you can reach, rules you did not write, and exits you share." },
      { type: "warn", text: "No generators in the unit, the garage, or on the balcony. No outdoor stoves, grills, or charcoal indoors. No fuel heater purchased from this guide. See SOS-17." },
      { type: "group", title: "Light, alarms, and a phone charge", open: true, productIds: ["LP-01", "LP-02", "LP-03", "LP-07", "LP-08", "LP-19", "LP-20", "EC-EXT"] },
      { type: "group", title: "Water you can lift", productIds: ["WS-01", "WS-02", "WS-03", "WS-06"] },
      { type: "group", title: "No-cook food", productIds: ["EF-01", "EF-02", "EF-03", "EF-04", "EF-05", "EF-18"] },
      { type: "group", title: "Warmth without combustion", productIds: ["WM-THERM", "WM-MYLAR", "WM-SOCKS", "WM-BAG", "WM-CURTAIN", "WM-DRAFT"] },
      { type: "group", title: "Sanitation", productIds: ["SH-LINER", "SH-BAG", "SH-SANI", "SH-HWIPE", "SH-SPRAY"] },
      { type: "group", title: "Winter access on the property", productIds: ["OW-CLEAT", "OW-MELT", "OW-BOOT", "OW-GLOVE", "OW-TARP"] },
      { type: "p", text: "Keep a First Response Bin by the bed and a go bag near the door you actually use. Full modules: SOS-01 through SOS-08, SOS-14, and SOS-17." }
    ]
  });

  add({
    id: "families",
    nav: "Singles & Families",
    menu: "Who it's for",
    title: "Singles and Families",
    lede: "Scale the same supplies to the people who live here.",
    purpose: "One person living alone and a household of several people use the same modules. Amounts change. The safety rules do not.",
    buying: "Water and food are planned per person. Shared tools (opener, radio, extinguisher) usually do not multiply. Budget tiers start at $25 on SOS-15. Start with what you already own.",
    checklist: [
      { id: "fam-1", text: "Drinking water: at least 1 gallon per person per day to start", productId: "WS-01" },
      { id: "fam-2", text: "Ready-to-eat food portions for each person", productId: "EF-03" },
      { id: "fam-3", text: "Medications and a copy of the medical list for each person" },
      { id: "fam-4", text: "A go bag each person can carry, or a named helper for anyone who cannot", productId: "LP-01" },
      { id: "fam-5", text: "An out-of-area check-in contact" },
      { id: "fam-6", text: "Pets included if they live here", productId: "PT-PBAG" },
      { id: "fam-7", text: "Smoke and carbon monoxide alarms tested", productId: "LP-19" },
      { id: "fam-8", text: "Room thermometer and refrigerator thermometer", productId: "WM-THERM" }
    ],
    blocks: [
      { type: "p", text: "Singles: you do not have another adult in the next room. Put the contact list, the whistle, and the headlamp where you can reach them from bed. Arrange a check-in. The About page and the senior module both speak to living independently." },
      { type: "p", text: "Families: multiply drinking water and meal portions by the number of people. The SOS-03 framework (three meals and snacks per person per day) is a shopping sketch, not a diet. Children and adults with medical diets need the foods they already tolerate. For babies and children, see Babies & Kids." },
      { type: "p", text: "Shared household items usually stay one-per-home: manual can opener, radio, fire extinguisher, room thermometer, sanitation setup. Lights and blankets often need to cover everyone at once. Each person who may leave needs identification, medications, and a layer of clothing in a bag they can carry. Someone who cannot carry a bag needs a person assigned to help, not a heavier bag." },
      { type: "group", title: "Scale these records", open: true, productIds: ["WS-01", "WS-02", "EF-01", "EF-02", "EF-03", "EF-05", "EF-18", "LP-01", "LP-07", "MD-KIT", "WM-MYLAR", "WM-BLANKET", "CM-WHISTLE", "SH-SANI", "LP-19", "LP-20"] },
      { type: "p", text: "If animals live with you, open Pets (SOS-13). Their water is extra. It is not inside the human gallon. Budget targets are on SOS-15. The go-bag 14-item list is on SOS-14. Safety rules are on SOS-17." },
      { type: "tip", text: "The free contact list and medical form are for the household. They stay on this device. Print a copy for the bag." }
    ]
  });

  add({
    id: "skills",
    nav: "Skills",
    menu: "Records",
    title: "Practical Skills",
    lede: "Practice once while the lights are on.",
    purpose: "Three skills already in the longer modules, kept here so they are easy to find.",
    buying: "No purchases required to practice.",
    checklist: [
      { id: "sk-1", text: "Filled and labeled one drinking-water container", productId: "WS-03" },
      { id: "sk-2", text: "Opened one can with the manual opener", productId: "EF-18" },
      { id: "sk-3", text: "Walked the warm-room plan and the exit", productId: "WM-THERM" }
    ],
    blocks: [
      { type: "h", text: "Water storage basics" },
      { type: "p", text: "Use clean food-grade containers. Fill them with treated tap water while the supply is safe. Label the date in large print. Store them cool and dark, away from fuel and chemicals. Replace home-filled water every six months. Details and the drinking-water calculator are on SOS-02." },
      { type: "h", text: "Manual can opener" },
      { type: "p", text: "Place the opener on the rim. Turn the handle steadily. Wash it after you practice. If the grip does not work for your hands, find a different opener before an outage, not during one. See SOS-03 and SOS-04." },
      { type: "h", text: "A warmer room" },
      { type: "p", text: "Close unused rooms. Cover drafts without blocking exits or vents. Bring people and pets into the smallest practical room you can leave quickly. Layer clothing and use blankets you already own. Do not use a fuel heater, an oven, or a candle. See SOS-05 and SOS-17." },
      { type: "tip", text: "Practice one skill this week. Familiarity lowers the stress later." }
    ]
  });

  add({
    id: "why",
    nav: "Why",
    menu: "Records",
    title: "Why Preparedness Matters",
    lede: "A few published figures that show why simple steps are worth doing.",
    purpose: "Context for why simple steps are worth doing. Each figure names its published source.",
    buying: "No products on this page.",
    checklist: [],
    blocks: [
      { type: "p", text: "In 2024, 38.5 million U.S. households, 29% of all households, were one person living alone. Source: U.S. Census Bureau, America’s Families and Living Arrangements, 2024." },
      { type: "p", text: "Fewer than a third of adults aged 50 to 80 had put together an emergency kit with essential supplies and medicines. Source: University of Michigan National Poll on Healthy Aging, September 2019." },
      { type: "p", text: "Only about a quarter of those who rely on electrically powered medical equipment had a backup power source. Source: University of Michigan National Poll on Healthy Aging, September 2019." },
      { type: "tip", text: "If you have no plan yet, use the First Response Bin and the five free steps on the overall checklist. If you have no supplies yet, start with what you already own, then look at the $25 tier on SOS-15." }
    ]
  });

  add({
    id: "contacts",
    kind: "contacts",
    nav: "Contacts",
    menu: "Records",
    title: "Emergency Contacts",
    lede: "Saved only on this device. Works offline. Not uploaded.",
    purpose: "A large-print list you can fill without an account. Print it for the kit and the wallet card.",
    buying: "Free. Include family, friends, neighbors, caregivers, doctors, pharmacy, equipment suppliers, management, utilities, local non-emergency numbers, transportation, and the veterinarian. Use 911 for immediate emergencies in the United States.",
    checklist: []
  });

  add({
    id: "medical",
    kind: "medical",
    nav: "Medical Form",
    menu: "Records",
    title: "Medical Information Form",
    lede: "Saved only on this device. Works offline. Not uploaded.",
    purpose: "The written medical list from SOS-10, in a form you can print. Share the paper only with people you trust.",
    buying: "Free. This form does not send information anywhere and it is not a medical record at a clinic.",
    checklist: []
  });

  add({
    id: "inventory",
    kind: "inventory",
    nav: "Inventory",
    menu: "Records",
    title: "My Inventory",
    lede: "A free-form list of what you already own.",
    purpose: "Separate from product-card ownership and from kit checklists. Use it for items that do not have a card.",
    buying: "Nothing is priced here.",
    checklist: []
  });


  // ----- Revision 8/9 additions (December 2026) -----
  add({
    id: "prepared",
    kind: "prepared",
    nav: "Be Prepared",
    menu: "Start",
    title: "Be Prepared",
    lede: "Prepping one step at a time. Choose what best fits your needs.",
    checklist: []
  });

  add({
    id: "resources",
    kind: "resources",
    nav: "Resources",
    menu: "Start",
    title: "Resources",
    lede: "Supplies, kits, help directories and planning tools in one place.",
    checklist: []
  });

  add({
    id: "help",
    kind: "help",
    nav: "Emergency Help & Agencies",
    menu: "Resources",
    title: "Emergency Help & Resources",
    lede: "Find food, safe drinking water, shelter and assistance before, during and after an emergency.",
    purpose: "Free assistance directories you can use without an account. For an immediate emergency in the United States, call 911.",
    checklist: [],
    blocks: [
      { type: "dial" },
      { type: "directory", title: "I need help with…", rows: [
        { need: "Food and safe drinking water", where: [{ label: "211.org", url: "https://www.211.org/" }, { label: "FeedingAmerica.org", url: "https://www.feedingamerica.org/find-your-local-foodbank" }, "Local emergency management"] },
        { need: "Emergency shelter", where: [{ label: "RedCross.org", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/find-an-open-shelter.html" }, "Local emergency management"] },
        { need: "Government financial assistance", where: [{ label: "DisasterAssistance.gov", url: "https://www.disasterassistance.gov/" }] },
        { need: "Disaster recovery", where: [{ label: "FEMA.gov", url: "https://www.fema.gov/" }] },
        { need: "Power outages and water advisories", where: ["Local electric and water providers"] },
        { need: "Warming and cooling centers", where: [{ label: "211", url: "https://www.211.org/" }, "Local emergency management"] },
        { need: "Weather warnings", where: [{ label: "Weather.gov", url: "https://www.weather.gov/" }] },
        { need: "Evacuation and local alerts", where: ["State and local emergency management", { label: "USA.gov/state-emergency-management", url: "https://www.usa.gov/state-emergency-management" }] },
        { need: "Assistance for seniors", where: [{ label: "Eldercare.acl.gov", url: "https://eldercare.acl.gov/" }] }
      ] },
      { type: "h", text: "Find your local emergency management office" },
      { type: "p", text: "Choose your state in the official USA.gov directory. It links to each state's emergency management agency, which lists county and city offices, shelters and local alert sign-ups. You can also dial 211 and ask for your local emergency management office." },
      { type: "links", items: [{ label: "State emergency management directory (USA.gov)", url: "https://www.usa.gov/state-emergency-management" }] },
      { type: "tip", text: "Official alerts: sign up for your county or city alert service and keep Wireless Emergency Alerts turned on in your phone settings. This guide does not send alerts or live updates." },
      { type: "h", text: "Keep a copy that works offline" },
      { type: "p", text: "Print this page or save your own numbers on the Emergency Contacts page of this guide. Add your county emergency management office, utilities, building management, pharmacy and doctors. Directory last checked: December 2026." },
      { type: "xref", items: [["contacts", "Emergency Contacts (saved on this device)"], ["medical", "Medical Information Form"]] },
      { type: "print", label: "Print this directory" }
    ]
  });

  add({
    id: "pantry",
    nav: "Emergency Pantry",
    menu: "Resources",
    title: "Emergency Pantry",
    lede: "Shop your pantry first!",
    checklist: [],
    blocks: [
      { type: "p", text: "This is a sample list of primarily shelf-stable products. Choose only foods you and your household enjoy based on dietary needs, budget and available storage space." },
      { type: "fold", title: "Canned meats and proteins", items: ["Tuna", "chicken", "salmon", "Spam", "Vienna sausages", "corned beef", "canned ham", "canned beans", "baked beans"] },
      { type: "fold", title: "Canned meals and soups", items: ["Chicken noodle, tomato, vegetable and chunky soups", "beef stew", "chili", "ravioli", "spaghetti and meatballs", "canned pasta meals"] },
      { type: "fold", title: "Canned vegetables", items: ["Green beans", "corn", "peas", "carrots", "mixed vegetables", "potatoes", "tomatoes"] },
      { type: "fold", title: "Fruits and shelf-stable desserts", items: ["Peaches", "pears", "pineapple", "mandarin oranges", "fruit cocktail", "applesauce cups", "shelf-stable pudding and gelatin cups", "dried fruit and raisins"] },
      { type: "fold", title: "Instant and easy-preparation foods", items: ["Instant mashed potatoes", "instant rice", "instant pasta and noodle packets", "macaroni and cheese", "ramen", "instant soups", "instant oatmeal", "instant grits", "powdered whole eggs", "powdered milk", "Butter Buds", "bouillon"] },
      { type: "fold", title: "Breakfast foods", items: ["Dry cereal", "granola", "breakfast bars", "shelf-stable milk and plant milk"] },
      { type: "fold", title: "Sandwiches and no-cook foods", items: ["Peanut butter", "jelly or jam", "tuna and chicken pouches", "shelf-stable summer sausage, pepperoni and cheese", "beef jerky", "crackers", "tortillas"] },
      { type: "fold", title: "Protein and nutritional supplements", items: ["Protein shakes", "Ensure or Boost", "protein bars", "granola bars", "nuts", "trail mix"] },
      { type: "fold", title: "Beverages", items: ["Bottled drinking water", "instant and regular coffee", "tea bags", "hot chocolate", "powdered apple cider", "powdered creamer", "shelf-stable juice", "electrolyte drink packets"] },
      { type: "fold", title: "Seasonings and condiments", items: ["Salt and pepper", "sugar", "artificial sweeteners", "honey", "cooking oil", "individual mayonnaise packets", "mustard", "ketchup", "favorite spices"] },
      { type: "fold", title: "Sweets and comfort foods", items: ["Milk and dark chocolate", "hard candy", "cookies", "mints", "snack cakes"] },
      { type: "fold", title: "Salty snacks", items: ["Potato chips", "pretzels", "ready-to-eat popcorn", "cheese crackers", "snack mixes"] },
      { type: "fold", title: "Fresh foods — when advance warning is available", items: ["Apples", "oranges", "bananas", "other fresh fruit", "bread", "bagels", "muffins", "store-bought pastries and desserts"] },
      { type: "fold", title: "Disposable dining and cleanup supplies", items: ["Paper plates, bowls and cups", "hot beverage cups", "plastic forks, knives and spoons", "napkins", "paper towels", "disposable aluminum pans", "garbage bags"] },
      { type: "fold", title: "Pantry essentials and accessories", items: ["Manual can opener", "digital food thermometer", "refrigerator/freezer thermometer", "insulated thermos", "food storage bags"] },
      { type: "fold", title: "Babies and children", items: ["Safe drinking water and familiar, age-appropriate foods you can serve without cooking", "Ready-to-feed formula if your baby uses formula. Never add water to it or dilute formula.", "The cup or spoon your child likes, and clean feeding supplies", "Check every food for allergies"] },
      { type: "h", text: "Shopping and safety reminders" },
      { type: "p", text: "Shop Dollar Tree, Walmart, Aldi, local grocery stores or warehouse clubs; compare unit prices. Choose familiar foods, easy-open packages and single servings. Prioritize no-cook meals; reserve safe water for preparation. Follow cooking and storage labels, rotate supplies and discard unsafe perishables. See Water and Storage for water and Emergency Cooking and Food Preparation for safe food preparation." },
      { type: "xref", items: [["babies", "Babies & Kids"], ["sos02", "Water and Storage"], ["sos04", "Emergency Cooking and Food Preparation"], ["sos17", "Safety First"], ["sos03", "Emergency Food supply cards"]] },
      { type: "h", text: "A simple 7- or 14-day plan" },
      { type: "p", text: "Example for one adult: plan three meals and snacks per day. This is a shopping framework, not a prescribed diet. Adjust portions for energy, medical and dietary needs." },
      { type: "table", head: ["Food group", "7 days", "14 days"], rows: [["Breakfast portions", "7", "14"], ["Lunch portions", "7", "14"], ["Dinner portions", "7", "14"], ["Fruit/vegetable sides", "14", "28"], ["Snack portions", "14", "28"]] },
      { type: "p", text: "Example no-cook day. Breakfast: shelf-stable milk, cereal and fruit cup. Lunch: tuna pouch, crackers and applesauce. Dinner: ready-to-eat beans, canned vegetables and crackers. Snacks: nut butter, nutrition shake or bars. Adjust amounts to meet individual needs." },
      { type: "h", text: "Accessibility and food safety" },
      { type: "p", text: "Use easy-open single servings, familiar textures and foods appropriate for allergies or medical diets. Store food within easy reach. Rotate stock and follow package dates and storage instructions. Discard cans that are bulging, leaking, deeply dented or heavily rusted." },
      { type: "warn", text: "During a power outage, keep the refrigerator and freezer doors closed. An unopened refrigerator keeps food cold for about 4 hours; a full freezer holds its temperature for about 48 hours, a half-full freezer about 24 hours. Keep appliance thermometers in both: the refrigerator should be at 40°F or below and the freezer at 0°F or below. If the power is out longer than 4 hours, move perishables to a cooler with ice. Discard refrigerated perishable food after 4 hours without power, or once it has been above 40°F for 2 hours or more (1 hour if it is above 90°F). Frozen food that still has ice crystals or is at 40°F or below can be refrozen or cooked. Never taste food to decide whether it is safe; you cannot rely on appearance or odor. When in doubt, throw it out." },
      { type: "links", items: [{ label: "Food safety during a power outage (FoodSafety.gov)", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }, { label: "Keeping food safe during an emergency (USDA FSIS)", url: "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/keeping-food-safe-during" }, { label: "Food and water safety during power outages (FDA)", url: "https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods" }] },
      { type: "print", label: "Print the pantry list" }
    ]
  });

  add({
    id: "athomecare",
    nav: "At-Home Care",
    menu: "Who it's for",
    title: "At-Home Care",
    lede: "For anyone supporting another person at home, at any age.",
    purpose: "A short plan for caregivers and the people they support: who steps in, how you check in, and how care continues when the power or the usual help is out.",
    buying: "Start with what the household already has: medications, supplies for a few extra days, chargers and printed contacts. Ask the doctor and the equipment supplier before buying any backup power.",
    checklist: [],
    blocks: [
      { type: "p", text: "Care at home depends on routines: medications on time, equipment that works, and people who show up. An emergency can interrupt all three. Plan with the person you support, and keep the plan where others can find it." },
      { type: "list", title: "Backup caregivers", items: ["Name at least two people who can step in if the usual caregiver cannot get there.", "Write down the daily routine: medications, meals, mobility help, personal care and anything the person prefers.", "Give a trusted backup a spare key and building access information."] },
      { type: "list", title: "Check-ins", items: ["Arrange for people in the support network to check in regularly by phone, text or visit.", "Decide together in advance who will check on the person in person if nobody can reach them.", "For an immediate emergency in the United States, call 911."] },
      { type: "list", title: "Care contacts", items: ["Doctors, pharmacy, home health agency, equipment supplier and insurance, written on paper and saved on the phone.", "A current medication list with doses, allergies and conditions, plus the style and serial numbers of medical devices.", "Consider a medical alert ID tag or bracelet.", "Keep the Medical Information Form and Emergency Contacts from this guide printed and up to date."] },
      { type: "list", title: "Essential supplies", items: ["Talk to the doctor or pharmacist about keeping several days of medications on hand.", "For medicines that need refrigeration, keep a cooler and ice packs. CDC: if the power is out for a day or more, throw away refrigerated medicine unless its label says otherwise; if a life depends on it, keep using it until a new supply is available, and ask a pharmacist.", "Personal-care, wound-care and hygiene supplies for several days.", "Spare glasses, hearing-aid batteries, chargers and a power bank.", "Easy-to-eat food and drinking water for both the person and the caregiver.", "A room thermometer and a refrigerator thermometer, so you know when to move and what food is still safe."] },
      { type: "list", title: "Equipment and power", items: ["For oxygen, CPAP, powered beds, lifts or other powered equipment, make a power plan with the doctor and the equipment supplier: battery runtime, backup power and an alternate powered location.", "Keep a backup oxygen supply if the person uses oxygen, extra batteries for powered wheelchairs and scooters, and a manual wheelchair as backup if possible.", "Tell your electric utility if someone in the home depends on powered medical equipment; many utilities keep a priority list.", "If the person receives dialysis or other regular treatment, know more than one facility that can provide it.", "Ask your local emergency management office whether it keeps a voluntary registry for people with disabilities or medical needs.", "Change treatment only on the clinician's advice. Never run a generator indoors, and never use a gas range, oven or portable camp stove to heat the home. Keep working carbon monoxide alarms with battery backup."] },
      { type: "list", title: "Accessible transport and evacuation", items: ["Identify accessible transport and a heated or cooled place to go.", "Plan for mobility aids, medications, equipment, service animals and pets.", "Ask building management about evacuation procedures and accessible exits. Do not rely on elevators during a fire."] },
      { type: "xref", items: [["seniors", "Living Independently 55+"], ["medical", "Medical Information Form"], ["contacts", "Emergency Contacts"], ["sos10", "Medical and First Aid"], ["sos17", "Safety First"], ["help", "Emergency Help & Agencies"]] },
      { type: "links", items: [{ label: "Preparedness for people with disabilities (Ready.gov)", url: "https://www.ready.gov/people-disabilities" }, { label: "Preparedness for older adults (Ready.gov)", url: "https://www.ready.gov/older-adults" }, { label: "Caregivers (Ready.gov)", url: "https://www.ready.gov/caregivers" }, { label: "Power outages and medicine (CDC)", url: "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html" }] }
    ]
  });

  // Revision 10: Babies & Kids, the fifth household guide.
  add({
    id: "babies",
    nav: "Babies & Kids",
    menu: "Who it's for",
    title: "Babies & Kids",
    lede: "What would you need if the power went out just before supper and stayed off overnight?",
    purpose: "Start with what your child uses between dinner and breakfast. Then add what you would need if you had to leave.",
    buying: "Start with what you already have. Shared items such as the thermometers, lights and first aid kit count once per household. Baby and child supplies are listed without store links. Choose what your child already uses.",
    printable: {
      title: "Babies & Kids | Printable checklist",
      intro: "Check what you have and cross out what you don’t need. Circle anything you still need to pick up. Keep a copy with each regular caregiver.",
      groups: [["At home", "bk-h"], ["Ready to take with you", "bk-t"]],
      blanks: { title: "Our backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated place to stay"], ["Who can drive us", "Phone"], ["Backup caregiver", "Phone"]] }
    },
    checklist: [
      { id: "bk-h1", text: "Battery room thermometer and spare batteries", productId: "WM-THERM" },
      { id: "bk-h2", text: "Refrigerator thermometer and a cooler with ice packs", productId: "EF-19" },
      { id: "bk-h3", text: "Battery lantern, headlamp, charged power bank and phone cable", productId: "LP-02" },
      { id: "bk-h4", text: "Safe water, familiar no-cook foods, cups, utensils and manual can opener", productId: "EF-18" },
      { id: "bk-h5", text: "Usual feeding supplies, clean bottles and nipples, ready-to-feed formula if used" },
      { id: "bk-h6", text: "Diapers or pull-ups, wipes, diaper cream, soap and disposal bags" },
      { id: "bk-h7", text: "Dry layers, warm pajamas, socks and spare outfits in current sizes" },
      { id: "bk-h8", text: "For babies, a fitted sleep sack, portable crib and fitted sheet" },
      { id: "bk-h9", text: "First aid kit, medical thermometer, medicines and dosing syringe", productId: "MD-KIT" },
      { id: "bk-t1", text: "Water, food, feeding supplies, medicines, diapers, wipes and a change of clothes" },
      { id: "bk-t2", text: "Favorite stuffed animal, blanket or “comfy” (for babies, awake time only)" },
      { id: "bk-t3", text: "Small toys, games, playing cards, books or coloring supplies" },
      { id: "bk-t4", text: "Paper contacts, allergies, care instructions and a recent photo of each child" },
      { id: "bk-t5", text: "Phone, charger, light, baby carrier if used and appropriate car seat for each child" }
    ],
    blocks: [
      { type: "h", text: "First, get everyone settled" },
      { type: "p", text: "Gather in a room where you can close the door to hold in warmth. Set out a battery lantern, check the room thermometer and call someone who can offer a heated place to stay. Arrange a ride early if roads may ice over." },
      { type: "h", text: "Feeding and clean water" },
      { type: "p", text: "Set aside safe drinking water and familiar, age-appropriate foods. Pack the cup or spoon your child likes. Choose foods you can serve without cooking and check for allergies." },
      { type: "p", text: "If breastfeeding, plan for feeds during the outage. If you pump, have a manual option or backup power. For formula-fed babies, ready-to-feed formula is the safest emergency choice. Pack clean feeding supplies. Never add water to ready-to-feed formula or stretch formula by diluting it." },
      { type: "p", text: "Check the refrigerator thermometer. Aim for 40°F or below and keep the door closed. Without power, a closed refrigerator generally keeps food cold for about four hours. After that, discard perishable food unless you know it stayed at 40°F or below. Follow separate storage guidance for breast milk and formula." },
      { type: "h", text: "Comfort & Play" },
      { type: "p", text: "Let each child choose a favorite stuffed animal, blanket or “comfy” and a few things to do without electricity. A familiar bedtime story can help an unfamiliar place feel more like home." },
      { type: "warn", text: "For babies under one, stuffed animals, comfort blankets and toys are for awake, supervised time only. They never go in the crib, bassinet or play yard. A familiar bedtime story or routine can comfort a baby without anything in the sleep space." },
      { type: "p", text: "Babies and toddlers may like a board book or a favorite toy. For older kids, try playing cards, travel games, puzzles, crayons and a drawing pad. A round of I Spy takes no packing at all." },
      { type: "h", text: "Keeping children warm" },
      { type: "p", text: "Watch the room temperature and how your child is doing. If you cannot keep the room comfortably warm, go to a heated location while travel is safe. Babies lose heat quickly. Don’t wait for a particular thermometer reading." },
      { type: "h", text: "Babies under one year" },
      { type: "p", text: "Start with dry, fitted clothing. In general, use no more than one layer more than you would wear to feel comfortable. A properly fitted, unweighted sleep sack can add warmth. Check baby’s chest. If it feels hot or baby is sweating, remove a layer." },
      { type: "p", text: "For every sleep, place baby on their back in their own crib, bassinet or portable play yard with a firm, flat mattress and only a fitted sheet. Keep the sleep space free of soft objects and loose bedding: no pillows, blankets, bumpers, stuffed animals or toys. Keep baby’s head uncovered indoors. Skip adult beds, bed tents, heating pads and hot water bottles." },
      { type: "h", text: "Toddlers and school-age children" },
      { type: "p", text: "Change damp clothing promptly. Try warm pajamas, dry socks and a fleece layer. Keep a spare outfit handy. During the day, move play away from drafts and cold floors. Try a dance break or a game of follow-the-leader." },
      { type: "h", text: "When to get help" },
      { type: "warn", text: "Call 911 if you suspect hypothermia. A baby may have cold, bright red skin and very little energy. An older child may become confused, unusually sleepy or clumsy, or have slurred speech. Move them somewhere warm and replace wet clothing with dry layers while help is on the way." },
      { type: "h", text: "Grandparents and other caregivers" },
      { type: "p", text: "If a parent cannot get home tonight, who can help? Keep a paper copy of contacts, allergies, feeding routines, medicine instructions and pickup permissions. Agree on a meeting place and who has a suitable car seat. Check clothing and diaper sizes each fall and as children grow." },
      { type: "group", title: "Supplies already in this guide", productIds: ["WM-THERM", "EF-19", "LP-02", "LP-01", "LP-07", "EF-18", "MD-KIT", "MD-THERM"] },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos05", "Warmth & Shelter"], ["pantry", "Emergency Pantry"], ["sos10", "Medical and First Aid"], ["sos14", "Evacuation and Go Bags"], ["sos12", "Vehicle Preparedness"], ["families", "Singles & Families"]] },
      { type: "links", items: [
        { label: "Keeping kids warm during a winter power outage (American Academy of Pediatrics)", url: "https://www.healthychildren.org/English/tips-tools/ask-the-pediatrician/Pages/warm-when-the-power-goes-out.aspx" },
        { label: "Safe sleep, wearable blankets and overheating (American Academy of Pediatrics)", url: "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Preventing-SIDS.aspx" },
        { label: "A parent’s guide to safe sleep (American Academy of Pediatrics)", url: "https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx" },
        { label: "Infant feeding during emergencies (CDC)", url: "https://www.cdc.gov/infant-feeding-emergencies-toolkit/php/faqs.html" },
        { label: "Breast milk storage and preparation (CDC)", url: "https://www.cdc.gov/breastfeeding/breast-milk-preparation-and-storage/handling-breastmilk.html" },
        { label: "Food safety during power outages (FoodSafety.gov)", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" },
        { label: "Recognizing hypothermia in babies and adults (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/recognizing-hypothermia.html" }
      ] }
    ]
  });


  // Revision 8: no SOS-01…SOS-24 codes in anything people see (titles, menus, search, print, cross-links).
  // Internal ids and page addresses stay the same.
  const CODE_NAMES = {
    "01": "Lighting and Power", "02": "Water and Storage", "03": "Emergency Food", "04": "Food Preparation",
    "05": "Warmth & Shelter", "06": "Weatherproofing", "07": "Weather Emergencies", "08": "Sanitation and Hygiene",
    "09": "Living Independently 55+", "10": "Medical and First Aid", "11": "Communication and Home Safety",
    "12": "Vehicle Preparedness", "13": "Pets", "14": "Go Bags", "15": "Budget Kits", "16": "Specialty Kits", "17": "Safety First"
  };
  function plain(text) {
    if (typeof text !== "string" || text.indexOf("SOS-") === -1) return text;
    return text
      .replace(/^SOS-\d\d\s*·\s*/, "")
      .replace(/^SOS-\d\d\s+(?=[A-Z])/, "")
      .replace(/\s*·\s*SOS-\d\d$/, "")
      .replace(/\s*\(SOS-\d\d\)/g, "")
      .replace(/SOS-01 through SOS-08/g, "the topic guides from Lighting and Power through Sanitation and Hygiene")
      .replace(/SOS-(\d\d) (?=(\w+))/g, function (m, n, next) { const name = CODE_NAMES[n]; return name && name.indexOf(next) === 0 ? "" : m; })
      .replace(/SOS-(\d\d)/g, function (m, n) { return CODE_NAMES[n] || m; });
  }
  function plainAll(obj) {
    if (Array.isArray(obj)) return obj.map(plainAll);
    if (obj && typeof obj === "object") { Object.keys(obj).forEach(function (k) { if (k !== "id" && k !== "productId" && k !== "productIds") obj[k] = plainAll(obj[k]); }); return obj; }
    return plain(obj);
  }
  S.forEach(plainAll);
  (window.SOS_PRODUCTS || []).forEach(plainAll);
  window.SOS_PLAIN = plain;

  window.SOS_HOME_CARDS = [
    { href: "firstbin", icon: "🧰", title: "First Response Bin", text: "The first five minutes. A small bin by the bed, not a go bag.", border: "#2563eb", color: "#1e3a8a" },
    { href: "checklist", icon: "📋", title: "Overall Checklist", text: "Short lists from every module, plus five free steps.", border: "#2563eb", color: "#1e3a8a" },
    { href: "sos15", icon: "💵", title: "Budget Kits", text: "$25, $50, $100, and $200. Start with what you already own.", border: "#16a34a", color: "#166534" },
    { href: "about", icon: "♡", title: "About Us", text: "Our story. Why this guide is for smaller homes.", border: "#2563eb", color: "#1e3a8a" },
    { href: "seniors", icon: "🤲", title: "Seniors", text: "Mobility, medications, and a plan for help.", border: "#2563eb", color: "#1e3a8a" },
    { href: "students", icon: "🎓", title: "Students and Dorms", text: "Small space, campus rules, no open flame.", border: "#16a34a", color: "#166534" },
    { href: "apartments", icon: "🏢", title: "Apartments and Condos", text: "Renter-friendly steps and shared-building limits.", border: "#2563eb", color: "#1e3a8a" },
    { href: "families", icon: "🏠", title: "Singles and Families", text: "Same modules, scaled per person.", border: "#16a34a", color: "#166534" },
    { href: "sos12", icon: "🚗", title: "Vehicle", text: "Supplies for a trip that turns into a long wait.", border: "#2563eb", color: "#1e3a8a" },
    { href: "sos13", icon: "🐾", title: "Pets", text: "Food, water, a carrier, and records for each animal.", border: "#16a34a", color: "#166534" },
    { href: "sos14", icon: "🎒", title: "Go Bag", text: "The 14-item list first. Older lists stay folded.", border: "#2563eb", color: "#1e3a8a" },
    { href: "sos17", icon: "🛡️", title: "Safety First", text: "Fire, fuel, and carbon monoxide. Read before you buy fuel gear.", border: "#f59e0b", color: "#9a3412" },
    { href: "sos01", icon: "🏮", title: "Lighting and Power", text: "Battery light first. Fuel lamps stay link-held.", border: "#16a34a", color: "#166534" },
    { href: "sos02", icon: "💧", title: "Water", text: "A gallon per person per day to start.", border: "#2563eb", color: "#1e3a8a" },
    { href: "sos03", icon: "🧺", title: "Food", text: "Grouped foods with preparation labels.", border: "#16a34a", color: "#166534" },
    { href: "sos05", icon: "🌡️", title: "Warmth", text: "Warm people, not the whole apartment.", border: "#16a34a", color: "#166534" },
    { href: "sos08", icon: "🧴", title: "Sanitation", text: "Dignity and waste containment when the water stops.", border: "#2563eb", color: "#1e3a8a" }
  ];

  window.SOS_FIRST_FIVE = [
    { id: "ff-1", text: "Identify supplies you already own" },
    { id: "ff-2", text: "Choose a safe room and note the exits" },
    { id: "ff-3", text: "Find flashlights and check batteries" },
    { id: "ff-4", text: "Locate three days of shelf-stable food and plan water" },
    { id: "ff-5", text: "Create an emergency contact list" }
  ];
})();
