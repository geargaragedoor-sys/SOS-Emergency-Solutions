/* SOS Emergency Solutions — interface. Records stay on this device. */
(function () {
  const PRODUCTS = window.SOS_PRODUCTS || [];
  const MAP = window.SOS_PRODUCT_MAP || {};
  const SECTIONS = window.SOS_SECTIONS || [];
  const CONFIG = window.SOS_CONFIG || {};
  const AFF = CONFIG.affiliate || {};
  const AFF_ON = !!AFF.enabled && !!(AFF.amazonTag || AFF.walmartTemplate);

  // Affiliate codes are added only when switched on in js/config.js. Held products never have links.
  function retailerUrl(url) {
    if (!AFF_ON) return url;
    try {
      const u = new URL(url);
      if (AFF.amazonTag && /(^|\.)amazon\.com$/.test(u.hostname)) { u.searchParams.set("tag", AFF.amazonTag); return u.toString(); }
      if (AFF.walmartTemplate && /(^|\.)walmart\.com$/.test(u.hostname)) return AFF.walmartTemplate.replace("{url}", encodeURIComponent(url));
    } catch (e) {}
    return url;
  }
  function retailerRel(url) {
    return AFF_ON && retailerUrl(url) !== url ? "sponsored noopener noreferrer" : "noopener noreferrer";
  }
  // Future paid extras ask this. Nothing in the free core calls it.
  window.SOS_FEATURE = function (name) { return !!(CONFIG.features && CONFIG.features[name]); };

  let memoryMode = false;
  const memory = {};

  function safeGet(key, fallback) {
    try {
      const raw = memoryMode ? memory[key] : localStorage.getItem(key);
      if (!raw) return fallback;
      return JSON.parse(raw);
    } catch (e) {
      memoryMode = true;
      showStorageNotice();
      try {
        return memory[key] ? JSON.parse(memory[key]) : fallback;
      } catch (err) {
        return fallback;
      }
    }
  }

  function safeSet(key, value) {
    const raw = JSON.stringify(value);
    try {
      if (memoryMode) {
        memory[key] = raw;
        showStorageNotice();
        return;
      }
      localStorage.setItem(key, raw);
    } catch (e) {
      memoryMode = true;
      memory[key] = raw;
      showStorageNotice();
    }
  }

  function showStorageNotice() {
    const el = document.getElementById("storageNotice");
    if (el) el.hidden = false;
  }

  let owned = safeGet("sos_own", {});
  let checks = safeGet("sos_check", {});
  let contacts = safeGet("sos_c", []);
  let inventory = safeGet("sos_inv", []);
  let medical = safeGet("sos_med", {});
  let waterPrefs = safeGet("sos_water", { people: 1, days: 3, extra: 0 });

  // Ask the browser to keep saved plans even when storage runs low or the site is not visited for a while
  // (Safari otherwise may clear website storage after seven days without a visit). Browsers may decline.
  let persistAsked = false;
  function askPersistentStorage() {
    if (persistAsked) return;
    persistAsked = true;
    try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(function () {}); } catch (e) {}
  }

  function persist() {
    askPersistentStorage();
    safeSet("sos_own", owned);
    safeSet("sos_check", checks);
    safeSet("sos_c", contacts);
    safeSet("sos_inv", inventory);
    safeSet("sos_med", medical);
    safeSet("sos_water", waterPrefs);
  }

  function escapeHtml(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function icon(type, label) {
    const paths = {
      light: '<circle cx="32" cy="26" r="8"/><path d="M32 34v12M24 46h16" fill="none" stroke="#0f766e" stroke-width="3" stroke-linecap="round"/>',
      water: '<path d="M32 10c8 10 14 16 14 24a14 14 0 1 1-28 0c0-8 6-14 14-24z"/>',
      food: '<path d="M16 28h32v16a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V28z"/><path d="M20 28c0-8 24-8 24 0" fill="none" stroke="#0f766e" stroke-width="3"/>',
      warmth: '<path d="M18 40c0-10 6-16 14-16s14 6 14 16v8H18v-8z"/><path d="M24 24c2-6 14-6 16 0" fill="none" stroke="#0f766e" stroke-width="3"/>',
      safety: '<path d="M32 8l18 8v14c0 12-8 20-18 24C22 50 14 42 14 30V16l18-8z"/>',
      power: '<rect x="18" y="16" width="28" height="32" rx="4"/><rect x="26" y="24" width="12" height="6" fill="#ccfbf1"/>',
      tool: '<path d="M18 42l20-20 6 6L24 48l-6-6z"/><path d="M36 16l8 8" fill="none" stroke="#0f766e" stroke-width="3"/>',
      home: '<path d="M10 30L32 12l22 18v22H10V30z"/>',
      vehicle: '<path d="M10 36h44v10H10z"/><circle cx="18" cy="46" r="4" fill="#ccfbf1"/><circle cx="46" cy="46" r="4" fill="#ccfbf1"/><path d="M16 36l6-10h20l6 10" fill="none" stroke="#0f766e" stroke-width="3"/>',
      hygiene: '<rect x="22" y="12" width="20" height="40" rx="8"/>',
      senior: '<circle cx="32" cy="18" r="8"/><path d="M16 50c2-10 10-14 16-14s14 4 16 14" fill="none" stroke="#0f766e" stroke-width="3"/>',
      medical: '<rect x="26" y="12" width="12" height="40"/><rect x="14" y="24" width="36" height="12"/>',
      comm: '<rect x="20" y="14" width="24" height="36" rx="4"/><circle cx="32" cy="42" r="2" fill="#ccfbf1"/>',
      winter: '<path d="M32 8v48M16 20l32 24M48 20L16 44" fill="none" stroke="#0f766e" stroke-width="3"/>',
      cook: '<path d="M16 28h32v6H16z"/><path d="M20 34v12h24V34" fill="none" stroke="#0f766e" stroke-width="3"/>',
      document: '<path d="M18 10h20l8 8v36H18V10z"/><path d="M38 10v8h8" fill="none" stroke="#0f766e" stroke-width="3"/>',
      pet: '<circle cx="24" cy="28" r="6"/><circle cx="40" cy="28" r="6"/><ellipse cx="32" cy="40" rx="8" ry="6"/>',
      bag: '<path d="M22 24h20v28H22z"/><path d="M26 24v-6a6 6 0 0 1 12 0v6" fill="none" stroke="#0f766e" stroke-width="3"/>',
      generic: '<circle cx="32" cy="32" r="14"/>'
    };
    const shape = paths[type] || paths.generic;
    const alt = "Illustration representing " + label + ". Not a product photo or an endorsement.";
    return (
      '<svg class="visual" viewBox="0 0 64 64" role="img" aria-label="' + escapeHtml(alt) + '">' +
      '<rect width="64" height="64" rx="14" fill="#ccfbf1"/>' +
      '<g fill="#0f766e">' + shape + "</g></svg>"
    );
  }

  function field(label, html) {
    return '<p class="field"><strong>' + label + ":</strong> " + html + "</p>";
  }

  function productCard(id) {
    const p = MAP[id];
    if (!p) {
      return '<div class="warning">Missing product record ' + escapeHtml(id) + ".</div>";
    }
    const ownedNow = !!owned[p.id];
    let whereHtml;
    if (p.hold) {
      whereHtml = '<span class="hold-label">Retailer links held pending safety verification.</span> ' + escapeHtml(p.whereText);
    } else if (!p.where.length) {
      whereHtml = escapeHtml(p.whereText || "Pending verification.");
    } else {
      whereHtml = '<span class="links">' + p.where.map(function (link) {
        return '<a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' + retailerRel(link.url) + '">' + escapeHtml(link.label) + "</a>";
      }).join("") + "</span>" + (AFF_ON ? '<span class="aff-note">' + escapeHtml(AFF.disclosure) + "</span>" : "");
    }
    const prep = p.prep ? '<span class="prep">' + escapeHtml(p.prep) + "</span>" : "";
    const tier = p.tier ? '<span class="tier">' + escapeHtml(p.tier) + "</span>" : "";
    const note = p.costNote ? '<span class="cost-note">' + escapeHtml(p.costNote) + "</span>" : "";
    const safety = p.safety ? '<div class="safety">' + escapeHtml(p.safety) + "</div>" : "";
    const unfinished = p.hold || /Pending verification/i.test(p.cost) || p.links === "pending"
      ? '<p class="unfinished">Not a finished purchase card until the missing price, retailer, or safety check is verified.</p>'
      : "";
    return (
      '<article class="product-card" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
      icon(p.visual, p.name) +
      "<h3>" + escapeHtml(p.name) + " <span class=\"pid\">" + escapeHtml(p.id) + "</span></h3>" +
      '<div class="meta">' + tier + prep + "</div>" +
      field("What", escapeHtml(p.what)) +
      field("Cost", escapeHtml(p.cost) + note) +
      field("Why", escapeHtml(p.why)) +
      field("Where", whereHtml) +
      safety +
      unfinished +
      '<label class="own"><input type="checkbox" data-own="' + escapeHtml(p.id) + '"' + (ownedNow ? " checked" : "") + "> I already own this</label>" +
      "</article>"
    );
  }

  function checkItem(item) {
    const on = !!checks[item.id];
    const ownedNote = item.productId && owned[item.productId]
      ? '<span class="owned-note">Marked as already owned on the product card. This checklist box is separate.</span>'
      : "";
    return (
      '<label class="checklist-item"><input type="checkbox" data-check="' + escapeHtml(item.id) + '"' + (on ? " checked" : "") + ">" +
      "<span>" + escapeHtml(item.text) + ownedNote + "</span></label>"
    );
  }

  function renderBlocks(blocks) {
    return (blocks || []).map(function (block) {
      if (block.type === "p") return "<p>" + escapeHtml(block.text) + "</p>";
      if (block.type === "h") return "<h3 class=\"block-title\">" + escapeHtml(block.text) + "</h3>";
      if (block.type === "warn") return '<div class="warning">' + escapeHtml(block.text) + "</div>";
      if (block.type === "tip") return '<div class="tip">' + escapeHtml(block.text) + "</div>";
      if (block.type === "list") {
        const title = block.title ? "<h3 class=\"block-title\">" + escapeHtml(block.title) + "</h3>" : "";
        return title + "<ul class=\"plain\">" + block.items.map(function (item) {
          return "<li>" + escapeHtml(item) + "</li>";
        }).join("") + "</ul>";
      }
      if (block.type === "links") {
        return '<div class="links">' + block.items.map(function (link) {
          return '<a href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(link.label) + "</a>";
        }).join("") + "</div>";
      }
      if (block.type === "calc") return waterCalcHtml();
      if (block.type === "group") {
        const products = (block.productIds || []).map(productCard).join("");
        const items = (block.items || []).map(checkItem).join("");
        const lead = block.lead ? "<p>" + escapeHtml(block.lead) + "</p>" : "";
        return (
          "<details class=\"group\"" + (block.open ? " open" : "") + ">" +
          "<summary>" + escapeHtml(block.title) + "</summary>" +
          '<div class="group-body">' + lead + items + products + "</div></details>"
        );
      }
      return "";
    }).join("");
  }

  function waterCalcHtml() {
    const people = Number(waterPrefs.people) || 1;
    const days = Number(waterPrefs.days) || 3;
    const extra = Number(waterPrefs.extra) || 0;
    const drinking = people * days;
    return (
      '<div class="card inset" id="waterCalc">' +
      "<h3>Drinking-water estimate</h3>" +
      "<p class=\"muted\">One gallon per person per day. Sanitation-only water is not included. Pet, heat, and illness water stays in the extra field so it is not confused with the drinking minimum.</p>" +
      '<label>People <input id="wPeople" type="number" min="1" max="20" value="' + people + '"></label>' +
      '<label>Days <input id="wDays" type="number" min="1" max="30" value="' + days + '"></label>' +
      '<label>Extra gallons you add for pets, heat, or illness <input id="wExtra" type="number" min="0" max="200" value="' + extra + '"></label>' +
      '<p><strong>Drinking-water minimum:</strong> <span id="wDrink">' + drinking + "</span> gallons</p>" +
      '<p><strong>Extra, not part of that minimum:</strong> <span id="wExtraOut">' + extra + "</span> gallons</p>" +
      "</div>"
    );
  }

  function sectionHead(section) {
    return (
      '<div class="detail-header"><h2>' + escapeHtml(section.title) + "</h2>" +
      (section.lede ? "<p>" + escapeHtml(section.lede) + "</p>" : "") +
      "</div>" +
      '<div class="card">' +
      (section.purpose ? "<p><strong>Purpose.</strong> " + escapeHtml(section.purpose) + "</p>" : "") +
      (section.buying ? "<p><strong>Buying guidance.</strong> " + escapeHtml(section.buying) + "</p>" : "") +
      "</div>"
    );
  }

  function checklistCard(items, label) {
    if (!items || !items.length) return "";
    return (
      '<div class="card"><h3>' + escapeHtml(label || "Start here") + "</h3>" +
      items.map(checkItem).join("") +
      '<button type="button" class="secondary print-btn">Print this checklist</button></div>'
    );
  }

  const SWASH = '<svg class="swash" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true" focusable="false"><path d="M2 9 C60 2 140 1 198 6 C140 5 70 7 4 11 Z" fill="#d7192e"/></svg>';
  const RESOURCES = [
    { href: "checklist", img: "assets/photos/checklists.webp", alt: "Preparedness checklist on a clipboard with a pen, surrounded by emergency supplies", title: "Emergency Checklists", text: "Step-by-step lists to get ready" },
    { href: "apartments", img: "assets/photos/apartments.webp", alt: "Modern apartment building with balconies and landscaping", title: "Apartment & Condo Prep", text: "Space-saving plans and supplies" },
    { href: "students", img: "assets/photos/dorm.webp", alt: "Tidy college dorm room with a bed, desk, first aid kit, bottled water and a battery lantern", title: "Dorm Preparedness", text: "Essential plans and compact supplies for dorm life", badge: "NEW" },
    { href: "seniors", img: "assets/photos/seniors.webp", alt: "Older couple at home reviewing their emergency plan beside their supplies", title: "Senior Preparedness", text: "Simple, safe and manageable options" },
    { href: "sos15", img: "assets/photos/budget.webp", alt: "Pink piggy bank and stacks of coins beside basic emergency supplies", title: "Preparedness on a Budget", text: "Build your plan without overspending" },
    { href: "guides", img: "assets/photos/storms.webp", alt: "Lightning striking from dark storm clouds at night", title: "Emergency Guides", text: "Be ready for storms, outages and other common emergencies" }
  ];

  function svgIcon(name) {
    const d = {
      shield: '<path d="M12 2l8 3v6c0 5-3.5 9-8 11-4.5-2-8-6-8-11V5z" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8.5 12l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
      people: '<circle cx="8" cy="8" r="3" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="16.5" cy="9" r="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M2.5 19c.8-3.5 3-5 5.5-5s4.7 1.5 5.5 5M13.5 18.5c.5-2.6 2-3.8 3.5-3.8s3 1.2 3.5 3.8" fill="none" stroke="currentColor" stroke-width="1.8"/>',
      dollar: '<path d="M12 3v18M16 7c-1-1.5-2.4-2-4-2-2.2 0-4 1.2-4 3s1.6 2.6 4 3.2 4 1.4 4 3.3-1.8 3.3-4 3.3c-1.8 0-3.3-.7-4.3-2.2" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      lock: '<rect x="5" y="10.5" width="14" height="10" rx="2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5" fill="none" stroke="currentColor" stroke-width="1.8"/>',
      wifi: '<path d="M3 9.5a13 13 0 0 1 18 0M6 12.8a8.5 8.5 0 0 1 12 0M9 16a4 4 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="19" r="1.4" fill="currentColor"/>',
      plan: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 8l2 2 3.5-3.5M8 15h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      list: '<path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" fill="none" stroke="currentColor" stroke-width="1.8"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (d[name] || "") + "</svg>";
  }

  function renderHome() {
    const cards = (window.SOS_HOME_CARDS || []).map(function (card) {
      return (
        '<a class="cat-card" href="#' + escapeHtml(card.href) + '" style="border-left:4px solid ' + card.border + ';">' +
        '<div class="icon" style="color:' + card.border + ';" aria-hidden="true">' + card.icon + "</div>" +
        '<h3 style="color:' + card.color + ';">' + escapeHtml(card.title) + "</h3>" +
        "<p>" + escapeHtml(card.text) + "</p></a>"
      );
    }).join("");
    const resources = RESOURCES.map(function (r) {
      return (
        '<a class="res-card" href="#' + r.href + '">' +
        (r.badge ? '<span class="badge-new">' + r.badge + "</span>" : "") +
        '<img src="' + r.img + '" alt="' + escapeHtml(r.alt) + '" width="480" height="300" loading="lazy" decoding="async">' +
        '<div class="res-body"><div><h3>' + escapeHtml(r.title) + "</h3><p>" + escapeHtml(r.text) + "</p></div>" +
        '<span class="go" aria-hidden="true">›</span></div></a>'
      );
    }).join("");
    const ownedCount = Object.keys(owned).filter(function (k) { return owned[k]; }).length;
    return (
      '<section class="hero2" aria-labelledby="heroTitle">' +
      '<img class="hero-photo" src="assets/photos/hero.webp" srcset="assets/photos/hero-960.webp 960w, assets/photos/hero.webp 1774w" sizes="100vw" alt="Home emergency kit on a wooden table: red first aid bag, bottled water, battery lantern, emergency radio, canned food, emergency blankets, flashlight, batteries, a multi-tool and a wool blanket" width="1774" height="887" fetchpriority="high" decoding="async">' +
      '<div class="hero2-inner"><div class="hero2-text">' +
      '<h2 id="heroTitle">Practical Emergency Preparedness for <span class="swash-word">Real Life' + SWASH + '</span></h2>' +
      '<p class="lead">Simple plans, realistic supplies and step-by-step guidance for apartments, condos, <em>dorms,' + SWASH + '</em> smaller homes, seniors and any budget.</p>' +
      '<div class="cta-row"><a class="btn-red" href="#firstbin">' + svgIcon("plan") + "Start My Emergency Plan <span aria-hidden=\"true\">›</span></a>" +
      '<a class="btn-ghost" href="#checklist">' + svgIcon("list") + "See the Five Free Steps</a></div>" +
      '</div></div></section>' +
      '<div class="trust"><ul>' +
      "<li>" + svgIcon("shield") + "<span><strong>Real-World Guidance</strong>Practical and Affordable</span></li>" +
      "<li>" + svgIcon("people") + '<span><strong>For Every Household</strong>Apartments, Condos, <span class="hl">Dorms</span>, Homes, Seniors &amp; More</span></li>' +
      "<li>" + svgIcon("dollar") + "<span><strong>Budget Friendly</strong>Plans for Any Budget</span></li>" +
      "<li>" + svgIcon("lock") + "<span><strong>Your Information Stays Private</strong>Saved on Your Device</span></li>" +
      "<li>" + svgIcon("wifi") + "<span><strong>Works Offline</strong>After Your First Visit</span></li>" +
      "</ul></div>" +
      '<div class="page"><h2 class="section-title lined"><span>Popular Resources</span></h2>' +
      '<div class="res-grid">' + resources + "</div>" +
      '<section class="brand-band" aria-label="Our promise"><p><strong>Simple Prepping. Own Pace. Safer Home.</strong> Be prepared, not scared.</p><p>Maintaining dignity. Preserving independence. Building confidence.</p></section>' +
      '<h2 class="more-title">More ways to start</h2>' +
      '<div class="category-grid">' + cards + "</div>" +
      '<div class="card home-note"><div class="icon-inline" aria-hidden="true">🛡️</div><div><strong>Prepared today. Calmer tomorrow.</strong><br>' +
      '<span class="muted">You do not have to do it all at once. Owned items marked on this device: ' + ownedCount + ".</span></div></div></div>"
    );
  }

  function renderGuides() {
    const mods = SECTIONS.filter(function (s) { return s.menu === "Modules"; });
    return (
      '<div class="detail-header"><h2>Emergency Guides</h2><p>Every preparedness module in one place. Start with Safety First before you buy any fuel-burning equipment.</p></div>' +
      '<div class="card"><div class="guide-list">' + mods.map(function (s) {
        return '<button type="button" data-s="' + escapeHtml(s.id) + '"><strong>' + escapeHtml(s.nav) + "</strong>" + escapeHtml(s.lede || s.purpose || "") + "</button>";
      }).join("") + "</div></div>"
    );
  }

  function renderChecklistPage() {
    const five = checklistCard(window.SOS_FIRST_FIVE, "Five free steps");
    const groups = SECTIONS.filter(function (s) { return s.checklist && s.checklist.length && s.id !== "checklist"; })
      .map(function (s) {
        return '<details class="group"><summary>' + escapeHtml(s.title) + "</summary><div class=\"group-body\">" +
          s.checklist.map(checkItem).join("") +
          '<p><a href="#' + escapeHtml(s.id) + '">Open this section</a></p></div></details>';
      }).join("");
    return five + '<div class="card"><h3>Every section</h3>' + groups +
      '<button type="button" class="secondary print-btn">Print checklists</button></div>';
  }

  function renderContacts() {
    const rows = contacts.length ? contacts.map(function (c) {
      return (
        '<div class="checklist-item spread"><div><strong>' + escapeHtml(c.name) + "</strong><br>" +
        escapeHtml(c.phone) + (c.note ? " · " + escapeHtml(c.note) : "") +
        "</div><button type=\"button\" class=\"secondary\" data-del-contact=\"" + escapeHtml(String(c.id)) + "\">Remove</button></div>"
      );
    }).join("") : '<p class="muted">No contacts yet.</p>';
    return (
      '<div class="card"><p>Include family, trusted friends, neighbors, caregivers, doctors, pharmacy, equipment suppliers, management, utilities, non-emergency police and fire, transportation, and your veterinarian. For an immediate emergency in the United States, call 911.</p>' +
      '<label>Name <input id="cname" type="text" autocomplete="name"></label>' +
      '<label>Phone <input id="cphone" type="tel" autocomplete="tel"></label>' +
      '<label>Note <input id="cnote" type="text" placeholder="Neighbor, pharmacy, building manager"></label>' +
      '<button type="button" class="primary" id="addContact">Add contact</button>' +
      '<div id="clist">' + rows + "</div>" +
      '<button type="button" class="secondary print-btn">Print contacts</button>' +
      '<p class="muted">Test offline by using airplane mode. A saved number does not guarantee the call will connect. Lock-screen medical ID, if you use it, can be seen by anyone holding the phone.</p>' +
      '<p class="muted">New phone or computer? <a href="#backup">Back up or move your information</a> with an encrypted file.</p></div>'
    );
  }

  function renderMedical() {
    const fields = [
      ["medName", "Your name (optional)"],
      ["meds", "Medications and doses"],
      ["allergies", "Allergies"],
      ["conditions", "Medical conditions"],
      ["devices", "Device settings, only as your clinician directed"],
      ["doctors", "Doctors and clinic phone numbers"],
      ["pharmacy", "Pharmacy"],
      ["insurance", "Insurance details you want on paper"],
      ["medContacts", "People to call about your care"]
    ];
    const inputs = fields.map(function (pair) {
      const value = medical[pair[0]] || "";
      return '<label>' + escapeHtml(pair[1]) +
        '<textarea id="' + pair[0] + '" rows="2" autocomplete="off">' + escapeHtml(value) + "</textarea></label>";
    }).join("");
    return (
      '<div class="card"><div class="warning">This form stays in this browser. It is not sent to SOS, a clinic, or an insurer. Anyone who can open this device can read it. Do not use a shared computer if that concerns you.</div>' +
      inputs +
      '<button type="button" class="primary" id="saveMed">Save on this device</button> ' +
      '<button type="button" class="secondary print-btn">Print form</button> ' +
      '<button type="button" class="secondary" id="clearMed">Erase this form</button>' +
      '<p class="muted">New phone or computer? <a href="#backup">Back up or move your information</a> with an encrypted file.</p></div>'
    );
  }

  function renderInventory() {
    const rows = inventory.length ? inventory.map(function (item) {
      return '<div class="checklist-item spread"><span>' + escapeHtml(item.name) +
        '</span><button type="button" class="secondary" data-del-inv="' + escapeHtml(String(item.id)) + '">Remove</button></div>';
    }).join("") : '<p class="muted">No extra notes yet.</p>';
    return (
      '<div class="card"><p class="muted">Use product cards for catalog items. Use this list for anything else you want to remember.</p>' +
      '<label>Item <input id="inv-item" type="text"></label>' +
      '<button type="button" class="primary" id="addInv">Add item</button><div id="inv-list">' + rows + "</div></div>"
    );
  }

  function renderBackup() {
    if (!window.SOS_BACKUP || !window.SOS_BACKUP.available()) {
      return '<div class="card"><div class="warning">This browser cannot make encrypted backup files here. Use Print on the Contacts and Medical Form pages instead.</div></div>';
    }
    const medCount = Object.keys(medical).filter(function (k) { return medical[k]; }).length;
    const tickCount = Object.keys(checks).filter(function (k) { return checks[k]; }).length;
    const ownCount = Object.keys(owned).filter(function (k) { return owned[k]; }).length;
    return (
      '<div class="card"><h3>What is saved on this device now</h3>' +
      '<ul class="plain"><li>' + contacts.length + " contact" + (contacts.length === 1 ? "" : "s") + "</li><li>" +
      (medCount ? "Medical form: " + medCount + " field" + (medCount === 1 ? "" : "s") + " filled in" : "Medical form: empty") + "</li><li>" +
      inventory.length + " inventory note" + (inventory.length === 1 ? "" : "s") + "</li><li>" +
      tickCount + " checklist tick" + (tickCount === 1 ? "" : "s") + " and " + ownCount + " item" + (ownCount === 1 ? "" : "s") + " marked as owned</li></ul></div>" +
      '<div class="card"><h3>Save an encrypted backup file</h3>' +
      '<div class="warning">The file is locked with a passphrase you choose. SOS never receives the file or the passphrase and cannot recover a forgotten passphrase. Keep the file and the passphrase in different places.</div>' +
      '<label>Passphrase (at least ' + window.SOS_BACKUP.MIN_PASS + ' characters; a few unrelated words are easiest to remember) <input id="bkPass" type="password" autocomplete="new-password" spellcheck="false"></label>' +
      '<label>Type the passphrase again <input id="bkPass2" type="password" autocomplete="new-password" spellcheck="false"></label>' +
      '<button type="button" class="primary" id="bkSave">Save encrypted backup file</button>' +
      '<p id="bkSaveStatus" role="status" aria-live="polite"></p></div>' +
      '<div class="card"><h3>Restore from a backup file</h3>' +
      '<p class="muted">Restoring replaces the contacts, medical form, inventory, checklist ticks and display settings on this device with the ones in the file. You will be asked to confirm first.</p>' +
      '<label>Backup file <input id="bkFile" type="file" accept=".json,application/json"></label>' +
      '<label>Passphrase for that file <input id="bkOpenPass" type="password" autocomplete="current-password" spellcheck="false"></label>' +
      '<button type="button" class="primary" id="bkRestore">Restore from this file</button>' +
      '<p id="bkRestoreStatus" role="status" aria-live="polite"></p></div>'
    );
  }

  function backupStatus(id, text, ok) {
    const el = document.getElementById(id);
    if (!el) return;
    el.textContent = text;
    el.className = ok === true ? "tip" : ok === false ? "warning" : "muted";
  }

  function backupEntries() {
    const out = {
      sos_own: JSON.stringify(owned), sos_check: JSON.stringify(checks), sos_c: JSON.stringify(contacts),
      sos_inv: JSON.stringify(inventory), sos_med: JSON.stringify(medical), sos_water: JSON.stringify(waterPrefs)
    };
    ["sos_large", "sos_textsize", "sos_contrast"].forEach(function (k) {
      const v = safeGet(k, undefined);
      if (v !== undefined) out[k] = JSON.stringify(v);
    });
    return out;
  }

  // Removes encrypted backup copies the app left in its private cache after earlier shares.
  function clearCachedBackups() {
    const fsys = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.Filesystem;
    if (!fsys || typeof fsys.readdir !== "function" || typeof fsys.deleteFile !== "function") return Promise.resolve();
    return Promise.resolve().then(function () { return fsys.readdir({ path: "", directory: "CACHE" }); })
      .then(function (res) {
        const names = ((res && res.files) || []).map(function (f) { return typeof f === "string" ? f : f && f.name; })
          .filter(function (n) { return typeof n === "string" && /^sos-backup-[\d-]+\.json$/.test(n); });
        return Promise.all(names.map(function (n) { return Promise.resolve(fsys.deleteFile({ path: n, directory: "CACHE" })).catch(function () {}); }));
      }).catch(function () {});
  }

  function deliverBackup(text, name) {
    const cap = window.Capacitor;
    const plugins = cap && cap.Plugins;
    if (cap && plugins && plugins.Filesystem && plugins.Share) {
      // In the Android and iOS apps: write to the app's private cache, then open the system share sheet.
      const removeCopy = function () {
        if (typeof plugins.Filesystem.deleteFile !== "function") return Promise.resolve();
        return Promise.resolve().then(function () { return plugins.Filesystem.deleteFile({ path: name, directory: "CACHE" }); }).catch(function () {});
      };
      // After a share, the receiving app may still be reading the file, so it is kept until the next save
      // or the next start of the app (clearCachedBackups). A cancelled share deletes it at once.
      return clearCachedBackups()
        .then(function () { return plugins.Filesystem.writeFile({ path: name, data: text, directory: "CACHE", encoding: "utf8" }); })
        .then(function (res) { return plugins.Share.share({ title: name, url: res.uri, dialogTitle: "Save your SOS backup" }); })
        .then(function () { return "Choose where to keep the file in the window that opened. Then delete any copy you do not need."; },
          function (e) {
            return removeCopy().then(function () {
              const cancelled = /cancel/i.test(String(e && (e.message || e.code || e)));
              throw new Error(cancelled ? "Saving was cancelled. No backup file was kept." : "The backup file could not be shared. Nothing was changed.");
            });
          });
    }
    if (cap) return Promise.reject(new Error("Saving files is not available in this version of the app yet. Use Print instead."));
    const url = URL.createObjectURL(new Blob([text], { type: "application/json" }));
    const a = document.createElement("a");
    a.href = url; a.download = name; a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 10000);
    return Promise.resolve("Backup file " + name + " was created. Your browser saves it to your Downloads folder, or asks you where to save it.");
  }

  function saveBackup() {
    const p1 = document.getElementById("bkPass"); const p2 = document.getElementById("bkPass2"); const btn = document.getElementById("bkSave");
    if (p1.value.length < window.SOS_BACKUP.MIN_PASS) return backupStatus("bkSaveStatus", "Use a passphrase of at least " + window.SOS_BACKUP.MIN_PASS + " characters.", false);
    if (p1.value !== p2.value) return backupStatus("bkSaveStatus", "The two passphrases do not match. Nothing was saved.", false);
    btn.disabled = true; backupStatus("bkSaveStatus", "Encrypting. This takes a few seconds…");
    const name = "sos-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    window.SOS_BACKUP.encrypt(backupEntries(), p1.value)
      .then(function (text) { return deliverBackup(text, name); })
      .then(function (msg) { p1.value = ""; p2.value = ""; backupStatus("bkSaveStatus", msg, true); })
      .catch(function (e) { p1.value = ""; p2.value = ""; backupStatus("bkSaveStatus", (e && e.message) || "The backup could not be made. Nothing was changed.", false); })
      .then(function () { btn.disabled = false; });
  }

  // Writes every key or none. Returns { ok } on success, or { ok: false, intact } where intact says
  // whether every earlier value was verified to be back in place.
  function writeAll(values) {
    const keys = Object.keys(values);
    if (memoryMode) { keys.forEach(function (k) { memory[k] = JSON.stringify(values[k]); }); showStorageNotice(); return { ok: true }; }
    const before = {};
    try {
      keys.forEach(function (k) { before[k] = localStorage.getItem(k); });
    } catch (x) {
      return { ok: false, intact: true }; // nothing was written yet
    }
    const written = [];
    try {
      keys.forEach(function (k) { localStorage.setItem(k, JSON.stringify(values[k])); written.push(k); });
      return { ok: true };
    } catch (x) {
      // Undo only what was written: first remove those keys (newest first) to free space,
      // then put the earlier values back. They fitted before, so they fit again.
      written.slice().reverse().forEach(function (k) { try { localStorage.removeItem(k); } catch (y) {} });
      written.forEach(function (k) { try { if (before[k] !== null) localStorage.setItem(k, before[k]); } catch (y) {} });
      let intact = true;
      try { keys.forEach(function (k) { if (localStorage.getItem(k) !== before[k]) intact = false; }); } catch (y) { intact = false; }
      return { ok: false, intact: intact };
    }
  }

  function restoreBackup() {
    const fileEl = document.getElementById("bkFile"); const pass = document.getElementById("bkOpenPass"); const btn = document.getElementById("bkRestore");
    const file = fileEl.files && fileEl.files[0];
    if (!file) return backupStatus("bkRestoreStatus", "Choose the backup file first.", false);
    if (file.size > 5 * 1024 * 1024) return backupStatus("bkRestoreStatus", "This file is too large to be an SOS backup. Nothing was changed.", false);
    btn.disabled = true; backupStatus("bkRestoreStatus", "Unlocking the file. This takes a few seconds…");
    file.text().then(function (text) { return window.SOS_BACKUP.decrypt(text, pass.value); })
      .then(function (res) {
        const e = res.entries; const get = function (k, d) { try { return e[k] ? JSON.parse(e[k]) : d; } catch (x) { return d; } };
        const c = get("sos_c", []); const inv = get("sos_inv", []); const med = get("sos_med", {});
        const when = res.created ? " made on " + res.created.slice(0, 10) : "";
        const summary = c.length + " contact(s), " + inv.length + " inventory note(s), medical form " + (Object.keys(med).some(function (k) { return med[k]; }) ? "filled in" : "empty");
        if (!window.confirm("Replace the information on this device with the backup" + when + " (" + summary + ")? What is on this device now will be overwritten. This cannot be undone.")) {
          pass.value = "";
          backupStatus("bkRestoreStatus", "Restore cancelled. Nothing on this device was changed.");
          return;
        }
        const next = {
          sos_own: get("sos_own", {}), sos_check: get("sos_check", {}), sos_c: c, sos_inv: inv, sos_med: med,
          sos_water: get("sos_water", { people: 1, days: 3, extra: 0 })
        };
        // Older versions saved only sos_large; it still sets the text size.
        const size = e.sos_textsize ? Math.max(0, Math.min(2, Number(get("sos_textsize", 0)) || 0)) : (e.sos_large ? (get("sos_large", false) ? 1 : 0) : null);
        if (size !== null) { next.sos_textsize = size; next.sos_large = size >= 1; }
        if (e.sos_contrast) next.sos_contrast = !!get("sos_contrast", false);
        const result = writeAll(next);
        if (!result.ok) {
          pass.value = "";
          backupStatus("bkRestoreStatus", result.intact
            ? "This device could not save the backup (storage is full or blocked). Nothing on this device was changed."
            : "This device could not save the backup, and some earlier information may not have been put back. Your information as it was is still on this page: before closing it, use \u201cSave an encrypted backup file\u201d above, then free up storage and try again.", false);
          return;
        }
        owned = next.sos_own; checks = next.sos_check; contacts = c; inventory = inv; medical = med; waterPrefs = next.sos_water;
        askPersistentStorage();
        if (size !== null) setTextSize(size);
        if (e.sos_contrast) setContrast(next.sos_contrast);
        pass.value = "";
        show("backup");
        backupStatus("bkRestoreStatus", "Restored" + when + ": " + summary + ". It is now saved on this device" + (memoryMode ? " for this visit only, because this browser is not keeping saved data" : "") + ".", true);
      })
      .catch(function (e) { pass.value = ""; backupStatus("bkRestoreStatus", (e && e.message) || "The file could not be opened. Nothing on this device was changed.", false); })
      .then(function () { const b = document.getElementById("bkRestore"); if (b) b.disabled = false; });
  }

  function renderSection(section) {
    if (section.kind === "home") return renderHome();
    let body = sectionHead(section);
    if (section.kind === "checklist") return body + renderChecklistPage();
    if (section.kind === "contacts") return body + renderContacts();
    if (section.kind === "medical") return body + renderMedical();
    if (section.kind === "inventory") return body + renderInventory();
    if (section.kind === "backup") return body + renderBackup();
    const label = section.id === "sos14" ? "14-item go-bag checklist" : "Start here";
    body += checklistCard(section.checklist, label);
    body += '<div class="card">' + renderBlocks(section.blocks) + "</div>";
    return body;
  }

  const MENUS = [
    { id: "home", label: "Home", icon: '<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
    { label: "Get Prepared", icon: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9l2 2 4-4M8 16h8" fill="none" stroke="currentColor" stroke-width="2"/>', groups: [
      { label: "Start here", items: [["firstbin", "First Response Bin"], ["checklist", "Overall Checklist"], ["sos15", "Budget Kits ($25 to $200)"]] },
      { label: "Who it's for", items: [["apartments", "Apartment & Condo Prep"], ["students", "Dorm Preparedness"], ["seniors", "Senior Preparedness"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]] }
    ] },
    { label: "Planning Tools", icon: '<rect x="3" y="5" width="18" height="16" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M3 10h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2"/>', groups: [
      { label: "Your plan, saved on this device", items: [["checklist", "My checklists"], ["sos02", "Water calculator"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"], ["backup", "Back up or move my information"]] }
    ] },
    { label: "Emergency Guides", icon: '<path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v14" stroke="currentColor" stroke-width="2"/>', groups: [
      { label: "Guides", items: [["guides", "All emergency guides"]] },
      { label: "Modules", menu: "Modules" }
    ] },
    { label: "Products", icon: '<path d="M3 4h2l2.5 11h11L21 7H7" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9" cy="19" r="1.6" fill="currentColor"/><circle cx="17" cy="19" r="1.6" fill="currentColor"/>', groups: [
      { label: "Kits", items: [["sos15", "Budget starter kits"], ["sos16", "Specialty kits"], ["firstbin", "First Response Bin"], ["sos14", "Go bag"]] },
      { label: "Supplies by topic", items: [["sos01", "Lighting and power"], ["sos02", "Water and storage"], ["sos03", "Emergency food"], ["sos05", "Warmth"], ["sos08", "Sanitation and hygiene"], ["sos10", "Medical and first aid"]] }
    ] },
    { label: "About SOS", icon: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>', groups: [
      { label: "About", items: [["about", "Our story"], ["why", "Why preparedness matters"], ["skills", "Practical skills"]] }
    ] }
  ];

  function menuItems(group) {
    if (group.menu) {
      return SECTIONS.filter(function (s) { return s.menu === group.menu && s.nav; }).map(function (s) { return [s.id, s.nav]; });
    }
    return group.items;
  }

  function renderNav() {
    const nav = document.getElementById("nav");
    const chev = '<svg class="chev" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="2"/></svg>';
    nav.innerHTML = MENUS.map(function (m, i) {
      const icon = '<svg viewBox="0 0 24 24" aria-hidden="true">' + m.icon + "</svg>";
      if (m.id) {
        return '<li><button type="button" class="top" data-s="' + m.id + '" data-top="' + m.id + '">' + icon + escapeHtml(m.label) + "</button></li>";
      }
      const body = m.groups.map(function (g) {
        return '<div class="dd-label">' + escapeHtml(g.label) + "</div>" + menuItems(g).map(function (it) {
          const safety = it[0] === "sos17" ? " nav-safety" : "";
          return '<button type="button" class="' + safety.trim() + '" data-s="' + escapeHtml(it[0]) + '">' + escapeHtml(it[1]) + "</button>";
        }).join("");
      }).join("");
      return '<li><button type="button" class="top" aria-expanded="false" aria-controls="dd' + i + '">' + icon + escapeHtml(m.label) + chev + "</button>" +
        '<div class="dropdown" id="dd' + i + '">' + body + "</div></li>";
    }).join("");
  }

  function closeMenus(except) {
    document.querySelectorAll("#nav > li.open").forEach(function (li) {
      if (li === except) return;
      li.classList.remove("open");
      const b = li.querySelector(".top");
      if (b) b.setAttribute("aria-expanded", "false");
    });
  }

  function closeAll() {
    closeMenus(null);
    const bar = document.getElementById("navbar");
    if (bar) bar.classList.remove("open");
    const menuBtn = document.getElementById("menuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
  }

  function setTextSize(level) {
    level = Math.max(0, Math.min(2, Number(level) || 0));
    document.documentElement.classList.toggle("large", level === 1);
    document.documentElement.classList.toggle("largest", level === 2);
    document.body.classList.toggle("large", level >= 1);
    document.querySelectorAll(".size-btn").forEach(function (b) {
      b.setAttribute("aria-pressed", String(Number(b.getAttribute("data-size")) === level));
    });
    return level;
  }

  function setContrast(on) {
    document.documentElement.classList.toggle("contrast", !!on);
    const b = document.getElementById("contrastBtn");
    if (b) b.setAttribute("aria-pressed", String(!!on));
  }

  let searchIndex = null;
  function buildSearchIndex() {
    const where = {};
    SECTIONS.forEach(function (s) {
      (s.checklist || []).forEach(function (c) { if (c.productId && !where[c.productId]) where[c.productId] = s.id; });
      (s.blocks || []).forEach(function (b) { (b.productIds || []).forEach(function (id) { if (!where[id]) where[id] = s.id; }); });
    });
    const out = SECTIONS.filter(function (s) { return s.id !== "home"; }).map(function (s) {
      const text = [s.title, s.nav, s.lede, s.purpose, s.buying].concat((s.checklist || []).map(function (c) { return c.text; }))
        .concat((s.blocks || []).map(function (b) { return [b.text, b.title, b.lead].concat(b.items && typeof b.items[0] === "string" ? b.items : []).join(" "); })).join(" ");
      return { kind: "section", id: s.id, title: s.title, sub: s.lede || s.purpose || "", text: text.toLowerCase() };
    });
    PRODUCTS.forEach(function (p) {
      if (!where[p.id]) return;
      out.push({ kind: "product", id: where[p.id], product: p.id, title: p.name, sub: "Supply card in " + (SECTIONS.filter(function (s) { return s.id === where[p.id]; })[0] || {}).title, text: (p.name + " " + p.what + " " + p.id).toLowerCase() });
    });
    out.push({ kind: "section", id: "guides", title: "Emergency Guides", sub: "Every preparedness module", text: "emergency guides modules storms outages weather" });
    return out;
  }

  function runSearch(q) {
    const list = document.getElementById("searchResults");
    q = q.trim().toLowerCase();
    if (!q) { list.innerHTML = ""; return; }
    if (!searchIndex) searchIndex = buildSearchIndex();
    const words = q.split(/\s+/);
    const hits = searchIndex.filter(function (r) {
      return words.every(function (w) { return r.text.indexOf(w) !== -1 || r.title.toLowerCase().indexOf(w) !== -1; });
    }).sort(function (a, b) {
      const at = a.title.toLowerCase().indexOf(q) !== -1 ? 0 : 1;
      const bt = b.title.toLowerCase().indexOf(q) !== -1 ? 0 : 1;
      return at - bt || (a.kind === "section" ? -1 : 1);
    }).slice(0, 12);
    list.innerHTML = hits.length ? hits.map(function (r) {
      return '<li><button type="button" data-s="' + escapeHtml(r.id) + '"' + (r.product ? ' data-product-target="' + escapeHtml(r.product) + '"' : "") + "><strong>" + escapeHtml(r.title) + "</strong><small>" + escapeHtml(r.sub) + "</small></button></li>";
    }).join("") : '<li class="muted">No matches. Try a simpler word, like water, light or medicine.</li>';
  }

  function show(id, productTarget) {
    let section;
    if (id === "guides") {
      section = { id: "guides", title: "Emergency Guides" };
    } else {
      section = SECTIONS.filter(function (s) { return s.id === id; })[0] || SECTIONS[0];
    }
    const app = document.getElementById("app");
    const html = section.id === "guides" ? renderGuides() : renderSection(section);
    const cls = section.kind === "home" ? "section active home-wrap" : "section active";
    // On the first home visit, keep the hero that index.html drew before the scripts ran (same markup)
    // and add the rest of the page after it, so the photo is not painted a second time.
    const preHero = section.kind === "home" ? app.querySelector("#panel > .hero2.prerender") : null;
    if (preHero) {
      const tmp = document.createElement("div");
      tmp.innerHTML = html;
      const freshHero = tmp.querySelector(".hero2");
      if (freshHero) freshHero.remove();
      while (preHero.nextSibling) preHero.parentNode.removeChild(preHero.nextSibling);
      preHero.after.apply(preHero, Array.prototype.slice.call(tmp.childNodes));
      preHero.classList.remove("prerender");
    } else {
      app.innerHTML = '<div id="panel" class="' + cls + '">' + html + "</div>";
    }
    document.querySelectorAll("#nav button[data-s]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-s") === section.id && !btn.classList.contains("top"));
    });
    const homeTop = document.querySelector('#nav .top[data-top="home"]');
    if (homeTop) homeTop.classList.toggle("active", section.id === "home");
    closeAll();
    const search = document.getElementById("searchPanel");
    if (search && search.classList.contains("open")) {
      search.classList.remove("open");
      document.getElementById("searchBtn").setAttribute("aria-expanded", "false");
    }
    const heading = app.querySelector("h2");
    if (heading) heading.setAttribute("tabindex", "-1");
    document.title = section.id === "home"
      ? "SOS Emergency Solutions · Practical Emergency Preparedness for Real Life"
      : section.title + " · SOS Emergency Solutions";
    if (location.hash.replace("#", "") !== section.id) {
      history.replaceState(null, "", "#" + section.id);
    }
    window.scrollTo(0, 0);
    if (productTarget) {
      const card = document.getElementById("product-" + productTarget);
      if (card) {
        const det = card.closest("details");
        if (det) det.open = true;
        card.scrollIntoView({ block: "start" });
      }
    } else if (section.id !== "home" && heading && document.activeElement && document.activeElement !== document.body) {
      heading.focus({ preventScroll: true });
    }
  }

  function bind() {
    document.getElementById("nav").addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-s]");
      if (btn) { show(btn.getAttribute("data-s")); return; }
      const top = event.target.closest("button.top");
      if (!top) return;
      const li = top.parentElement;
      const open = !li.classList.contains("open");
      closeMenus(li);
      li.classList.toggle("open", open);
      top.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function (event) {
      if (!event.target.closest("#nav")) closeMenus(null);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const openLi = document.querySelector("#nav > li.open");
        closeMenus(null);
        if (openLi) openLi.querySelector(".top").focus();
        const sp = document.getElementById("searchPanel");
        if (sp.classList.contains("open")) { sp.classList.remove("open"); document.getElementById("searchBtn").setAttribute("aria-expanded", "false"); document.getElementById("searchBtn").focus(); }
      }
    });
    document.getElementById("menuBtn").addEventListener("click", function () {
      const bar = document.getElementById("navbar");
      const open = bar.classList.toggle("open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.querySelectorAll(".size-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        const level = setTextSize(b.getAttribute("data-size"));
        safeSet("sos_textsize", level);
        safeSet("sos_large", level >= 1);
      });
    });
    document.getElementById("contrastBtn").addEventListener("click", function () {
      const on = this.getAttribute("aria-pressed") !== "true";
      setContrast(on);
      safeSet("sos_contrast", on);
    });
    document.getElementById("searchBtn").addEventListener("click", function () {
      const sp = document.getElementById("searchPanel");
      const open = sp.classList.toggle("open");
      this.setAttribute("aria-expanded", String(open));
      if (open) document.getElementById("searchInput").focus();
    });
    document.getElementById("searchInput").addEventListener("input", function () { runSearch(this.value); });
    document.getElementById("searchResults").addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-s]");
      if (!btn) return;
      document.getElementById("searchInput").value = "";
      runSearch("");
      show(btn.getAttribute("data-s"), btn.getAttribute("data-product-target"));
    });
    document.getElementById("app").addEventListener("change", function (event) {
      const t = event.target;
      if (t.matches("[data-own]")) {
        owned[t.getAttribute("data-own")] = t.checked;
        persist();
      } else if (t.matches("[data-check]")) {
        checks[t.getAttribute("data-check")] = t.checked;
        persist();
      }
    });
    document.getElementById("app").addEventListener("click", function (event) {
      const t = event.target;
      if (t.id === "addContact") {
        const name = document.getElementById("cname").value.trim();
        const phone = document.getElementById("cphone").value.trim();
        if (!name || !phone) {
          alert("Name and phone are needed.");
          return;
        }
        contacts.push({
          id: Date.now(),
          name: name,
          phone: phone,
          note: document.getElementById("cnote").value.trim()
        });
        persist();
        show("contacts");
      } else if (t.matches("[data-del-contact]")) {
        const id = Number(t.getAttribute("data-del-contact"));
        contacts = contacts.filter(function (c) { return c.id !== id; });
        persist();
        show("contacts");
      } else if (t.id === "addInv") {
        const name = document.getElementById("inv-item").value.trim();
        if (!name) return;
        inventory.push({ id: Date.now(), name: name });
        persist();
        show("inventory");
      } else if (t.matches("[data-del-inv]")) {
        const id = Number(t.getAttribute("data-del-inv"));
        inventory = inventory.filter(function (item) { return item.id !== id; });
        persist();
        show("inventory");
      } else if (t.id === "bkSave") {
        saveBackup();
      } else if (t.id === "bkRestore") {
        restoreBackup();
      } else if (t.id === "saveMed") {
        saveMedical();
      } else if (t.id === "clearMed") {
        if (!window.confirm("Erase the medical form from this device? This cannot be undone.")) return;
        medical = {};
        persist();
        show("medical");
        const done = document.getElementById("clearMed");
        if (done) done.textContent = "Erased from this device";
      } else if (t.classList.contains("print-btn")) {
        window.print();
      } else if (t.closest && t.closest(".guide-list button[data-s]")) {
        show(t.closest("button[data-s]").getAttribute("data-s"));
      }
    });
    document.getElementById("app").addEventListener("input", function (event) {
      if (event.target.id === "wPeople" || event.target.id === "wDays" || event.target.id === "wExtra") {
        waterPrefs = {
          people: Number(document.getElementById("wPeople").value) || 1,
          days: Number(document.getElementById("wDays").value) || 1,
          extra: Number(document.getElementById("wExtra").value) || 0
        };
        document.getElementById("wDrink").textContent = String(waterPrefs.people * waterPrefs.days);
        document.getElementById("wExtraOut").textContent = String(waterPrefs.extra);
        persist();
      }
    });
    window.addEventListener("beforeprint", function () {
      document.querySelectorAll("#app details").forEach(function (d) { d.open = true; });
    });
    window.addEventListener("hashchange", function () {
      const id = location.hash.replace("#", "");
      // Only real pages: the skip link (#app) must not send people to Home.
      if (id && (id === "guides" || SECTIONS.some(function (s) { return s.id === id; }))) show(id);
    });
  }

  function saveMedical() {
    ["medName", "meds", "allergies", "conditions", "devices", "doctors", "pharmacy", "insurance", "medContacts"].forEach(function (key) {
      const el = document.getElementById(key);
      if (el) medical[key] = el.value;
    });
    persist();
    const btn = document.getElementById("saveMed");
    if (btn) btn.textContent = memoryMode ? "Kept for this visit only" : "Saved on this device";
  }

  const missing = [];
  SECTIONS.forEach(function (section) {
    (section.blocks || []).forEach(function (block) {
      (block.productIds || []).forEach(function (id) {
        if (!MAP[id]) missing.push(section.id + ":" + id);
      });
    });
  });

  window.SOS_META = {
    productCount: PRODUCTS.length,
    sectionIds: SECTIONS.map(function (s) { return s.id; }),
    fuelHold: PRODUCTS.filter(function (p) { return p.hold; }).map(function (p) { return p.id; }),
    pendingCost: PRODUCTS.filter(function (p) { return /Pending verification/i.test(p.cost); }).map(function (p) { return p.id; }),
    pendingWhere: PRODUCTS.filter(function (p) { return p.links === "pending"; }).map(function (p) { return p.id; }),
    missing: missing,
    dups: window.SOS_PRODUCT_DUPS || []
  };

  // Cookieless visitor counts, only when switched on in js/config.js and never for visitors who opt out.
  function loadAnalytics() {
    const a = CONFIG.analytics || {};
    const optOut = navigator.doNotTrack === "1" || window.doNotTrack === "1" || navigator.globalPrivacyControl === true;
    // Never in the Android or iOS app: the app stores medical records and promises no third parties.
    if (optOut || window.Capacitor || !/^https?:$/.test(location.protocol)) return;
    if (a.provider === "cloudflare" && /^[a-f0-9]{32}$/.test(a.cloudflareToken || "")) {
      const s = document.createElement("script");
      s.defer = true;
      s.src = "https://static.cloudflareinsights.com/beacon.min.js";
      s.setAttribute("data-cf-beacon", JSON.stringify({ token: a.cloudflareToken }));
      document.head.appendChild(s);
    }
  }

  // Institutional licence: a small "Provided by" line. The guide itself is unchanged.
  function applyInstitution() {
    const inst = CONFIG.institution;
    const foot = document.querySelector("footer.site .foot");
    if (!inst || !inst.name || !foot) return;
    const div = document.createElement("div");
    div.className = "institution";
    div.innerHTML = "<p><strong>Provided by " + escapeHtml(inst.name) + "</strong>" + (inst.contact ? "<br>" + escapeHtml(inst.contact) : "") + "</p>";
    foot.appendChild(div);
  }

  // Another tab changed saved information (for example a restore): reload it here, so this tab
  // does not later save its older copy over the newer one.
  function reloadState() {
    owned = safeGet("sos_own", {}); checks = safeGet("sos_check", {}); contacts = safeGet("sos_c", []);
    inventory = safeGet("sos_inv", []); medical = safeGet("sos_med", {});
    waterPrefs = safeGet("sos_water", { people: 1, days: 3, extra: 0 });
    const large = safeGet("sos_large", false);
    setTextSize(safeGet("sos_textsize", large ? 1 : 0));
    setContrast(safeGet("sos_contrast", false));
  }
  window.addEventListener("storage", function (e) {
    if (memoryMode || (e.key !== null && !/^sos_/.test(e.key))) return;
    reloadState();
    const a = document.activeElement;
    if (a && (a.tagName === "TEXTAREA" || a.tagName === "SELECT" || (a.tagName === "INPUT" && a.type !== "checkbox" && a.type !== "radio"))) return;
    const y = window.scrollY;
    show(location.hash.replace("#", "") || "home");
    window.scrollTo(0, y);
  });

  document.addEventListener("DOMContentLoaded", function () {
    clearCachedBackups();
    renderNav();
    bind();
    if (memoryMode) showStorageNotice();
    // Text size: earlier versions saved only sos_large (true/false); it still counts.
    const large = safeGet("sos_large", false);
    setTextSize(safeGet("sos_textsize", large ? 1 : 0));
    setContrast(safeGet("sos_contrast", false));
    const start = location.hash.replace("#", "") || "home";
    show(start);
    applyInstitution();
    loadAnalytics();
    // The Android and iOS apps ship every file inside the app, so they need no offline cache of their own.
    if ("serviceWorker" in navigator && !window.Capacitor) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {});
      });
    }
  });
})();
