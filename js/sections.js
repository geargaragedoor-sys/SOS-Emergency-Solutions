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
  "id": "homeowners",
  "nav": "Homeowners",
  "menu": "Who it's for",
  "title": "Homeowners",
  "lede": "Prepare your home for power outages, winter storms and other emergencies. Start with the essentials for your household, then add supplies that protect your property and help you manage longer outages.",
  "checklist": [
    {
      "id": "homeowners-c1",
      "text": "Review the household essentials checklist and pantry supplies."
    },
    {
      "id": "homeowners-c2",
      "text": "Gather battery lights, phone charging supplies, a weather radio, blankets and printed contacts."
    },
    {
      "id": "homeowners-c3",
      "text": "Write down utility and qualified repair service contacts."
    },
    {
      "id": "homeowners-c4",
      "text": "Keep insurance information and important documents together."
    },
    {
      "id": "homeowners-c5",
      "text": "Prepare a go-bag and a backup place to stay for your household and pets."
    }
  ],
  "blocks": [
    {
      "type": "fold",
      "title": "Household essentials",
      "items": [
        "Start with the supplies you already own and use the free checklist to fill gaps.",
        "Plan for household members and pets; discuss personal medication needs with your pharmacist."
      ]
    },
    {
      "type": "xref",
      "items": [
        [
          "checklist",
          "Master Preparedness Checklist"
        ],
        [
          "pantry",
          "Emergency pantry"
        ],
        [
          "sos11",
          "Communication and home safety"
        ]
      ]
    },
    {
      "type": "fold",
      "title": "Protect your property",
      "items": [
        "Locate utility controls and keep the contact information for qualified professionals.",
        "Make a list of property supplies that fit your home, including leak alarms, suitable flood barriers and document storage."
      ]
    },
    {
      "type": "xref",
      "items": [
        [
          "sos06",
          "Weatherproofing"
        ],
        [
          "winter-ice",
          "Winter & Ice Preparedness"
        ]
      ]
    },
    {
      "type": "fold",
      "title": "Power and warmth planning",
      "items": [
        "Review your current lighting, phone power and warmth supplies.",
        "Consult the existing safety and warmth guides before choosing equipment."
      ]
    },
    {
      "type": "xref",
      "items": [
        [
          "sos01",
          "Lighting and power"
        ],
        [
          "sos05",
          "Warmth and shelter"
        ],
        [
          "sos17",
          "Safety First"
        ]
      ]
    },
    {
      "type": "fold",
      "title": "Prepare to leave",
      "items": [
        "Identify a backup place to stay and transportation options.",
        "Plan for family, pets and any equipment or assistance you need."
      ]
    },
    {
      "type": "xref",
      "items": [
        [
          "sos14",
          "Evacuation and go bags"
        ],
        [
          "contacts",
          "Emergency contacts"
        ],
        [
          "help",
          "Emergency Help & Resources"
        ]
      ]
    }
  ]
});

  add({
  "id": "winter-ice",
  "nav": "Winter & Ice Preparedness",
  "menu": "Modules",
  "title": "Winter & Ice Preparedness",
  "lede": "Prepare before the temperature drops. Focus on staying warm, keeping your home safe and avoiding unnecessary travel.",
  "checklist": [
    {
      "id": "winter-ice-c1",
      "text": "Charge phones and check battery lighting."
    },
    {
      "id": "winter-ice-c2",
      "text": "Gather winter clothing and blankets."
    },
    {
      "id": "winter-ice-c3",
      "text": "Check local weather and road alerts."
    },
    {
      "id": "winter-ice-c4",
      "text": "Plan where to stay and who to contact if conditions worsen."
    }
  ],
  "blocks": [
    {
      "type": "fold",
      "title": "Before a winter storm",
      "items": [
        "Review your emergency kit, pantry, batteries and contacts.",
        "Identify a backup location before the storm."
      ]
    },
    {
      "type": "fold",
      "title": "Personal warmth and home protection",
      "items": [
        "Gather dry winter clothing, suitable boots and spare blankets.",
        "Review the existing warmth and weatherproofing guides for guidance specific to your home."
      ]
    },
    {
      "type": "xref",
      "items": [
        [
          "sos05",
          "Warmth and shelter"
        ],
        [
          "sos06",
          "Weatherproofing"
        ],
        [
          "microclimate",
          "Microclimate Heating — planning basics"
        ]
      ]
    },
    {
      "type": "fold",
      "title": "Snow, ice and travel",
      "items": [
        "Check forecasts and local road advisories before travelling.",
        "Review your vehicle preparedness kit and arrange help with snow or ice removal as needed."
      ]
    },
    {
      "type": "dial",
      "items": [
        [
          "511",
          "Road & travel information where available"
        ]
      ]
    },
    {
      "type": "xref",
      "items": [
        [
          "sos12",
          "Vehicle preparedness"
        ],
        [
          "homeowners",
          "Homeowners"
        ],
        [
          "help",
          "Emergency Help & Resources"
        ]
      ]
    }
  ]
});

  add({
  "id": "microclimate",
  "nav": "Microclimate Heating — planning basics",
  "menu": "Modules",
  "title": "Microclimate Heating — planning basics",
  "lede": "Plan ahead for cold-weather outages. Start with your existing warmth supplies and a backup location.",
  "checklist": [
    {
      "id": "microclimate-c1",
      "text": "Gather spare dry clothing and blankets."
    },
    {
      "id": "microclimate-c2",
      "text": "Review the household warmth checklist."
    },
    {
      "id": "microclimate-c3",
      "text": "Identify a nearby alternative place to stay."
    },
    {
      "id": "microclimate-c4",
      "text": "Write down local assistance contacts."
    }
  ],
  "blocks": [
    {
      "type": "p",
      "text": "This planning guide covers basic preparation. Detailed shelter and heating configurations are undergoing safety review and are not included here."
    },
    {
      "type": "xref",
      "items": [
        [
          "sos05",
          "Warmth & Shelter"
        ],
        [
          "winter-ice",
          "Winter & Ice Preparedness"
        ],
        [
          "homeowners",
          "Homeowners"
        ],
        [
          "help",
          "Emergency Help & Resources"
        ]
      ]
    }
  ]
});

  add({
  "id": "contact",
  "nav": "Contact Us",
  "menu": "About",
  "title": "Contact Us",
  "lede": "Looking to bring SOS Emergency Solutions to your community or organization? We love partnering with property managers, apartment and condo communities, senior living facilities, universities, and healthcare providers to help people stay prepared.",
  "checklist": [],
  "blocks": [
    {
      "type": "p",
      "text": "Whether you're reaching out about a partnership, sponsorship, marketing opportunity, product idea, or a general question, we’d love to connect."
    },
    {
      "type": "links",
      "items": [
        {
          "label": "Email sosprepguide@gmail.com",
          "url": "mailto:sosprepguide@gmail.com"
        }
      ]
    },
    {
      "type": "p",
      "text": "For immediate emergencies, call 911. For local community assistance, call 211. SOS is not an emergency response service."
    }
  ],
  "kind": "policy"
});

  add({
    id: "about",
    kind: "about",
    nav: "About Us",
    menu: "Start",
    title: "About Us · Our Story",
    lede: "Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.",
    purpose: "Family-owned and built from experience. Free safety guides, checklists, and printable forms for apartments, condos, dorms, adults 55+, and families with babies and littles.",
    printable: {
      title: "About Us | Printable Checklist",
      intro: "New to SOS Emergency Solutions? Print this starter card and check off your first steps at your own pace.",
      groups: [["At-Home First Steps (Free Today)", "about-h"], ["Go-Bag Essentials (Start Small)", "about-g"]],
      blanks: {
        title: "Handwritten Backup Plan",
        note: "Keep a printed copy by your bed and one in your go-bag. An out-of-area contact can check news, fuel availability, and local resources for you. Call 2-1-1 for local shelter and disaster assistance.",
        rows: [
          ["Out-of-area contact", "Phone and text check-in plan"],
          ["Building manager or RA, utility outage, and non-emergency numbers"],
          ["Medications, allergies, doctors, and pet care"]
        ]
      },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "about-h1", text: "Gather extra blankets, flashlights, spare batteries, and ready-to-eat food you already own" },
      { id: "about-h2", text: "Test your smoke and carbon monoxide alarms" },
      { id: "about-h3", text: "Set aside dry wool or fleece layers, warm socks, and hats. Warm the body, not the whole unit." },
      { id: "about-h4", text: "Build toward at least one gallon of safe water per person per day for drinking, food prep, and basic hygiene. Set aside extra for pets." },
      { id: "about-g1", text: "Choose a backpack or duffel you already own and check that you can carry it when packed" },
      { id: "about-g2", text: "Pack a light, whistle, bottles of water, easy-to-eat snacks, and a change of warm socks and layers" },
      { id: "about-g3", text: "Protect copies of your photo ID and medical list in a waterproof pouch. Pack an emergency prescription supply as arranged with your pharmacist." }
    ],
    blocks: [
      { type: "list", title: "Where This Guide Started", items: [
        "Virginia ice storms taught us how fast a normal day can turn dark and cold when the power goes out.",
        "After Hurricane Helene hit Western North Carolina in 2024, our relatives went without power, running water, or internet for two weeks or longer. From Virginia, we followed local news, told them where gas was still available, and ordered supplies to send their way.",
        "Gas was scarce and store shelves emptied fast. Everyday routines meant cooling boiled water in a bucket to wash hair and figuring out how to flush a toilet without running water. Asheville lifted its systemwide boil-water notice on November 18, 2024, more than seven weeks after the storm reached the city."
      ] },
      { type: "links", items: [{ label: "City of Asheville water recovery update", url: "https://www.ashevillenc.gov/news/utility-billing-resumes-post-helene/" }] },
      { type: "list", title: "Why We Built Something Different", items: [
        "Most emergency advice assumes you have a garage, yard, generator, and storage space. We built SOS around the space and supplies people actually have.",
        "Apartment, condo, and dorm residents need supplies that fit and can be used safely indoors.",
        "Adults 55+ may need lighter supplies within easy reach and a backup plan if the elevator stops.",
        "Families with babies and littles need safe sleep options, familiar feeding supplies, and a few comforts. Singles, students, and busy families need a plan they can afford."
      ] },
      { type: "list", title: "Our Core Beliefs", items: [
        "Start with what you own. Pull out extra blankets, flashlights, and pantry staples before you spend.",
        "Keep it safe and practical. Choose battery LED lights, keep generators and outdoor stoves outside, and warm the body, not the whole unit.",
        "Go at your own pace. Each small step helps you prepare for the next outage."
      ] },
      { type: "p", text: "Maintaining dignity. Preserving independence. Building confidence." },
      { type: "p", text: "We built SOS so that when a storm cuts the power or the water stops running, you already have a plan that fits your home and the people who count on you." },
      { type: "h", text: "Next Steps in Your App" },
      { type: "xref", items: [
        ["firstbin", "First Response Bin · Your First Five Minutes"], ["sos17", "Safety First"],
        ["homeowners", "Homeowners"], ["apartments", "Apartments and Condos"], ["students", "Students and Dorm Rooms"],
        ["seniors", "Living Independently 55+"], ["babies", "Babies & Littles"], ["families", "Singles and Families"],
        ["review-standards", "Content Review & Safety Standards"]
      ] }
    ]
  });

  add({
    id: "review-standards",
    kind: "policy",
    nav: "Content Review & Safety Standards",
    menu: "About",
    title: "Content Review & Safety Standards",
    lede: "Reliable information. Responsible preparedness.",
    purpose: "SOS Emergency Solutions is committed to practical preparedness information supported by recognized, authoritative sources.",
    blocks: [
      { type: "h", text: "Our Commitment to Your Safety" },
      { type: "p", text: "SOS Emergency Solutions is committed to providing practical emergency preparedness information supported by recognized, authoritative sources." },
      { type: "p", text: "Our review process includes research from official safety and public-health agencies, seeking independent professional review of selected guidance, and ongoing content updates and corrections." },
      { type: "p", text: "We welcome qualified medical, fire-safety, emergency management and public-health professionals to participate in our content review program." },
      { type: "h", text: "Contact Us" },
      { type: "p", text: "For questions, corrections, or professional review inquiries, email SOS Emergency Solutions. Please do not send personal medical information. This inbox is not an emergency service." },
      { type: "links", items: [{ label: "sosprepguide@gmail.com", url: "mailto:sosprepguide@gmail.com" }] }
    ]
  });

  add({
    id: "firstbin",
    nav: "First Response Bin",
    menu: "Start",
    title: "First Response Bin · Your First Five Minutes",
    lede: "Simple Prepping. Own Pace. Safer Home. A small, labeled bin for the first few minutes of a sudden power outage or storm in your apartment, condo, dorm, or home.",
    printable: {
      title: "First Response Bin | Printable checklist",
      intro: "Print this page and mark your progress as you stock the bin at your own pace. Keep a separate packed go bag ready if you must leave.",
      groups: [["At-Home Bin Essentials (The First Five Minutes)", "fr-"], ["Go-Bag Essentials (Quick Grab If You Must Leave)", "frg-"]],
      blanks: { title: "Handwritten Backup Plan", note: "Write these in by hand. Keep one printed copy inside the bin lid and one by your bed. Include 2-1-1 for shelters, warming or cooling centers, and local outage assistance.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Utility outage and local non-emergency numbers"], ["Daily medications, allergies, and pet care instructions"]] },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "fr-1", text: "Hands-free headlamp in the bin and a separate light within reach of the bed", productId: "LP-01" },
      { id: "fr-2", text: "Backup flashlight or battery LED lantern", productId: "LP-03" },
      { id: "fr-3", text: "Matching spare AA or AAA batteries in their original packaging", productId: "LP-04" },
      { id: "fr-4", text: "Charged USB power bank and labeled cable for your phone", productId: "LP-07" },
      { id: "fr-5", text: "Battery AM/FM or NOAA weather radio for local information", productId: "CM-NOAA" },
      { id: "fr-6", text: "Emergency whistle to signal someone nearby", productId: "CM-WHISTLE" },
      { id: "fr-7", text: "Printed emergency contacts inside the lid" },
      { id: "fr-8", text: "Two or three easy-to-open bottles of drinking water", productId: "WS-02" },
      { id: "fr-9", text: "Ready-to-eat snacks, such as soft protein or granola bars", productId: "EF-10" },
      { id: "fr-10", text: "Reflective emergency blanket for quick body warmth", productId: "WM-MYLAR" },
      { id: "frg-1", text: "Lightweight backpack or duffel you can carry on your exit route" },
      { id: "frg-2", text: "ID, cash, and spare keys in a waterproof pouch", productId: "PT-POUCH" },
      { id: "frg-3", text: "Three to seven days of medications if approved by your pharmacist, plus a medical list and any glasses, hearing-aid batteries, or mobility items you need" },
      { id: "frg-4", text: "Bottled water, snacks, a change of clothes, warm layers, and a rain poncho" },
      { id: "frg-5", text: "Personal light, whistle, and charged power bank" }
    ],
    blocks: [
      { type: "list", title: "How to Use This Bin", items: [
        "Keep light, alerts, and a few comfort items together for the first five minutes. Use a separate go bag for evacuation and keep longer-term supplies at home.",
        "Start with flashlights, spare batteries, and a charging cord you already have. Fill the gaps as your budget allows.",
        "Keep the bin near the front of the closet, under the bed, or on a waist-height shelf. Keep a separate light within arm’s reach of the bed and keep the exit route clear.",
        "Check batteries and power bank charge every few months. Restock the bin after each use."
      ] },
      { type: "h", text: "Bin Supplies" },
      { type: "group", title: "Light & Spare Batteries", compact: true, productIds: ["LP-01", "LP-03", "LP-02", "LP-04", "LP-05"] },
      { type: "group", title: "Phone Power & Weather Alerts", compact: true, productIds: ["LP-07", "LP-08", "CM-NOAA", "CM-AMFM"] },
      { type: "group", title: "Signal, Water, Snacks & Body Warmth", compact: true, productIds: ["CM-WHISTLE", "WS-02", "EF-10", "WM-MYLAR"] },
      { type: "p", text: "Use a whistle as a backup signal. For a life-threatening emergency, call 911 if you can. Text only if calling isn’t possible and text-to-911 is available locally." },
      { type: "h", text: "Next Steps in Your App" },
      { type: "p", text: "Fill out your Emergency Contacts and Medical Information on this device. Tape a printed copy of emergency contacts inside the bin lid." },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos14", "Go Bags (14-item list)"], ["families", "Singles and Families"], ["sos13", "Pets"], ["babies", "Babies & Littles"], ["sos17", "Safety First"]] }
    ]
  });

  const firstFive = [
    { id: "ff-1", text: "1. Gather supplies you have: blankets, flashlights, batteries, and pantry staples." },
    { id: "ff-2", text: "2. Pick an interior storm room and map two exits if available. Plan for elevator outages. In a fire, use stairs unless firefighters direct otherwise." },
    { id: "ff-3", text: "3. Check your flashlights and headlamps. Test smoke and carbon monoxide alarms." },
    { id: "ff-4", text: "4. Count three days of no-cook food. Set aside at least one gallon of safe water per person per day, plus extra for pets." },
    { id: "ff-5", text: "5. Write down emergency contacts, including an out-of-area contact, doctors, building management or RA, and 2-1-1." }
  ];

  add({
    id: "checklist",
    kind: "checklist",
    nav: "Master Checklist",
    menu: "Start",
    title: "Master Preparedness Checklist",
    lede: "Simple Prepping. Own Pace. Safer Home. One list for every household. Each item appears once.",
    printable: {
      title: "Printable Master Checklist",
      intro: "Print this sheet or check off items on this device as you go.",
      groups: [["Five Free Steps to Start Today", "ff-"], ["At-Home Essentials (All Units & Households)", "master-h"], ["Go-Bag Essentials (Ready to Leave Fast)", "master-g"]],
      blanks: { title: "Handwritten Backup Plan", note: "Keep a printed copy near your bed or First Response Bin and another in a waterproof pouch in your go bag. Add 2-1-1 for local shelter, warming or cooling centers, and disaster aid.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Utility outage / Local non-emergency numbers"], ["Outside meeting spot", "Neighborhood backup spot"], ["Helpers for children, pets, or people who need assistance"], ["Medications, doses, allergies, and medical and veterinary contacts"]] },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: firstFive.concat([
      { id: "master-h1", text: "First Response Bin: Headlamp, flashlight or lantern, batteries, charged power bank, whistle, two or three bottles of water, and snacks within reach." },
      { id: "master-h2", text: "Lighting & Power: Battery LED lights, matching spare batteries, and labeled cables." },
      { id: "master-h3", text: "Water & Storage: At least one gallon of safe water per person per day. Keep manageable bottles or jugs on low shelves and plan separately for pets and sanitation." },
      { id: "master-h4", text: "Emergency Food: Three days of ready-to-eat meals per person and a tested manual can opener." },
      { id: "master-h5", text: "Warmth & Shelter: Warm the body, not the whole unit. Gather dry blankets, socks, hats, layers, and reflective emergency blankets." },
      { id: "master-h6", text: "Winter Weatherproofing: Gather draft stoppers, removable window coverings, and extra towels. Keep vents and exits clear." },
      { id: "master-h7", text: "Sanitation & Hygiene: Bags, toilet paper, unscented wipes, soap, sanitizer, and a bucket or liner plan." },
      { id: "master-h8", text: "Medical & First Aid: Easy-open kit, emergency prescriptions as agreed with your pharmacist, spare glasses or hearing-aid batteries, and a printed medication list." },
      { id: "master-h9", text: "Communication & Home Safety: Battery or NOAA radio, working smoke and CO alarms, a fire extinguisher, and room and fridge thermometers." },
      { id: "master-g1", text: "14-item go bag: Lightweight bag, IDs and documents, cash and keys, medications, paper contacts, water and snacks, headlamp, power bank, whistle, first aid, reflective blanket, poncho, clothes, and hygiene supplies." },
      { id: "master-g2", text: "Babies & Littles: Feeding supplies, formula if used, diapers, wipes, optional comfort items, and a recent printed photo." },
      { id: "master-g3", text: "Adults 55+ and mobility needs: Bedside light and whistle, labeled walking aid, incontinence supplies if used, and a named helper." },
      { id: "master-g4", text: "Pets: Reachable carrier, leash and ID, familiar food, separate water, collapsible bowls, waste supplies, and printed vet records." },
      { id: "master-g5", text: "Vehicle kit if you drive: Jumper cables, flashlight, scraper or shovel, warm blanket, water, snacks, and first aid supplies." }
    ]),
    blocks: [
      { type: "list", title: "How to Use This Page", items: [
        "Start free with the five steps below and supplies you already have.",
        "Print the master sheet and work through one section at a time.",
        "Focus on battery lighting, no-cook food, safe drinking water, and keeping people warm."
      ] },
      { type: "h", text: "Browse Every Section in the App" },
      { type: "h", text: "Quick Start & Core Supplies" },
      { type: "xref", items: [["sos17", "Safety First"], ["firstbin", "First Response Bin · Your First Five Minutes"], ["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos03", "Emergency Food"], ["sos04", "Emergency Cooking and Food Preparation"], ["sos05", "Warmth & Shelter"], ["sos08", "Sanitation and Hygiene"], ["sos10", "Medical and First Aid"], ["sos11", "Communication and Home Safety"]] },
      { type: "h", text: "Home Type & Weather" },
      { type: "xref", items: [["apartments", "Apartments and Condos"], ["students", "Students and Dorm Rooms"], ["sos06", "Winter Weatherproofing"], ["sos07", "Weather-Specific Emergencies"], ["extreme-heat", "Extreme Heat & Summer Outages"], ["sos12", "Vehicle Preparedness"]] },
      { type: "h", text: "People, Pets & Evacuation" },
      { type: "xref", items: [["families", "Singles and Families"], ["seniors", "Living Independently 55+"], ["babies", "Babies & Littles"], ["athomecare", "At-Home Care"], ["sos13", "Pet Preparedness"], ["sos14", "Evacuation and Go Bags"], ["sos16", "Specialty Preparedness Kits"], ["skills", "Practical Skills"]] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "p", text: "Print this master sheet or open a guide for its own checklist. Fill in your household contacts and medical form on this device and print copies for your bedside and go bags." },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"]] }
    ]
  });

  add({
    id: "sos01",
    nav: "SOS-01 Lighting",
    menu: "Modules",
    title: "Lighting and Power",
    lede: "Simple Prepping. Own Pace. Safer Home. Practical, fire-safe ways to light your home and keep essential devices charged when the power goes out.",
    purpose: "See and move safely in the dark first. Keep your phone charged and plan separately for supplier-approved backup power for medical devices.",
    printable: {
      title: "Lighting and Power | Printable checklist",
      intro: "A starting sample of helpful options—check what you already own, match spare batteries to your actual devices, and skip the rest.",
      groups: [["At home", "s01-"], ["Go-bag essentials", "s01g-"]],
      blanks: { title: "My power & battery plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Spare batteries needed (AA / AAA / C / D)"], ["Utility outage reporting number", "Account #"], ["Heated or powered backup spot (or 2-1-1)"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your power plan."
    },
    checklist: [
      { id: "s01-1", text: "Hands-free LED headlamp within arm’s reach of the bed", productId: "LP-01" },
      { id: "s01-2", text: "Battery-operated room lantern and a backup LED flashlight in a fixed, easy-to-find spot", productId: "LP-02" },
      { id: "s01-3", text: "Spare batteries matched to each light, thermometer, radio, and alarm", productId: "LP-04" },
      { id: "s01-4", text: "Charged USB phone power bank, labeled charging cables, and a wall adapter", productId: "LP-07" },
      { id: "s01-5", text: "Working smoke alarms and carbon monoxide alarms with fresh battery backup", productId: "LP-19" },
      { id: "s01-7", text: "Battery motion lights or nightlights along the path to the bathroom and exit", productId: "LP-11" },
      { id: "s01-8", text: "Battery-operated or hand-crank NOAA weather radio for alerts if cell service drops", productId: "CM-NOAA" },
      { id: "s01-9", text: "Printed emergency contacts at home and in the go bag, including family, utility outage line, building management, 911, and 2-1-1" },
      { id: "s01g-1", text: "Small LED flashlight or headlamp with fresh batteries", productId: "LP-03" },
      { id: "s01g-2", text: "Fully charged phone power bank and the cable that fits your phone", productId: "LP-07" },
      { id: "s01g-3", text: "Printed emergency contacts, including family, utility outage line, 911, and 2-1-1" },
      { id: "s01g-4", text: "Spare batteries in their packaging or a battery case, away from loose coins and metal" }
    ],
    blocks: [
      { type: "warn", text: "Use battery LED lights during outages. Keep fuel-burning generators outdoors at least 20 feet from buildings, doors, windows, and vents, with exhaust pointed away. Keep generators out of garages and off balconies." },
      { type: "list", title: "Start with safe battery lighting", items: [
        "Choose battery LEDs for routine outage lighting to reduce fire and burn risks.",
        "Keep a hands-free headlamp beside the bed. Use a lantern for a shared room and keep a backup flashlight in the same easy-to-find spot."
      ] },
      { type: "group", title: "Essential lights and charging", compact: true, productIds: ["LP-01", "LP-02", "LP-03", "LP-04", "LP-05", "LP-07", "LP-08"] },
      { type: "group", title: "Additional lights and charging", compact: true, productIds: ["LP-06", "LP-09", "LP-10", "LP-11", "LP-12", "LP-13", "LP-14", "CM-NOAA"] },
      { type: "group", title: "Advanced power", compact: true, lead: "Check device wattage and runtime. For medical equipment, confirm backup power with the supplier.", productIds: ["LP-15", "LP-16"] },
      { type: "h", text: "Track your batteries before a storm" },
      { type: "p", text: "Check each device for battery type, quantity, or charging cable. Keep a working set and one matching spare set where the device uses replaceable batteries." },
      { type: "fold", title: "Battery inventory example (sample household)", items: [
        "Headlamp — 3 AAA",
        "Room lantern — 4 AA",
        "Backup flashlight — 2 AA",
        "Weather radio — 3 AA",
        "Room thermometer — 2 AAA",
        "Carbon monoxide alarm — 2 AA",
        "Sample spare total: 11 AA and 5 AAA."
      ] },
      { type: "p", text: "Store spare batteries in their packaging or a battery case in a cool, dry place away from loose metal. Keep battery types and old and new sets separate. Check dates and charge levels before storms." },
      { type: "list", title: "Charging & power safety", items: [
        "Recharge power banks as directed and use compatible, undamaged cables. Stop using packs that are unusually hot, smell odd, swell, or look damaged. Charge away from bedding and exits.",
        "Keep solar-panel cords clear of walking paths and doorways."
      ] },
      { type: "group", title: "Safety equipment, including fuel lamps with links held", compact: true, productIds: ["LP-19", "LP-20", "LP-21", "LP-17", "LP-18"] },
      { type: "xref", items: [["sos17", "Safety First"], ["sos15", "Budget Kits"], ["contacts", "Emergency Contacts"]] }
    ]
  });

  add({
    id: "sos02",
    nav: "SOS-02 Water",
    menu: "Modules",
    title: "Water and Storage",
    lede: "Simple Prepping. Own Pace. Safer Home. Start with three days of safe water for your household—using bottles, jugs, and small-space backups you can actually lift and store.",
    purpose: "Keep safe water on hand for drinking, no-cook meals, and basic hygiene when tap water stops or a boil-water advisory hits.",
    foldChecklist: true,
    printable: {
      title: "Water and Storage | Printable checklist",
      intro: "A starting sample of helpful options—calculate what fits your household size and storage space, and check off what you have ready.",
      groups: [["At home", "s02-"], ["Go-bag essentials", "s02g-"]],
      blanks: { title: "My water plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Household size (people + pets)"], ["3-day water goal (gallons)"], ["Local water utility / Building maintenance phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your water plan."
    },
    checklist: [
      { id: "s02-1", text: "Three days of sealed, store-bought water, at least 1 gallon per person per day, in a cool, dark spot", productId: "WS-01" },
      { id: "s02-4", text: "Manageable gallon jugs or individual water bottles you can lift and store", productId: "WS-02" },
      { id: "s02-5", text: "Extra water for infant formula if used, pets, hot weather, or medical needs" },
      { id: "s02-6", text: "Reusable water bottles, a clean pitcher, and electrolyte packets" },
      { id: "s02-7", text: "Food-grade drinking-water bladder to fill before a predicted storm", productId: "WS-09" },
      { id: "s02-8", text: "Drinking-water purification tablets or plain, unscented household bleach with a dropper and printed CDC dosing chart", productId: "WS-10" },
      { id: "s02-9", text: "Printed emergency contacts at home and in your go bag, including water utility, building management, family, 911, and 2-1-1" },
      { id: "s02g-1", text: "Full reusable water bottle or sealed water bottles or pouches" },
      { id: "s02g-2", text: "Electrolyte packets and drinking-water purification tablets" },
      { id: "s02g-3", text: "Printed emergency contacts, including the local water utility and 2-1-1" }
    ],
    blocks: [
      { type: "list", title: "Start with three days of safe water", items: [
        "Set aside at least 1 gallon of safe water per person per day for drinking, food prep, and basic hygiene. Build gradually toward two weeks.",
        "Add extra for pets, hot weather, breastfeeding, infant formula if used, or illness.",
        "Keep sealed water for outages without warning. Choose bottles or gallon jugs you can lift. Store them in a cool, dark place with exits clear. A full five-gallon container weighs about 42 pounds."
      ] },
      { type: "group", title: "Bottled water and gallon jugs", compact: true, productIds: ["WS-01", "WS-02"] },
      { type: "list", title: "Bathtub water (when a storm is coming)", items: [
        "Fill a clean, food-grade drinking-water bladder with safe cold tap water before the storm. A suitable tub and model can hold 50 gallons or more. Dispense with the spigot or hand pump.",
        "Plain tub water can pick up soap, shampoo, or cleaning residue. Use it only for flushing when your sewer is working and local guidance allows it."
      ] },
      { type: "productLink", productId: "WS-09", retailer: "Amazon", label: "Find bathtub drinking-water bladders on Amazon" },
      { type: "list", title: "Water heater backup (if you have your own tank)", items: [
        "An accessible household water heater tank that supplies your taps can provide backup water. A 40-gallon tank is one example. Use your heater’s manual for shutoff and draining instructions. Shut off power or gas as directed and let the water cool completely before opening the drain valve.",
        "Discard the first draw if it contains sediment. Follow local drinking-water advisories before drinking."
      ] },
      { type: "list", title: "Treating questionable water", items: [
        "If the concern is germs and boiling is unavailable, use drinking-water purification tablets as directed. Read the label for which germs they treat, how much water to treat, and how long to wait.",
        "Plain, unscented household bleach can disinfect clear water. Use the CDC dosing chart for the right bleach concentration, dose, and wait time.",
        "Tablets and bleach cannot remove soap, shampoo, heavy metals, or other chemicals. Use another source if floodwater or chemicals may be present. Call 2-1-1 for help locating local resources such as emergency water distribution. Text options vary by area."
      ] },
      { type: "productLink", productId: "WS-10", retailer: "Amazon", label: "Find drinking-water purification tablets on Amazon" },
      { type: "links", items: [{ label: "CDC water disinfection and bleach dosing chart", url: "https://www.cdc.gov/water-emergency/about/index.html" }, { label: "Find local 2-1-1 contact options", url: "https://www.211.org/about-us/your-local-211" }] }
    ]
  });

  add({
    id: "sos03",
    nav: "SOS-03 Food",
    menu: "Modules",
    title: "Emergency Food",
    lede: "Simple Prepping. Own Pace. Safer Home. Familiar, no-cook and low-prep foods built for small kitchens, shared buildings, and power outages.",
    purpose: "Build a practical, familiar food supply you can eat without a working stove or refrigerator, grouped by food type and labeled by how you prepare it.",
    printable: {
      title: "Emergency Food | Printable checklist",
      intro: "A starting sample of helpful options—every household’s tastes, allergies, and storage space are different, so check what fits your routine and skip the rest.",
      groups: [["At home", ["s03-1", "s03-2", "s03h-3", "s03-5", "s03-4", "s03h-6", "s03h-7", "s03h-8"]], ["Go-bag essentials", "s03g-"]],
      blanks: { title: "My pantry plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Current pantry goal (3 days / 7 days / 14 days)"], ["Next stock rotation check date"], ["Dietary / allergy notes"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your pantry plan."
    },
    checklist: [
      { id: "s03-1", text: "Three days of familiar, no-cook food you can eat with the stove and microwave off" },
      { id: "s03-2", text: "Tested manual can opener, plus pull-tab cans and easy-open pouches where possible", productId: "EF-18" },
      { id: "s03h-3", text: "Single-serving portions to avoid leftovers that need refrigeration" },
      { id: "s03-5", text: "Allergy, medical, infant (ready-to-feed formula if used), and pet diets accounted for" },
      { id: "s03-4", text: "Appliance thermometers in the refrigerator and freezer", productId: "EF-19" },
      { id: "s03h-6", text: "Disposable plates, bowls, cups, utensils, and heavy-duty trash bags to save water on dishes" },
      { id: "s03h-7", text: "Food stored within easy reach" },
      { id: "s03h-8", text: "Printed emergency contacts at home and in the go bag, including family, pharmacy, 911, and 2-1-1 for food or shelter assistance" },
      { id: "s03g-1", text: "Three days of lightweight, ready-to-eat snacks, such as protein bars, nut butter packets, trail mix, crackers, or applesauce pouches" },
      { id: "s03g-2", text: "Reusable water bottle and electrolyte packets" },
      { id: "s03g-3", text: "Manual can opener, travel spoon or spork, and napkins or wipes" },
      { id: "s03g-4", text: "Allergy or medical diet notes and printed emergency contacts, including 2-1-1" }
    ],
    blocks: [
      { type: "warn", text: "Keep the fridge and freezer closed. A closed fridge stays cold for about 4 hours. Discard perishables that have been above 40°F for 2 hours or more. Never taste food to check if it’s safe." },
      { type: "h", text: "How this guide is organized" },
      { type: "p", text: "Start with familiar foods that need no heat or refrigeration before opening. Choose single portions and easy-open packages." },
      { type: "list", items: [
        "Ready to eat — open and eat.",
        "Add hot water — use safe water from a thermos filled before the outage or a permitted electric kettle, as the package directs.",
        "Heat and serve / stovetop cooking — save for when power returns or you can cook safely outdoors.",
        "Check the label — verify storage and preparation instructions."
      ] },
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
      { type: "group", title: "Milk alternatives", productIds: ["EF-08", "EF-08P"] },
      { type: "group", title: "Supplements", lead: "Nutrition shakes and electrolyte packets. Not a medical nutrition plan.", productIds: ["EF-09", "VH-ELEC"] },
      { type: "group", title: "Pantry staples", productIds: ["EF-14", "EF-15", "EF-18"] },
      { type: "group", title: "Beverages", productIds: ["EF-16"], items: [
        { id: "s03-bev-1", text: "Cocoa and powdered cider — add hot water, only with safe water and a safe way to heat it." }
      ] },
      { type: "group", title: "Snacks", productIds: ["EF-05", "EF-10", "EF-11", "EF-12"], items: [
        { id: "s03-sn-1", text: "Sweets and salty snacks you already like, ready to eat: milk or dark chocolate, candy, cookies, mints, shelf-stable gelatin or pudding cups, chips, pretzels, popcorn, savory crackers, snack mixes." }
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
      { type: "p", text: "Start with three days of no-cook food and build gradually. Here’s a starting point for one adult. Adjust for energy, medical, and dietary needs." },
      { type: "table", head: ["Portions", "7 days", "14 days"], rows: [["Breakfast", "7", "14"], ["Lunch", "7", "14"], ["Dinner", "7", "14"], ["Fruit or vegetable sides", "14", "28"], ["Snacks", "14", "28"]] },
      { type: "list", title: "Example no-cook day", items: [
        "Breakfast — shelf-stable milk, cereal, and a fruit cup.",
        "Lunch — tuna or chicken pouch, crackers, and applesauce.",
        "Dinner — ready-to-eat seasoned beans, canned vegetables, and crackers.",
        "Snacks — nut butter packet, nutrition shake, or protein bar."
      ] },
      { type: "list", title: "Outage food safety", items: [
        "Keep doors closed. An unopened fridge stays cold for about 4 hours, a full freezer about 48 hours, and a half-full freezer about 24 hours.",
        "Discard refrigerated perishables after 4 hours without power unless they stayed at 40°F or below. Discard perishables exposed to temperatures above 40°F for 2 hours or more. Never taste food to test its safety.",
        "Eat safe refrigerated items first. Choose single portions, discard leaking, bulging, or badly dented cans, and rotate stock by package dates.",
        "Use charcoal grills and propane camp stoves outdoors. Keep gas ovens off for room heating."
      ] },
      { type: "links", items: [{ label: "Food safety during a power outage (FoodSafety.gov)", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }] },
      { type: "xref", items: [["sos17", "Safety First"], ["sos04", "Emergency Cooking"]] },
      { type: "group", title: "Cold-storage thermometer", compact: true, productIds: ["EF-19"] }
    ]
  });

  add({
    id: "sos04",
    placement: {"Safety equipment first": ["LP-19", "EC-MON", "LP-21", "LP-20", "EC-EXT"]},
    nav: "SOS-04 Cooking",
    menu: "Modules",
    title: "Emergency Cooking and Food Preparation",
    lede: "Carbon monoxide safety first. Prepare food and hot drinks safely during an outage.",
    purpose: "Heat water or food only with equipment approved for your home and allowed by building rules. Keep ready-to-eat meals as your simplest backup.",
    foldChecklist: true,
    printable: {
      title: "Emergency Cooking and Food Preparation | Printable checklist",
      intro: "A starting sample of helpful options—check what fits your kitchen and building rules, and skip the rest.",
      groups: [["At home", "s04-"], ["Go-bag essentials", "s04g-"]],
      blanks: { title: "My kitchen backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Safe hot-water backup (thermos / permitted electric kettle)"], ["Nearest campus or community warming/dining hub"], ["Emergency contact", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "s04-1", text: "Battery-backed carbon monoxide alarm installed and tested", productId: "LP-19" },
      { id: "s04-2", text: "Smoke alarm tested", productId: "LP-20" },
      { id: "s04-3", text: "Household fire extinguisher kept near an exit", productId: "EC-EXT" },
      { id: "s04-4", text: "Ready-to-eat meals set aside", productId: "EF-03" },
      { id: "s04-5", text: "Tested manual can opener, plus pull-tab cans or pouches", productId: "EF-18" },
      { id: "s04-6", text: "Insulated thermos to fill with hot water before a predicted outage", productId: "EC-THERMOS" },
      { id: "s04-7", text: "Safe drinking water in manageable jugs or bottles", productId: "WS-01" },
      { id: "s04-8", text: "Disposable plates, bowls, cups, utensils, napkins, and heavy-duty trash bags" },
      { id: "s04-9", text: "Cooler, ice packs, and appliance thermometers for the refrigerator and freezer", productId: "EF-19" },
      { id: "s04-10", text: "Printed emergency contacts at home and in the go bag, including family, poison control, building management, 911, and 2-1-1" },
      { id: "s04g-1", text: "Ready-to-eat snacks and single-serving meals" },
      { id: "s04g-2", text: "Reusable water bottle and electrolyte packets" },
      { id: "s04g-3", text: "Manual can opener, travel spork, and wipes or napkins" },
      { id: "s04g-4", text: "Printed emergency contacts, including 911 and 2-1-1" }
    ],
    blocks: [
      { type: "warn", text: "Keep grills, charcoal, and camp stoves outdoors, away from enclosed balconies, garages, and tents. Use only cooking equipment and fuel approved for the intended indoor use and permitted by housing rules. If a CO alarm sounds, get everyone outside and call 911." },
      { type: "p", text: "Carbon monoxide (CO) is a poisonous gas you can’t see, smell, or taste. It can build up indoors when fuel burns. A CO alarm does not make outdoor cooking equipment safe indoors." },
      { type: "p", text: "The CDC reports that accidental carbon monoxide poisoning from causes other than fires kills more than 400 people in the U.S. each year." },
      { type: "list", title: "What to eat first", items: [
        "Fridge first. Use perishables while they’re still safe.",
        "Freezer next. Use food that still has ice crystals or is 40°F or below.",
        "Save canned goods and other shelf-stable food for last."
      ] },
      { type: "group", title: "Safety equipment first", compact: true, productIds: ["LP-19", "EC-MON", "LP-21", "LP-20", "EC-EXT"] },
      { type: "h", text: "Canned heat and related equipment" },
      { type: "p", text: "Shopping links are held for Sterno gel, wick canned heat, stands, fondue sets, and liquid fuels until the exact setup and approved fuel are verified for residential use. Check housing rules and stay with any open flame." },
      { type: "h", text: "Portable stoves" },
      { type: "p", text: "Keep propane, butane, and alcohol camp stoves, Vesta cookers, and charcoal grills outdoors. Fuel-burning stove links are held pending exact-model safety verification." },
      { type: "list", title: "Electric and no-cook alternatives", items: [
        "Try canned proteins, beans, nut butter, crackers, or ready-to-eat pouches when cooking is unavailable.",
        "If your housing allows it, an auto-shutoff electric kettle can run on a power station rated for that kettle’s wattage. Check what you already have, including a manual can opener or a percolator you can use with an approved heat source."
      ] },
      { type: "group", title: "Electric and no-cook supplies", compact: true, productIds: ["EC-KETTLE", "EC-PLATE", "EC-THERMOS", "EF-18"] },
      { type: "list", title: "Make the most of hot water", items: [
        "Fill a thermos with safe hot water before the outage, or use a permitted electric kettle if power is available.",
        "Try instant coffee, tea, cocoa, powdered cider, oatmeal, grits, instant potatoes, bouillon, or cup soups.",
        "Check the package. Some instant foods need to simmer. Use safe drinking water."
      ] },
      { type: "list", title: "Conserve water and protect food", items: [
        "Disposable plates, cups, utensils, napkins, paper towels, pans, and heavy-duty bags can save wash water. Look for packs at Dollar Tree, Walmart, or Amazon.",
        "Keep the fridge and freezer closed. A closed fridge stays cold for about 4 hours, a full freezer about 48 hours, and a half-full freezer about 24 hours.",
        "Use a cooler with ice and a thermometer to keep perishables at 40°F or below. Never taste food to test its safety."
      ] },
      { type: "productLink", productId: "EF-19", retailer: "Amazon", label: "Find a refrigerator thermometer on Amazon" },
      { type: "group", title: "Cooler supplies", compact: true, productIds: ["EC-COOLER", "EC-ICE", "EF-19"] },
      { type: "xref", items: [["sos03", "Emergency Food and food safety"], ["sos05", "Warmth & Shelter"], ["sos17", "Read Safety First before purchasing or using fuel-burning equipment"]] }
    ]
  });

  add({
    id: "sos05",
    placement: {"Create one small warm room": ["WM-DRAFT"], "Winterize your sleeping space": ["WM-BLANKET", "WM-BAG", "WM-BED"], "Localized warmth & warming from within": ["WM-BOTTLE", "EC-THERMOS"], "Safe heat & carbon monoxide protection": ["WM-EHEAT"], "Alarms & knowing when to leave": ["WM-THERM"]},
    nav: "SOS-05 Warmth",
    menu: "Modules",
    title: "Warmth & Shelter",
    lede: "Warm the body, not the whole unit. Practical, indoor-safe ways to hold in heat and know when to head somewhere warm.",
    purpose: "Keep everyone warm in one accessible room using layers, insulated bedding, and safe indoor habits—with a clear backup plan before indoor temperatures drop too low.",
    warmingCenterHelp: true,
    foldChecklist: true,
    printable: {
      title: "Warmth & Shelter | Printable checklist",
      intro: "A starting sample of helpful options—start with what you already own, and check off what fits your household.",
      groups: [["At home", "s05-"], ["Go-bag essentials", "s05g-"]],
      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated place to stay (friend, hotel, or warming center)"], ["Ride / Accessible transport", "Phone"], ["Check-in buddy", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "s05-6", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
      { id: "s05-1", text: "One small, accessible room with a clear path to the bathroom and exit" },
      { id: "s05-4", text: "Thermal base layers, dry socks, warm hat, gloves, and nonslip footwear", productId: "WM-BASE" },
      { id: "s05-2", text: "Extra blankets, quilts, sleeping bag, or pop-up tent for body warmth", productId: "WM-BLANKET" },
      { id: "s05-3", text: "Easy-to-read battery room thermometer and spare batteries", productId: "WM-THERM" },
      { id: "s05-8", text: "Headlamp, battery lantern, and charged power bank within reach", productId: "LP-01" },
      { id: "s05-9", text: "Insulated thermos to fill with a hot drink before the power goes out", productId: "EC-THERMOS" },
      { id: "s05-10", text: "Printed emergency contacts at home and in your go bag, including family, your ride, building management, 911, and 2-1-1" },
      { id: "s05g-1", text: "Warm outerwear, slip-resistant boots, dry socks, gloves, and a hat" },
      { id: "s05g-2", text: "Water, easy-open snacks, and a multi-day supply of medications" },
      { id: "s05g-3", text: "Phone, charging cable, charged power bank, and small flashlight" },
      { id: "s05g-4", text: "Printed emergency contacts, including your heated backup spot and 2-1-1" }
    ],
    blocks: [
      { type: "warn", text: "Fire and carbon monoxide: Keep generators, grills, camp stoves, and outdoor heaters outside. Use battery lights and keep ovens off for heating. Keep fuel-burning equipment out of tents and turn it off before sleeping. If a CO alarm sounds, get outside and call 911." },
      { type: "warn", text: "Hypothermia: Babies, older adults, and people with some medical conditions are especially vulnerable. Call 911 for suspected hypothermia, including confusion, slurred speech, unusual drowsiness, or loss of coordination." },
      { type: "p", text: "Carbon monoxide (CO) is a poisonous gas you can’t see, smell, or taste. It can build up indoors when fuel burns." },
      { type: "list", title: "Dress for warmth first", items: [
        "Start with loose, dry thermal layers, socks, slippers, a hat, and gloves. Change damp or sweaty layers promptly.",
        "Use hand and toe warmers according to their labels. Reduced sensation or poor circulation can make burns harder to notice. Keep packets off bare skin and avoid using them while asleep."
      ] },
      { type: "group", title: "Clothing and warmers", compact: true, productIds: ["WM-BASE", "WM-SOCKS", "WM-HAT", "OW-GLOVE", "WM-HAND", "WM-TOE"] },
      { type: "list", title: "Create one small warm room", items: [
        "Pick a small room with few windows. Close off unused rooms and bring bedding, safe water, battery lights, medications, and a phone.",
        "Block drafts with rolled towels or removable window film. Keep exits, vents, sprinklers, and detectors clear."
      ] },
      { type: "list", title: "Winterize your sleeping space", items: [
        "Insulate below. Put dry wool, fleece, or a quilt under the fitted sheet. If you sleep on the floor, add an insulated pad under your bedding.",
        "Layer above. Use quilts, blankets, or a sleeping bag. Keep reflective blankets clear of your face and away from heat sources.",
        "Shelter around. A small, ventilated indoor tent can help retain body heat. Use a bed-height model made for your mattress only if it’s easy to exit. Keep tent vents open and heaters and flames outside."
      ] },
      { type: "list", title: "Localized warmth & warming from within", items: [
        "Use a covered hot water bottle or air-activated hand warmers according to the package directions.",
        "Warm tea, broth, cocoa, or a safely prepared meal can be comforting. Stay hydrated and skip alcohol as a way to warm up."
      ] },
      { type: "list", title: "Safe heat & carbon monoxide protection", items: [
        "Choose blankets, clothing, and battery lights for indoor warmth and lighting. Read Safety First before using fuel-burning equipment."
      ] },
      { type: "list", title: "Alarms & knowing when to leave", items: [
        "Keep smoke and CO alarms working with backup batteries. Check the room thermometer and arrange a heated place, a ride, a pet plan, and a check-in buddy before roads get icy.",
        "Keep one printed contact list at home and one in your go bag. Include 911 for emergencies and 2-1-1 for help finding a warming center or local transportation. Text options vary by area.",
        "Call 911 if you suspect hypothermia. Act on symptoms such as confusion, slurred speech, unusual sleepiness, or loss of coordination."
      ] },
      { type: "h", text: "Senior & mobility notes" },
      { type: "p", text: "If getting up from the floor is difficult, use your own bed or recliner. Choose lightweight layers, easy zippers, reachable storage, and a large-display thermometer. Arrange a check-in and accessible ride early." },
      { type: "h", text: "Babies & Littles" },
      { type: "p", text: "Babies lose heat quickly. Watch the room temperature and move to a heated place while travel is safe. For babies under one, use dry, fitted layers and an unweighted sleep sack in their own firm, flat, clear sleep space, separate from tents and loose blankets." },
      { type: "group", title: "Warm-room and bedding supplies", compact: true, productIds: ["WM-THERM", "WM-DRAFT", "WM-BAG", "WM-BLANKET", "WM-BED", "WM-BOTTLE", "WM-EHEAT", "EC-THERMOS"] },
      { type: "xref", items: [["babies", "Babies & Littles"], ["seniors", "Living Independently 55+"], ["sos06", "Weatherproofing"], ["sos04", "Emergency Cooking"], ["sos17", "Safety First"], ["contacts", "Emergency Contacts"]] }
    ]
  });

  add({
    id: "sos06",
    nav: "SOS-06 Weatherproofing",
    menu: "Modules",
    title: "Winter Weatherproofing",
    lede: "Simple Prepping. Own Pace. Safer Home. Hold in the warmth you already have using removable, renter-friendly winter steps.",
    purpose: "Seal drafts in the one room you use most. Follow your lease, keep escape routes clear, and ask for help reaching high windows.",
    printable: {
      title: "Winter Weatherproofing | Printable checklist",
      intro: "A starting sample of helpful options—start with curtains, towels, and blankets you already own, and check off what fits your space.",
      groups: [["Inside your home", ["s06-1", "s06-i1", "s06-i2", "s06-2", "s06-3", "s06-i3", "s06-i4"]], ["Outdoor & vehicle access", ["s06-4", "s06-6", "s06-5", "s06-o1", "s06-7"]]],
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "s06-1", text: "One main living or sleeping room chosen to seal first" },
      { id: "s06-i1", text: "Rolled towels, draft stoppers, or spare blankets for drafty doors and windows" },
      { id: "s06-i2", text: "Removable window film, weatherstripping, or a tension rod and curtain if needed", productId: "WP-FILM" },
      { id: "s06-2", text: "Escape windows, air vents, radiators, and sprinklers clear and usable" },
      { id: "s06-3", text: "Working smoke and carbon monoxide alarms with fresh battery backup", productId: "LP-19" },
      { id: "s06-i3", text: "Battery room thermometer in your main room", productId: "WM-THERM" },
      { id: "s06-i4", text: "Printed contacts at home and in the go bag, including management, emergency maintenance, family, 911, and 2-1-1" },
      { id: "s06-4", text: "Slip-resistant boots, warm gloves, and removable ice cleats for outdoor use", productId: "OW-CLEAT" },
      { id: "s06-6", text: "Windshield cover or clean tarp and a scraper or brush", productId: "OW-COVER" },
      { id: "s06-5", text: "Traction sand or pet-safe ice melt for small personal areas if building rules allow it", productId: "OW-SAND" },
      { id: "s06-o1", text: "Lock de-icer kept at home or in a coat pocket", productId: "OW-LOCK" },
      { id: "s06-7", text: "Help or a ride arranged if parking lots or walkways ice over" }
    ],
    blocks: [
      { type: "warn", text: "Keep exits, escape windows, vents, combustion-air openings, radiators, sprinklers, and detectors clear. Secure rugs and cords. Ask for help reaching high windows." },
      { type: "h", text: "Start with what you already own" },
      { type: "p", text: "Warm the body, not the whole unit. Close curtains at night, use rugs on cold floors, and block drafts with rolled towels or spare blankets. Keep exits clear. Buy only what fixes a draft in the room you use." },
      { type: "list", title: "Windows, doors, and floors", items: [
        "Windows: Open curtains during sunny hours and close them after sundown. Use removable film or weatherstripping if permitted. Keep escape windows easy to open.",
        "Doors: Use a fabric draft stopper or rolled towel at a drafty closed door. Keep your main exit unobstructed. Check building rules before adding weatherstripping.",
        "Cold closets and walls: Close closet doors along exterior walls. Report persistent cold spots, leaks, heavy condensation, or mold. Keep salvaged packing foam and exposed combustible insulation off apartment walls.",
        "Floors: Use secured rugs or mats at sitting and sleeping spots. Wear dry socks and nonslip slippers or shoes."
      ] },
      { type: "h", text: "Temporary draft barriers" },
      { type: "p", text: "Use a lightweight shower liner, plastic tablecloth, or fleece blanket on an existing rod or suitable removable hooks. Keep it clear of radiators, vents, sprinklers, detectors, and exits. Keep heavy blankets off overhead fixtures. Dollar Tree may carry liners, tablecloths, and clips." },
      { type: "group", title: "Multipurpose supplies", compact: true, productIds: ["WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "WP-ROD", "WP-CLIP", "WP-FILM", "WP-STRIP", "WM-DRAFT", "WP-SHOWER"] },
      { type: "list", title: "Outdoor winter access", items: [
        "Avoid unnecessary trips on ice. Wear slip-resistant boots and remove ice cleats before stepping onto smooth indoor floors.",
        "Follow building notices and ice-melt directions. Choose a product suitable for areas where pets walk. Skip strenuous shoveling and keep away from moving vehicles and shared drive lanes. Report hazardous walkways to management."
      ] },
      { type: "group", title: "Ice and traction supplies", compact: true, productIds: ["OW-CLEAT", "OW-MELT", "OW-SAND", "OW-BOOT", "OW-GLOVE"] },
      { type: "list", title: "Vehicle glass before the storm", items: [
        "Use a fitted windshield cover or clean, lightweight waterproof tarp. If using a tarp, latch only the thin edges in the front doors and keep grommets off the paint. Skip it in high winds and remove it fully before driving.",
        "Keep a scraper or brush handy and lock de-icer at home or in your pocket. Keep hot water off frozen glass. Leave while roads are safe or wait until they’re treated."
      ] },
      { type: "group", title: "Windshield and de-icing supplies", compact: true, productIds: ["OW-COVER", "OW-TARP", "OW-DEICE", "OW-LOCK", "OW-SCRAPE"] },
      { type: "xref", items: [["sos05", "Warmth & Shelter"], ["sos17", "Safety First"], ["sos12", "Vehicle Preparedness"]] }
    ]
  });

  add({
    id: "sos07",
    nav: "SOS-07 Weather",
    menu: "Modules",
    title: "Weather-Specific Emergencies",
    lede: "Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.",
    purpose: "What to do before, during, and after ice, snow, extreme heat, hurricanes, tornadoes, flooding, and severe thunderstorms.",
    lead: [
      { type: "list", title: "How to Read Alerts & Act Fast", items: [
        "Watch means prepare. Charge your devices and review your plan.",
        "Warning means act. Follow the instructions for that hazard now.",
        "Warm the body, not the whole unit in winter. Cool the body with shade and damp cloths in summer."
      ] }
    ],
    printable: {
      title: "Weather-Specific Emergencies | Printable Checklist",
      intro: "Check off your seasonal preparations and print a copy for home and your go-bag.",
      groups: [["At-Home Weather Readiness", "s07-"], ["Go-Bag Essentials (Ready If You Must Leave)", "s07g-"]],
      blanks: {
        title: "Handwritten Backup Plan",
        note: "Keep one copy by your bed and one in your go-bag. Call 2-1-1 for local shelters, warming or cooling centers, and disaster assistance.",
        rows: [["Out-of-area contact", "Phone and text check-in plan"], ["Building or RA, utility outages, and non-emergency numbers"], ["Interior shelter, warming or cooling center, and evacuation destination"], ["Prescriptions, allergies, clinicians, and vet contacts"]]
      },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "s07-1", text: "Turn on emergency alerts and keep a battery or NOAA weather radio ready" },
      { id: "s07-4", text: "Store at least three days of safe water and no-cook food. Plan at least one gallon per person per day for drinking, food prep, and basic hygiene, plus extra for pets." },
      { id: "s07-3", text: "Ready your LED lights, matching spare batteries, and charged power banks" },
      { id: "s07-9", text: "Set aside dry winter layers and blankets, or light clothing and cooling cloths for summer" },
      { id: "s07-10", text: "Test smoke and CO alarms and locate room and refrigerator thermometers" },
      { id: "s07-2", text: "Secure loose balcony items and choose an interior shelter, two exit routes, and an evacuation destination" },
      { id: "s07-5", text: "Gather ready-to-eat food and check prescription supplies" },
      { id: "s07-6", text: "Arrange rides, check-ins, and a plan for pets" },
      { id: "s07-7", text: "Review your plan to leave promptly if officials order evacuation" },
      { id: "s07g-1", text: "Emergency medication supply as arranged with your pharmacist, a medical list, and any glasses, hearing-aid batteries, or mobility items" },
      { id: "s07g-2", text: "Waterproof pouch with ID, insurance information, and a little cash" },
      { id: "s07g-3", text: "Sturdy shoes, a rain poncho, and seasonal layers" },
      { id: "s07g-4", text: "Individual water bottles and easy-to-eat snacks" },
      { id: "s07g-5", text: "Headlamp, whistle, charged power bank, and pet carrier or supplies as needed" }
    ],
    blocks: [
      { type: "warn", text: "Follow evacuation orders immediately. Leave supplies behind if stopping to gather them would delay you." },
      { type: "fold", title: "1. Ice Storms", intro: "Stay off icy roads and away from downed wires. Warm the body, not the whole unit. Use dry layers and leave for a heated location before the indoor cold becomes dangerous. Keep outdoor cooking gear and generators outdoors.", action: "Before and after", items: ["Before. Charge devices, stock safe water and no-cook food, and arrange a heated backup spot. Set out boots, gloves, and removable ice cleats.", "After. Watch for falling limbs and ice. Report downed lines from a safe distance. Check the refrigerator thermometer and use the outage food-safety chart."] },
      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos03", "Emergency Food"], ["sos05", "Warmth & Shelter"], ["sos06", "Winter Weatherproofing"], ["sos17", "Safety First"]] },
      { type: "group", title: "Ice traction supplies", compact: true, productIds: ["OW-CLEAT", "OW-BOOT", "OW-SAND"] },
      { type: "fold", title: "2. Snowstorms", intro: "Stay warm and dry and keep the exit usable. Arrange help if clearing snow would put you at risk.", action: "Before and after", items: ["Before. Refill prescriptions, gather three days of food and water, and make a plan for delayed rides or blocked exits.", "After. If paths are still icy or uncleared, use appropriate traction or ask for a ride or escort."] },
      { type: "xref", items: [["sos05", "Warmth & Shelter"], ["sos06", "Winter Weatherproofing"], ["seniors", "Living Independently 55+"], ["sos12", "Vehicle Preparedness"]] },
      { type: "fold", title: "3. Extreme Heat", intro: "Cool your skin with damp cloths or a cool shower. Use fans only below 90°F indoors and move to air conditioning early. For suspected heat stroke, call 911 and start cooling right away.", action: "Before and after", items: ["Before. Choose an air-conditioned place and plan your ride. Call 2-1-1 to ask about local cooling centers.", "After. Check on neighbors and pets, refill water bottles, and restock cooling supplies."] },
      { type: "xref", items: [["extreme-heat", "Extreme Heat & Summer Outages"], ["sos02", "Water and Storage"], ["seniors", "Living Independently 55+"], ["sos10", "Medical and First Aid"], ["sos13", "Pets"]] },
      { type: "fold", title: "4. Hurricanes", intro: "Leave promptly when officials advise evacuation. If sheltering from wind, stay in an interior room away from glass. Follow flood alerts and move to higher ground if flooding threatens.", action: "Before and after", items: ["Before. Know your evacuation zone, route, and destination. Bring loose balcony items inside early and gather medications, IDs, and go-bags.", "After. Return when officials say it is safe. Stay clear of floodwater, damaged buildings, and downed lines."] },
      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos11", "Communication and Home Safety"], ["sos13", "Pets"], ["sos14", "Evacuation and Go Bags"]] },
      { type: "fold", title: "5. Tornadoes", intro: "On a tornado warning, shelter immediately and cover your head and neck. Use stairs where safe and accessible.", action: "Before and after", items: ["Before. Pick a basement or the lowest accessible interior room away from windows. Plan an accessible route ahead of time.", "After. Watch for broken glass, debris, and downed wires. If you smell gas, leave without using switches and call 911 from outside."] },
      { type: "xref", items: [["seniors", "Living Independently 55+"], ["sos11", "Communication and Home Safety"], ["sos14", "Evacuation and Go Bags"]] },
      { type: "fold", title: "6. Flooding", intro: "Move to higher ground when warned. Keep out of floodwater and flooded basements. Avoid wet cords and appliances.", action: "Before and after", items: ["Before. Check the flood risk and identify a route to higher ground. Move essentials onto high shelves if time allows.", "After. Return when officials clear the area. Discard food that touched floodwater, ask a pharmacist about affected medicines, and follow drinking-water advisories."] },
      { type: "xref", items: [["sos02", "Water and Storage"], ["sos10", "Medical and First Aid"], ["sos14", "Evacuation and Go Bags"]] },
      { type: "fold", title: "7. Severe Thunderstorms", intro: "Shelter in a sturdy building away from windows, plumbing, and plugged-in devices. Wait at least 30 minutes after the last thunder to go outside.", action: "Before and after", items: ["Before. Bring loose outdoor items inside early and charge phones and power banks.", "After. Stay clear of downed wires and broken branches. Report hazards from a safe spot and check your outage supplies."] },
      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos11", "Communication and Home Safety"], ["sos17", "Safety First"]] },
      { type: "links", items: [{ label: "National Weather Service safety guides", url: "https://www.weather.gov/safety/" }, { label: "FoodSafety.gov outage chart", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos17", "Safety First"], ["sos05", "Warmth & Shelter"], ["apartments", "Apartments and Condos"], ["seniors", "Living Independently 55+"], ["babies", "Babies & Littles"]] }
    ]
  });

  add({
    id: "extreme-heat",
    placement: {"Body Cooling & Hydration": ["SF-FAN", "VH-CTOWEL", "WS-01", "WS-02", "VH-ELEC"], "Food & Medicine During an Outage": ["EF-19", "HEAT-COOLER"], "Temperature Checks & Light": ["WM-THERM", "LP-01", "LP-07"]},
    routeAliases: ["extreme-heat-and-summer-outages"],
    nav: "Extreme Heat & Summer Outages",
    menu: "Modules",
    title: "Extreme Heat & Summer Outages",
    lede: "Simple Prepping. Own Pace. Safer Home. Stay cool and hydrated when the power goes out in your apartment, condo, dorm, or home.",
    purpose: "Cool the body, not the whole unit. Plan where to go if your home gets too hot.",
    lead: [
      { type: "list", title: "How to Plan", items: [
        "Cool your skin with a damp cloth or cool shower. Wear loose, lightweight clothes and sip water regularly. Follow your clinician’s advice if you limit fluids.",
        "Close blinds or curtains on sun-facing windows early. Use no-cook meals to keep extra heat out of the kitchen.",
        "Use a fan only below 90°F indoors. Move early to an air-conditioned library, community center, or other cool place. Call 2-1-1 to ask what’s open and about ride options."
      ] },
      { type: "links", items: [{ label: "Call 2-1-1 for local cooling options", url: "tel:211" }] }
    ],
    printable: {
      title: "Extreme Heat & Summer Outages | Printable Checklist",
      intro: "Check what fits your household. Print a copy for home and one for your go-bag.",
      groups: [["At-Home Essentials (Beat the Heat)", "heat-h"], ["Go-Bag Essentials (Heading to a Cooling Center or Shelter)", "heat-g"]],
      blanks: {
        title: "Handwritten Backup Plan",
        note: "Write in your local numbers and plans. Call 2-1-1 for local cooling options, transportation referrals, or utility assistance.",
        rows: [
          ["Out-of-area contact", "Phone and twice-daily check-in plan"],
          ["Air-conditioned backup spot", "Address, hours, and ride"],
          ["Building or RA, electric utility outage, and non-emergency numbers"],
          ["Heat-sensitive medications, doctor or pharmacy, and pet or vet notes"]
        ]
      },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "heat-h1", text: "At least one gallon of safe water per person per day for drinking, food prep, and basic hygiene. Store extra for heat and pets." },
      { id: "heat-h2", text: "Optional electrolyte packets for heavy sweating. Check with your clinician if you limit fluids or sodium." },
      { id: "heat-h3", text: "Three days of no-cook food and a tested manual can opener" },
      { id: "heat-h4", text: "Damp cloth or cooling towel, spray bottle, light clothing, and a battery fan for indoor temperatures below 90°F" },
      { id: "heat-h5", text: "Blinds or curtains, room thermometer, refrigerator thermometer, and ice packs" },
      { id: "heat-h6", text: "Battery LED lights, matching spare batteries, and a charged phone power bank" },
      { id: "heat-h7", text: "Tested smoke and carbon monoxide alarms" },
      { id: "heat-g1", text: "Easy-to-carry water bottles and any electrolyte packets you use" },
      { id: "heat-g2", text: "Cooling towel and wide-brim hat" },
      { id: "heat-g3", text: "Emergency prescriptions as arranged with your pharmacist, medication list, and a cooling pouch if needed" },
      { id: "heat-g4", text: "Printed contacts, ID, and a little cash in a waterproof pouch" },
      { id: "heat-g5", text: "Charged power bank, labeled cable, and personal light" }
    ],
    blocks: [
      { type: "warn", text: "Suspect heat stroke? Call 911 immediately for confusion, slurred speech, collapse, or very high body temperature in the heat. Move the person somewhere cooler and start cooling them with cool water or wet cloths while help is on the way. Stay with them and follow the dispatcher’s instructions." },
      { type: "list", title: "Apartments, Condos & Dorms", items: [
        "If an upper floor gets hot, head to a cooler lower floor if accessible, or go to an air-conditioned location.",
        "Keep fire-rated doors closed and exit routes clear. Use battery lights and keep grills, camp stoves, and generators outdoors, away from doors, windows, and vents. Keep generators at least 20 feet from buildings and off balconies."
      ] },
      { type: "list", title: "Adults 55+ & Medication Safety", items: [
        "Set up twice-daily check-ins during a heat advisory. Ask your clinician how much to drink if you take medicines that affect fluid balance or have a fluid restriction.",
        "Ask your pharmacist how to store your specific medicines during an outage, including how to keep them cool without freezing them. Keep a backup location for powered medical equipment."
      ] },
      { type: "list", title: "Babies, Littles & Pets", items: [
        "Dress babies in light layers. Choose shade and keep air moving around strollers and cribs. Keep blankets off stroller openings and out of infant sleep spaces.",
        "Offer breast milk or correctly prepared formula more often as needed. For babies under six months, give plain water only if their pediatrician directs it.",
        "Give pets access to shade and fresh water and avoid hot pavement. Take children and pets with you when leaving a parked car."
      ] },
      { type: "list", title: "Food & Medicine During an Outage", items: [
        "Keep the refrigerator closed. Discard refrigerated perishables after four hours without power unless you can verify they stayed at 40°F or colder, or if they were above 40°F for more than two hours.",
        "Use the storage limits for each prescription. Ask your pharmacist about medicines that got too warm."
      ] },
      { type: "group", title: "Helpful Gear · Body Cooling & Hydration", compact: true, productIds: ["SF-FAN", "VH-CTOWEL", "WS-01", "WS-02", "VH-ELEC"] },
      { type: "group", title: "Helpful Gear · Temperature Checks, Light & Medication Cooling", compact: true, productIds: ["WM-THERM", "EF-19", "HEAT-COOLER", "LP-01", "LP-07"] },
      { type: "links", items: [
        { label: "CDC heat safety", url: "https://www.cdc.gov/extreme-heat/about/index.html" },
        { label: "FoodSafety.gov outage chart", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }
      ] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "xref", items: [
        ["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"],
        ["sos07", "Weather-Specific Emergencies · Hurricanes & Summer Storms"],
        ["sos02", "Water and Storage"], ["seniors", "Living Independently 55+"],
        ["babies", "Babies & Littles"], ["help", "Emergency Help & Resources"]
      ] }
    ]
  });

  add({
    id: "sos08",
    nav: "SOS-08 Sanitation",
    menu: "Modules",
    title: "Sanitation and Hygiene",
    lede: "Simple Prepping. Own Pace. Safer Home. Stay clean and contain waste with dignity when water or sewer service stops. Adapt the home you have.",
    purpose: "Practical, dignified ways to handle toileting, handwashing, and personal hygiene in an apartment, condo, or dorm when water pressure drops or toilets cannot be flushed.",
    printable: {
      title: "Sanitation and Hygiene | Printable checklist",
      intro: "A starting sample of helpful options—every home and building setup is different, so check what fits your routine and skip the rest.",
      groups: [["At home", "s08-"], ["Go-bag essentials", "s08g-"]],
      blanks: { title: "My sanitation plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Toilet backup method (lined toilet / commode / lidded bucket)"], ["Building management / Maintenance phone"], ["Local water / Public health info line (or 2-1-1)"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "s08-1", text: "Plan for a toilet outage or loss of sewer service", productId: "SH-LINER" },
      { id: "s08-2", text: "Heavy-duty liners or contractor bags, disposable gloves, and unscented absorbent", productId: "SH-BAG" },
      { id: "s08-7", text: "Lidded five-gallon bucket with snap-on seat or an adjustable bedside commode", productId: "SH-COMMODE" },
      { id: "s08-5", text: "Dedicated covered container for sealed waste bags, away from food, children, and pets" },
      { id: "s08-3", text: "Liquid hand soap, safe water, and two spray bottles or a spigot jug for 20-second handwashing", productId: "SH-SPRAY" },
      { id: "s08-4", text: "Hand sanitizer with at least 60% alcohol and alcohol-based hand wipes as backups", productId: "SH-SANI" },
      { id: "s08-8", text: "Toilet paper, paper towels, clean towels, body wipes, deodorant, and menstrual supplies" },
      { id: "s08-9", text: "Diapers or pull-ups, wipes, diaper cream, and disposal bags if needed" },
      { id: "s08-10", text: "Headlamp or battery motion light along the bathroom path", productId: "LP-01" },
      { id: "s08-11", text: "Printed contacts at home and in your go bag, including building management, emergency maintenance, local public health or water utility, 911, and 2-1-1" },
      { id: "s08g-1", text: "Travel sanitizer with at least 60% alcohol, alcohol-based hand wipes, and a small bar or bottle of soap" },
      { id: "s08g-2", text: "Body wipes, tissues or toilet paper, toothbrush, toothpaste, and deodorant" },
      { id: "s08g-3", text: "Menstrual supplies, incontinence items, or baby diapers and wipes as needed" },
      { id: "s08g-4", text: "Small zip-top disposal bags and spare clean underwear and socks" },
      { id: "s08g-5", text: "Printed emergency contacts, including building management and 2-1-1" }
    ],
    blocks: [
      { type: "warn", text: "If the sewer fails or flushing is prohibited, stop flushing. If sewage backs up, stop using affected toilets or drains, avoid contact, notify building management, and follow local public-health instructions." },
      { type: "h", text: "Emergency toilet options" },
      { type: "p", text: "Use a liner in an otherwise usable toilet, a bedside commode, or a stable bucket with a fitted seat. Keep liners out of the plumbing. Skip a lined toilet if sewage is backing up into it." },
      { type: "group", title: "Toilet liners, commode, bucket, and seat", compact: true, productIds: ["SH-LINER", "SH-COMMODE", "SH-BUCKET", "SH-SEAT"] },
      { type: "tip", text: "If local guidance allows, use one labeled lined toilet for urine and another lined toilet, commode, or bucket for solid waste. This helps keep bags lighter. Both still need safe handling and disposal." },
      { type: "list", title: "Waste containment and absorbents", items: [
        "Use unscented cat litter or waste gel for moisture. Change liners before they get heavy.",
        "Wear disposable gloves, tie bags closed without squeezing them, and double-bag if needed. Keep sealed bags in a dedicated covered container away from food, children, and pets.",
        "Check local public-health or building instructions before putting bags out. Call 2-1-1 if you need help finding the right local office."
      ] },
      { type: "list", title: "Personal hygiene & handwashing", items: [
        "Keep liquid soap, toilet paper, dental supplies, clean towels, deodorant, paper towels, and menstrual supplies together. Add diapers, wipes, diaper cream, disposal bags, and spare outfits if needed.",
        "Wash with soap and safe water for at least 20 seconds after using the toilet or handling waste, and before eating. Rinse and dry with a clean towel.",
        "Use hand sanitizer or hand wipes with at least 60% alcohol as a backup until you can wash. Wash visibly dirty or greasy hands with soap and water. Use surface wipes on surfaces and keep all wipes out of the toilet."
      ] },
      { type: "list", title: "Two-bottle handwashing station", items: [
        "Label two bottles SOAP and RINSE. Mix safe water and a small drop of mild liquid soap in the first, and fill the second with plain safe water. Mix the soap fresh.",
        "Wet hands, apply soap, scrub for 20 seconds, rinse, and dry. Use a spigot jug and basin if bottles don’t provide enough rinse water. Catch wastewater if drains are unusable and follow local disposal guidance."
      ] },
      { type: "group", title: "Handwashing bottles", compact: true, productIds: ["SH-SPRAY"] },
      { type: "h", text: "Senior & mobility care" },
      { type: "p", text: "Keep a headlamp or motion light within reach of the bed. Clear the path to the bathroom or commode and arrange caregiver help if needed." },
      { type: "h", text: "Cleaning and disinfection" },
      { type: "p", text: "Use household cleaners separately and keep them away from food and drinking water. Never mix bleach with ammonia or other cleaners. Follow public-health guidance if sewage backs up." },
      { type: "links", items: [{ label: "Emergency hygiene guidance (CDC)", url: "https://www.cdc.gov/water-emergency/safety/guidelines-for-personal-hygiene-during-an-emergency.html" }] },
      { type: "xref", items: [["seniors", "Living Independently 55+"], ["contacts", "Emergency Contacts"]] }
    ]
  });

  add({
    id: "seniors",
    placement: {"Mobility & fall prevention": ["LP-11", "SN-SHOE", "SN-TIP"], "Hands, food & bathroom access": ["EF-18", "SN-JAR", "SN-REACH", "SH-COMMODE", "SN-RAISE", "SN-FRAME"], "Check-ins & building evacuation": ["SN-ALERT", "CM-ALARM"], "Staying warm at home in winter": ["WM-THERM"], "Outdoor winter & shared walkways": ["OW-CLEAT"]},
    nav: "Living Independently 55+",
    menu: "Who it's for",
    title: "Living Independently 55+",
    lede: "Practical outage preparedness for adults 55+ and anyone managing mobility or medical routines. Prepare for independence—and plan ahead for assistance.",
    purpose: "Build around your own routines and abilities so daily life stays manageable at home and support is already lined up if you need to leave.",
    warmingCenterHelp: true,
    printable: {
      title: "Living Independently 55+ | Printable checklist",
      intro: "A starting sample of helpful options—every household is different, so check what fits your routine and skip the rest.",
      groups: [["At home", "s09-"], ["Go-bag essentials", "s09g-"]],
      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated or cooled place to stay"], ["Accessible ride", "Phone"], ["Daily check-in buddy", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "s09-10", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
      { id: "s09-1", text: "Usual cane, walker, or rollator within reach, with spare tips if used", productId: "SN-TIP" },
      { id: "s09-11", text: "Battery motion lights or easy-grip flashlights along the path to the bathroom and exit", productId: "LP-11" },
      { id: "s09-2", text: "Nonslip footwear beside the bed, with rugs and cords clear of walkways", productId: "SN-SHOE" },
      { id: "s09-12", text: "Water in manageable gallon jugs or smaller bottles, plus easy-open, no-cook food", productId: "WS-01" },
      { id: "s09-13", text: "Ergonomic manual can and jar openers, plus lightweight cookware", productId: "EF-18" },
      { id: "s09-14", text: "Thermal layers, warm bedding, and towels for blocking window or door drafts", productId: "WM-BASE" },
      { id: "s09-9", text: "Easy-to-read battery room thermometer and refrigerator thermometer", productId: "WM-THERM" },
      { id: "s09-3", text: "Large-print list of medications, dosages, pharmacy, and doctor numbers" },
      { id: "s09-4", text: "Emergency medication supply and cold-storage plan confirmed with your pharmacist" },
      { id: "s09-5", text: "Supplier-approved backup power plan for powered medical or mobility equipment" },
      { id: "s09-15", text: "Spare glasses, hearing-aid batteries, and a personal whistle or medical alert device", productId: "CM-WHISTLE" },
      { id: "s09-16", text: "Bedside commode if needed, liners, hygiene, and incontinence supplies", productId: "SH-COMMODE" },
      { id: "s09-6", text: "Large-print emergency contacts, check-in buddy, and 2-1-1 written down for help finding local rides or shelters" },
      { id: "s09g-1", text: "Water, easy-open snacks, and a multi-day supply of medications" },
      { id: "s09g-2", text: "Warm clothing, outerwear, slip-resistant boots, socks, gloves, and hat" },
      { id: "s09g-3", text: "Spare glasses, hearing-aid batteries, and chargers or a power bank for your phone and devices" },
      { id: "s09g-4", text: "Large-print contacts, medical summary, and insurance and ID cards" },
      { id: "s09g-5", text: "Walking aid, personal alarm or whistle, and essential medical gear" }
    ],
    blocks: [
      { type: "warn", text: "Hypothermia happens when your body loses heat faster than it can make it. Watch for new confusion, slurred speech, unusual drowsiness, or loss of coordination. Call 911 if you suspect it." },
      { type: "warn", text: "Carbon monoxide is a poisonous gas you can’t see, smell, or taste. Keep grills and generators outdoors. If a CO alarm sounds, get outside and call 911." },
      { type: "list", title: "Mobility & fall prevention", items: [
        "Keep glasses, hearing aids, a flashlight, and your usual cane, walker, or rollator beside the bed. Check tips, brakes, and wheels ahead of time.",
        "Place battery motion lights along the route to the bathroom and exit. Secure loose rugs or cords and wear nonslip footwear.",
        "Use a familiar, properly fitted walking aid. If getting up from the floor is difficult, layer up in your bed or recliner.",
        "For a power chair or scooter, confirm manufacturer-approved backup charging and a manual way to get around."
      ] },
      { type: "list", title: "Hands, food & bathroom access", items: [
        "Test cans, jars, and packaging ahead of time. Keep an ergonomic manual opener handy. Choose smaller bottles or gallon jugs you can lift easily. Five gallons of water weighs about 42 pounds.",
        "Keep daily supplies between waist and shoulder height. Ask for help moving heavy items.",
        "Use properly mounted grab bars and keep a bedside commode, liners, or hygiene supplies within reach if bathroom access is limited."
      ] },
      { type: "xref", items: [["sos08", "Sanitation and Hygiene"]] },
      { type: "h", text: "Medications & powered equipment" },
      { type: "p", text: "Keep a current medication list, a refill plan, spare glasses, and extra hearing-aid batteries. For CPAP, oxygen, or other powered medical gear, confirm supplier-approved backup power, battery runtime, and an alternate powered location. Keep oxygen away from flames and ignition sources. Follow your prescribed treatment plan." },
      { type: "list", title: "Check-ins & building evacuation", items: [
        "Keep a charged phone, power bank, whistle, and medical alert device handy. Confirm with your provider that the alert works during an outage. Agree on a daily check-in and what your buddy should do if you don’t answer.",
        "Ask building management about accessible evacuation routes. Plan a route you can use if elevators are out, and make a plan for your walking aid, medications, pets, and essential gear. Call 911 if you need immediate help."
      ] },
      { type: "list", title: "Paper contacts that work offline", items: [
        "Keep a large-print contact sheet in an obvious place at home, a copy in your go bag, and a wallet card. Include family, neighbors, caregivers, doctors, pharmacy, equipment suppliers, building management, accessible transit, and your vet. Add 911 for emergencies and 2-1-1 for local assistance.",
        "Save contacts on your phone and keep a screenshot or PDF on the device. Test it in airplane mode with Wi-Fi off, then reconnect. The app’s Contacts and Medical Information entries stay on this device."
      ] },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"]] },
      { type: "list", title: "Staying warm at home in winter", items: [
        "Warm the body, not the whole unit. Use thermal layers and warm blankets. Choose battery lights and keep gas ovens and unvented heaters out of your heating plan.",
        "Watch the room temperature. Aim for 68–70°F. Even 60–65°F indoors can put older adults at risk for hypothermia.",
        "If the heat fails and the room is getting colder, arrange an accessible ride to a heated place while roads are safe. Call 2-1-1 for help finding local warming centers or transportation. Text options vary by area.",
        "Call 911 for suspected hypothermia, including new confusion, slurred speech, unusual drowsiness, or loss of coordination. Act as soon as you notice symptoms."
      ] },
      { type: "list", title: "Outdoor winter & shared walkways", items: [
        "Wear slip-resistant boots outdoors. Take ice cleats off before stepping onto smooth indoor floors.",
        "Skip strenuous shoveling, report icy steps or walkways to building management, and ask someone to walk with you across an uncleared parking lot."
      ] },
      { type: "xref", items: [["sos06", "Weatherproofing"], ["sos12", "Vehicle Preparedness"]] },
      { type: "group", title: "Mobility and outage supplies", productIds: ["SN-TIP", "SN-REACH", "SN-SHOE", "LP-11", "EF-18", "SN-JAR", "SH-COMMODE", "SN-RAISE", "SN-FRAME", "CM-ALARM", "SN-ALERT", "OW-CLEAT", "WM-THERM"] },
      { type: "links", items: [{ label: "Indoor temperatures and older adults (NIH)", url: "https://wellnessatnih.ors.od.nih.gov/news/Pages/Hypothermia-Staying-Safe-in-Cold-Weather.aspx" }, { label: "Recognizing hypothermia (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/recognizing-hypothermia.html" }] }
    ]
  });

  add({
    id: "sos10",
    nav: "SOS-10 Medical",
    menu: "Modules",
    title: "Medical and First Aid",
    lede: "Simple Prepping. Own Pace. Safer Home. Maintain everyday healthcare and handle minor injuries when normal services are interrupted.",
    purpose: "Stock what you already use, keep a paper medical record, and know when to call 911. Ask your clinician or pharmacist about your treatment and medicines.",
    printable: {
      title: "Medical and First Aid | Printable checklist",
      intro: "A starting sample of helpful options—shop your own medicine cabinet first, check expiration dates and batteries, and check off what fits your household.",
      groups: [["At home", "s10-"], ["Go-bag essentials", "s10g-"]],
      blanks: { title: "My medical backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Primary & backup pharmacy", "Phone"], ["Doctor / Medical equipment supplier", "Phone"], ["Ride / Caregiver / Heated or cooled spot (or 2-1-1)"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your medical backup plan."
    },
    checklist: [
      { id: "s10-1", text: "Basic first aid supplies in date and stored in one easy-to-reach spot", productId: "MD-KIT" },
      { id: "s10-2", text: "Current medication list with doses, allergies, conditions, and medical device model and serial numbers" },
      { id: "s10-7", text: "Emergency medication supply and refill timing confirmed with your pharmacist" },
      { id: "s10-3", text: "Cooler, ice packs, and appliance thermometer for refrigerated medications", productId: "MD-CARRIER" },
      { id: "s10-8", text: "Supplier-approved backup power plan for CPAP, oxygen, or powered mobility devices" },
      { id: "s10-9", text: "Familiar over-the-counter medicines checked for expiration dates and interactions" },
      { id: "s10-10", text: "Spare glasses, contact-lens solution, denture supplies, and extra hearing-aid batteries" },
      { id: "s10-11", text: "Medical thermometer, children’s medicines, a marked dosing syringe, and written allergy and care instructions if needed", productId: "MD-THERM" },
      { id: "s10-4", text: "Large-print Medical Information Form and Emergency Contacts at home and in the go bag, including your doctor, pharmacy, equipment supplier, 911, and 2-1-1" },
      { id: "s10g-1", text: "Multi-day supply of prescriptions in labeled containers, plus a cooler pouch if needed" },
      { id: "s10g-2", text: "Printed Medical Information Form, Emergency Contacts with 2-1-1, insurance cards, and ID" },
      { id: "s10g-3", text: "Spare glasses, hearing-aid batteries, and travel first aid supplies" },
      { id: "s10g-4", text: "Phone, charger, charged power bank, and small flashlight" }
    ],
    blocks: [
      { type: "warn", text: "Call 911 immediately for trouble breathing, chest pain, stroke symptoms, severe bleeding, or suspected hypothermia or heat stroke. Seek help right away during an outage." },
      { type: "list", title: "Basic first aid", items: [
        "Gather supplies you already use, such as bandages, sterile gauze, medical tape, gloves, saline wound wash, and scissors.",
        "Babies & littles: Keep a thermometer, each child’s current medicines, a properly marked dosing syringe, and written allergy and dosing instructions together at home and in the go bag."
      ] },
      { type: "group", title: "Basic first aid kit", compact: true, productIds: ["MD-KIT"] },
      { type: "h", text: "Everyday medications" },
      { type: "p", text: "Keep a current prescription and dose list. Ask your doctor or pharmacist about an emergency supply, refill timing, and insurance limits. Rotate stock by expiration date, keep original labels, and follow the prescribed doses." },
      { type: "group", title: "Medication organizer", compact: true, productIds: ["MD-PILL"] },
      { type: "h", text: "Over-the-counter medicines" },
      { type: "p", text: "Keep familiar pain relievers, allergy medicines, digestive aids, or oral rehydration packets if appropriate for you. Ask a pharmacist about interactions, allergies, and duplicate ingredients. Follow package directions." },
      { type: "h", text: "Refrigerated medications" },
      { type: "p", text: "Set aside a cooler, ice packs, and a thermometer. Ask a pharmacist how to keep each medicine within its labeled temperature range. CDC advises discarding medicines that require refrigeration after a day or more without power unless the label says otherwise. If a life depends on the medicine, use it only until a replacement is available and contact a pharmacist right away." },
      { type: "links", items: [{ label: "Refrigerated medicines during an outage (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/refrigerated-drugs.html" }] },
      { type: "h", text: "Monitoring devices" },
      { type: "p", text: "Keep matching spare batteries for the thermometers, blood pressure cuffs, glucose meters, or pulse oximeters you use. Store test strips according to package directions, away from temperature extremes." },
      { type: "h", text: "Essential powered equipment" },
      { type: "p", text: "Confirm voltage, wattage, battery runtime, and approved backup power for CPAP, oxygen, powered beds, and mobility devices with your supplier. Keep spare glasses and hearing-aid batteries near your bed." },
      { type: "p", text: "Oxygen safety: Make a backup oxygen plan with your supplier. Keep oxygen away from flames and heat, use approved power connections, and move to a powered location before backup power runs out." },
      { type: "h", text: "Written medical information" },
      { type: "p", text: "Keep a large-print paper copy at home, a wallet card, and a protected offline copy on your phone. Test the copy in airplane mode with Wi-Fi off. Include medications, doses, allergies, conditions, clinician-directed device settings, doctors, pharmacy, insurance, and emergency contacts. Share only with people you trust. The app’s Medical Information and Emergency Contacts entries stay on this device." },
      { type: "xref", items: [["medical", "Medical Information Form"], ["contacts", "Emergency Contacts"]] },
      { type: "h", text: "Assistance & when to call 911" },
      { type: "p", text: "Choose a backup pharmacy, accessible ride, caregiver or check-in buddy, and a heated or cooled place to go. Call 2-1-1 for help finding local shelters or rides. Text options vary by area. For immediate medical emergencies, call 911." },
      { type: "links", items: [{ label: "Find local 2-1-1 contact options", url: "https://www.211.org/about-us/your-local-211" }] },
      { type: "h", text: "Topical supplies" },
      { type: "p", text: "Keep familiar antiseptic wipes, topical products, and barrier ointment in a sealed bag. Follow labels and check expiration dates once a year." },
      { type: "h", text: "Vision and eye care" },
      { type: "p", text: "Keep spare glasses in a hard case near the bed and in the go bag if possible. Use glasses when clean handwashing is limited. Keep fresh contact-lens solution handy if you wear contacts." },
      { type: "h", text: "Dental and denture care" },
      { type: "p", text: "Pack a toothbrush, toothpaste, floss, and any denture adhesive, cleanser, and lidded soaking cup you use. Use safe water for rinsing when tap water is disrupted." },
      { type: "xref", items: [["sos08", "Sanitation and Hygiene"], ["athomecare", "At-Home Care"]] }
    ]
  });

  add({
    id: "sos11",
    nav: "SOS-11 Communication",
    menu: "Modules",
    title: "Communication and Home Safety",
    lede: "Simple Prepping. Own Pace. Safer Home. Stay informed, stay connected, and keep your home and exits secure when power or cell service drops.",
    purpose: "Set up more than one way to get emergency alerts, reach family or help, and exit safely if an alarm sounds.",
    printable: {
      title: "Communication and Home Safety | Printable checklist",
      intro: "A starting sample of helpful options—check what you already own and check off what fits your household.",
      groups: [["At home", "s11-"], ["Go-bag essentials", "s11g-"]],
      blanks: { title: "My communication & check-in plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Daily check-in buddy & time", "Phone"], ["Out-of-area contact", "Phone"], ["Outside meeting spot", "Neighbor contact"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your communication plan."
    },
    checklist: [
      { id: "s11-1", text: "Tested NOAA weather radio or battery AM/FM radio with spare batteries", productId: "CM-AMFM" },
      { id: "s11-2", text: "Charged USB phone power bank with labeled cables", productId: "LP-07" },
      { id: "s11-3", text: "Whistle or personal alarm within reach of the bed", productId: "CM-WHISTLE" },
      { id: "s11-4", text: "Printed contacts at home and in the go bag, including family, an out-of-area contact, a trusted neighbor, management, utilities, doctors or pharmacy, 911, and 2-1-1" },
      { id: "s11-5", text: "Working smoke and carbon monoxide alarms with fresh battery backup and a reachable fire extinguisher", productId: "LP-20" },
      { id: "s11-6", text: "Daily check-in buddy and a plan for a missed check-in" },
      { id: "s11-7", text: "Clear exits that open from inside without a key" },
      { id: "s11g-1", text: "Fully charged phone power bank and the cable that fits your phone", productId: "LP-07" },
      { id: "s11g-2", text: "Small LED flashlight and whistle or personal alarm", productId: "LP-03" },
      { id: "s11g-3", text: "Printed contact sheet or wallet card with 911, 2-1-1, and your out-of-area contact" },
      { id: "s11g-4", text: "ID, keys, and essential medications" }
    ],
    blocks: [
      { type: "warn", text: "If a smoke or carbon monoxide alarm sounds, get everyone outside to fresh air and call 911 from outside. Leave belongings behind and stay out until responders say it’s safe." },
      { type: "h", text: "Emergency information & weather alerts" },
      { type: "p", text: "Turn on Wireless Emergency Alerts on your phone and test a battery or hand-crank radio at home. Charge a rechargeable radio before a storm. Basic AM/FM radios provide local updates, and a NOAA weather radio with an alert feature can sound a warning automatically." },
      { type: "group", title: "Weather and local news radios", compact: true, productIds: ["CM-NOAA", "CM-AMFM"] },
      { type: "list", title: "Phone & offline access", items: [
        "For routine check-ins, try texting when voice lines are congested. Switch to low-power mode early.",
        "Download local maps and keep contact screenshots or PDFs on the phone. Test them in airplane mode with Wi-Fi off, then reconnect. Small solar panels built into power banks can charge slowly."
      ] },
      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos12", "Vehicle Preparedness"]] },
      { type: "list", title: "Contact information on paper", items: [
        "Keep a large-print contact sheet at home and a copy in your go bag or wallet. Include family, neighbors, medical contacts, management, maintenance, utilities, local non-emergency police and fire, 911, and 2-1-1.",
        "The app’s Emergency Contacts and Medical Information entries stay on this device. Only display lock-screen details you’re comfortable letting someone else see."
      ] },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"]] },
      { type: "h", text: "Signaling & medical alerts" },
      { type: "p", text: "Keep a whistle or personal alarm by your bed and in your go bag. A whistle can signal people nearby. If you use a medical alert device, keep it charged and ask the provider what happens during a power or cellular outage." },
      { type: "list", title: "Home security during an outage", items: [
        "Use lease-approved hardware. Keep doors easy to open from the inside and keep escape windows clear.",
        "Confirm unexpected utility or repair visits through property management or a trusted number before opening the door."
      ] },
      { type: "list", title: "Backup communication & check-in plan", items: [
        "Set a daily check-in time and agree on what to do if someone misses it, such as calling a neighbor or building management.",
        "Pick an out-of-area contact who can relay updates if local phone lines are congested.",
        "Ask property management or Residence Life about accessible evacuation routes and plan for elevator outages."
      ] },
      { type: "xref", items: [["sos17", "Safety First"], ["help", "Emergency Help & Resources"]] }
    ]
  });

  add({
    id: "sos12",
    placement: {"Roadside safety": ["VH-VEST", "VH-TRI", "VH-LED", "VH-FLARE"]},
    nav: "Vehicle · SOS-12",
    menu: "Who it's for",
    title: "Vehicle Preparedness",
    lede: "Simple Prepping. Own Pace. Safer Home. Prepare for 24 hours in your vehicle—even when you only planned a 20-minute trip.",
    purpose: "Keep seasonal essentials in your car year-round so you’re ready for a sudden storm, crash, or highway shutdown.",
    printable: {
      title: "Vehicle Preparedness | Printable checklist",
      intro: "A starting sample of helpful options—rotate supplies with the season, check what you already own, and skip the rest.",
      groups: [["Year-round in the vehicle", ["s12-1", "s12-2", "s12-8", "s12-3", "s12-9", "s12-10", "s12-11", "s12-7"]], ["Winter add-ons (in the car & at home)", ["s12-4", "s12-5", "s12w-1", "s12w-2", "s12w-3"]]],
      blanks: { title: "My travel & roadside plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved. Virginia road conditions: 511. Local shelter and assistance: 2-1-1.", rows: [["Roadside assistance / Insurance phone"], ["Route check-in contact", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your travel plan."
    },
    checklist: [
      { id: "s12-1", text: "Reflective vest and warning triangles or rechargeable LED road lights, reachable from the driver’s seat", productId: "VH-VEST" },
      { id: "s12-2", text: "LED flashlight or headlamp, spare batteries, and a whistle or personal alarm", productId: "LP-03" },
      { id: "s12-8", text: "Phone cable, car adapter, and charged USB power bank", productId: "LP-07" },
      { id: "s12-3", text: "Bottled water and shelf-stable snacks, rotated as temperatures change", productId: "WS-02" },
      { id: "s12-9", text: "Small first aid kit, tissues, hand sanitizer with at least 60% alcohol, body wipes, and zip-top disposal bags", productId: "MD-KIT" },
      { id: "s12-10", text: "Spare glasses, a little cash, and offline maps downloaded to your phone" },
      { id: "s12-11", text: "Printed contacts in the glovebox: family, roadside assistance, insurance, 911, Virginia 511, and 2-1-1" },
      { id: "s12-7", text: "Seasonal clothing bag checked and rotated each spring and fall" },
      { id: "s12-4", text: "Wool or fleece blanket or sleeping bag", productId: "WM-BLANKET" },
      { id: "s12-5", text: "Windshield cover or clean tarp, scraper or brush, folding shovel, and traction sand or cat litter", productId: "OW-SCRAPE" },
      { id: "s12w-1", text: "Removable ice cleats for outdoor use. Take them off before walking on smooth indoor floors.", productId: "OW-CLEAT" },
      { id: "s12w-2", text: "Lock de-icer kept at home or in a coat pocket", productId: "OW-LOCK" },
      { id: "s12w-3", text: "Fuel tank at least half full during winter weather" }
    ],
    blocks: [
      { type: "warn", text: "If stranded, get out of traffic if you can do so safely, turn on hazard lights, and share your exact location. Call 911 for immediate danger or medical emergencies. Keep the engine off if the exhaust is blocked or you’re in an enclosed space." },
      { type: "h", text: "Why keep supplies in the car year-round?" },
      { type: "p", text: "In January 2022, a winter storm and crashes stranded hundreds of drivers overnight on I-95 near Fredericksburg, Virginia. Some waited 20 hours or more. Ice, flooding, or downed lines can turn a short errand into an overnight wait." },
      { type: "group", title: "Roadside safety", compact: true, lead: "Rechargeable LED lights provide a flameless warning. Combustible flares have no purchase links. Stay out of active lanes when placing warning devices.", productIds: ["VH-VEST", "VH-TRI", "VH-LED", "VH-FLARE"] },
      { type: "group", title: "Vehicle essentials", compact: true, productIds: ["VH-CABLE", "VH-JUMP", "VH-INFL", "VH-GAUGE"] },
      { type: "group", title: "Lighting and communication", compact: true, productIds: ["LP-01", "LP-03", "LP-04", "LP-07", "LP-14", "CM-WHISTLE"] },
      { type: "list", title: "Winter warmth in the vehicle", items: [
        "Warm the body, not the whole vehicle. Insulate underneath and on top with a coat, blanket, or sleeping bag. Keep your face uncovered. Keep candles, Sterno, and camp stoves out of the car.",
        "Check and clear snow or ice from the tailpipe only when it’s safe to step out. If you can’t confirm the exhaust is clear, keep the engine off. Outdoors with the exhaust clear, the National Weather Service advises running the engine about 10 minutes each hour for heat with a window slightly open. Turn it off before sleeping.",
        "Keep a windshield cover or clean lightweight tarp and scraper handy. Keep lock de-icer at home or in your coat pocket."
      ] },
      { type: "list", title: "Summer heat & vehicle safety", items: [
        "A parked car can become dangerous even with windows cracked. Take children, older adults, and pets with you. Seek air conditioning if stranded. Call 911 for immediate danger or signs of heat stroke, or 2-1-1 for help finding a cooling center.",
        "Carry temperature-sensitive medications with you. Follow the label or ask your pharmacist how to transport them."
      ] },
      { type: "list", title: "Food, hydration & personal basics", items: [
        "Pack sealed water and shelf-stable snacks, and rotate them seasonally. Check packages after extreme heat or freezing.",
        "Keep a first aid kit, tissues, wipes, sanitizer, spare glasses, cash, and printed emergency contacts in the car."
      ] },
      { type: "list", title: "Traveling with Babies & Littles", items: [
        "Use a properly installed, age-appropriate car seat for each child. Bring extra water, snacks, feeding supplies and ready-to-feed formula if used, diapers, wipes, and a full change of clothes.",
        "Pack a favorite comfort item (for babies, awake time only) or small screen-free game if helpful. Leave while roads are safe, or postpone travel."
      ] },
      { type: "fold", title: "Seasonal clothing bag (checklist only)", items: [
        "Winter: Thermals, warm trousers, long-sleeved shirt, fleece, insulated coat, waterproof outer layer, warm hat, gloves, scarf, warm socks, underwear, and waterproof boots.",
        "Summer: Breathable shirt, lightweight pants or shorts, underwear, socks, walking shoes, sun hat, rain jacket or poncho, cooling towel, and sunglasses."
      ] },
      { type: "list", title: "Before you drive — and if you get stranded", items: [
        "Check the forecast and road conditions. Postpone unsafe trips. Keep your tank at least half full in winter, charge your phone, download offline maps, and tell someone your route and arrival time.",
        "Pull as far off the road as you safely can, use hazard lights, and call roadside assistance or 911 if there’s immediate danger. Share your exact location. Stay buckled inside if that’s the safest place, and follow responders’ directions.",
        "Keep easy-to-eat snacks and water within reach while you wait."
      ] },
      { type: "links", items: [
        { label: "Virginia 511 road conditions", url: "https://511.vdot.virginia.gov/" },
        { label: "Winter storm safety (National Weather Service)", url: "https://www.weather.gov/safety/winter-during" },
        { label: "Find local 2-1-1 options", url: "https://www.211.org/about-us/your-local-211" }
      ] },
      { type: "xref", items: [["sos06", "Winter Weatherproofing"], ["sos10", "Medical and First Aid"], ["babies", "Babies & Littles"], ["sos17", "Safety First"]] }
    ]
  });

  add({
    id: "sos13",
    nav: "Pets · SOS-13",
    menu: "Who it's for",
    title: "Pet Preparedness",
    lede: "Simple Prepping. Own Pace. Safer Home. While you prepare for yourself, prepare for the animals who depend on you.",
    printable: {
      title: "Pet Preparedness | Printable checklist",
      intro: "Print this page and mark your progress as you gather items at your own pace.",
      groups: [["At-Home Essentials", ["s13-1", "s13h-2", "s13h-3", "s13h-4", "s13h-5", "s13-2"]], ["Pet Go-Bag Essentials", ["s13-6", "s13g-2", "s13-3", "s13g-4", "s13-5", "s13g-6"]], ["Backup Records and Contacts", ["s13-4", "s13p-2", "s13p-3", "s13p-4", "s13-7"]]],
      blanks: { title: "Handwritten Backup Plan", note: "Keep one printed copy in the pet go bag’s waterproof pouch and another by your bed. Share building access instructions privately with your backup caregiver.", rows: [["Veterinary clinic and phone", "Microchip number / Registry phone"], ["Backup caregiver", "Phone"], ["Pet-friendly stay or boarding option 1"], ["Pet-friendly stay or boarding option 2"]] },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "s13-1", text: "Separate bottled drinking water for pets. Ask your vet how much each animal needs daily.", productId: "WS-01" },
      { id: "s13h-2", text: "Up to two weeks of familiar dry food or single-serving wet food", productId: "PT-DRY" },
      { id: "s13h-3", text: "Dedicated manual opener tested on pet food cans", productId: "EF-18" },
      { id: "s13h-4", text: "Extra litter, pads, waste bags, paper towels, and a dedicated scoop", productId: "PT-WBAG" },
      { id: "s13h-5", text: "Dry towels and blankets for the crate or carrier", productId: "PT-BLANK" },
      { id: "s13-2", text: "Carrier within reach that you can move safely", productId: "PT-HARD" },
      { id: "s13-6", text: "Three to seven days of familiar food and bottled water in manageable portions for the pet go bag", productId: "PT-PBAG" },
      { id: "s13g-2", text: "Collapsible food and water bowls. Wash them with safe water.", productId: "PT-BOWL" },
      { id: "s13-3", text: "Leash, fitted collar or harness, and ID tags with current contact information", productId: "PT-LEASH" },
      { id: "s13g-4", text: "Waste bags, litter, or pads for travel and a temporary stay", productId: "PT-WBAG" },
      { id: "s13-5", text: "Vet-approved reserve of prescriptions and preventives, plus basic pet first aid", productId: "PT-FAID" },
      { id: "s13g-6", text: "Familiar toy or small blanket from home" },
      { id: "s13-4", text: "Printed vet contacts, rabies and vaccine records, and prescription list", productId: "PT-POUCH" },
      { id: "s13p-2", text: "Microchip ID, registry contact, and copies of adoption or ownership papers" },
      { id: "s13p-3", text: "Recent printed photos of you with each pet" },
      { id: "s13p-4", text: "Backup caregiver briefed on food, medicines, and access" },
      { id: "s13-7", text: "Two pet-friendly places to stay or board outside your area, plus 2-1-1 for local shelter referrals" }
    ],
    blocks: [
      { type: "warn", text: "Take pets with you when you evacuate if you can do so safely. Keep them away from open flames and heaters, and keep them out of parked vehicles in extreme heat or cold." },
      { type: "list", title: "How to Plan", items: [
        "Start with spare bowls, leashes, towels, and familiar food. Build toward two weeks of supplies at your own pace.",
        "Set aside extra drinking water for pets beyond the household supply. Ask your vet how much each animal needs.",
        "Buy smaller packages you can lift and store them on low shelves. Test the carrier’s loaded weight on level ground and plan for stairs if elevators stop."
      ] },
      { type: "h", text: "Key Care & Safety Rules" },
      { type: "list", title: "Warmth & Cooling", items: [
        "Use dry towels, blankets, or familiar bedding for warmth. Keep carrier vents clear and choose a cool place in hot weather."
      ] },
      { type: "list", title: "Transportation & Identification", items: [
        "Keep a sturdy carrier and a suitable leash, collar, or harness within reach. Keep ID tags and microchip information current.",
        "Keep printed photos of you with each pet in case you get separated."
      ] },
      { type: "list", title: "Medical & Feeding Safety", items: [
        "Ask your vet about a two-week reserve of prescriptions, preventives, or special food and how to store them during an outage.",
        "Give human medications only if your veterinarian directs it for your pet. Stick to familiar food and ask your vet before offering unfamiliar foods or scraps."
      ] },
      { type: "h", text: "Supplies for Your Pets" },
      { type: "group", title: "Food, Water & Feeding", compact: true, productIds: ["PT-DRY", "PT-CAN", "WS-01", "PT-BOWL", "PT-BIN", "EF-18", "PT-TREAT"] },
      { type: "group", title: "Sanitation, Records & Go-Bag Gear", compact: true, productIds: ["SH-LITTER", "PT-TRAY", "PT-PAD", "PT-WBAG", "PT-SCOOP", "PT-POUCH", "PT-FAID", "PT-PBAG"] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "p", text: "Add your vet, microchip information, and backup caregiver to your printed household records. Confirm pet policies with hotels, boarding facilities, or shelters in advance. Call 2-1-1 for local referrals." },
      { type: "links", items: [{ label: "Pet disaster preparedness kit (CDC)", url: "https://www.cdc.gov/healthy-pets/emergency-preparedness/preparedness-kit.html" }] },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos14", "Go Bags (14-item list)"], ["families", "Singles and Families"], ["babies", "Babies & Littles"], ["sos17", "Safety First"]] }
    ]
  });

  add({
    id: "sos14",
    nav: "Go Bag · SOS-14",
    menu: "Who it's for",
    title: "Evacuation and Go Bags",
    lede: "Simple Prepping. Own Pace. Safer Home. A little preparation today helps you leave quickly and calmly if you need to evacuate your apartment, condo, dorm, or home.",
    printable: {
      title: "Evacuation and Go Bags | Printable checklist",
      intro: "Print this page and mark your progress as you pack at your own pace.",
      groups: [["At-Home Readiness (Before You Leave)", "s14h-"], ["Go-Bag Essentials (The 14-Item Checklist)", "s14-"]],
      blanks: { title: "Handwritten Backup Plan", note: "Fill this in by hand. Keep one printed copy inside the waterproof go-bag pouch and another by your bed. Include 2-1-1 for local shelters, warming or cooling centers, and assistance.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Local non-emergency numbers"], ["Outside building meeting spot", "Neighborhood meeting spot"], ["Medical and pet notes (allergies, medications, care, and carriers)"]] },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "s14h-1", text: "Know two exit routes if available. Plan for stairs during a fire unless firefighters direct otherwise, and for elevators being unavailable in a power outage." },
      { id: "s14h-2", text: "Store go bags near the door or bed with the walking path clear" },
      { id: "s14h-3", text: "Keep backup copies of IDs and medical papers safely at home" },
      { id: "s14h-4", text: "Plan your ride or transit route and your outside meeting spot" },
      { id: "s14-1", text: "1. Lightweight backpack or duffel you can carry or roll" },
      { id: "s14-2", text: "2. Copies of IDs, insurance cards, and housing information in a waterproof pouch", productId: "PT-POUCH" },
      { id: "s14-3", text: "3. Small bills or coins and spare apartment, dorm, or car keys" },
      { id: "s14-4", text: "4. A 3–7-day supply of prescriptions if approved by your pharmacist, plus a printed dose and allergy list" },
      { id: "s14-5", text: "5. Printed emergency contacts, including 911 and 2-1-1" },
      { id: "s14-6", text: "6. Bottled water and easy-to-eat protein bars or other snacks", productId: "WS-02" },
      { id: "s14-7", text: "7. Headlamp and matching spare batteries", productId: "LP-01" },
      { id: "s14-8", text: "8. Charged power bank and labeled charging cable", productId: "LP-07" },
      { id: "s14-9", text: "9. Whistle or personal alarm", productId: "CM-WHISTLE" },
      { id: "s14-10", text: "10. Compact first aid kit with easy-open bandages and basic wound care", productId: "MD-KIT" },
      { id: "s14-11", text: "11. Reflective emergency blanket", productId: "WM-MYLAR" },
      { id: "s14-12", text: "12. Rain poncho" },
      { id: "s14-13", text: "13. Change of clothing, underwear, and socks in a zip-top bag" },
      { id: "s14-14", text: "14. Travel-size sanitizer, bathing wipes, toothbrush, and tissues", productId: "SH-SANI" }
    ],
    blocks: [
      { type: "warn", text: "Leave promptly if officials order an evacuation or a smoke or carbon monoxide alarm sounds. If you can’t exit safely, call 911 and give your location. Leave belongings behind during an urgent evacuation." },
      { type: "list", title: "How to Build Your Bag", items: [
        "Start with a backpack, duffel, or rolling bag and sturdy clothes you already own.",
        "Build a few dollars at a time. Sample estimates: whistle $2, reflective blanket $3, waterproof pouch $3, and water and snacks $5.",
        "Pack it. Lift it. Walk with it. Choose a weight you can manage on your route and assign a helper for anyone who needs one."
      ] },
      { type: "h", text: "Tailoring Your Bag" },
      { type: "list", title: "Personal & Mobility Needs", items: [
        "Add seasonal layers, closed-toe shoes, glasses or contact supplies, hearing-aid batteries, denture supplies, or incontinence items as needed.",
        "If time and safety allow, take your phone, wallet, keys, medications, mobility aids, and pets."
      ] },
      { type: "list", title: "Babies & Littles", items: [
        "Pack water, shelf-stable baby food, ready-to-feed formula if used, feeding supplies, diapers, wipes, medications, and a change of clothes.",
        "Bring a favorite comfort item for awake time or a small book, game, or coloring supplies if helpful.",
        "Keep printed contacts, allergy and care instructions, and a recent photo of each child. Bring a carrier if used and a properly fitted car seat."
      ] },
      { type: "h", text: "Gear That Matches the 14-Item List" },
      { type: "group", title: "Documents, Power & Light", compact: true, productIds: ["PT-POUCH", "LP-01", "LP-04", "LP-07", "LP-08"] },
      { type: "group", title: "Water, Food & Warmth", compact: true, productIds: ["WS-02", "EF-10", "WM-MYLAR"] },
      { type: "group", title: "Signals, First Aid & Hygiene", compact: true, productIds: ["CM-WHISTLE", "CM-ALARM", "MD-KIT", "SH-SANI", "SH-BWIPE"] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "p", text: "Fill in your Emergency Contacts and Medical Information on this device, then print copies for the waterproof pouch and bedside." },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["babies", "Babies & Littles"], ["sos13", "Pets"], ["families", "Singles and Families"], ["sos17", "Safety First"]] }
    ]
  });

  add({
    id: "sos15",
    nav: "Budget Kits · SOS-15",
    menu: "Start",
    title: "Budget Kits",
    lede: "Prices are estimates. Budget separately for food and any additional water your household needs.",
    checklist: [
      { id: "s15-0", text: "I looked at what I already own before using a tier" },
      { id: "s15-25", text: "I am using the $25 tier as a first purchase target" },
      { id: "s15-50", text: "I am using the $50 tier (includes the $25 items)" },
      { id: "s15-100", text: "I am using the $100 tier (includes earlier tiers)" },
      { id: "s15-200", text: "I am using the $200 tier (includes earlier tiers)" }
    ],
    blocks: [
      { type: "group", title: "$25 — Everyday essentials", lead: "Estimated subtotal $21.25. Allow $3.75 for tax or price differences.", productIds: ["WS-01", "LP-03", "LP-04", "LP-05", "SH-HWIPE", "SH-BWIPE", "SH-SANI", "SH-BAG", "SH-GLOVE", "WP-TAPE", "WP-CORD", "EF-18", "WP-SHOWER", "WP-HOOK", "MD-KIT"], items: [
        { id: "b25-1", text: "Water, three gallons — about $3.75" },
        { id: "b25-2", text: "Flashlight — about $1.25" },
        { id: "b25-3", text: "AA batteries — about $1.25" },
        { id: "b25-4", text: "AAA batteries — about $1.25" },
        { id: "b25-5", text: "Antibacterial hand wipes — about $1.25" },
        { id: "b25-6", text: "Body wipes — about $1.25" },
        { id: "b25-7", text: "Hand sanitizer — about $1.25" },
        { id: "b25-8", text: "Heavy-duty bags — about $1.25" },
        { id: "b25-9", text: "Gloves — about $1.25" },
        { id: "b25-10", text: "Duct tape — about $1.25" },
        { id: "b25-11", text: "Utility cord — about $1.25" },
        { id: "b25-12", text: "Manual can opener — about $1.25" },
        { id: "b25-13", text: "Plastic shower curtain — about $1.25" },
        { id: "b25-14", text: "Adhesive hooks — about $1.25" },
        { id: "b25-15", text: "Bandages — about $1.25" }
      ] },
      { type: "group", title: "$50 — Basic preparedness", lead: "Add these to the $25 tier.", productIds: ["LP-01", "LP-07"], items: [
        { id: "b50-1", text: "Headlamp — about $10 in this tier" },
        { id: "b50-2", text: "Power bank — about $15 in this tier" }
      ] },
      { type: "group", title: "$100 — Expanded preparedness", lead: "Add these to the earlier tiers.", productIds: ["LP-02", "MD-KIT", "WM-MYLAR", "WS-01", "WS-08", "LP-04"], items: [
        { id: "b100-1", text: "Lantern — about $12" },
        { id: "b100-2", text: "First aid kit — about $10" },
        { id: "b100-3", text: "Emergency blankets — about $5" },
        { id: "b100-4", text: "Additional water — about $8" },
        { id: "b100-5", text: "Collapsible water container — about $10" },
        { id: "b100-6", text: "Batteries — about $5" }
      ] },
      { type: "group", title: "$200 — Extended preparedness", lead: "Add these to the earlier tiers.", productIds: ["CM-NOAA", "LP-19", "WM-BAG", "WS-10", "CM-WHISTLE"], items: [
        { id: "b200-1", text: "Hand-crank solar radio — about $30" },
        { id: "b200-2", text: "Carbon monoxide alarm — about $25" },
        { id: "b200-3", text: "Cold-weather sleeping bag — about $30" },
        { id: "b200-4", text: "Water purification tablets — about $10" },
        { id: "b200-5", text: "Whistle — about $5" }
      ] }
    ]
  });

  const studentBlocks = [
    { type: "warn", text: "Check Residence Life rules before buying gear. To prevent fire and carbon monoxide poisoning, keep candles, Sterno, camp stoves, and fuel heaters out of dorm rooms and indoor tents. Use battery lights and housing-approved appliances." },
    { type: "list", title: "Water & no-cook food", items: [
      "Set aside one gallon of safe water per person per day for three days. Use gallon jugs or fill a drinking-water container before a predicted outage. Store it under the bed if it fits and the exit stays clear.",
      "Pack a reusable bottle, electrolyte packets, canned meals with pull-tabs or a manual opener, protein bars, cereal, shelf-stable milk, and familiar snacks.",
      "If your dorm allows an auto-shutoff electric kettle, fill a thermos before the power goes out. Know where campus posts emergency dining and warming-hub locations."
    ] },
    { type: "list", title: "Warmth & dorm safety", items: [
      "Warm the body, not the whole room. Wear thermals, warm socks, a sweatshirt, and a hat. Layer blankets on the bed or use a sleeping bag. Hand and toe warmers or a hot water bottle filled before the outage can add warmth.",
      "If housing allows a draft barrier or a small indoor tent, keep sprinklers, smoke detectors, air vents, and exits clear. Keep heavy blankets off overhead fixtures and keep heat sources out of tents.",
      "Check the room thermometer. Head to a campus warming hub or your off-campus backup while travel is safe if the room gets too cold."
    ] },
    { type: "list", title: "Hygiene & dorm sanitation", items: [
      "Pack body wipes, hand wipes, sanitizer with at least 60% alcohol, surface wipes, waterless shampoo, deodorant, menstrual supplies, and dental basics. Use surface wipes on surfaces. Wash visibly dirty hands with safe water and soap for 20 seconds.",
      "If campus housing approves and restrooms are unavailable, keep a lidded bucket, snap-on toilet seat, heavy-duty leak-resistant bags, unscented absorbent litter, gloves, and toilet paper. Store supplies in the bucket and follow campus waste instructions."
    ] },
    { type: "list", title: "Tools & smart storage", items: [
      "Check campus blade rules before packing a multi-tool. Use paracord, duct tape, spring clamps, or removable hooks for permitted draft barriers. Follow weight ratings and keep heavy items off overhead fixtures.",
      "Keep a bedside flashlight within reach and a First Response Bin under the bed or on a reachable shelf. Keep your packed go bag near the door and the path clear."
    ] },
    { type: "h", text: "Keep a printed contact list" },
    { type: "p", text: "If your phone battery dies or cell service drops, keep a paper copy handy. Store one in your dorm and a second in your go bag or wallet. Include family, neighbors, campus security, Residence Life or building management, doctors and pharmacy, 911, and 2-1-1." },
    { type: "xref", items: [["firstbin", "First Response Bin"], ["contacts", "Emergency Contacts"], ["help", "Emergency Help & Resources"]] },
    { type: "tip", text: "Be prepared. Be responsible. Be campus compliant." },
    { type: "group", title: "Dorm supplies and shopping links", productIds: ["WS-01", "WS-02", "WS-08", "WS-10", "VH-ELEC", "EF-03", "EF-10", "EF-08", "EF-18", "EC-KETTLE", "EC-THERMOS", "LP-15", "WM-BAG", "WM-BLANKET", "WM-BASE", "WM-SOCKS", "WM-HAT", "WM-HAND", "WM-TOE", "WM-BOTTLE", "SH-BWIPE", "SH-HWIPE", "SH-SANI", "SH-SWIPE", "SH-DRYSH", "SH-MENST", "SH-SPRAY", "SH-BUCKET", "SH-SEAT", "SH-BAG", "SH-LITTER", "SH-GLOVE", "LP-01", "LP-04", "LP-02", "LP-07", "MD-KIT", "CM-ALARM", "CM-WHISTLE", "WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "VH-TOOL", "OW-CLEAT", "OW-GLOVE"] }
  ];

  add({
    id: "students",
    placement: {"Water & no-cook food": ["WS-01", "EF-03", "EF-10", "WS-02", "WS-08", "WS-10", "VH-ELEC", "EF-08", "EF-18", "EC-KETTLE", "EC-THERMOS"], "Warmth & dorm safety": ["WM-BLANKET", "WM-BASE", "WM-SOCKS", "WM-BAG", "WM-HAT", "WM-HAND", "WM-TOE", "WM-BOTTLE", "OW-GLOVE", "OW-CLEAT"], "Hygiene & dorm sanitation": ["SH-BWIPE", "SH-HWIPE", "SH-SANI", "SH-SWIPE", "SH-DRYSH", "SH-MENST", "SH-SPRAY", "SH-BUCKET", "SH-SEAT", "SH-BAG", "SH-LITTER", "SH-GLOVE"], "Tools & smart storage": ["LP-01", "MD-KIT", "VH-TOOL", "LP-02", "LP-04", "LP-15", "WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "CM-WHISTLE", "CM-ALARM"], "Keep a printed contact list": ["LP-07"]},
    nav: "Dorms",
    menu: "Who it's for",
    title: "Students and Dorm Rooms",
    lede: "Practical outage prep built around residence-hall rules, under-bed storage, and campus resources.",
    purpose: "A realistic, dorm-compliant plan to stay warm, hydrated, and connected during a multi-day campus outage—whether sheltering in your room or heading to a campus warming hub.",
    printable: {
      title: "Students and Dorm Rooms | Printable checklist",
      intro: "A starting sample of helpful options—campus housing rules vary, so check with Residence Life first and check off what fits your room.",
      groups: [["In your dorm room", "stu-"], ["Go-bag essentials", "stug-"]],
      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Campus warming center / dining backup"], ["Off-campus place to stay (friend / family)"], ["Ride / Emergency contact", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "stu-1", text: "Campus housing rules checked before buying appliances, heaters, or sanitation gear" },
      { id: "stu-7", text: "Working smoke detector and battery room thermometer, plus a fridge thermometer if you have a mini-fridge", productId: "WM-THERM" },
      { id: "stu-2", text: "Three days of safe water at one gallon per person per day, stored with a clear path to the exit", productId: "WS-01" },
      { id: "stu-8", text: "Ready-to-eat meals, snacks, and a manual can opener", productId: "EF-18" },
      { id: "stu-3", text: "Headlamp, battery lantern, spare batteries, and a charged power bank with cable", productId: "LP-01" },
      { id: "stu-9", text: "Sleeping bag, fleece or wool blankets, thermal layers, warm socks, and a hat", productId: "WM-BAG" },
      { id: "stu-10", text: "Body wipes, hand sanitizer with at least 60% alcohol, toothbrush, toothpaste, and other hygiene supplies", productId: "SH-SANI" },
      { id: "stu-11", text: "Medications, basic first aid kit, and a personal alarm or whistle", productId: "MD-KIT" },
      { id: "stu-12", text: "Housing-approved pop-up tent or removable hooks or clamps for drafts, clear of sprinklers, detectors, vents, and exits", productId: "WP-HOOK" },
      { id: "stu-5", text: "Printed emergency contacts, including campus security, Residence Life, family, doctors, 911, and 2-1-1" },
      { id: "stu-6", text: "First Response Bin under the bed or on a reachable shelf, separate from your go bag" },
      { id: "stug-1", text: "Reusable water bottle and easy-open snacks" },
      { id: "stug-2", text: "Warm layers, outerwear, sturdy boots, gloves, and a hat" },
      { id: "stug-3", text: "Phone, charger, charged power bank, and small flashlight" },
      { id: "stug-4", text: "Student ID, driver’s license, insurance card, and a little cash" },
      { id: "stug-5", text: "Medications, glasses or contacts, and basic hygiene items" },
      { id: "stug-6", text: "Printed emergency contacts, Residence Life desk number, 911, and 2-1-1" }
    ],
    blocks: studentBlocks
  });

  add({
    id: "sos16",
    hidden: true,
    routeAliases: ["specialty-kits"],
    nav: "SOS-16 Specialty Kits",
    menu: "Modules",
    title: "Specialty Preparedness Kits",
    lede: "Choose a kit for dorms, older adults, winter, summer, or sanitation.",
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
    title: "Safety First",
    lede: "Simple Prepping. Own Pace. Safer Home. Read this before using any heat source, stove, or backup power during an outage.",
    purpose: "Help prevent fire and carbon monoxide emergencies in small spaces with no-cook food, battery lighting, and safe indoor habits.",
    foldChecklist: true,
    printable: {
      title: "Safety First | Printable checklist",
      intro: "A starting sample of helpful safety checks—review your building rules and check off what is already set up in your home.",
      groups: [["At-Home Safety Essentials", "s17-"], ["Go-Bag Essentials", "s17g-"]],
      blanks: { title: "Handwritten Backup Plan", note: "Keep a copy by your bed and one in your go-bag. Call 911 for fire, a CO alarm, or a medical emergency. Call 2-1-1 for local shelter or disaster aid.", rows: [["Building, RA, and gas or electric emergency contacts"], ["Out-of-area check-in contact", "Phone"], ["Primary exit", "Backup exit"], ["Outside meeting spot"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your emergency plan."
    },
    checklist: [
      { id: "s17-1", text: "Listed carbon monoxide alarms with fresh battery backup on each level and outside sleeping areas", productId: "LP-19" },
      { id: "s17-2", text: "Listed smoke alarms in bedrooms, outside sleeping areas, and on each level, tested monthly", productId: "LP-20" },
      { id: "s17-3", text: "Household fire extinguisher reachable along your exit path with the doorway clear", productId: "EC-EXT" },
      { id: "s17-8", text: "Battery LED lights and headlamps ready", productId: "LP-01" },
      { id: "s17-4", text: "Everyone knows to keep outdoor stoves, grills, and charcoal outdoors" },
      { id: "s17-5", text: "Everyone knows to keep fuel-burning heat out of tents and dorms and turn it off before sleeping" },
      { id: "s17-6", text: "Battery-only backup or generator outdoors at least 20 feet from buildings, doors, windows, and vents, clear of garages and balconies" },
      { id: "s17-7", text: "Everyone knows the emergency plan: get outside, call 911, and stay out" },
      { id: "s17-10", text: "Dry blankets and layers within reach. Keep exits and stair routes clear, and keep charging cords away from bedding and walkways." },
      { id: "s17-9", text: "Printed emergency contacts at home and in the go bag, including 911, local non-emergency fire and police, poison control, management, family, and 2-1-1" },
      { id: "s17g-1", text: "Small LED flashlight or headlamp, matching spare batteries, and a whistle", productId: "LP-01" },
      { id: "s17g-2", text: "Phone, charging cable, and an undamaged charged power bank", productId: "LP-07" },
      { id: "s17g-5", text: "Sturdy shoes and a warm layer near your bed" },
      { id: "s17g-3", text: "Printed emergency contacts, including 911, family, management, and 2-1-1" },
      { id: "s17g-4", text: "Essential medications, ID, and keys in a ready pouch near your exit" }
    ],
    blocks: [
      { type: "warn", text: "CO alarm or suspected poisoning: Dizziness, nausea, or confusion can be warning signs when CO exposure is possible. Get everyone outside to fresh air immediately and call 911. Wait for responders to say it’s safe to go back inside." },
      { type: "warn", text: "Fire: Leave immediately, close doors behind you if safe, call 911 from outside, and stay out. Leave supplies behind." },
      { type: "list", title: "Our Safer Defaults", items: [
        "Start with no-cook food, battery LED lights, and housing-approved electric gear.",
        "Fuel-burning retailer links stay paused while exact product suitability is verified. Alarm and extinguisher links remain available.",
        "Keep outdoor camp stoves, charcoal grills, and generators outside. An open window or a CO alarm cannot make them safe indoors."
      ] },
      { type: "list", title: "Carbon monoxide alarms and monitors", items: [
        "Carbon monoxide is an invisible, odorless, poisonous gas that can build up quickly indoors. Install listed residential CO alarms with battery backup on each level and outside sleeping areas. Follow the manufacturer’s placement instructions, test monthly, and replace at end of life.",
        "A supplemental meter can show low-level changes. Keep listed CO alarms in place and treat outdoor fuel-burning gear as outdoor-only, regardless of the reading."
      ] },
      { type: "group", title: "Alarms and meters", compact: true, productIds: ["LP-19", "LP-21", "EC-MON"] },
      { type: "list", title: "Smoke alarms and fire extinguishers", items: [
        "Use both smoke alarms and CO alarms. Test smoke alarms monthly. Keep a suitable residential extinguisher near an exit, check its condition and gauge if present, and learn how to operate it ahead of time.",
        "Use an extinguisher only if you know how, the fire is small and contained, and your exit is clear. If you’re unsure, leave and call 911."
      ] },
      { type: "group", title: "Smoke alarms and extinguishers", compact: true, productIds: ["LP-20", "EC-EXT"] },
      { type: "list", title: "Fuel and appliance selection", items: [
        "Use no-cook food, battery lights, and housing-approved electric gear. Keep propane camp stoves, charcoal grills, and outdoor cooking appliances outdoors and off apartment balconies. Keep gas ovens and ranges off for home heating.",
        "Shopping links for fuel-burning products are held until the exact model’s indoor-use listing, approved fuel, and ventilation requirements are verified. This includes fuel lamps, canned heat and stands, fondue sets, butane and alcohol stoves and fuels, Vesta cookers, and combustible road flares. Fuel-burning heaters are excluded."
      ] },
      { type: "list", title: "Ventilation and fuel storage", items: [
        "Follow the manufacturer’s manual and building fire rules. An open window, a larger room, or a zero meter reading can’t make unvented combustion safe.",
        "If CO levels rise while something is burning, get everyone to fresh air. Turn the equipment off only if you can do so safely on your way out. Call 911 if a CO alarm sounds or you suspect poisoning.",
        "Store permitted fuel in its original closed container away from heat, children, and pets. Follow building limits and let equipment cool before refueling."
      ] },
      { type: "list", title: "Open flames and warm rooms", items: [
        "Warm the body, not the whole unit. Use dry layers, blankets, and battery lights. Stay with any open flame and extinguish it before sleeping. Keep heaters and flames out of indoor tents.",
        "Keep hallways and exits clear. Keep draft barriers away from vents, sprinklers, and detectors."
      ] },
      { type: "list", title: "Battery and generator safety", items: [
        "Use compatible chargers and listed power stations within their rated loads. Stop using a battery that is hot, smells unusual, or is swollen or damaged. Charge away from bedding and exits.",
        "Use generators outdoors at least 20 feet from buildings, doors, windows, and vents, with exhaust pointed away. Keep generators out of apartments, basements, garages, and off balconies."
      ] },
      { type: "list", title: "Apartment, dorm, and senior accessibility", items: [
        "Check housing rules and fire codes before buying gear. Keep walking routes clear and controls within reach.",
        "Consider strobe or bed-shaker alarms if someone needs them. Make a separate backup power plan for medical devices and arrange check-ins."
      ] },
      { type: "links", items: [
        { label: "CPSC carbon monoxide safety", url: "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center" },
        { label: "U.S. Fire Administration smoke alarm guidance", url: "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/" }
      ] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["firstbin", "First Response Bin"], ["sos05", "Warmth & Shelter"], ["sos04", "Emergency Cooking and Food Preparation"], ["apartments", "Apartments and Condos"], ["seniors", "Living Independently 55+"], ["help", "Emergency Help & Resources"]] }
    ]
  });

  add({
    id: "apartments",
    placement: {"Light, alarms, and a phone charge": ["LP-01", "LP-02", "LP-03", "LP-07", "LP-08", "LP-19", "LP-20", "EC-EXT"]},
    nav: "Apartments & Condos",
    menu: "Who it's for",
    title: "Apartments and Condos",
    lede: "Practical outage prep built around storage you can reach, rules you did not write, and exits you share.",
    purpose: "A realistic starting point for multi-day outages when you don’t have a garage, a yard, or control over the sidewalks and the boiler.",
    printable: {
      title: "Apartments and Condos | Printable checklist",
      intro: "A starting sample of helpful options—every building is different, so check what fits your space and lease rules and skip the rest.",
      groups: [["In your apartment or condo", "apt-"], ["Go-bag essentials", "aptg-"]],
      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated or cooled place to stay"], ["Ride / Emergency contact", "Phone"], ["Neighbor / Building contact", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "apt-8", text: "Working smoke and carbon monoxide alarms with fresh backup batteries, plus a household fire extinguisher", productId: "LP-19" },
      { id: "apt-1", text: "Walk the building exit routes and stairs. Pick an outside meeting point. Use stairs in a fire unless firefighters direct otherwise." },
      { id: "apt-2", text: "Printed emergency contacts at home and in the go bag, including management, emergency maintenance, a trusted neighbor, family, 911, and 2-1-1" },
      { id: "apt-3", text: "Three days of safe water in bottles or gallon jugs you can lift", productId: "WS-01" },
      { id: "apt-5", text: "Ready-to-eat food and a manual can opener", productId: "EF-18" },
      { id: "apt-4", text: "LED headlamp, battery lantern, flashlight, spare batteries, and a charged power bank with labeled cables", productId: "LP-01" },
      { id: "apt-6", text: "One-room warmth setup with blankets, thermal layers, a sleeping bag or pop-up tent, and removable draft blockers", productId: "WM-THERM" },
      { id: "apt-10", text: "Battery room thermometer and refrigerator thermometer", productId: "WM-THERM" },
      { id: "apt-7", text: "Emergency toilet backup with a lidded bucket, heavy-duty liners, and hygiene supplies if plumbing goes offline", productId: "SH-LINER" },
      { id: "apt-11", text: "First Response Bin within reach of the bed, separate from the go bag" },
      { id: "aptg-1", text: "Reusable water bottle and easy-open snacks" },
      { id: "aptg-2", text: "Warm clothing, outerwear, slip-resistant boots, gloves, and a hat" },
      { id: "aptg-3", text: "Phone, charging cable, charged power bank, and small flashlight" },
      { id: "aptg-4", text: "ID, lease or renter’s insurance information, medications, glasses, and a little cash" },
      { id: "aptg-5", text: "Printed emergency contacts, including management, a trusted neighbor, 911, and 2-1-1" }
    ],
    blocks: [
      { type: "warn", text: "To protect you and your neighbors from carbon monoxide and fire, skip generators (even on balconies or in garages) and keep grills, charcoal, and camp stoves outdoors. This guide excludes fuel heaters altogether. See Safety First." },
      { type: "p", text: "Most preparedness advice assumes a house, a generator, and outdoor cooking. This page covers what fits an apartment or condo: storage you can reach, rules you did not write, and exits you share." },
      { type: "group", title: "Light, alarms, and a phone charge", compact: true, productIds: ["LP-01", "LP-02", "LP-03", "LP-07", "LP-08", "LP-19", "LP-20", "EC-EXT"] },
      { type: "h", text: "Water you can lift" },
      { type: "p", text: "Store one gallon of safe water per person per day for three days. Use small bottles or gallon jugs you can lift. Five gallons weighs about 42 pounds. Keep jugs low and within reach." },
      { type: "h", text: "No-cook food" },
      { type: "p", text: "Stock familiar ready-to-eat food, such as canned proteins, beans, crackers, cereal, shelf-stable milk, and dried fruit. Keep a manual can opener and disposable utensils handy." },
      { type: "h", text: "Warmth without combustion" },
      { type: "p", text: "Warm the body, not the whole unit. Use one small room with few windows, close the door, and block drafts with towels or removable window film. Keep vents and exits clear. Layer thermal clothes and blankets. Keep a pop-up tent ventilated and keep heaters and flames outside it. Check the room temperature and head to a warm backup spot or call 2-1-1 before roads ice over." },
      { type: "h", text: "Sanitation" },
      { type: "p", text: "If toilets can’t be used, keep a lidded five-gallon bucket, leak-resistant liners, unscented absorbent litter, and toilet paper together. Set aside body wipes, hand sanitizer with at least 60% alcohol, and menstrual and hygiene supplies." },
      { type: "h", text: "Winter access on the property" },
      { type: "p", text: "Wear slip-resistant boots outdoors. Slip-on cleats and a flip-up cane ice tip can help on ice. Remove cleats and flip up the cane tip before indoor floors. Report icy stairs, walkways, or parking lots to property management and walk your stairwell exits before an outage." },
      { type: "productLink", productId: "OW-CLEAT", retailer: "Amazon", label: "Find slip-on ice cleats on Amazon" },
      { type: "links", items: [{ label: "Find flip-up cane ice tips on Amazon", url: "https://www.amazon.com/s?k=flip-up+cane+ice+tip" }] },
      { type: "p", text: "Keep a First Response Bin by the bed and a go bag near the door you use." },
      { type: "xref", items: [["firstbin", "First Response Bin"], ["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos03", "Emergency Food"], ["sos05", "Warmth & Shelter"], ["sos08", "Sanitation and Hygiene"], ["sos14", "Go Bags"], ["sos17", "Safety First"]] }
    ]
  });

  add({
    id: "families",
    nav: "Singles & Families",
    menu: "Who it's for",
    title: "Singles and Families",
    lede: "Simple Prepping. Own Pace. Safer Home. Scale your emergency basics to fit the people living in your apartment, condo, dorm, or home.",
    printable: {
      title: "Singles and Families | Printable checklist",
      intro: "Print this page and mark your progress as you gather items at your own pace.",
      groups: [["At-Home Essentials", ["fam-1", "fam-2", "fam-9", "fam-10", "fam-11", "fam-12", "fam-13", "fam-7", "fam-8"]], ["Go-Bag Essentials (One Per Person)", ["famg-1", "famg-2", "fam-3", "famg-4", "famg-5"]]],
      blanks: { title: "Handwritten Backup Plan", note: "Write these in by hand on the printed copy. Keep a printed copy near the bed and one in each go bag. Include 2-1-1 for local shelter and assistance.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Local non-emergency numbers"], ["Who carries each bag / Who helps each person"], ["Allergy, medication, and pet food or water notes"]] },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "fam-1", text: "At least 1 gallon of safe water per person per day for drinking, food prep, and basic hygiene. Store jugs low and within reach.", productId: "WS-01" },
      { id: "fam-2", text: "Three days of ready-to-eat food per person, such as canned meals, beans, pouches, and crackers", productId: "EF-03" },
      { id: "fam-9", text: "Manual can opener tested on a real can", productId: "EF-18" },
      { id: "fam-10", text: "Battery LED headlamp or flashlight for each person", productId: "LP-01" },
      { id: "fam-11", text: "Dry blankets, warm socks, and hats for everyone", productId: "WM-BLANKET" },
      { id: "fam-12", text: "Charged USB power bank and matching cable", productId: "LP-07" },
      { id: "fam-13", text: "Basic first aid kit, soap, and hand sanitizer. Use soap and safe water after using the toilet and before eating.", productId: "MD-KIT" },
      { id: "fam-7", text: "Working smoke and carbon monoxide alarms", productId: "LP-19" },
      { id: "fam-8", text: "Room and refrigerator thermometers", productId: "WM-THERM" },
      { id: "famg-1", text: "Easy-to-carry water bottles for each person", productId: "WS-02" },
      { id: "famg-2", text: "Ready-to-eat snacks, such as tuna or chicken pouches, crackers, or nut butter packets", productId: "EF-02" },
      { id: "fam-3", text: "Prescriptions, as agreed with your pharmacist, copies of photo IDs, and a written medical list" },
      { id: "famg-4", text: "Reflective emergency blanket and an extra dry layer", productId: "WM-MYLAR" },
      { id: "famg-5", text: "Small flashlight or headlamp and an emergency whistle", productId: "CM-WHISTLE" }
    ],
    blocks: [
      { type: "list", title: "How to Plan", items: [
        "Scale water, ready-to-eat food, medications, warm layers, and go-bag supplies to the number of people.",
        "Share tools such as a manual can opener, weather radio, room thermometer, and sanitation setup. Follow Safety First for alarm placement and fire extinguisher guidance.",
        "Start with blankets, flashlights, and pantry staples you already have. Add missing items as your budget allows."
      ] },
      { type: "h", text: "Household Tips" },
      { type: "list", title: "Living Solo", items: [
        "Keep printed contacts, a whistle, and a headlamp within reach of your bed or mobility aid.",
        "Arrange a daily or emergency check-in with an out-of-area friend, neighbor, or relative."
      ] },
      { type: "list", title: "Families, Roommates, and Multi-Gen Homes", items: [
        "Plan at least one gallon of safe water per person per day. Use three simple meals and snacks per person per day as a starting point. Choose familiar foods that fit each person’s dietary needs.",
        "Give everyone a battery light and dry layers. Warm the body, not the whole unit.",
        "Keep each go bag light enough for its carrier. Name a helper for babies, littles, and anyone who needs mobility or carrying help.",
        "Set aside extra water for pets."
      ] },
      { type: "h", text: "Supplies to Scale" },
      { type: "group", title: "Water & No-Cook Food (Multiply Per Person)", compact: true, productIds: ["WS-01", "WS-02", "EF-01", "EF-02", "EF-03", "EF-05"] },
      { type: "group", title: "Warmth, Light & Power", compact: true, productIds: ["WM-MYLAR", "WM-BLANKET", "LP-01", "LP-07"] },
      { type: "group", title: "Tools, Hygiene & Safety", compact: true, productIds: ["EF-18", "MD-KIT", "CM-WHISTLE", "SH-SANI", "LP-19", "LP-20"] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "p", text: "Fill in your Emergency Contacts and Medical Information on this device. Print copies for your bedside and go bags." },
      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos13", "Pets"], ["babies", "Babies & Littles"], ["sos14", "Go Bags (14-item list)"], ["sos17", "Safety First"]] }
    ]
  });

  add({
    id: "skills",
    nav: "Skills",
    menu: "Records",
    title: "Practical Skills",
    lede: "Practice once while the lights are on.",
    checklist: [
      { id: "sk-1", text: "Filled and labeled one drinking-water container", productId: "WS-03" },
      { id: "sk-2", text: "Opened one can with the manual opener", productId: "EF-18" },
      { id: "sk-3", text: "Walked the warm-room plan and the exit", productId: "WM-THERM" }
    ],
    blocks: [
      { type: "h", text: "Water storage basics" },
      { type: "p", text: "Use clean food-grade containers. Fill them with treated tap water while the supply is safe. Label the date in large print. Store them cool and dark, away from fuel and chemicals. Replace home-filled water every six months. See Water and Storage for details." },
      { type: "h", text: "Manual can opener" },
      { type: "p", text: "Place the opener on the rim. Turn the handle steadily. Wash it after you practice. If the grip does not work for your hands, find a different opener before an outage, not during one. See SOS-03 and SOS-04." },
      { type: "h", text: "A warmer room" },
      { type: "p", text: "Close unused rooms. Cover drafts without blocking exits or vents. Bring people and pets into the smallest practical room you can leave quickly. Layer clothing and use blankets you already own. Do not use a fuel heater, an oven, or a candle. See SOS-05 and SOS-17." },
      { type: "tip", text: "Practice one skill this week. Familiarity lowers the stress later." }
    ]
  });

  add({
    id: "why",
    nav: "Why Preparedness Matters",
    menu: "Records",
    title: "Why Preparedness Matters",
    lede: "Simple Prepping. Own Pace. Safer Home. A few real-world numbers show why small steps at home matter. Everything on this page is free to use.",
    printable: {
      title: "Why Preparedness Matters | Printable Checklist",
      intro: "Print this page and check off six simple steps you can start today with what you have.",
      groups: [["At-Home Quick Wins", "why-h"], ["Go-Bag Essentials (Start Small)", "why-g"]],
      blanks: {
        title: "Handwritten Backup Plan",
        note: "Keep a copy near your bed and one in your go-bag. Call 2-1-1 for local disaster assistance or to ask about shelters. Call or text Eldercare Locator at 1-800-677-1116 for services for older adults and caregivers.",
        rows: [
          ["Out-of-area check-in contact", "Phone and text check-in plan"],
          ["Local shelter or backup destination", "Phone and transportation"],
          ["Building manager or RA, electric and water utilities, pharmacy, and doctor"]
        ]
      },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "why-h1", text: "Put a flashlight or headlamp and a whistle within reach of your bed" },
      { id: "why-h2", text: "Check how many days of medication you have, print a list of doses, and ask your pharmacist about keeping a 3–7 day emergency supply" },
      { id: "why-h3", text: "Ask your equipment supplier about approved backup power and runtime. Ask your utility about medical registration and confirm a backup location with power." },
      { id: "why-h4", text: "Set aside the dry blankets, layers, warm socks, and hats you already own" },
      { id: "why-g1", text: "Choose a backpack or duffel you already own and check that you can carry it when packed" },
      { id: "why-g2", text: "Pack bottled water, easy-to-eat snacks, warm socks and layers, and copies of your ID and medical list in a waterproof pouch" }
    ],
    blocks: [
      { type: "h", text: "What the Numbers Show" },
      { type: "list", title: "Living Solo Is Common", items: [
        "The U.S. Census Bureau counted 38.5 million one-person households in 2024 (29% of all households) and estimated 40.5 million in 2026 (30%).",
        "When you live alone, a bedside light, water you can lift, and a check-in plan can help you get through an outage."
      ] },
      { type: "links", items: [
        { label: "U.S. Census Bureau · 2024 estimates", url: "https://www.census.gov/newsroom/press-releases/2024/families-and-living-arrangements.html" },
        { label: "U.S. Census Bureau · 2026 estimates", url: "https://www.census.gov/newsroom/press-releases/2026/new-estimates-on-families-and-living-arrangements.html" }
      ] },
      { type: "list", title: "Most Older Adults Did Not Have a Kit Ready", items: [
        "In a September 2019 University of Michigan poll, 29% of U.S. adults ages 50 to 80 reported having a stocked emergency kit.",
        "Gather water, a bedside light, and a medication list ahead of time so the basics are easy to find when a storm hits."
      ] },
      { type: "list", title: "Medical Power Backups Are Often Missing", items: [
        "In the same poll, only about one in four adults who relied on electrically powered medical equipment had a backup power source.",
        "If you use a CPAP, oxygen concentrator, nebulizer, or power wheelchair, check approved backup options with your equipment supplier and arrange a place with reliable power. Call 2-1-1 for local referrals and confirm that a shelter can support your equipment before relying on it."
      ] },
      { type: "links", items: [
        { label: "University of Michigan National Poll on Healthy Aging · September 2019 report", url: "https://ihpi.umich.edu/sites/default/files/2019-09/NPHA_Emergency-Preparedness-Report_FINAL_3.pdf" }
      ] },
      { type: "list", title: "How to Turn These Facts Into Action", items: [
        "Start with what you already own. Gather your spare lights, blankets, and pantry basics.",
        "Keep it light and reachable. Store water in containers you can lift and put lights and snacks where you can reach them in the dark.",
        "Warm the body, not the whole unit. Use dry blankets, layers, and warm socks during a winter outage."
      ] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "xref", items: [
        ["firstbin", "First Response Bin · Your First Five Minutes"], ["seniors", "Living Independently 55+"],
        ["families", "Singles and Families"], ["apartments", "Apartments and Condos"],
        ["students", "Students and Dorm Rooms"], ["babies", "Babies & Littles"]
      ] }
    ]
  });

  add({
    id: "contacts",
    kind: "contacts",
    nav: "Contacts",
    menu: "Records",
    title: "Emergency Contacts",
    lede: "Keep your contacts on this device and print a copy for your kit.",
    checklist: []
  });

  add({
    id: "medical",
    kind: "medical",
    nav: "Medical Form",
    menu: "Records",
    title: "Medical Information Form",
    lede: "Save your information on this device. Print a copy for someone you trust.",
    checklist: []
  });

  add({
    id: "inventory",
    kind: "inventory",
    nav: "Inventory",
    menu: "Records",
    title: "My Inventory",
    lede: "List the supplies you keep at home.",
    checklist: []
  });


  // ----- Revision 8/9 additions (December 2026) -----
  add({
    id: "prepared",
    kind: "prepared",
    nav: "Be Prepared",
    menu: "Start",
    title: "Be Prepared",
    lede: "Choose the guide that fits your household.",
    checklist: []
  });

  add({
    id: "resources",
    kind: "resources",
    nav: "Resources",
    menu: "Start",
    title: "Resources",
    lede: "Simple Prepping. Own Pace. Safer Home. Emergency guides, supply lists, free help directories, and printable tools for small spaces and the people who live in them.",
    blocks: [
      { type: "list", title: "How to Use This Hub", items: [
        "Start with what you own. Check your pantry and linen closet before shopping.",
        "Pick one step today. Open the guide that fits your home, household, or weather.",
        "Use battery LED lights, keep outdoor grills and camp stoves outside, and warm the body, not the whole unit."
      ] }
    ],
    linkGroups: [
      ["Quick Help & Offline Directories", [
        ["help", "Emergency Help & Resources", "911, 2-1-1, 988, Poison Help (1-800-222-1222), Eldercare Locator (1-800-677-1116), and official directories for local help."],
        ["contacts", "Emergency Contacts", "Save household numbers on this device and print a copy."],
        ["medical", "Medical Information Form", "Save your medication list on this device and print a copy."]
      ]],
      ["Food & Water", [
        ["pantry", "Emergency Pantry", "Check your shelves for no-cook staples you already have."],
        ["sos03", "Emergency Food", "No-cook meals and shelf-stable staples that fit your household."],
        ["sos04", "Emergency Cooking and Food Preparation", "Safe ways to prepare food and hot drinks during an outage."],
        ["sos02", "Water and Storage", "Store at least one gallon of safe water per person per day for drinking, food prep, and basic hygiene. Set aside extra for pets."]
      ]],
      ["Kits & Grab-and-Go Gear", [
        ["firstbin", "First Response Bin · Your First Five Minutes", "Keep light, alerts, and a few essentials within reach."],
        ["sos14", "Evacuation and Go Bags", "A 14-item checklist for a bag you can comfortably carry."],
        ["sos12", "Vehicle Preparedness", "Seasonal clothing, water, blankets, and roadside basics."],
        ["sos13", "Pets", "Separate water, familiar food, carriers, and printed vet records."]
      ]],
      ["Supplies by Topic", [
        ["sos17", "Safety First", "Fire, carbon monoxide, and outage safety."],
        ["sos01", "Lighting and Power", "Battery lights, spare batteries, and phone charging."],
        ["sos05", "Warmth & Shelter", "Layers, bedding, and a backup plan for cold rooms."],
        ["sos08", "Sanitation and Hygiene", "Handwashing and toilet backups when water stops."],
        ["sos10", "Medical and First Aid", "First aid, prescription planning, and medical equipment backups."],
        ["sos11", "Communication and Home Safety", "Weather alerts, check-ins, and home alarms."]
      ]],
      ["Living Spaces, Households & Skills", [
        ["guides", "All Emergency Guides", "Explore guides by household, living space, and weather."],
        ["homeowners", "Homeowners", "Household and property preparation."],
        ["winter-ice", "Winter & Ice Preparedness", "Plan for cold weather."],
        ["microclimate", "Microclimate Heating — planning basics", "Plan for cold-weather outages."],
        ["contact", "Contact Us", "Business and community enquiries."],
        ["extreme-heat", "Extreme Heat & Summer Outages", "Cooling centers, heat-stroke response, and a printable summer outage plan."],
        ["skills", "Practical Skills", "Step-by-step help for common outage tasks."],
        ["why", "Why Preparedness Matters", "Build confidence at your own pace."]
      ]]
    ],
    printable: {
      title: "Resources | Printable Checklist",
      intro: "Print this checklist and mark your progress as you gather supplies at your own pace.",
      groups: [["At-Home Quick Start", "resources-h"], ["Go-Bag Essentials (Ready to Leave Fast)", "resources-g"]],
      blanks: {
        title: "Handwritten Backup Plan",
        note: "Keep a copy by your bed and one in your go-bag. Write down 2-1-1 for local shelters, warming and cooling centers, and disaster aid.",
        rows: [
          ["Out-of-area check-in contact", "Phone and text check-in plan"],
          ["Building manager or RA, utilities, and local non-emergency numbers"],
          ["Prescriptions, allergies, doctors, and veterinarian contacts"]
        ]
      },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "resources-h1", text: "Shop your pantry and closets for flashlights, blankets, and ready-to-eat food" },
      { id: "resources-h2", text: "Build a First Response Bin with a headlamp, spare batteries, charged power bank, whistle, and two or three bottles of water" },
      { id: "resources-h3", text: "Test your smoke and carbon monoxide alarms" },
      { id: "resources-h4", text: "Set aside dry layers, warm socks, and hats to warm the body, not the whole unit" },
      { id: "resources-g1", text: "Pack the 14-item go-bag with water, snacks, layers, a rain poncho, light, whistle, power bank, and first aid supplies" },
      { id: "resources-g2", text: "Pack an emergency supply of prescriptions as arranged with your pharmacist, plus printed ID and insurance copies in a waterproof pouch" },
      { id: "resources-g3", text: "Pack what fits your kids and pets, including food, water, diapers, wipes, carriers, or familiar comfort items" }
    ]
  });

  add({
    id: "help",
    kind: "help",
    nav: "Emergency Help & Resources",
    menu: "Resources",
    title: "Emergency Help & Resources",
    lede: "Simple Prepping. Own Pace. Safer Home. Find food, safe drinking water, shelter, warming or cooling centers, and local support before, during, and after an emergency.",
    printable: {
      title: "Emergency Help & Resources | Printable directory",
      intro: "Print the quick numbers and check off each step as you set up an offline copy.",
      before: [
        { type: "h", text: "Quick Numbers to Know" },
        { type: "dial", items: [
          ["911", "Fire, medical emergencies, gas leaks, carbon monoxide alarms, or immediate danger. Call if you can. Text only if calling isn’t possible and text-to-911 is available locally."],
          ["2-1-1", "Free local help and referrals, including shelters, warming and cooling centers, food and water assistance, transportation, housing, utility assistance, senior and disability support, and disaster recovery. Services vary by location; 211 is not emergency dispatch.", "tel:211"],
          ["511", "Road & travel information where available.", "tel:511"],
          ["711", "Telephone relay services for people with hearing or speech disabilities.", "tel:711"],
          ["988", "988 Suicide & Crisis Lifeline. Call or text for crisis support.", "tel:988", "sms:988"],
          ["1-800-222-1222", "Poison Help. Free, confidential expert advice 24/7 for a possible poisoning, including medicines, household chemicals, and carbon monoxide. Call 911 instead if someone collapses, has a seizure, has trouble breathing, or can’t be awakened.", "tel:18002221222"],
          ["1-800-677-1116", "Eldercare Locator. Call or text for referrals to local aging, transportation, and caregiver services.", "tel:18006771116", "sms:18006771116"]
        ] },
        { type: "directory", title: "Where to Go by Need", rows: [
          { need: "Warming and cooling centers", where: ["Call 2-1-1", "City or county emergency management"] },
          { need: "Food and safe drinking water", where: [{ label: "211.org", url: "https://www.211.org/" }, { label: "Feeding America food bank locator", url: "https://www.feedingamerica.org/find-your-local-foodbank" }] },
          { need: "Emergency shelter", where: ["Call 2-1-1", { label: "Red Cross open shelters", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/find-an-open-shelter.html" }, "Local emergency management"] },
          { need: "Support for older adults and caregivers", where: ["Call or text 1-800-677-1116", { label: "Eldercare Locator", url: "https://eldercare.acl.gov/home" }] },
          { need: "Power outages and water advisories", where: ["Local electric, gas, and water utilities"] },
          { need: "Weather warnings and alerts", where: [{ label: "Weather.gov", url: "https://www.weather.gov/" }, "City or county alert sign-up"] },
          { need: "Evacuation and local emergency offices", where: [{ label: "State emergency management (USA.gov)", url: "https://www.usa.gov/state-emergency-management" }, "Call 2-1-1 for local referrals"] },
          { need: "Disaster recovery and financial aid", where: [{ label: "DisasterAssistance.gov", url: "https://www.disasterassistance.gov/" }, { label: "FEMA.gov", url: "https://www.fema.gov/" }] }
        ] }
      ],
      groups: [["At-Home Offline Directory Setup", "help-h"], ["Go-Bag Essentials (Records & Contact Copies)", "help-g"]],
      blanks: { title: "Handwritten Backup Plan", note: "Fill in your local numbers by hand. Keep one copy by your bed and one in your go bag. For local help call 2-1-1. For Eldercare Locator call or text 1-800-677-1116.", rows: [["Out-of-area check-in contact", "Phone"], ["County / City emergency management phone"], ["Building manager / Landlord / Dorm RA phone"], ["Electric and water utility outage numbers"], ["Primary doctor and pharmacy phone numbers"]] },
      savedNote: "Your checkmarks stay saved on this device."
    },
    checklist: [
      { id: "help-h1", text: "Turn on Wireless Emergency Alerts in your phone settings" },
      { id: "help-h2", text: "Sign up for local city or county alerts, or ask 2-1-1 how to find your local program" },
      { id: "help-h3", text: "Print this directory and keep it near the bed or inside your First Response Bin" },
      { id: "help-h4", text: "Write down nearby warming and cooling options and check which ones are open before leaving" },
      { id: "help-g1", text: "Waterproof pouch with this directory, household contacts, and a medical list", productId: "PT-POUCH" },
      { id: "help-g2", text: "Charged power bank and labeled cable", productId: "LP-07" },
      { id: "help-g3", text: "Battery or NOAA weather radio for local updates", productId: "CM-NOAA" },
      { id: "help-g4", text: "Small cash and photo ID" }
    ],
    blocks: [
      { type: "list", title: "How to Use This Directory", items: [
        "Use these public numbers and directories to look up help. Aid programs may have their own application or eligibility requirements.",
        "Print important numbers before an outage. Paper stays readable when a phone battery dies or cell networks overload.",
        "SOS does not send live storm alerts. Sign up for local alerts and keep Wireless Emergency Alerts turned on."
      ] },
      { type: "h", text: "Next Steps in Your App" },
      { type: "p", text: "Add local utilities, building contacts, family, prescriptions, allergies, and equipment needs to your on-device forms. Print copies for your home and go bag." },
      { type: "xref", items: [["contacts", "Emergency Contacts (saved on this device)"], ["medical", "Medical Information Form"], ["sos17", "Safety First"], ["seniors", "Living Independently 55+"], ["apartments", "Apartments and Condos"], ["students", "Students and Dorm Rooms"], ["sos14", "Evacuation and Go Bags"]] },
      { type: "p", text: "Directory last checked: December 2026. Data stays on this device. For an immediate emergency in the United States, call 911." }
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
      { type: "p", text: "Shop Dollar Tree, Walmart, Aldi, local grocery stores or warehouse clubs; compare unit prices. Choose familiar foods, easy-open packages and single servings. Prioritize no-cook meals; reserve safe water for preparation. Follow cooking and storage labels, rotate supplies and discard unsafe perishables. See Water and Storage for water and Emergency Cooking for safe food preparation." },
      { type: "xref", items: [["babies", "Babies & Littles"], ["sos02", "Water and Storage"], ["sos04", "Emergency Cooking"], ["sos17", "Safety First"], ["sos03", "Emergency Food supply cards"]] },
      { type: "h", text: "A simple 7- or 14-day plan" },
      { type: "p", text: "Example for one adult: plan three meals and snacks per day. This is a shopping framework, not a prescribed diet. Adjust portions for energy, medical and dietary needs." },
      { type: "table", head: ["Food group", "7 days", "14 days"], rows: [["Breakfast portions", "7", "14"], ["Lunch portions", "7", "14"], ["Dinner portions", "7", "14"], ["Fruit/vegetable sides", "14", "28"], ["Snack portions", "14", "28"]] },
      { type: "p", text: "Example no-cook day. Breakfast: shelf-stable milk, cereal and fruit cup. Lunch: tuna pouch, crackers and applesauce. Dinner: ready-to-eat beans, canned vegetables and crackers. Snacks: nut butter, nutrition shake or bars. Adjust amounts to meet individual needs." },
      { type: "h", text: "Accessibility and food safety" },
      { type: "p", text: "Use easy-open single servings, familiar textures and foods appropriate for allergies or medical diets. Store food within easy reach. Rotate stock and follow package dates and storage instructions. Discard cans that are bulging, leaking, deeply dented or heavily rusted." },
      { type: "warn", text: "During a power outage, keep the refrigerator and freezer doors closed. An unopened refrigerator keeps food cold for about 4 hours; a full freezer holds its temperature for about 48 hours, a half-full freezer about 24 hours. Keep appliance thermometers in both: the refrigerator should be at 40°F or below and the freezer at 0°F or below. If the power is out longer than 4 hours, move perishables to a cooler with ice. Discard refrigerated perishable food after 4 hours without power, or once it has been above 40°F for 2 hours or more (1 hour if it is above 90°F). Frozen food that still has ice crystals or is at 40°F or below can be refrozen or cooked. Never taste food to decide whether it is safe; you cannot rely on appearance or odor. When in doubt, throw it out." },
      { type: "links", items: [{ label: "Food safety during a power outage (FoodSafety.gov)", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }, { label: "Keeping food safe after a disaster or emergency (CDC)", url: "https://www.cdc.gov/food-safety/foods/keep-food-safe-after-emergency.html" }, { label: "Food and water safety during power outages (FDA)", url: "https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods" }] },
      { type: "print", label: "Print the pantry list" }
    ]
  });

  add({
    id: "athomecare",
    nav: "At-Home Care",
    menu: "Who it's for",
    title: "At-Home Care",
    lede: "For anyone supporting another person at home, at any age. Plan ahead for routines, backup help, and safe power when the lights go out.",
    purpose: "A realistic plan for caregivers and the people they support—lining up backup help, check-ins, and safe indoor care during a multi-day outage.",
    warmingCenterHelp: true,
    printable: {
      title: "At-Home Care | Printable checklist",
      intro: "A starting sample of helpful options—every care routine is different, so check what fits your household and skip the rest.",
      groups: [["At home", "care-h"], ["Go-bag essentials", "care-g"]],
      blanks: { title: "Our backup care plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Backup caregiver #1", "Phone"], ["Backup caregiver #2", "Phone"], ["Heated or cooled place to stay"], ["Accessible ride", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "care-h1", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
      { id: "care-h2", text: "Printed emergency contacts at home and in the go bag, including doctors, pharmacy, home health agency, equipment supplier, family, neighbors, 911, and 2-1-1" },
      { id: "care-h3", text: "Current medication list with doses, allergies, and conditions, plus device model and serial numbers" },
      { id: "care-h4", text: "Multi-day supply of medications confirmed with the doctor or pharmacist" },
      { id: "care-h5", text: "Cooler and ice packs for refrigerated medications, refrigerator thermometer, and battery room thermometer", productId: "EF-19" },
      { id: "care-h6", text: "Supplier-approved backup power for oxygen, CPAP, powered beds, lifts, or mobility devices, plus a manual backup if used" },
      { id: "care-h7", text: "Utility notified of power-dependent equipment and local voluntary medical or disability registry checked" },
      { id: "care-h8", text: "Spare glasses, hearing-aid batteries, chargers, and a charged power bank", productId: "LP-07" },
      { id: "care-h9", text: "Multi-day supply of personal-care, wound-care, and hygiene items" },
      { id: "care-h10", text: "Easy-to-eat food and drinking water for the person receiving care and the caregiver" },
      { id: "care-h11", text: "Extra blankets, thermal layers, and towels for blocking drafts", productId: "WM-BASE" },
      { id: "care-h12", text: "Spare key and building access instructions shared with a trusted backup caregiver" },
      { id: "care-g1", text: "Multi-day supply of medications, cooler and ice packs for refrigerated medicines, and dosing instructions" },
      { id: "care-g2", text: "Printed Medical Information Form, Emergency Contacts with 2-1-1, insurance cards, and ID" },
      { id: "care-g3", text: "Spare glasses, hearing-aid batteries, phone charger, and power bank" },
      { id: "care-g4", text: "Personal-care, wound-care, and hygiene supplies" },
      { id: "care-g5", text: "Warm clothing, outerwear, nonslip footwear, and extra layers" },
      { id: "care-g6", text: "Mobility aids, device chargers or batteries, and supplies for service animals or pets" }
    ],
    blocks: [
      { type: "warn", text: "For an immediate medical emergency, call 911. Keep generators and camp stoves outdoors, and use battery lights. If a carbon monoxide alarm sounds, get outside and call 911." },
      { type: "h", text: "Set up backup caregivers & check-ins" },
      { type: "p", text: "An outage can interrupt medications, powered equipment, and visits from the usual caregiver. Make a plan with the person you support and keep it where helpers can find it." },
      { type: "list", items: [
        "Line up two backup caregivers. Give a trusted backup a spare key and building access instructions.",
        "Print the daily routine, including medication times, meals, mobility help, personal care, and preferences.",
        "Arrange daily check-ins by phone, text, or visit. Agree on who will check in person if nobody can reach the home."
      ] },
      { type: "list", title: "Keep printed contacts & medical details offline", items: [
        "Keep one paper contact list at home and another in your go bag or wallet. Include doctors, pharmacy, home health agency, equipment supplier, insurance, family, neighbors, building management, accessible transit, 911, and 2-1-1.",
        "Keep an updated list of medications, doses, allergies, conditions, and device model and serial numbers. Consider a medical alert ID. The app’s Medical Information and Emergency Contacts entries stay on this device."
      ] },
      { type: "xref", items: [["medical", "Medical Information Form"], ["contacts", "Emergency Contacts"]] },
      { type: "list", title: "Manage medications & daily supplies", items: [
        "Ask your doctor or pharmacist about keeping several extra days of prescriptions. Follow the clinician’s advice on any treatment changes.",
        "Keep a cooler, ice packs, and a thermometer ready for refrigerated medicines. Ask a pharmacist how to store and replace each medicine. CDC advises discarding medicines that need refrigeration after a day or more without power unless the label says otherwise. If a life depends on the medicine, use it until a replacement is available and replace it as soon as possible.",
        "Keep several days of wound-care, personal-care, and hygiene supplies. Set aside spare glasses, hearing-aid batteries, easy-to-eat food, and drinking water for both people."
      ] },
      { type: "list", title: "Plan ahead for powered equipment & safe warmth", items: [
        "Ask the doctor and equipment supplier about battery runtime, approved backup power, and an alternate powered location for oxygen, CPAP, powered beds, lifts, or wheelchairs. Plan for backup oxygen, extra chair batteries, or a manual wheelchair as appropriate. Identify two facilities for dialysis or other regular treatments.",
        "Tell the electric utility about power-dependent medical equipment. Ask about its outage programs and whether local emergency management offers a voluntary medical or disability registry.",
        "Warm the body, not the whole room. Use blankets, dry layers, and a room thermometer. Keep carbon monoxide alarms working with fresh backup batteries. Keep candles and indoor fuel heat out of the plan, including gas ovens and camp stoves."
      ] },
      { type: "list", title: "Plan accessible transport & building exits", items: [
        "Arrange an accessible ride and a heated or cooled place to stay before travel becomes unsafe. Call 2-1-1 for help finding warming centers or rides. Text options vary by area.",
        "Ask building management about accessible evacuation routes. Plan for elevator outages and follow firefighters’ directions during a fire. Bring mobility aids, medications, equipment, and supplies for service animals or pets."
      ] },
      { type: "xref", items: [["seniors", "Living Independently 55+"], ["sos10", "Medical and First Aid"], ["sos17", "Safety First"], ["help", "Emergency Help & Resources"]] },
      { type: "links", items: [
        { label: "Caregiver preparedness (Ready.gov)", url: "https://www.ready.gov/caregivers" },
        { label: "Preparedness for people with disabilities (Ready.gov)", url: "https://www.ready.gov/people-disabilities" },
        { label: "Refrigerated medicines during an outage (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/refrigerated-drugs.html" }
      ] }
    ]
  });

  // Revision 10: Babies & Littles, the fifth household guide.
  add({
    id: "babies",
    nav: "Babies & Littles",
    menu: "Who it's for",
    title: "Babies & Littles",
    lede: "Keep babies and little ones warm, fed and sleeping safely during an outage.",
    // Standing directive (28 Dec 2026): representative page for the editorial standards. References are in one
    // collapsed Trusted Resources section; products sit beside the topic they serve.
    trusted: { title: "Trusted Resources for Parents", sub: "Verified guidance from trusted health and child safety organizations." },
    placement: {
      "Feeding & formula": ["EF-19", "EF-18"],
      "Staying warm": ["WM-THERM", "LP-02", "LP-01"],
      "Medications & first aid": ["MD-KIT", "MD-THERM"],
      "Evacuation essentials": ["LP-07"]
    },
    warmingCenterHelp: true,
    purpose: "Practical, indoor-safe steps to keep babies and little ones warm, fed, and sleeping safely during a multi-day outage—at home or on the go.",
    printable: {
      title: "Babies & Littles | Printable checklist",
      intro: "A starting sample of helpful options. Every family is different, so check what fits your routine and skip the rest.",
      groups: [["At home", "bk-h"], ["Go-bag essentials", "bk-t"]],
      blanks: { title: "Our backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated place to stay"], ["Who can drive us", "Phone"], ["Backup caregiver", "Phone"]] },
      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
    },
    checklist: [
      { id: "bk-h10", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
      { id: "bk-h1", text: "Battery room thermometer and spare batteries", productId: "WM-THERM" },
      { id: "bk-h2", text: "Refrigerator thermometer and a cooler with ice packs", productId: "EF-19" },
      { id: "bk-h3", text: "Battery lantern, headlamp, charged power bank, and phone cable", productId: "LP-02" },
      { id: "bk-h11", text: "Small pop-up tent, sleeping bags, extra blankets, and towels for blocking drafts", productId: "WM-BED" },
      { id: "bk-h4", text: "Safe water, familiar no-cook foods, cups, utensils, and manual can opener", productId: "EF-18" },
      { id: "bk-h5", text: "Usual feeding supplies, clean bottles and nipples, ready-to-feed formula, and manual pump (if used)" },
      { id: "bk-h6", text: "Diapers or pull-ups, wipes, diaper cream, soap, and disposal bags" },
      { id: "bk-h7", text: "Dry layers, warm pajamas, socks, and spare outfits in current sizes" },
      { id: "bk-h8", text: "For babies: fitted sleep sack, portable crib, and fitted sheet" },
      { id: "bk-h9", text: "First aid kit, medical thermometer, medicines, and dosing syringe", productId: "MD-KIT" },
      { id: "bk-t1", text: "Water, food, feeding supplies, medicines, diapers, and wipes" },
      { id: "bk-t6", text: "Warm clothing, outerwear, shoes, socks, boots, gloves, and hats" },
      { id: "bk-t2", text: "Favorite stuffed animal, blanket, or “comfy” (for babies, awake time only)" },
      { id: "bk-t3", text: "Small toys, games, playing cards, books, or coloring supplies" },
      { id: "bk-t4", text: "Paper contacts, allergies, care instructions, and a recent photo of each child" },
      { id: "bk-t5", text: "Phone, charger, light, baby carrier (if used), and appropriate car seat for each child" }
    ],
    blocks: [
      { type: "warn", text: "Hypothermia signs: cold, bright red skin and low energy in babies; shivering, confusion or clumsiness in children. Call 911 if you suspect it." },
      { type: "warn", text: "Carbon monoxide is invisible and poisonous: never use candles or warm your home with gas ovens, camp stoves, grills or generators. If a CO alarm sounds, get kids outside and call 911." },
      { type: "list", title: "Feeding & formula", items: [
        "For babies who use formula, ready-to-feed is the safest option during an outage. Never add water to it.",
        "Keep the fridge closed. An unopened fridge stays cold for about four hours; discard perishable food after four hours unless it stayed at 40°F or below.",
        "Set aside safe water and familiar no-cook foods that fit your child’s allergies, plus a favorite cup or spoon.",
        "If you pump, keep a manual pump or charged battery backup and clean feeding supplies.",
        "Follow CDC’s separate storage guidance for breast milk and formula."
      ] },
      { type: "list", title: "Diapers & hygiene", items: [
        "Diapers or pull-ups, wipes, diaper cream, soap and disposal bags.",
        "Pack diapers and wipes in the go bag too."
      ] },
      { type: "list", title: "Safe sleep", items: [
        "Babies under one need their own firm, flat sleep surface with a fitted sheet and no loose bedding, outside any shared tent.",
        "Place them on their back for every sleep, with no pillows, blankets, bumpers, stuffed animals, or toys in the sleep space.",
        "Use a fitted, unweighted sleep sack. A favorite comfort item is for awake, supervised time only."
      ] },
      { type: "list", title: "Staying warm", items: [
        "Warm the body, not the whole unit: pick a small room, close the door and block drafts with blankets or rolled towels, keeping vents and exits clear.",
        "Babies under one: about one more fitted layer than you’re wearing. Remove a layer if their chest feels hot or they’re sweating.",
        "Toddlers and older kids: dry socks, warm pajamas and a fleece layer. Replace damp clothes promptly.",
        "A ventilated pop-up tent with sleeping bags and blankets can help older children and adults hold body heat. Keep flames and heaters outside it.",
        "Keep a battery thermometer in your warm zone to track the indoor temperature.",
        "A quick dance break or game of follow-the-leader can help kids warm up."
      ] },
      { type: "list", title: "Medications & first aid", items: [
        "First aid kit, medical thermometer, children’s medicines and a marked dosing syringe.",
        "If you suspect hypothermia, call 911. Move them somewhere warm and replace wet clothes with dry layers while waiting.",
        "Keep written allergies, medicine doses and care instructions with your paper contacts."
      ] },
      { type: "list", title: "Evacuation essentials", items: [
        "Plan a heated place to go: a friend’s home, hotel or warming center. Call 2-1-1 for local options.",
        "Babies lose heat fast. If you can’t keep the room warm, leave while roads are still safe.",
        "Pack water, food, feeding supplies, medicines, diapers, wipes, a comfort item and the right car seat for each child.",
        "Give a backup caregiver a paper copy of emergency contacts, allergies, feeding routines, medicine doses and pickup permissions. Agree on a meeting spot.",
        "For the wait: board books, cards, travel games, puzzles or coloring supplies. I Spy and a familiar bedtime story need nothing packed."
      ] },
      { type: "group", title: "Supplies", productIds: ["WM-THERM", "EF-19", "LP-02", "LP-01", "LP-07", "EF-18", "MD-KIT", "MD-THERM"] },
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
    { href: "checklist", icon: "📋", title: "Master Preparedness Checklist", text: "Every checklist in one place, plus five free steps.", border: "#2563eb", color: "#1e3a8a" },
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

  S.find(s => s.id === "sos05").blocks.push({type:"xref",items:[["microclimate","Microclimate Heating — planning basics"],["winter-ice","Winter & Ice Preparedness"]]});
  S.find(s => s.id === "sos06").blocks.push({type:"xref",items:[["winter-ice","Winter & Ice Preparedness"],["homeowners","Homeowners"]]});
  window.SOS_FIRST_FIVE = firstFive;
})();
