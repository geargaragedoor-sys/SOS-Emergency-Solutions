/* SOS Emergency Solutions — interface. Records stay on this device. */
(function () {
  const PRODUCTS = window.SOS_PRODUCTS || [];
  const MAP = window.SOS_PRODUCT_MAP || {};
  const SECTIONS = window.SOS_SECTIONS || [];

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

  function persist() {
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
        return '<a href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(link.label) + "</a>";
      }).join("") + "</span>";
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

  function renderHome() {
    const cards = (window.SOS_HOME_CARDS || []).map(function (card) {
      return (
        '<a class="cat-card" href="#' + escapeHtml(card.href) + '" style="border-left:4px solid ' + card.border + ';">' +
        '<div class="icon" style="color:' + card.border + ';">' + card.icon + "</div>" +
        '<h3 style="color:' + card.color + ';">' + escapeHtml(card.title) + "</h3>" +
        "<p>" + escapeHtml(card.text) + "</p></a>"
      );
    }).join("");
    const ownedCount = Object.keys(owned).filter(function (k) { return owned[k]; }).length;
    return (
      '<div class="hero">' +
      '<div class="hero-brand"><div class="logo lg">S</div><h2>SOS Emergency Solutions</h2></div>' +
      '<div class="leaf-rule" aria-hidden="true"><span>🍃</span></div>' +
      '<p class="hero-line">Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.</p>' +
      '<p class="muted">Maintaining dignity. Preserving independence. Building confidence.</p></div>' +
      '<div class="category-grid">' + cards + "</div>" +
      '<div class="card home-note"><div class="icon-inline">🛡️</div><div><strong>Prepared today. Calmer tomorrow.</strong><br>' +
      '<span class="muted">You do not have to do it all at once. Owned items marked on this device: ' + ownedCount + ".</span></div></div>"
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
        "</div><button type=\"button\" class=\"secondary\" data-del-contact=\"" + c.id + "\">Remove</button></div>"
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
      '<p class="muted">Test offline by using airplane mode. A saved number does not guarantee the call will connect. Lock-screen medical ID, if you use it, can be seen by anyone holding the phone.</p></div>'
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
      '<button type="button" class="secondary print-btn">Print form</button></div>'
    );
  }

  function renderInventory() {
    const rows = inventory.length ? inventory.map(function (item) {
      return '<div class="checklist-item spread"><span>' + escapeHtml(item.name) +
        '</span><button type="button" class="secondary" data-del-inv="' + item.id + '">Remove</button></div>';
    }).join("") : '<p class="muted">No extra notes yet.</p>';
    return (
      '<div class="card"><p class="muted">Use product cards for catalog items. Use this list for anything else you want to remember.</p>' +
      '<label>Item <input id="inv-item" type="text"></label>' +
      '<button type="button" class="primary" id="addInv">Add item</button><div id="inv-list">' + rows + "</div></div>"
    );
  }

  function renderSection(section) {
    if (section.kind === "home") return renderHome();
    let body = sectionHead(section);
    if (section.kind === "checklist") return body + renderChecklistPage();
    if (section.kind === "contacts") return body + renderContacts();
    if (section.kind === "medical") return body + renderMedical();
    if (section.kind === "inventory") return body + renderInventory();
    const label = section.id === "sos14" ? "14-item go-bag checklist" : "Start here";
    body += checklistCard(section.checklist, label);
    body += '<div class="card">' + renderBlocks(section.blocks) + "</div>";
    return body;
  }

  function renderNav() {
    const nav = document.getElementById("nav");
    const menus = [];
    SECTIONS.forEach(function (section) {
      if (!section.nav) return;
      if (menus.indexOf(section.menu) === -1) menus.push(section.menu);
    });
    nav.innerHTML = menus.map(function (menu) {
      const buttons = SECTIONS.filter(function (s) { return s.menu === menu && s.nav; }).map(function (s) {
        const safety = s.id === "sos17" ? " nav-safety" : "";
        return '<button type="button" data-s="' + escapeHtml(s.id) + '" class="' + safety + '">' + escapeHtml(s.nav) + "</button>";
      }).join("");
      return '<div class="nav-group"><div class="nav-label">' + escapeHtml(menu) + "</div>" + buttons + "</div>";
    }).join("");
  }

  function show(id) {
    const section = SECTIONS.filter(function (s) { return s.id === id; })[0] || SECTIONS[0];
    const app = document.getElementById("app");
    app.innerHTML = '<div id="panel" class="section active">' + renderSection(section) + "</div>";
    document.querySelectorAll("#nav button").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-s") === section.id);
    });
    const nav = document.getElementById("nav");
    nav.classList.remove("open");
    const menuBtn = document.getElementById("menuBtn");
    if (menuBtn) menuBtn.setAttribute("aria-expanded", "false");
    const heading = app.querySelector("h2");
    if (heading) heading.setAttribute("tabindex", "-1");
    if (location.hash.replace("#", "") !== section.id) {
      history.replaceState(null, "", "#" + section.id);
    }
    window.scrollTo(0, 0);
  }

  function bind() {
    document.getElementById("nav").addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-s]");
      if (!btn) return;
      show(btn.getAttribute("data-s"));
    });
    document.getElementById("menuBtn").addEventListener("click", function () {
      const nav = document.getElementById("nav");
      const open = nav.classList.toggle("open");
      this.setAttribute("aria-expanded", open ? "true" : "false");
    });
    document.getElementById("largeText").addEventListener("change", function () {
      document.body.classList.toggle("large", this.checked);
      document.documentElement.classList.toggle("large", this.checked);
      safeSet("sos_large", this.checked);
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
      } else if (t.id === "saveMed") {
        saveMedical();
      } else if (t.classList.contains("print-btn")) {
        window.print();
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
      if (id) show(id);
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

  document.addEventListener("DOMContentLoaded", function () {
    renderNav();
    bind();
    if (memoryMode) showStorageNotice();
    const large = safeGet("sos_large", false);
    document.getElementById("largeText").checked = !!large;
    document.body.classList.toggle("large", !!large);
    document.documentElement.classList.toggle("large", !!large);
    const start = location.hash.replace("#", "") || "home";
    show(start);
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", function () {
        navigator.serviceWorker.register("sw.js").catch(function () {});
      });
    }
  });
})();
