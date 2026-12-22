/* SOS Emergency Solutions — interface. Records stay on this device. */
(function () {
  const PRODUCTS = window.SOS_PRODUCTS || [];
  const MAP = window.SOS_PRODUCT_MAP || {};
  const allSections = window.SOS_SECTIONS || [];
  const SECTIONS = allSections.filter(function (section) { return !section.hidden; });
  const hiddenRoutes = new Set(allSections.filter(function (section) { return section.hidden; })
    .flatMap(function (section) { return [section.id].concat(section.routeAliases || []); }));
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

  let checks = safeGet("sos_check", {});
  let contacts = safeGet("sos_c", []);
  let inventory = safeGet("sos_inv", []);
  let medical = safeGet("sos_med", {});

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
    safeSet("sos_check", checks);
    safeSet("sos_c", contacts);
    safeSet("sos_inv", inventory);
    safeSet("sos_med", medical);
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

  // Keep fire, carbon monoxide, and drinking-water cautions visible on product cards.
  const productWarnings = new Set([
    "LP-01", "LP-07", "LP-14", "LP-19", "LP-20", "LP-21",
    "WS-03", "WS-06", "WS-09", "WS-10", "WS-11", "WS-12", "WS-13",
    "EF-13", "EF-14", "EC-MON", "EC-EXT", "EC-CHAF", "EC-RECHAF", "EC-THERMOS", "EC-KETTLE",
    "WM-TENT", "WM-BAG", "WM-BED", "WM-BOTTLE", "WM-HBLANK", "WM-EHEAT",
    "WP-SWEEP", "WP-SHOWER", "WP-CLOTH", "WP-CLAMP",
    "SH-DRYSH", "SH-SWIPE", "MD-ALC", "MD-TBRUSH",
    "VH-BIVY", "VH-ELEC", "VH-12BL", "VH-12KET", "PT-CLEAN", "PT-BLANK"
  ]);

  function productCard(id, compact) {
    const p = MAP[id];
    if (!p) {
      return '<div class="warning">Missing product record ' + escapeHtml(id) + ".</div>";
    }
    let whereHtml;
    if (p.hold) {
      whereHtml = '<span class="hold-label">Purchase links withheld for safety.</span> ' + escapeHtml(p.whereText);
    } else if (!p.where.length) {
      whereHtml = escapeHtml(p.whereText || "Pending verification.");
    } else {
      whereHtml = '<span class="links">' + p.where.map(function (link) {
        return '<a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' + retailerRel(link.url) + '">' + escapeHtml(compact && link.label.startsWith("Dollar Tree") ? "Dollar Tree" : link.label) + "</a>";
      }).join("") + "</span>" + (AFF_ON ? '<span class="aff-note">' + escapeHtml(AFF.disclosure) + "</span>" : "");
    }
    const prep = p.prep ? '<span class="prep">' + escapeHtml(p.prep) + "</span>" : "";
    const note = p.costNote ? '<span class="cost-note">' + escapeHtml(p.costNote) + "</span>" : "";
    const showWarning = p.hold || productWarnings.has(p.id);
    const safety = showWarning && p.safety ? '<div class="safety">' + escapeHtml(p.safety) + "</div>" : "";
    const unfinished = /Pending verification/i.test(p.cost) || p.links === "pending"
      ? '<p class="unfinished">Price or retailer verification pending.</p>'
      : "";
    // Revision 8: compact row. Name, estimated cost, one practical benefit and buying links; no repeated field headings.
    // Serious warnings stay visible. Other product information is available on demand.
    const desc = String(p.what || "").replace(/^[^—]*—\s*/, "");
    const extra = !showWarning && p.safety ? "<p>" + escapeHtml(p.safety) + "</p>" : "";
    const more = desc || p.costNote || extra
      ? '<details class="pc-more"><summary>Details</summary>' + (desc ? "<p>" + escapeHtml(desc) + "</p>" : "") + (note ? "<p>" + note + "</p>" : "") + extra + "</details>"
      : "";
    if (compact) {
      const tier = p.tier ? ' · ' + escapeHtml(p.tier) : '';
      const compactDetails = '<details class="pc-more"><summary>Details</summary>' +
        (desc ? '<p>' + escapeHtml(desc) + '</p>' : '') +
        (note ? '<p>' + note + '</p>' : '') + extra + '</details>';
      return '<article class="product-card pc-compact" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
        '<h3>' + escapeHtml(p.name) + '</h3><p class="pc-cost">' + escapeHtml(p.cost) + tier + '</p>' +
        '<p class="pc-why">' + escapeHtml(p.why) + '</p>' +
        '<div class="pc-actions">' + whereHtml + compactDetails + '</div>' + safety + unfinished + '</article>';
    }
    return (
      '<article class="product-card pc-row" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
      icon(p.visual, p.name) +
      '<div class="pc-body">' +
      '<div class="pc-head"><h3>' + escapeHtml(p.name) + '</h3><span class="pc-cost">' + escapeHtml(p.cost) + "</span></div>" +
      (prep ? '<div class="meta">' + prep + "</div>" : "") +
      '<p class="pc-why">' + escapeHtml(p.why) + "</p>" +
      '<div class="pc-where">' + whereHtml + "</div>" +
      safety + unfinished + more +
      "</div></article>"
    );
  }

  function checkItem(item) {
    const on = !!checks[item.id];
    return (
      '<label class="checklist-item"><input type="checkbox" data-check="' + escapeHtml(item.id) + '"' + (on ? " checked" : "") + ">" +
      "<span>" + escapeHtml(item.text) + "</span></label>"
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
      if (block.type === "productLink") {
        const product = MAP[block.productId];
        const link = product?.where.find(function (entry) { return entry.label === block.retailer; });
        if (!link) return "";
        return '<div class="links"><a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' +
          retailerRel(link.url) + '">' + escapeHtml(block.label) + '</a>' +
          (AFF_ON ? '<span class="aff-note">' + escapeHtml(AFF.disclosure) + '</span>' : '') + '</div>';
      }
      if (block.type === "links") {
        return '<div class="links">' + block.items.map(function (link) {
          return '<a href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(link.label) + "</a>";
        }).join("") + "</div>";
      }
      if (block.type === "fold") {
        const hasPreview = !!(block.intro || block.preview);
        const intro = hasPreview ? '<h3 class="block-title">' + escapeHtml(block.title) + '</h3>' : "";
        const preview = block.preview ? renderBlocks([{ type: "list", items: block.preview }]) :
          block.intro ? '<p>' + escapeHtml(block.intro) + '</p>' : "";
        const label = hasPreview ? block.action || "Learn how" : block.title;
        const accessibleLabel = hasPreview ? ' aria-label="' + escapeHtml(label + " — " + block.title) + '"' : "";
        return intro + preview + '<details class="group fold"><summary' + accessibleLabel + '>' + escapeHtml(label) + '</summary><div class="group-body"><ul class="plain">' +
          block.items.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") + "</ul></div></details>";
      }
      if (block.type === "table") {
        return '<div class="table-wrap"><table class="simple"><thead><tr>' + block.head.map(function (h) { return '<th scope="col">' + escapeHtml(h) + "</th>"; }).join("") +
          "</tr></thead><tbody>" + block.rows.map(function (r) {
            return "<tr>" + r.map(function (c, i) { return i ? "<td>" + escapeHtml(c) + "</td>" : '<th scope="row">' + escapeHtml(c) + "</th>"; }).join("") + "</tr>";
          }).join("") + "</tbody></table></div>";
      }
      if (block.type === "xref") {
        return '<ul class="xref">' + block.items.filter(function (x) { return !hiddenRoutes.has(x[0]); }).map(function (x) {
          return '<li><a href="#' + escapeHtml(x[0]) + '">' + escapeHtml(x[1]) + ' <span aria-hidden="true">›</span></a></li>';
        }).join("") + "</ul>";
      }
      if (block.type === "print") return '<button type="button" class="secondary print-btn">' + escapeHtml(block.label || "Print") + "</button>";
      if (block.type === "blanks") {
        // Write-in lines for the printed copy. Nothing here is typed or saved on the device.
        return (block.title ? '<h3 class="block-title">' + escapeHtml(block.title) + "</h3>" : "") +
          (block.note ? '<p class="muted">' + escapeHtml(block.note) + "</p>" : "") +
          '<div class="blanks">' + block.rows.map(function (row) {
            return '<p class="blank-row">' + row.map(function (label) {
              return '<span class="blank-field"><span class="blank-label">' + escapeHtml(label) + '</span><span class="blank-line" aria-hidden="true"></span></span>';
            }).join("") + "</p>";
          }).join("") + "</div>";
      }
      if (block.type === "dial") {
        return '<ul class="dial">' + (block.items || DIAL).map(function (d) {
          const call = '<a href="' + escapeHtml(d[2] || "tel:" + d[0]) + '"><strong' + (d[0].length > 6 ? ' class="long"' : "") + '>' + escapeHtml(d[0]) +
            "</strong><span>" + escapeHtml(d[1]) + "</span></a>";
          const sms = d[3] ? '<a href="' + escapeHtml(d[3]) + '">Text ' + escapeHtml(d[0]) + '</a>' : "";
          return "<li>" + call + sms + "</li>";
        }).join("") + "</ul>";
      }
      if (block.type === "directory") {
        return (block.title ? '<h3 class="block-title">' + escapeHtml(block.title) + "</h3>" : "") +
          '<div class="table-wrap"><table class="simple directory"><thead><tr><th scope="col">I need help with…</th><th scope="col">Where to go</th></tr></thead><tbody>' +
          block.rows.map(function (r) {
            return '<tr><th scope="row">' + escapeHtml(r.need) + "</th><td>" + r.where.map(function (w) {
              return typeof w === "string" ? escapeHtml(w) : '<a href="' + escapeHtml(w.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(w.label) + "</a>";
            }).join(" • ") + "</td></tr>";
          }).join("") + "</tbody></table></div>";
      }
      if (block.type === "group") {
        const products = (block.productIds || []).map(function (id) { return productCard(id, block.compact); }).join("");
        const items = (block.items || []).map(checkItem).join("");
        const lead = block.lead ? "<p>" + escapeHtml(block.lead) + "</p>" : "";
        return (
          "<details class=\"group\"" + (block.open && !block.productIds?.length ? " open" : "") + ">" +
          "<summary>" + escapeHtml(block.title) + "</summary>" +
          '<div class="group-body">' + lead + items +
          (items && products ? '<details class="group"><summary>Product options</summary>' + products + '</details>' : products) +
          "</div></details>"
        );
      }
      return "";
    }).join("");
  }

  function sectionHead(section) {
    return (
      '<div class="detail-header"><h2>' + escapeHtml(section.title) + "</h2>" +
      (section.lede && section.lede !== "Simple Prepping. Own Pace. Safer Home." ? "<p>" + escapeHtml(section.lede) + "</p>" : "") +
      (section.printable && section.purpose ? "<p>" + escapeHtml(section.purpose) + "</p>" : "") +
      "</div>"
    );
  }

  // Revision 10: a checklist card that can be printed on its own, with write-in lines for the paper copy.
  function printableCard(section) {
    const pr = section.printable;
    return '<div class="card print-target">' +
      "<h3>" + escapeHtml(pr.title) + "</h3>" +
      (pr.intro ? "<p>" + escapeHtml(pr.intro) + "</p>" : "") + renderBlocks(pr.before) +
      pr.groups.map(function (g) {
        return '<h4 class="print-group">' + escapeHtml(g[0]) + "</h4>" +
          section.checklist.filter(function (c) { return Array.isArray(g[1]) ? g[1].includes(c.id) : c.id.startsWith(g[1]); }).map(checkItem).join("");
      }).join("") +
      (pr.blanks ? renderBlocks([Object.assign({ type: "blanks" }, pr.blanks)]) : "") +
      '<p class="muted no-print">' + escapeHtml(pr.savedNote || "Ticks are saved on this device. The printed copy shows your ticks and blank lines for the backup plan.") + '</p>' +
      '<button type="button" class="secondary print-btn" data-print="checklist">Print this checklist</button> ' +
      '<button type="button" class="secondary print-btn">Print the whole guide</button></div>';
  }

  function checklistCard(items, label, footer) {
    if (!items || !items.length) return "";
    return (
      '<div class="card"><h3>' + escapeHtml(label || "Start here") + "</h3>" +
      items.map(checkItem).join("") + renderBlocks(footer) +
      '<button type="button" class="secondary print-btn">Print this checklist</button></div>'
    );
  }

  const DIAL = [["911", "Life-threatening emergencies"], ["211", "Community assistance"], ["988", "Mental health crisis (call or text)"]];
  // Revision 9: four households (Revision 10 adds Babies & Kids as the fifth), each a supplied photograph with a live text label.
  const HOUSEHOLDS = [
    { href: "apartments", img: "cat-apartments", w: 480, h: 270, alt: "Snow-covered entrance of a gray apartment building with two lit lamp posts and a wreath on the door", label: "Apartments & Condos" },
    { href: "students", img: "cat-dorms", w: 480, h: 320, alt: "Cozy two-bed dorm room with navy blankets, a desk and a snowy window", label: "Dorms" },
    { href: "seniors", img: "cat-55plus", w: 480, h: 320, alt: "Woman relaxing in an armchair with a mug, looking out at falling snow", label: "Living Independently 55+" },
    { href: "athomecare", img: "cat-athome", w: 480, h: 252, alt: "Older man in an armchair reading a newspaper beside a cane, a blood pressure monitor and medications while rain falls outside", label: "At-Home Care" },
    { href: "babies", img: "cat-babies", w: 480, h: 320, alt: "A laughing baby and an older brother sharing a teddy bear on a soft rug while snow falls outside the window", label: "Babies & Kids" }
  ];
  const RESOURCES = [
    { href: "pantry", icon: "pantry", label: "Emergency Pantry" },
    { href: "sos04", icon: "cook", label: "Food Preparation" },
    { href: "sos15", icon: "dollar", label: "Budget-Friendly Kits" },
    { href: "guides", icon: "book", label: "Emergency Guides" },
    { href: "help", icon: "help", label: "Emergency Help & Resources" },
    { href: "sos01", icon: "flashlight", label: "Lighting & Power" },
    { href: "sos14", icon: "car", label: "Car & Go Bag" },
    { href: "sos13", icon: "paw", label: "Pets" }
  ];

  function svgIcon(name) {
    const d = {
      plan: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 8l2 2 3.5-3.5M8 15h8" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      list: '<path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><path d="M4 6l1 1 2-2M4 12l1 1 2-2M4 18l1 1 2-2" fill="none" stroke="currentColor" stroke-width="1.8"/>',
      pantry: '<rect x="4" y="3" width="16" height="18" rx="1.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M4 12h16" stroke="currentColor" stroke-width="2"/><rect x="7" y="6" width="4" height="5" rx="1" fill="currentColor"/><rect x="13" y="7" width="4" height="4" rx="1" fill="currentColor"/><rect x="7" y="15" width="3.5" height="5" rx="1" fill="currentColor"/><rect x="12.5" y="14.5" width="4.5" height="5.5" rx="1" fill="currentColor"/>',
      cook: '<path d="M4 11h16v3a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M2 11h20M9 4c-1 1.5 1 2.5 0 4M14 4c-1 1.5 1 2.5 0 4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
      dollar: '<circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 5.5v13M15.2 8.6c-.8-1-1.9-1.4-3.2-1.4-1.8 0-3.2.9-3.2 2.4s1.3 2.1 3.2 2.6 3.2 1.1 3.2 2.6-1.4 2.6-3.2 2.6c-1.4 0-2.6-.5-3.4-1.7" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/>',
      book: '<path d="M3 5.5c3-1.2 6-1.2 9 1 3-2.2 6-2.2 9-1v13c-3-1.2-6-1.2-9 1-3-2.2-6-2.2-9-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="2"/>',
      help: '<path d="M6.6 3.5l2.6 3.3c.4.5.4 1.2 0 1.7L7.8 10.2a12 12 0 0 0 6 6l1.7-1.4c.5-.4 1.2-.4 1.7 0l3.3 2.6c.5.4.6 1.2.1 1.7l-1.7 1.9c-.6.6-1.5.9-2.4.6C10 19.8 4.2 14 2.4 7.5c-.3-.9 0-1.8.6-2.4l1.9-1.7c.5-.5 1.3-.4 1.7.1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>',
      flashlight: '<path d="M14.5 3.5l6 6-3 3-1.5-.5-7.5 7.5a2 2 0 0 1-2.8 0l-1.2-1.2a2 2 0 0 1 0-2.8l7.5-7.5-.5-1.5z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M19 2l1-1M22 5l1-.5M21 1.5l.5-1" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
      car: '<path d="M3.5 16.5v-4l2-5c.3-.8 1-1.3 1.9-1.3h9.2c.9 0 1.6.5 1.9 1.3l2 5v4z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M3.5 12.5h17" stroke="currentColor" stroke-width="2"/><circle cx="7.5" cy="17" r="2" fill="currentColor"/><circle cx="16.5" cy="17" r="2" fill="currentColor"/>',
      paw: '<ellipse cx="12" cy="16" rx="4.5" ry="3.8" fill="currentColor"/><ellipse cx="5.5" cy="11" rx="2" ry="2.6" fill="currentColor"/><ellipse cx="18.5" cy="11" rx="2" ry="2.6" fill="currentColor"/><ellipse cx="9" cy="6.5" rx="2" ry="2.7" fill="currentColor"/><ellipse cx="15" cy="6.5" rx="2" ry="2.7" fill="currentColor"/>'
    };
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (d[name] || "") + "</svg>";
  }

  function householdTiles() {
    return '<ul class="households">' + HOUSEHOLDS.filter(function (c) { return !hiddenRoutes.has(c.href); }).map(function (c) {
      return '<li><a class="hh-card" href="#' + c.href + '">' +
        '<img src="assets/photos/' + c.img + '-480.webp" srcset="assets/photos/' + c.img + "-480.webp 480w, assets/photos/" + c.img + '-960.webp 960w" sizes="(min-width: 1101px) 20vw, (min-width: 561px) 33vw, 45vw" alt="' + escapeHtml(c.alt) + '" width="' + c.w + '" height="' + c.h + '" loading="lazy" decoding="async">' +
        '<span class="hh-label">' + escapeHtml(c.label) + '</span><span class="hh-go" aria-hidden="true">›</span></a></li>';
    }).join("") + "</ul>";
  }

  function resourceTiles() {
    return '<ul class="res-tiles">' + RESOURCES.filter(function (r) { return !hiddenRoutes.has(r.href); }).map(function (r) {
      return '<li><a class="res-tile" href="#' + r.href + '">' + svgIcon(r.icon) + "<span>" + escapeHtml(r.label) + "</span></a></li>";
    }).join("") + "</ul>";
  }

  function renderHome() {
    return (
      '<section class="hero2" aria-labelledby="heroTitle">' +
      '<img class="hero-photo" src="assets/photos/hero.webp" srcset="assets/photos/hero-960.webp 960w, assets/photos/hero.webp 1774w" sizes="100vw" alt="Home emergency kit on a wooden table: red first aid bag, bottled water, battery lantern, emergency radio, canned food, emergency blankets, flashlight, batteries, a multi-tool and a wool blanket" width="1774" height="887" fetchpriority="high" decoding="async">' +
      '<div class="hero2-inner"><div class="hero2-text">' +
      '<h2 id="heroTitle">Realistic Emergency Preparedness</h2>' +
      '<p class="brand-lines"><strong>Simple Prepping. Own Pace. Safer Home.</strong> Be prepared, not scared.</p>' +
      '<p class="lead">Emergency planning can start with what you already have and the space you live in. <strong>SOS Emergency Solutions</strong> is a step-by-step guide for apartments, condos, dorm rooms, and smaller homes, with practical options for adults 55+, families with babies and littles, and pets.</p>' +
      '<div class="cta-row"><a class="btn-red" href="#firstbin">Start My Emergency Plan <span aria-hidden="true">›</span></a></div>' +
      '</div></div></section>' +
      '<div class="page home-page">' +
      '<h2 class="section-title lined"><span>Choose Your Household</span></h2>' +
      '<nav aria-label="Choose your household">' + householdTiles() + "</nav>" +
      '<section class="card welcome-steps" aria-labelledby="welcomeSteps">' +
      '<h2 id="welcomeSteps">How It Works</h2><ul class="plain">' +
      '<li><strong>Start with what you already own.</strong> Check your pantry and linen closet first, then add what people and pets need a few dollars at a time.</li>' +
      '<li><strong>Plan for small spaces.</strong> Set aside no-cook meals and battery LED lights for outages. In winter, warm the body, not the whole unit, with dry layers and blankets.</li>' +
      '<li><strong>Keep a paper contact list.</strong> Write down or print family and emergency contacts, 2-1-1, medical notes, and pet records so you can find them when your phone is off.</li>' +
      '</ul><p><strong>Maintaining dignity. Preserving independence. Building confidence.</strong></p></section>' +
      '<h2 class="section-title lined"><span>Popular Resources</span></h2>' +
      resourceTiles() +
      "</div>"
    );
  }

  function hubLinks(title, items) {
    return '<div class="card hub"><h3>' + escapeHtml(title) + '</h3><ul class="xref">' + items.filter(function (it) { return !hiddenRoutes.has(it[0]); }).map(function (it) {
      return '<li><a href="#' + escapeHtml(it[0]) + '">' + escapeHtml(it[1]) + (it[2] ? '<small>' + escapeHtml(it[2]) + "</small>" : "") + ' <span aria-hidden="true">›</span></a></li>';
    }).join("") + "</ul></div>";
  }

  // Be Prepared: the five free steps and every planning category (the former home cards live here).
  function renderPrepared() {
    const shown = ["firstbin", "checklist", "sos15", "athomecare", "families", "sos12", "sos13", "sos14", "apartments", "students", "seniors", "about"];
    const cards = (window.SOS_HOME_CARDS || []).filter(function (c) { return shown.indexOf(c.href) === -1; })
      .map(function (c) { return [c.href, c.title, c.text]; });
    return (
      '<div class="page hub-page">' + householdTiles() + "</div>" +
      checklistCard(window.SOS_FIRST_FIVE, "Five free steps") +
      hubLinks("Start here", [["firstbin", "First Response Bin", "Your first five minutes"], ["checklist", "Overall Checklist", "Short lists from every guide"], ["sos15", "Budget Kits ($25 to $200)", "Start with what you already own"]]) +
      hubLinks("More households and situations", [["athomecare", "At-Home Care", "Supporting someone at home"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]]) +
      hubLinks("Planning tools, saved on this device", [["checklist", "My checklists"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"]]) +
      hubLinks("Guides by topic", cards)
    );
  }

  function renderResources(section) {
    return '<div class="card">' + renderBlocks(section.blocks) + "</div>" +
      section.linkGroups.map(function (group) { return hubLinks(group[0], group[1]); }).join("") +
      printableCard(section);
  }

  function renderGuides() {
    const mods = SECTIONS.filter(function (s) { return s.menu === "Modules"; });
    return (
      '<div class="detail-header"><h2>Emergency Guides</h2><p>Read Safety First before buying or using fuel-burning equipment.</p></div>' +
      '<div class="card"><div class="guide-list">' + mods.map(function (s) {
        return '<button type="button" data-s="' + escapeHtml(s.id) + '"><strong>' + escapeHtml(s.nav) + "</strong>" + escapeHtml((/^Simple Prepping\./.test(s.lede || "") ? s.purpose : s.lede) || s.purpose || "") + "</button>";
      }).join("") + "</div></div>"
    );
  }

  function renderChecklistPage(section) {
    const introduction = section.blocks[0];
    return '<div class="card">' + renderBlocks([introduction]) + "</div>" +
      printableCard(section) + '<div class="card">' + renderBlocks(section.blocks.slice(1)) + "</div>";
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
    return (
      '<div class="card"><h3>What is saved on this device now</h3>' +
      '<ul class="plain"><li>' + contacts.length + " contact" + (contacts.length === 1 ? "" : "s") + "</li><li>" +
      (medCount ? "Medical form: " + medCount + " field" + (medCount === 1 ? "" : "s") + " filled in" : "Medical form: empty") + "</li><li>" +
      inventory.length + " inventory note" + (inventory.length === 1 ? "" : "s") + "</li><li>" +
      tickCount + " checklist tick" + (tickCount === 1 ? "" : "s") + "</li></ul></div>" +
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

  // Raw stored text for a key, or undefined. Used so that keys this version no longer edits
  // (sos_own from the earlier "I have this" buttons, sos_water from the earlier calculator) travel
  // in the backup unchanged instead of being lost.
  function rawGet(k) {
    try { const v = memoryMode ? memory[k] : localStorage.getItem(k); return v === null || v === undefined ? undefined : v; } catch (e) { return undefined; }
  }

  function backupEntries() {
    const out = { sos_check: JSON.stringify(checks), sos_c: JSON.stringify(contacts), sos_inv: JSON.stringify(inventory), sos_med: JSON.stringify(medical) };
    ["sos_own", "sos_water", "sos_large", "sos_textsize", "sos_contrast"].forEach(function (k) {
      const v = rawGet(k);
      if (v !== undefined) out[k] = v;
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
        const next = { sos_check: get("sos_check", {}), sos_c: c, sos_inv: inv, sos_med: med };
        // Keys this version no longer edits are restored exactly as the file holds them.
        if (e.sos_own) next.sos_own = get("sos_own", {});
        if (e.sos_water) next.sos_water = get("sos_water", {});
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
        checks = next.sos_check; contacts = c; inventory = inv; medical = med;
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
    if (section.kind === "checklist" || section.kind === "help") return body + renderChecklistPage(section);
    if (section.kind === "prepared") return body + renderPrepared();
    if (section.kind === "resources") return body + renderResources(section);
    if (section.kind === "about" || section.id === "why") {
      const nextSteps = section.blocks.slice(-2);
      return body + '<div class="card">' + renderBlocks(section.blocks.slice(0, -2)) + "</div>" +
        printableCard(section) + '<div class="card">' + renderBlocks(nextSteps) + "</div>";
    }
    if (section.kind === "contacts") return body + renderContacts();
    if (section.kind === "medical") return body + renderMedical();
    if (section.kind === "inventory") return body + renderInventory();
    if (section.kind === "backup") return body + renderBackup();
    const label = section.id === "sos14" ? "14-item go-bag checklist" : "Start here";
    const blocks = section.blocks || [];
    const simplifiedGuide = (section.menu === "Modules" || section.menu === "Who it's for" ||
      ["firstbin", "sos15", "students", "skills"].includes(section.id)) &&
      !["sos02", "sos04", "sos05", "sos17"].includes(section.id);
    const liftWarnings = simplifiedGuide || ["sos04", "sos05", "sos17"].includes(section.id);
    const alerts = liftWarnings ? blocks.filter(function (block) { return block.type === "warn"; }) : [];
    if (alerts.length) body += renderBlocks(alerts);
    if (section.lead) body += '<div class="card">' + renderBlocks(section.lead) + "</div>";
    if (section.warmingCenterHelp) {
      body += '<div class="card"><p>Need a warm place to go? Call 2-1-1 for help finding a local warming center or shelter.</p>' +
        '<div class="links"><a href="tel:211">Call 2-1-1</a>' +
        '<a href="https://www.211.org/about-us/your-local-211" target="_blank" rel="noopener noreferrer">Find local text and online options</a></div></div>';
    }

    const checklist = section.printable ? printableCard(section) : checklistCard(section.checklist, label, section.checklistFooter);
    const foldChecklist = section.foldChecklist || simplifiedGuide;
    if (!foldChecklist) body += checklist;

    const guidance = liftWarnings ? blocks.filter(function (block) { return block.type !== "warn"; }) : blocks;
    if (guidance.length) {
      const details = renderBlocks(guidance);
      body += simplifiedGuide
        ? '<details class="group card"><summary>Learn how</summary><div class="group-body">' + details + '</div></details>'
        : '<div class="card">' + details + "</div>";
    }
    if (foldChecklist && checklist) {
      const checklistLabel = section.id === "sos05" ? "Warmth checklist" : "Open checklist";
      body += '<details class="group"><summary>' + checklistLabel + '</summary>' + checklist + "</details>";
    }
    return body;
  }

  // Revision 8: five main destinations, in this order, on the desktop bar and the phone bottom bar.
  const TOPS = [
    { id: "home", label: "Home", icon: '<path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>' },
    { id: "prepared", label: "Be Prepared", icon: '<rect x="4" y="3" width="16" height="18" rx="2" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 9l2 2 4-4M8 16h8" fill="none" stroke="currentColor" stroke-width="2"/>' },
    { id: "guides", label: "Emergency Guides", short: "Guides", icon: '<path d="M4 5c3-1 5-1 8 1 3-2 5-2 8-1v14c-3-1-5-1-8 1-3-2-5-2-8-1z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 6v14" stroke="currentColor" stroke-width="2"/>' },
    { id: "resources", label: "Resources", icon: '<path d="M9 6h11M9 12h11M9 18h11" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="4.5" cy="6" r="1.6" fill="currentColor"/><circle cx="4.5" cy="12" r="1.6" fill="currentColor"/><circle cx="4.5" cy="18" r="1.6" fill="currentColor"/>' },
    { id: "about", label: "About Us", icon: '<circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 11v6M12 7.5v.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>' }
  ];
  // Which main destination each page belongs to, for highlighting.
  function topFor(id) {
    if (TOPS.some(function (t) { return t.id === id; })) return id;
    if (["why", "skills"].indexOf(id) !== -1) return "about";
    if (["help", "pantry", "sos16"].indexOf(id) !== -1) return "resources";
    const s = SECTIONS.filter(function (x) { return x.id === id; })[0];
    if (!s) return "";
    if (s.menu === "Modules") return "guides";
    return "prepared";
  }

  // The full menu (menu button): every page that the earlier drop-down menus offered, plus the new ones.
  const MENU_GROUPS = [
    { label: "Be Prepared", items: [["prepared", "Be Prepared"], ["firstbin", "First Response Bin"], ["checklist", "Overall Checklist"], ["sos15", "Budget Kits ($25 to $200)"]] },
    { label: "Who it's for", items: [["apartments", "Apartments & Condos"], ["students", "Dorms"], ["seniors", "Living Independently 55+"], ["athomecare", "At-Home Care"], ["babies", "Babies & Littles"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]] },
    { label: "Planning tools, saved on this device", items: [["checklist", "My checklists"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"], ["backup", "Back up or move my information"]] },
    { label: "Resources", items: [["resources", "All resources"], ["help", "Emergency Help & Resources"], ["pantry", "Emergency Pantry"], ["sos16", "Specialty kits"]] },
    { label: "Emergency Guides", items: [["guides", "All emergency guides"]] },
    { label: "Guides", menu: "Modules" },
    { label: "About", items: [["about", "Our story"], ["why", "Why preparedness matters"], ["skills", "Practical skills"]] }
  ];

  function menuItems(group) {
    if (group.menu) {
      return SECTIONS.filter(function (s) { return s.menu === group.menu && s.nav; }).map(function (s) { return [s.id, s.nav]; });
    }
    return group.items.filter(function (item) { return !hiddenRoutes.has(item[0]); });
  }

  function renderNav() {
    const nav = document.getElementById("nav");
    nav.innerHTML = TOPS.map(function (t) {
      return '<li><button type="button" class="top" data-s="' + t.id + '" data-top="' + t.id + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + t.icon + "</svg>" +
        (t.short ? '<span class="lbl-long">' + escapeHtml(t.label) + '</span><span class="lbl-short">' + escapeHtml(t.short) + "</span>" : "<span>" + escapeHtml(t.label) + "</span>") + "</button></li>";
    }).join("");
    const menu = document.getElementById("menuList");
    if (menu) {
      menu.innerHTML = MENU_GROUPS.map(function (g) {
        return '<div class="menu-group"><div class="dd-label">' + escapeHtml(g.label) + "</div>" + menuItems(g).map(function (it) {
          const safety = it[0] === "sos17" ? ' class="nav-safety"' : "";
          return "<button type=\"button\"" + safety + ' data-s="' + escapeHtml(it[0]) + '">' + escapeHtml(it[1]) + "</button>";
        }).join("") + "</div>";
      }).join("");
    }
  }

  function closeAll() {
    const panel = document.getElementById("menuPanel");
    if (panel) panel.hidden = true;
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
    markScrollRegions();
    return level;
  }

  // A table that is wider than the screen scrolls sideways. Keyboard users can only scroll it if it can take
  // focus, so such a table becomes a named, focusable region; a table that fits stays out of the tab order.
  function markScrollRegions() {
    document.querySelectorAll("#app .table-wrap").forEach(function (wrap) {
      const folded = wrap.closest("details:not([open])"); // hidden until opened; re-checked on toggle
      if (!folded && wrap.scrollWidth > wrap.clientWidth + 1) {
        if (!wrap.hasAttribute("tabindex")) {
          let heading = wrap.previousElementSibling;
          while (heading && !/^H[2-4]$/.test(heading.tagName)) heading = heading.previousElementSibling;
          const name = (heading ? heading.textContent : (document.querySelector("#app h2") || {}).textContent || "").trim();
          wrap.setAttribute("tabindex", "0");
          wrap.setAttribute("role", "region");
          wrap.setAttribute("aria-label", (name ? name + ", " : "") + "table, scrolls sideways");
        }
      } else if (wrap.hasAttribute("tabindex")) {
        wrap.removeAttribute("tabindex");
        wrap.removeAttribute("role");
        wrap.removeAttribute("aria-label");
      }
    });
  }

  function setContrast(on) {
    document.documentElement.classList.toggle("contrast", !!on);
    document.querySelectorAll("#contrastBtn, .contrast-toggle").forEach(function (b) { b.setAttribute("aria-pressed", String(!!on)); });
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

  function show(id, productTarget, fromLocation) {
    if (hiddenRoutes.has(id)) {
      id = "home";
      productTarget = null;
      fromLocation = true;
    } else {
      const alias = SECTIONS.find(function (section) { return section.routeAliases?.includes(id); });
      if (alias) id = alias.id;
    }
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
    // A product can appear in more than one list on a page. Keep its id on the first card only,
    // so ids stay unique and search results still jump to the first one.
    const seenCards = {};
    app.querySelectorAll('article.product-card[id^="product-"]').forEach(function (card) {
      if (seenCards[card.id]) card.removeAttribute("id"); else seenCards[card.id] = true;
    });
    markScrollRegions();
    const top = topFor(section.id);
    document.querySelectorAll("#nav .top").forEach(function (btn) {
      const on = btn.getAttribute("data-top") === top;
      btn.classList.toggle("active", on);
      if (on) btn.setAttribute("aria-current", "page"); else btn.removeAttribute("aria-current");
    });
    document.querySelectorAll("#menuList button[data-s]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-s") === section.id);
    });
    closeAll();
    const search = document.getElementById("searchPanel");
    if (search && search.classList.contains("open")) {
      search.classList.remove("open");
      document.getElementById("searchBtn").setAttribute("aria-expanded", "false");
    }
    const heading = app.querySelector("h2");
    if (heading) heading.setAttribute("tabindex", "-1");
    document.title = section.id === "home"
      ? "SOS Emergency Solutions · Realistic Emergency Preparedness"
      : section.title + " · SOS Emergency Solutions";
    if (location.hash !== "#" + section.id) {
      if (fromLocation) {
        history.replaceState(history.state, "", "#" + section.id);
      } else {
        history.pushState({ sosDepth: (history.state?.sosDepth || 0) + 1 }, "", "#" + section.id);
      }
    }
    document.querySelector(".page-navigation").hidden = section.id === "home";
    window.scrollTo(0, 0);
    if (productTarget) {
      const card = document.getElementById("product-" + productTarget);
      if (card) {
        for (let group = card.closest("details"); group; group = group.parentElement.closest("details")) {
          group.open = true;
        }
        card.scrollIntoView({ block: "start" });
      }
    } else if (section.id !== "home" && heading && document.activeElement && document.activeElement !== document.body) {
      heading.focus({ preventScroll: true });
    }
  }

  function bind() {
    document.getElementById("nav").addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-s]");
      if (btn) show(btn.getAttribute("data-s"));
    });
    document.getElementById("menuList").addEventListener("click", function (event) {
      const btn = event.target.closest("button[data-s]");
      if (btn) show(btn.getAttribute("data-s"));
    });
    document.addEventListener("click", function (event) {
      const panel = document.getElementById("menuPanel");
      if (!panel.hidden && !event.target.closest("#menuPanel") && !event.target.closest("#menuBtn")) closeAll();
      const link = event.target.closest('a[href^="#"]');
      if (!link || event.defaultPrevented || event.button !== 0 ||
          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const route = link.hash.slice(1);
      if (route !== "guides" && !SECTIONS.some(function (s) { return s.id === route; })) return;
      event.preventDefault();
      show(route);
    });
    document.getElementById("pageBack").addEventListener("click", function () {
      if (history.state?.sosDepth > 0) history.back();
      else {
        show("home", null, true);
        document.querySelector("#app h2")?.focus({ preventScroll: true });
      }
    });
    document.getElementById("pageTop").addEventListener("click", function () {
      document.querySelector("#app h2")?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        const panel = document.getElementById("menuPanel");
        if (!panel.hidden) { closeAll(); document.getElementById("menuBtn").focus(); }
        const sp = document.getElementById("searchPanel");
        if (sp.classList.contains("open")) { sp.classList.remove("open"); document.getElementById("searchBtn").setAttribute("aria-expanded", "false"); document.getElementById("searchBtn").focus(); }
      }
    });
    document.getElementById("menuBtn").addEventListener("click", function () {
      const panel = document.getElementById("menuPanel");
      const open = panel.hidden;
      panel.hidden = !open;
      this.setAttribute("aria-expanded", open ? "true" : "false");
      if (open) { const first = panel.querySelector("button"); if (first) first.focus(); }
    });
    document.querySelectorAll(".size-btn").forEach(function (b) {
      b.addEventListener("click", function () {
        const level = setTextSize(b.getAttribute("data-size"));
        safeSet("sos_textsize", level);
        safeSet("sos_large", level >= 1);
      });
    });
    document.querySelectorAll("#contrastBtn, .contrast-toggle").forEach(function (b) {
      b.addEventListener("click", function () {
        const on = this.getAttribute("aria-pressed") !== "true";
        setContrast(on);
        safeSet("sos_contrast", on);
      });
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
      if (t.matches("[data-check]")) {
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
        // "Print this checklist" prints only the checklist card; every other print button prints the page.
        const only = t.getAttribute("data-print") === "checklist";
        document.documentElement.classList.toggle("print-only", only);
        window.print();
        if (only) setTimeout(function () { document.documentElement.classList.remove("print-only"); }, 0);
      } else if (t.closest && t.closest(".guide-list button[data-s]")) {
        show(t.closest("button[data-s]").getAttribute("data-s"));
      }
    });
    window.addEventListener("beforeprint", function () {
      document.querySelectorAll("#app details").forEach(function (d) { d.open = true; });
    });
    let regionFrame = 0;
    const remark = function () { cancelAnimationFrame(regionFrame); regionFrame = requestAnimationFrame(markScrollRegions); };
    window.addEventListener("resize", remark);
    document.addEventListener("toggle", remark, true); // a folded list opened or closed
    window.addEventListener("hashchange", function () {
      const id = location.hash.replace("#", "");
      // Only real pages: the skip link (#app) must not send people to Home.
      if (id && (id === "guides" || hiddenRoutes.has(id) || SECTIONS.some(function (s) { return s.id === id || s.routeAliases?.includes(id); }))) show(id, null, true);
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
    checks = safeGet("sos_check", {}); contacts = safeGet("sos_c", []);
    inventory = safeGet("sos_inv", []); medical = safeGet("sos_med", {});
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
    show(start, null, true);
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
