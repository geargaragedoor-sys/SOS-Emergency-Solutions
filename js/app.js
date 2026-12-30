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
        '<h4>' + escapeHtml(p.name) + '</h4><p class="pc-cost">' + escapeHtml(p.cost) + tier + '</p>' +
        '<p class="pc-why">' + escapeHtml(p.why) + '</p>' +
        '<div class="pc-actions">' + whereHtml + compactDetails + '</div>' + safety + unfinished + '</article>';
    }
    return (
      '<article class="product-card pc-row" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
      icon(p.visual, p.name) +
      '<div class="pc-body">' +
      '<div class="pc-head"><h4>' + escapeHtml(p.name) + '</h4><span class="pc-cost">' + escapeHtml(p.cost) + "</span></div>" +
      (prep ? '<div class="meta">' + prep + "</div>" : "") +
      '<p class="pc-why">' + escapeHtml(p.why) + "</p>" +
      '<div class="pc-where">' + whereHtml + "</div>" +
      safety + unfinished + more +
      "</div></article>"
    );
  }

  // Site-wide simplification: one consolidated Master Preparedness Checklist (js/master-checklist.js, generated by
  // tools/master-checklist.py). Each merged item lists the original ids it replaces. An item and its original ids are
  // one: a tick saved under any of them shows, and a tick sets all of them, so earlier ticks survive this change and a
  // rollback. Product shopping ticks on the pages use the same ids and stay in step.
  const MASTER = window.SOS_MASTER_CHECKLIST || [];
  const MASTER_LISTS = [];
  const MASTER_ITEM = {};
  MASTER.forEach(function (g) {
    g.lists.forEach(function (l) {
      l.items = [];
      l.subs.forEach(function (sub) { sub.items.forEach(function (it) { l.items.push(it); MASTER_ITEM[it.id] = it; }); });
      MASTER_LISTS.push(l);
    });
  });
  const ALL_MASTER_ITEMS = [].concat.apply([], MASTER_LISTS.map(function (l) { return l.items; }));
  function listFor(sectionId) {
    return MASTER_LISTS.find(function (l) { return l.id === sectionId; }) ||
      MASTER_LISTS.find(function (l) { return l.pages.indexOf(sectionId) !== -1; });
  }
  function itemsForCount(id) {
    if (id === "all") return applicableItems();
    const l = MASTER_LISTS.find(function (x) { return x.id === id; });
    return l ? l.items : [];
  }
  function isChecked(id) {
    // A merged item: its own saved state wins once set; before that, a tick on an original item that is the same
    // requirement carries over. Original items that were only part of it ("partial") never mark it done.
    const it = MASTER_ITEM[id];
    if (!it) return !!checks[id];
    if (Object.prototype.hasOwnProperty.call(checks, id)) return !!checks[id];
    return it.from.some(function (a) { return !!checks[a]; });
  }
  function doneCount(items) {
    return (items || []).filter(function (c) { return isChecked(c.id); }).length;
  }
  function progressText(items) {
    return doneCount(items) + " of " + items.length + " done";
  }
  function sectionName(s) {
    return s.nav || s.title;
  }

  // Site-wide simplification (Dec 2026): a product is one row between thin dividers. Icon, name, estimated price,
  // one-line benefit and the store links beside it. Longer notes stay behind Details. Held products keep their
  // safety note visible and get no links.
  function productRow(id) {
    const p = MAP[id];
    if (!p) return '<div class="warning">Missing product record ' + escapeHtml(id) + ".</div>";
    let links;
    // The held-link notice is already in the product's safety note above, so it is not printed a second time.
    if (p.hold) links = '<span class="hold-label">Purchase links withheld for safety.</span>' + (String(p.safety).indexOf(p.whereText) === -1 ? " " + escapeHtml(p.whereText) : "");
    else if (!p.where.length) links = escapeHtml(p.whereText || "Pending verification.");
    else links = p.where.map(function (link) {
      return '<a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' + retailerRel(link.url) + '">' + escapeHtml(link.label.startsWith("Dollar Tree") ? "Dollar Tree" : link.label) + "</a>";
    }).join("");
    const showWarning = p.hold || productWarnings.has(p.id);
    const desc = String(p.what || "").replace(/^[^—]*—\s*/, "");
    // Standing directive: one short sentence on the row; the rest of the description moves into Details.
    const whyParts = String(p.why || "").match(/^(.+?[.!?])\s+(?=[A-Z0-9“"])([\s\S]*)$/);
    const whyShort = whyParts ? whyParts[1] : p.why;
    const whyRest = whyParts ? whyParts[2] : "";
    const extra = !showWarning && p.safety ? "<p>" + escapeHtml(p.safety) + "</p>" : "";
    const note = p.costNote ? "<p>" + escapeHtml(p.costNote) + "</p>" : "";
    const more = desc || note || extra || p.prep || whyRest
      ? '<details class="pc-more"><summary>Details<span class="sr-only"> about ' + escapeHtml(p.name) + "</span></summary>" + (whyRest ? "<p>" + escapeHtml(whyRest) + "</p>" : "") + (desc ? "<p>" + escapeHtml(desc) + "</p>" : "") +
        (p.prep ? "<p>" + escapeHtml(p.prep) + "</p>" : "") + note + extra + "</details>"
      : "";
    const unfinished = /Pending verification/i.test(p.cost) || p.links === "pending" ? '<p class="unfinished">Price or retailer verification pending.</p>' : "";
    // Product photographs: set "photo" on a product (file name in assets/products/, 160 x 160 WebP) and it replaces
    // the drawn icon. Until then the icon shows.
    const picture = p.photo
      ? '<img class="prow-photo" src="assets/products/' + escapeHtml(p.photo) + '" width="160" height="160" alt="Example of ' + escapeHtml(p.name) + '. Not a specific brand or an endorsement." loading="lazy" decoding="async">'
      : icon(p.visual, p.name);
    return '<article class="product-card prow" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
      picture +
      '<div class="prow-main"><h4>' + escapeHtml(p.name) + ' <span class="pc-cost">' + escapeHtml(p.cost) + "</span></h4>" +
      '<p class="pc-why">' + escapeHtml(whyShort) + "</p>" +
      (showWarning && p.safety ? '<div class="safety">' + escapeHtml(p.safety) + "</div>" : "") + unfinished + more + "</div>" +
      '<div class="links prow-links' + (p.hold ? " held" : "") + '">' + links + "</div>" +
      (AFF_ON && !p.hold && p.where.length ? '<p class="aff-note">' + escapeHtml(AFF.disclosure) + "</p>" : "") +
      "</article>";
  }

  // A page becomes topics: a heading, up to three tips, that topic's products, then optional detail.
  // Topics start at a heading, a titled list, a short fold or a second product group. Nothing is removed:
  // anything not shown at first is inside "More about …".
  const wordCount = function (t) { return String(t || "").split(/\s+/).filter(Boolean).length; };
  // Pages without products (reference lists such as Emergency Pantry) keep their tap-to-open sections.
  function topicsOf(blocks) {
    const hasProducts = blocks.some(function (b) { return b.type === "group"; });
    const topics = [];
    let cur = null;
    const start = function (title) { cur = { title: title, blocks: [], groups: [] }; topics.push(cur); };
    blocks.forEach(function (b) {
      if (b.type === "warn" || b.type === "links") return;
      if (b.type === "h") { start(b.text); return; }
      if (b.type === "list" && b.title) { start(b.title); cur.blocks.push({ type: "list", items: b.items }); return; }
      if (b.type === "fold" && hasProducts && !b.intro && !b.preview) { start(b.title); cur.blocks.push({ type: "list", items: b.items }); return; }
      if (b.type === "fold" && !hasProducts) { if (!cur || cur.title || cur.blocks.some(function (x) { return x.type !== "fold"; })) start(""); cur.blocks.push(b); return; }
      if (b.type === "group") { if (!cur || cur.groups.length) start(b.title); cur.groups.push(b); return; }
      if (!cur) start("");
      cur.blocks.push(b);
    });
    return topics;
  }
  // Standing directive: government and trusted references sit in one collapsed Trusted Resources section per page.
  function trustedResources(section, sources) {
    if (!sources.length) return "";
    const t = section.trusted || {};
    return '<details class="trusted card"><summary><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5.5C5.5 4.5 8.5 4.5 12 6.5c3.5-2 6.5-2 9-1v13c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M12 6.5v13" stroke="currentColor" stroke-width="1.8"/></svg>' +
      '<span><span class="trusted-title">' + escapeHtml(t.title || "Trusted Resources") + '</span><span class="trusted-sub">' + escapeHtml(t.sub || "Verified guidance from trusted organizations.") + "</span></span></summary>" +
      '<ul class="sources">' + sources.map(function (l) {
        return '<li><a href="' + escapeHtml(l.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(l.label) + "</a></li>";
      }).join("") + "</ul></details>";
  }
  // Products beside their topic. Most pages already group products by topic. Where a group sits under the wrong
  // heading, the page's "placement" (topic heading -> product ids, chosen by hand) moves each product to its topic.
  // A heading that is not on the page becomes its own topic straight after the group it came from. A product that is
  // not placed stays where it was, so nothing is dropped.
  function placeProducts(topics, section) {
    const fixed = section.placement;
    if (!fixed) return topics;
    const placed = {};
    const moves = Object.keys(fixed).map(function (title) {
      let from = null;
      const ids = fixed[title].filter(function (id) {
        const t = topics.find(function (x) { return x.groups.some(function (g) { return (g.productIds || []).indexOf(id) !== -1; }); });
        if (!t || placed[id]) return false;
        from = from || t;
        placed[id] = true;
        return true;
      });
      return { title: title, ids: ids, from: from };
    }).filter(function (m) { return m.ids.length; });
    topics.forEach(function (t) {
      t.groups = t.groups.map(function (g) {
        return Object.assign({}, g, { productIds: (g.productIds || []).filter(function (id) { return !placed[id]; }) });
      }).filter(function (g) { return g.productIds.length || (g.items || []).length; });
    });
    const after = new Map();
    moves.forEach(function (m) {
      let t = topics.find(function (x) { return x.title === m.title; });
      if (!t) {
        t = { title: m.title, blocks: [], groups: [] };
        const anchor = after.get(m.from) || m.from;
        topics.splice(topics.indexOf(anchor) + 1, 0, t);
        after.set(m.from, t);
      }
      t.groups.push({ type: "group", title: "", productIds: m.ids });
    });
    return topics.filter(function (t) { return t.blocks.length || t.groups.length; });
  }
  function renderTopic(t) {
    const shown = [], detail = [];
    let listShown = false;
    t.blocks.forEach(function (b) {
      if (b.type === "xref") return; // standing directive: no repeated cross-references
      if (b.type === "list" && !listShown) {
        listShown = true;
        shown.push({ type: "list", items: b.items.slice(0, 3) });
        if (b.items.length > 3) detail.push({ type: "list", items: b.items.slice(3) });
        return;
      }
      if (b.type === "p" && !shown.length && wordCount(b.text) <= 45) { shown.push(b); return; }
      // A fold is already "open on demand": show it as is, never inside another expandable section.
      if (b.type === "tip" || b.type === "productLink" || b.type === "fold") { shown.push(b); return; }
      detail.push(b);
    });
    if (!shown.length && detail.length && detail[0].type === "p") shown.push(detail.shift());
    // Up to three supplies show in each group. Further tips, the other supplies and the full notes share one
    // expandable section, so shopping stays optional.
    const rest = [], notes = [];
    const productHtml = t.groups.map(function (g) {
      const ids = g.productIds || [];
      ids.slice(0, 3).forEach(function (id) { if (MAP[id]) notes.push(supplyNotes(MAP[id], safetyVisible(MAP[id]))); });
      if (ids.length > 3) rest.push((g.title && g.title !== t.title ? '<h4 class="pgroup">' + escapeHtml(g.title) + "</h4>" : "") + ids.slice(3).map(productRow).join(""));
      return (g.title && (t.groups.length > 1 || g.title !== t.title) ? '<h4 class="pgroup">' + escapeHtml(g.title) + "</h4>" : "") +
        (g.lead ? '<p class="pgroup-lead">' + escapeHtml(g.lead) + "</p>" : "") + (g.items || []).map(checkItem).join("") +
        ids.slice(0, 3).map(guideRow).join("");
    }).join("");
    const label = t.title ? "More about " + t.title.replace(/[:.]$/, "").toLowerCase() : "More detail";
    const more = renderBlocks(detail) + (rest.length ? '<div class="prows">' + rest.join("") + "</div>" : "") +
      (notes.length ? '<details class="pilot-sub"><summary><span class="sub-title">Supply details</span></summary>' + notes.join("") + "</details>" : "");
    if (!shown.length && !productHtml && !more) return ""; // a heading with nothing under it
    return '<section class="topic pilot-topic">' + (t.title ? '<h3 class="topic-title">' + escapeHtml(t.title) + "</h3>" : "") +
      renderBlocks(shown) + productHtml +
      (more ? '<details class="topic-more"><summary>' + escapeHtml(label) + '</summary><div class="topic-more-body">' + more + "</div></details>" : "") + "</section>";
  }

  function checkItem(item) {
    const on = isChecked(item.id);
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
        // Final navigation revision: a short fold (three points or fewer) is a tip, so it is shown directly.
        // Longer reference lists stay one tap away.
        if (!hasPreview && block.items.length <= 3) return renderBlocks([{ type: "list", title: block.title, items: block.items }]);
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
        // Final navigation revision: compact tap-to-call lines instead of large number boxes.
        return callLines(block.items || DIAL);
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
        // Final navigation revision: recommended supplies are shown directly, with a plain heading.
        // No folded box and no nested "Product options" box. Product cards keep their own Details link.
        const products = (block.productIds || []).map(function (id) { return productCard(id, block.compact); }).join("");
        const items = (block.items || []).map(checkItem).join("");
        const lead = block.lead ? "<p>" + escapeHtml(block.lead) + "</p>" : "";
        return (
          '<section class="supply-group">' +
          '<h3 class="block-title">' + escapeHtml(block.title) + "</h3>" +
          lead + items + products +
          "</section>"
        );
      }
      return "";
    }).join("");
  }

  // One short introduction: the site tagline is not repeated at the start of every page.
  function shortLede(section) {
    return String(section.lede || "").replace(/^Simple Prepping\. Own Pace\. Safer Home\.\s*/, "").trim();
  }
  function sectionHead(section) {
    return (
      '<div class="detail-header"><h2>' + escapeHtml(section.title) + "</h2>" +
      (shortLede(section) ? "<p>" + escapeHtml(shortLede(section)) + "</p>" : "") +
      "</div>"
    );
  }

  // One line on each page: its part of the Master Preparedness Checklist, and how much of it is ticked on this device.
  function checklistLink(section) {
    const l = listFor(section.id);
    if (!l) return "";
    const name = l.id.indexOf("core-") === 0 ? "Household essentials: " + l.title.toLowerCase() : l.title + " checklist";
    return '<p class="cl-link"><a href="#checklist" data-cl="' + escapeHtml(l.id) + '">' +
      '<span class="cl-link-text"><span>' + escapeHtml(name) + "</span>" +
      '<small><span class="cl-count" data-cl-count="' + escapeHtml(l.id) + '">' + progressText(l.items) + "</span> · on the Master Preparedness Checklist</small></span>" +
      '<span class="cl-go" aria-hidden="true">›</span></a></p>';
  }

  // One list on the master checklist, with write-in lines for the paper copy where the original page had them.
  function masterSection(l) {
    const blanksFrom = l.blanksFrom && SECTIONS.find(function (s) { return s.id === l.blanksFrom; });
    const blanks = blanksFrom && blanksFrom.printable && blanksFrom.printable.blanks;
    const guide = l.pages.find(function (id) { return !hiddenRoutes.has(id) && SECTIONS.some(function (s) { return s.id === id; }); });
    const guideName = guide && l.id.indexOf("core-") !== 0 ? sectionName(SECTIONS.find(function (s) { return s.id === guide; })) : "";
    const inner = l.subs.map(function (sub) {
      return (sub.title ? '<h4 class="print-group">' + escapeHtml(sub.title) + "</h4>" : "") + sub.items.map(checkItem).join("");
    }).join("") + (blanks ? renderBlocks([Object.assign({ type: "blanks" }, blanks)]) : "");
    return '<details class="group cl-sec" id="cl-' + escapeHtml(l.id) + '"><summary><span class="cl-name">' + escapeHtml(l.title) + "</span>" +
      '<span class="cl-count" data-cl-count="' + escapeHtml(l.id) + '">' + progressText(l.items) + "</span></summary>" +
      '<div class="group-body">' + inner +
      '<p class="cl-actions">' + (guideName ? '<a href="#' + escapeHtml(guide) + '">Open ' + escapeHtml(guideName) + ' <span aria-hidden="true">›</span></a> ' : "") +
      '<button type="button" class="secondary print-btn" data-print="checklist">Print this list</button></p></div></details>';
  }

  // Household and needs filters. Nothing selected shows every list. Selecting shows the household essentials
  // plus the chosen lists, and progress counts only those items. The choice is saved on this device.
  let clFilter = safeGet("sos_cl_filter", []);
  if (!Array.isArray(clFilter)) clFilter = [];
  function visibleLists() {
    const chosen = clFilter.filter(function (id) { return MASTER_LISTS.some(function (l) { return l.id === id; }); });
    if (!chosen.length) return MASTER_LISTS;
    return MASTER_LISTS.filter(function (l) { return l.id.indexOf("core-") === 0 || chosen.indexOf(l.id) !== -1; });
  }
  function applicableItems() {
    return [].concat.apply([], visibleLists().map(function (l) { return l.items; }));
  }
  function filterChips(g, label) {
    return '<div class="cl-chips" role="group" aria-label="' + escapeHtml(label) + '">' + (label === "Your household" ? '<span class="cl-chips-label">' + escapeHtml(label) + "</span>" : "") +
      g.lists.map(function (l) {
        return '<button type="button" class="chip" data-clf="' + escapeHtml(l.id) + '" aria-pressed="' + (clFilter.indexOf(l.id) !== -1) + '">' + escapeHtml(l.title) + "</button>";
      }).join("") + "</div>";
  }
  function applyFilter() {
    const shown = visibleLists().map(function (l) { return l.id; });
    document.querySelectorAll("#app .cl-sec").forEach(function (el) { el.hidden = shown.indexOf(el.id.slice(3)) === -1; });
    document.querySelectorAll("#app .cl-group-title").forEach(function (h) {
      const lists = [];
      for (let n = h.nextElementSibling; n && n.classList.contains("cl-sec"); n = n.nextElementSibling) lists.push(n);
      h.hidden = lists.every(function (x) { return x.hidden; });
    });
    document.querySelectorAll("#app [data-clf]").forEach(function (b) { b.setAttribute("aria-pressed", String(clFilter.indexOf(b.getAttribute("data-clf")) !== -1)); });
    const all = document.querySelector("#app [data-clf-all]");
    if (all) all.hidden = !clFilter.length;
    updateCounts();
  }
  function renderMaster(section) {
    return '<div class="card">' +
      '<p>Pick your household and needs to see only the lists that apply.</p>' +
      (MASTER[1] ? filterChips(MASTER[1], "Your household") : "") +
      (MASTER[2] ? '<details class="cl-needs"' + (MASTER[2].lists.some(function (l) { return clFilter.indexOf(l.id) !== -1; }) ? " open" : "") + '><summary>Filter by need</summary>' + filterChips(MASTER[2], "Your needs") + "</details>" : "") +
      '<p class="cl-total"><strong data-cl-count="all">' + progressText(applicableItems()) + '</strong> <span class="muted">of the items that apply. Saved on this device only.</span> ' +
      '<button type="button" class="link-btn" data-clf-all' + (clFilter.length ? "" : " hidden") + ">Show all lists</button></p>" +
      callLines([["911", "Emergency assistance"], ["211", "Warming centers & community assistance"], ["711", "Telephone relay services for people with hearing or speech disabilities"]]) +
      "</div>" +
      '<div class="cl-all">' + MASTER.map(function (g, i) {
        return '<h3 class="cl-group-title">' + escapeHtml(g.title) + "</h3>" + g.lists.map(function (l) {
          const html = masterSection(l);
          return i === 0 ? html.replace("<details ", "<details open ") : html;
        }).join("");
      }).join("") + "</div>" +
      '<div class="card"><button type="button" class="secondary print-btn">Print the full checklist</button></div>';
  }

  // Compact, tap-to-call lines. They replace the large number boxes.
  function callLines(items, more) {
    return '<ul class="call-lines">' + items.map(function (d) {
      return '<li><a href="' + escapeHtml(d[2] || "tel:" + d[0]) + '"><strong>' + escapeHtml(d[0]) + '</strong> <span class="call-what">— ' + escapeHtml(d[1]) + "</span></a>" +
        (d[3] ? ' <a class="call-sms" href="' + escapeHtml(d[3]) + '">Text ' + escapeHtml(d[0]) + "</a>" : "") + "</li>";
    }).join("") + (more || "") + "</ul>";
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
    { href: "homeowners", img: "cat-homeowners", w: 480, h: 320, alt: "Cream two-story house with navy shutters, a lit front porch, shrubs and a green lawn", label: "Homeowners" },
    { href: "babies", img: "cat-babies", w: 480, h: 320, alt: "A laughing baby and an older brother sharing a teddy bear on a soft rug while snow falls outside the window", label: "Babies & Kids" }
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
      if (!c.img) return '<li><a class="hh-card hh-text" href="#' + c.href + '"><span class="hh-label">' + escapeHtml(c.label) + '</span><span class="hh-go" aria-hidden="true">›</span></a></li>';
      return '<li><a class="hh-card" href="#' + c.href + '">' +
        '<img src="assets/photos/' + c.img + '-480.webp" srcset="assets/photos/' + c.img + "-480.webp 480w, assets/photos/" + c.img + '-960.webp 960w" sizes="(min-width: 1101px) 20vw, (min-width: 561px) 33vw, 45vw" alt="' + escapeHtml(c.alt) + '" width="' + c.w + '" height="' + c.h + '" loading="lazy" decoding="async">' +
        '<span class="hh-label">' + escapeHtml(c.label) + '</span><span class="hh-go" aria-hidden="true">›</span></a></li>';
    }).join("") + "</ul>";
  }


  function renderHome() {
    return (
      '<section class="hero2" aria-labelledby="heroTitle">' +
      '<img class="hero-photo" src="assets/pat-home.webp" alt="SOS Emergency Solutions banner: emergency supplies on a table, including water, lantern, radio, first aid kit, blankets and flashlight." width="2032" height="774" fetchpriority="high" decoding="async">' +
      '<div class="hero2-inner"><div class="hero2-text">' +
      '<h2 id="heroTitle">Realistic Emergency Preparedness</h2>' +
      '<p class="brand-lines"><strong>Simple Prepping. Own Pace. Safer Home.</strong> Be Prepared. Not Scared.</p>' +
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
      "</div>"
    );
  }

  function hubLinks(title, items) {
    return '<div class="card hub"><h3>' + escapeHtml(title) + '</h3><ul class="xref">' + items.filter(function (it) { return !hiddenRoutes.has(it[0]); }).map(function (it) {
      return '<li><a href="#' + escapeHtml(it[0]) + '">' + escapeHtml(it[1]) + (it[2] ? '<small>' + escapeHtml(it[2]) + "</small>" : "") + ' <span aria-hidden="true">›</span></a></li>';
    }).join("") + "</ul></div>";
  }

  // Be Prepared: the five free steps and every planning category (the former home cards live here).
  // Site-wide simplification: each main destination has one job.
  //   Be Prepared: households, supply categories, kits.  Emergency Guides: situation guides and the master checklist.
  //   Resources: help directories, printable forms, official outside sources.  About: the company.
  // Page addresses do not change; only where a page is listed does.
  const SUPPLY_TOPICS = [["sos01", "Lighting & Power"], ["sos02", "Water"], ["sos03", "Food"], ["sos04", "Cooking"], ["sos05", "Warmth"],
    ["sos06", "Weatherproofing"], ["sos08", "Sanitation"], ["sos10", "Medical & First Aid"], ["sos11", "Communication"]];
  const GUIDE_LIST = [
    ["sos17", "Safety First", "Read first: fire, carbon monoxide and outage safety."],
    ["sos07", "Severe Weather", "Alerts and what to do before, during and after."],
    ["winter-ice", "Winter & Ice", "Cold weather and icy roads."],
    ["extreme-heat", "Extreme Heat", "Staying cool in summer outages."],
    ["microclimate", "Heating One Room", "Planning basics for cold-weather outages."],
    ["skills", "Practical Skills", "Step-by-step help for common outage tasks."],
    ["checklist", "Master Preparedness Checklist", "Every checklist in one place, saved on this device."]
  ];
  const RESOURCE_LIST = [
    ["help", "Emergency Help & Resources", "911, 211, 988, Poison Help and official directories."],
    ["pantry", "Emergency Pantry", "No-cook staples you may already have."]
  ];
  const PRINT_TOOLS = [["contacts", "Emergency contacts", "Save on this device, then print."], ["medical", "Medical information form", "Save on this device, then print."], ["inventory", "My inventory", "Track what you have."]];
  function linkGrid(title, items) {
    return '<div class="card hub"><h3>' + escapeHtml(title) + '</h3><ul class="link-grid">' + items.filter(function (it) { return !hiddenRoutes.has(it[0]); }).map(function (it) {
      return '<li><a href="#' + escapeHtml(it[0]) + '">' + escapeHtml(it[1]) + ' <span aria-hidden="true">›</span></a></li>';
    }).join("") + "</ul></div>";
  }
  // Original line drawings, one per category. They stand in for pictures and never depict a particular product.
  const CATALOG_ART = {
    "power-charging": '<rect x="10" y="18" width="40" height="28" rx="4"/><path d="M50 27h4v10h-4M20 14v4M40 14v4"/><path class="art-red" d="M32 23l-7 10h9l-5 9"/>',
    "lighting-communication": '<path d="M22 22h20v28H22zM18 50h28v5H18zM24 22l3-7h10l3 7M26 15a6 6 0 0 1 12 0"/><path class="art-red" d="M32 28v12M27 34h10"/><path d="M10 28l5 2M10 42l5-2M54 28l-5 2M54 42l-5-2"/>',
    "emergency-heating": '<rect x="12" y="14" width="40" height="34" rx="4"/><path d="M18 48v6M46 48v6M18 22h28"/><path class="art-red" d="M32 43c-6 0-8-4-7-8 1-3 5-4 6-9 5 4 8 7 8 11 0 4-3 6-7 6z"/>',
    "warmth-shelter": '<path d="M6 50L32 14l26 36zM32 14v-4"/><path class="art-red" d="M32 30l-9 20h18z"/>',
    "warmth-clothing": '<path d="M18 34a14 16 0 0 1 28 0"/><rect x="13" y="34" width="38" height="12" rx="4"/><circle class="art-red" cx="32" cy="14" r="4"/><path d="M22 34v12M32 34v12M42 34v12"/>',
    "weatherproofing-home": '<path d="M8 30L32 11l24 19M14 26v27h36V26"/><rect class="art-red" x="24" y="31" width="16" height="14"/><path d="M32 31v14M24 38h16"/>',
    "water-storage": '<path d="M20 20h24l4 8v26H16V28zM26 20v-7h12v7"/><path class="art-red" d="M32 30c5 6 7 9 7 12a7 7 0 0 1-14 0c0-3 2-6 7-12z"/>',
    "emergency-cooking": '<path d="M14 28h36v14a8 8 0 0 1-8 8H22a8 8 0 0 1-8-8zM8 32h6M50 32h6M12 28h40"/><path class="art-red" d="M24 21c-3-4 3-5 0-9M32 21c-3-4 3-5 0-9M40 21c-3-4 3-5 0-9"/>',
    "emergency-food-hydration": '<ellipse cx="25" cy="18" rx="13" ry="4"/><path d="M12 18v30c0 2 6 4 13 4s13-2 13-4V18"/><path class="art-red" d="M12 28c0 2 6 4 13 4s13-2 13-4M12 40c0 2 6 4 13 4s13-2 13-4"/><path d="M44 30h10l-2 22h-6z"/>',
    "food-temperature-storage": '<rect x="9" y="26" width="46" height="26" rx="3"/><path d="M7 18h50v8H7zM22 18v-6h20v6"/><path class="art-red" d="M32 31v16M25 35l14 8M39 35l-14 8"/>',
    "sanitation-hygiene": '<path d="M20 28h24v26H20zM26 28v-7h12v7M32 21v-8h10"/><path class="art-red" d="M32 35v12M26 41h12"/><path d="M50 15v1M53 20v1"/>',
    "mobility-winter-safety": '<path d="M18 10h14v26l18 6v10H14V36z"/><path class="art-red" d="M18 52v5M26 52v5M34 52v5M42 52v5"/><path d="M24 20h8M24 27h8"/>',
    "first-aid-home-safety": '<rect x="9" y="20" width="46" height="32" rx="4"/><path d="M24 20v-7h16v7"/><path class="art-red" d="M32 28v16M24 36h16"/>',
    "emergency-tools-repairs": '<path d="M42 11a11 11 0 0 0-13 14L11 43a5 5 0 0 0 8 8l18-18a11 11 0 0 0 14-13l-7 6-7-1-1-7z"/><circle class="art-red" cx="16" cy="47" r="1.5"/>',
    "vehicles": '<path d="M8 44V33l6-3 6-12h23l7 12 6 3v11z"/><path d="M16 30h33M32 18v12"/><circle class="art-red" cx="19" cy="45" r="6"/><circle class="art-red" cx="45" cy="45" r="6"/>',
    "emergency-kits-evacuation": '<path d="M16 26a16 14 0 0 1 32 0v28H16zM26 13v-4h12v4"/><rect class="art-red" x="22" y="36" width="20" height="12" rx="2"/><path d="M22 27h20M12 34v14M52 34v14"/>',
    "pets": '<path d="M8 38h48l-5 14H13z"/><path class="art-red" d="M32 32c-6 0-9-3-7-6 1-2 4-5 7-5s6 3 7 5c2 3-1 6-7 6z"/><path d="M21 18v2M28 12v3M36 12v3M43 18v2"/>'
  };
  const CATALOG = window.SOS_CATALOG || [];
  const LINK_NOTES = { check: "Link verification pending", hold: "Link on hold until this fuel-burning product is verified. See Safety First." };
  function catalogCard(cat, item) {
    // An authorized manufacturer or Amazon API picture can replace the drawing: see PHOTOS in tools/import-catalog.py.
    const art = item.photo
      ? '<img src="assets/products/' + escapeHtml(item.photo.src) + '" alt="' + escapeHtml(item.name) + '" loading="lazy" decoding="async"><small>' + escapeHtml(item.photo.credit) + "</small>"
      : '<svg viewBox="0 0 64 64" aria-hidden="true"><use href="#art-' + cat.id + '"/></svg><small>Illustration</small>';
    return '<li class="cat-item" data-entry="' + item.id + '"><div class="cat-art">' + art + "</div><h4>" + escapeHtml(item.name) + "</h4>" +
      (item.status ? '<p class="cat-pending">' + LINK_NOTES[item.status] + "</p>"
        : '<a class="cat-buy" href="' + escapeHtml(item.url) + '" target="_blank" rel="sponsored noopener noreferrer">View on Amazon <span>(paid link)</span><span class="sr-only">: ' + escapeHtml(item.name) + "</span></a>") + "</li>";
  }
  function renderCatalog() {
    return '<div class="catalog"><p class="cat-note">As an Amazon Associate I earn from qualifying purchases.</p>' +
      '<p class="cat-note">Pictures are category illustrations, not photos of the products.</p>' +
      '<svg class="cat-defs" aria-hidden="true" width="0" height="0">' + CATALOG.map(function (c) { return '<symbol id="art-' + c.id + '" viewBox="0 0 64 64">' + CATALOG_ART[c.id] + "</symbol>"; }).join("") + "</svg>" +
      '<div class="cat-tools no-print" role="search" aria-label="Products"><label>Search products <input id="catSearch" type="search" autocomplete="off"></label>' +
      '<label>Category <select id="catFilter"><option value="">All Products</option>' + CATALOG.map(function (c) { return '<option value="' + c.id + '">' + escapeHtml(c.title) + "</option>"; }).join("") + "</select></label>" +
      '<label>Sort <select id="catSort"><option value="">Catalog order</option><option value="az">Name A–Z</option><option value="za">Name Z–A</option></select></label></div>' +
      '<p class="cat-count" id="catCount" role="status">' + CATALOG.reduce(function (n, c) { return n + c.items.length; }, 0) + " products</p>" +
      CATALOG.map(function (c) {
        return '<section class="cat-group" data-cat="' + c.id + '" aria-labelledby="cat-' + c.id + '"><h3 id="cat-' + c.id + '">' + escapeHtml(c.title) + '</h3><ul class="cat-grid">' +
          c.items.map(function (i) { return catalogCard(c, i); }).join("") + "</ul></section>";
      }).join("") + "</div>";
  }
  function updateCatalog() {
    const words = document.getElementById("catSearch").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    const only = document.getElementById("catFilter").value, sort = document.getElementById("catSort").value;
    let shown = 0;
    CATALOG.forEach(function (c) {
      const group = document.querySelector('.cat-group[data-cat="' + c.id + '"]'), list = group.querySelector("ul");
      const items = c.items.slice();
      if (sort) items.sort(function (a, b) { return (sort === "az" ? 1 : -1) * a.name.localeCompare(b.name, "en", { numeric: true }); });
      let here = 0;
      items.forEach(function (i) {
        const card = list.querySelector('[data-entry="' + i.id + '"]'), name = i.name.toLowerCase();
        card.hidden = !!(only && only !== c.id) || !words.every(function (w) { return name.indexOf(w) !== -1; });
        if (!card.hidden) here += 1;
        list.appendChild(card);
      });
      group.hidden = !here;
      shown += here;
    });
    document.getElementById("catCount").textContent = shown ? shown + (shown === 1 ? " product" : " products") : "No products match. Try a simpler word or choose All Products.";
  }

  function renderPrepared() {
    return (
      '<div class="page hub-page">' + householdTiles() + "</div>" +
      linkGrid("More households and situations", [["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]]) +
      linkGrid("Supplies by category", SUPPLY_TOPICS) +
      hubLinks("Kits", [["firstbin", "First Response Bin", "Your first five minutes"], ["sos15", "Budget Kits ($25 to $200)", "Start with what you already own"]]) +
      hubLinks("Products", [["products", "Preparedness Products", "Optional supplies by category, with paid links"]])
    );
  }
  function renderResources(section) {
    const sources = [];
    (section.blocks || []).forEach(function (block) { if (block.type === "links") sources.push.apply(sources, block.items); });
    return hubLinks("Find help", RESOURCE_LIST) +
      hubLinks("Printable planning forms", PRINT_TOOLS) +
      checklistLink(section) +
      (sources.length ? '<div class="card hub"><h3>Official outside resources</h3>' + renderBlocks([{ type: "links", items: sources }]) + "</div>" : "");
  }
  function renderGuides() {
    return '<div class="detail-header"><h2>Emergency Guides</h2><p>What to do in an emergency. Read Safety First before buying or using fuel-burning equipment.</p></div>' +
      hubLinks("Guides", GUIDE_LIST);
  }

  function renderChecklistPage(section) {
    if (section.id === "checklist") return renderMaster(section);
    const introduction = section.blocks[0];
    const pr = section.printable;
    const directory = pr && pr.before && pr.before.length
      ? '<div class="card print-target"><h3>' + escapeHtml(pr.title) + "</h3>" + renderBlocks(pr.before) +
        '<button type="button" class="secondary print-btn" data-print="checklist">Print this directory</button></div>'
      : "";
    return '<div class="card">' + renderBlocks([introduction]) + "</div>" + directory + checklistLink(section) +
      '<div class="card">' + renderBlocks(section.blocks.slice(1)) + "</div>";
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
      renderBlocks([{type:"dial",items:[["911","Emergency assistance"],["211","Community assistance"],["511","Road & travel information where available"],["711","Telephone relay services"]]}]) +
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
      '<button type="button" class="secondary print-btn">Print form</button> ' +
      '<button type="button" class="secondary" id="clearMed">Erase this form</button></div>'
    );
  }

  function renderInventory() {
    const rows = inventory.length ? inventory.map(function (item) {
      return '<div class="checklist-item spread"><span>' + escapeHtml(item.name) +
        '</span><button type="button" class="secondary" data-del-inv="' + item.id + '">Remove</button></div>';
    }).join("") : '<p class="muted">No extra notes yet.</p>';
    return (
      '<div class="card"><p class="muted">Use this list for supplies you want to remember.</p>' +
      '<label>Item <input id="inv-item" type="text"></label>' +
      '<button type="button" class="primary" id="addInv">Add item</button><div id="inv-list">' + rows + "</div></div>"
    );
  }

  // Design pilot: a section with "pilot" uses the owner's approved compact layout (Lighting & Power only, for review).
  function storeLinks(p) {
    return p.where.map(function (link) {
      const label = link.label.startsWith("Dollar Tree") ? "Dollar Tree" : link.label;
      return { label: label, html: '<a class="store-' + label.toLowerCase().replace(/\s+/g, "-") + '" href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' + retailerRel(link.url) + '">' + escapeHtml(label) + "</a>" };
    });
  }
  function pilotRow(item) {
    const p = MAP[item.id];
    const price = String(p.cost).replace(/\s*\(estimate\)/, "").replace(/–(?=\d)/, "–$");
    const links = storeLinks(p).filter(function (l) { return l.label !== "Dollar Tree"; });
    return '<article class="product-card prow pilot-row" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
      '<img class="pilot-photo" src="assets/products/pilot/' + escapeHtml(item.image) + '" width="320" height="224" alt="Illustration of a typical ' + escapeHtml(item.name) + '" decoding="async">' +
      '<div class="pilot-main"><h4>' + escapeHtml(item.name) + "</h4>" +
      '<p class="pilot-price">' + escapeHtml(price) + "</p>" +
      '<p class="pilot-line">' + escapeHtml(item.line) + "</p>" +
      '<div class="links prow-links">' + links.map(function (l) { return l.html; }).join("") + "</div>" +
      (AFF_ON && p.where.length ? '<p class="aff-note">' + escapeHtml(AFF.disclosure) + "</p>" : "") + "</div></article>";
  }
  // The full notes for a product shown as a compact row, plus any third store.
  function supplyNotes(p, safetyShown) {
    const extra = storeLinks(p).filter(function (l) { return l.label === "Dollar Tree"; });
    const line = firstSentence(p.why);
    return '<h4 class="pgroup">' + escapeHtml(p.name) + "</h4>" + [safetyShown === null ? p.why : String(p.why || "").slice(line.length).trim(), String(p.what || "").replace(/^[^—]*—\s*/, ""), p.prep, p.costNote, safetyShown ? "" : p.safety]
      .filter(Boolean).map(function (t) { return "<p>" + escapeHtml(t) + "</p>"; }).join("") +
      (extra.length ? '<div class="links prow-links">' + extra.map(function (l) { return l.html; }).join("") + "</div>" : "");
  }
  function firstSentence(text) {
    const m = String(text || "").match(/^(.+?[.!?])\s+(?=[A-Z0-9“"])/);
    return m ? m[1] : String(text || "");
  }
  function safetyVisible(p) { return !!p.safety && (p.hold || productWarnings.has(p.id)); }
  // Guide pages: the approved compact row, using each product's own name, price, first sentence and links.
  function guideRow(id) {
    const p = MAP[id];
    if (!p) return '<div class="warning">Missing product record ' + escapeHtml(id) + ".</div>";
    const price = String(p.cost).replace(/\s*\(estimate\)/, "").replace(/^(\$[\d.,]+)–(?=\d)/, "$1–$");
    const links = storeLinks(p).filter(function (l) { return l.label !== "Dollar Tree"; });
    const picture = p.photo
      ? '<img class="pilot-photo' + (p.photo.indexOf("pilot/") === 0 ? "" : " small") + '" src="assets/products/' + escapeHtml(p.photo) + '" width="' + (p.photo.indexOf("pilot/") === 0 ? '320" height="224' : '160" height="160') + '" alt="Example of ' + escapeHtml(p.name) + '. Not a specific brand or an endorsement." loading="lazy" decoding="async">'
      : icon(p.visual, p.name);
    const held = p.hold ? '<p class="held"><span class="hold-label">Purchase links withheld for safety.</span>' + (String(p.safety).indexOf(p.whereText) === -1 ? " " + escapeHtml(p.whereText) : "") + "</p>"
      : !p.where.length ? '<p class="held">' + escapeHtml(p.whereText || "Pending verification.") + "</p>" : "";
    return '<article class="product-card prow pilot-row" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
      picture + '<div class="pilot-main"><h4>' + escapeHtml(p.name) + "</h4>" +
      '<p class="pilot-price">' + escapeHtml(price) + "</p>" +
      '<p class="pilot-line">' + escapeHtml(firstSentence(p.why)) + "</p>" +
      (safetyVisible(p) ? '<div class="safety">' + escapeHtml(p.safety) + "</div>" : "") +
      (/Pending verification/i.test(p.cost) || p.links === "pending" ? '<p class="unfinished">Price or retailer verification pending.</p>' : "") +
      (held || '<div class="links prow-links">' + links.map(function (l) { return l.html; }).join("") + "</div>") +
      (AFF_ON && !p.hold && p.where.length ? '<p class="aff-note">' + escapeHtml(AFF.disclosure) + "</p>" : "") + "</div></article>";
  }
  function renderPilot(section) {
    const pilot = section.pilot;
    const items = [].concat.apply([], pilot.topics.map(function (t) { return t.products; }));
    const used = items.map(function (i) { return i.id; });
    const safety = function (list) { return list.map(function (t) { return '<p class="pilot-safety">' + escapeHtml(t) + "</p>"; }).join(""); };
    // Everything else on the page, each topic closed until it is wanted: tips first, optional shopping after.
    const sub = function (title, html) {
      return '<details class="pilot-sub"><summary><h3>' + escapeHtml(title) + "</h3></summary>" + html + "</details>";
    };
    const rest = placeProducts(topicsOf(section.blocks), section);
    const tipsFirst = rest.filter(function (t) { return t.blocks.length; }).concat(rest.filter(function (t) { return !t.blocks.length; }));
    const more = tipsFirst.map(function (t) {
      const blocks = t.blocks.filter(function (x) { return x.type !== "xref"; });
      return sub(t.title, renderBlocks(blocks) + t.groups.map(function (g) {
        const ids = (g.productIds || []).filter(function (id) { return used.indexOf(id) === -1; });
        return (g.title !== t.title ? '<h4 class="pgroup">' + escapeHtml(g.title) + "</h4>" : "") +
          (g.lead ? '<p class="pgroup-lead">' + escapeHtml(g.lead) + "</p>" : "") + '<div class="prows">' + ids.map(productRow).join("") + "</div>";
      }).join(""));
    }).join("") +
      // The full product notes, and any third store, for the rows above. Nothing from the old rows is lost.
      (items.length ? sub("Supply details", items.map(function (i) {
        return supplyNotes(MAP[i.id], null);
      }).join("")) : "");
    return '<div class="pilot"><div class="pilot-head"><h2>' + escapeHtml(pilot.title) + "</h2><p>" + escapeHtml(pilot.intro) + "</p></div>" +
      pilot.topics.map(function (t) {
        return '<section class="pilot-topic"><h3>' + escapeHtml(t.title) + "</h3><ul><li>" + escapeHtml(t.tip) + "</li></ul>" +
          t.products.map(pilotRow).join("") + safety(t.safety) + "</section>";
      }).join("") +
      (items.length ? '<p class="pilot-note">' + escapeHtml(pilot.note) + "</p>" : "") +
      '<details class="pilot-more"><summary>More detailed guidance</summary><div class="pilot-subs">' + more + "</div></details>" +
      checklistLink(section) + "</div>";
  }
  function renderSection(section) {
    if (section.kind === "home") return renderHome();
    if (section.pilot) return renderPilot(section);
    let body = sectionHead(section);
    if (section.kind === "checklist" || section.kind === "help") return body + renderChecklistPage(section);
    if (section.kind === "prepared") return body + renderPrepared();
    if (section.kind === "products") return body + renderCatalog();
    if (section.kind === "resources") return body + renderResources(section);
    if (section.kind === "about" || section.id === "why") {
      const nextSteps = section.blocks.slice(-2);
      return body + '<div class="card">' + renderBlocks(section.blocks.slice(0, -2)) + "</div>" +
        checklistLink(section) + '<div class="card">' + renderBlocks(nextSteps) + "</div>";
    }
    if (section.kind === "contacts") return body + renderContacts();
    if (section.kind === "medical") return body + renderMedical();
    if (section.kind === "inventory") return body + renderInventory();
    // Site-wide simplification: safety warnings first and always visible, then topics (tips with their own
    // products beside them, detail on demand), the checklist line, and the official sources in one short line.
    const blocks = (section.lead || []).concat(section.blocks || []);
    const warnings = renderBlocks(blocks.filter(function (block) { return block.type === "warn"; }));
    const topics = placeProducts(topicsOf(blocks), section);
    const sources = [];
    blocks.forEach(function (block) { if (block.type === "links") sources.push.apply(sources, block.items); });
    const trusted = trustedResources(section, sources);
    // Approved compact layout (29 Dec 2026) on every guide. Policy pages keep the plain page style.
    if (section.kind === "policy") {
      return body + warnings + '<div class="card topics">' + topics.map(renderTopic).join("") + "</div>" + checklistLink(section) + trusted;
    }
    const hasProducts = topics.some(function (t) { return t.groups.some(function (g) { return (g.productIds || []).length; }); });
    return '<div class="pilot guide"><div class="pilot-head"><h2>' + escapeHtml(section.title) + "</h2>" + (shortLede(section) ? "<p>" + escapeHtml(shortLede(section)) + "</p>" : "") + "</div>" +
      warnings + topics.map(renderTopic).join("") +
      (hasProducts ? '<p class="pilot-note">Pictures are illustrations. Prices are estimates and may vary by retailer, location, and model.</p>' : "") +
      checklistLink(section) + trusted + "</div>";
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
    if (["why", "review-standards", "contact"].indexOf(id) !== -1) return "about";
    if (GUIDE_LIST.some(function (g) { return g[0] === id; })) return "guides";
    if (["help", "pantry", "sos16", "contacts", "medical", "inventory"].indexOf(id) !== -1) return "resources";
    const s = SECTIONS.filter(function (x) { return x.id === id; })[0];
    if (!s) return "";
    return "prepared";
  }

  // The full menu (menu button): every page that the earlier drop-down menus offered, plus the new ones.
  const MENU_GROUPS = [
    { label: "Be Prepared", items: [["prepared", "Be Prepared"], ["homeowners", "Homeowners"], ["apartments", "Apartments & Condos"], ["students", "Dorms"], ["seniors", "Living Independently 55+"], ["athomecare", "At-Home Care"], ["babies", "Babies & Littles"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]] },
    { label: "Supplies by category", items: SUPPLY_TOPICS.concat([["firstbin", "First Response Bin"], ["sos15", "Budget Kits ($25 to $200)"], ["products", "Preparedness Products"]]) },
    { label: "Emergency Guides", items: [["guides", "All emergency guides"]].concat(GUIDE_LIST.map(function (g) { return [g[0], g[1]]; })) },
    { label: "Resources", items: [["resources", "All resources"]].concat(RESOURCE_LIST, PRINT_TOOLS).map(function (g) { return [g[0], g[1]]; }) },
    { label: "About", items: [["about", "Our story"], ["why", "Why preparedness matters"], ["review-standards", "Content Review & Safety Standards"], ["contact", "Contact Us"]] }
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
      const names = s.kind === "products" ? " " + CATALOG.map(function (c) { return c.title + " " + c.items.map(function (i) { return i.name; }).join(" "); }).join(" ") : "";
      return { kind: "section", id: s.id, title: s.title, sub: s.lede || s.purpose || "", text: (text + names).toLowerCase() };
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

  let pendingChecklist = "";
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
    const extraDial = ["sos12", "winter-ice"].includes(section.id) ? [["511", "Road & travel information where available"]] : ["seniors", "athomecare"].includes(section.id) ? [["711", "Telephone relay services"]] : [];
    // Final navigation revision: compact tap-to-call lines on every page instead of large number boxes.
    // The master checklist shows 911, 211 and 711 at the top instead.
    const emergencyLinks = section.id === "checklist" ? "" : '<aside class="emergency-footer" aria-label="Emergency and community assistance">' +
      callLines([["911", "Emergency assistance"], ["211", "Warming centers & community assistance"]].concat(extraDial),
        '<li class="call-more"><a href="https://www.211.org/about-us/your-local-211" target="_blank" rel="noopener noreferrer">Find your local 211 online</a></li>') + "</aside>";
    const html = (section.id === "guides" ? renderGuides() : renderSection(section)) + emergencyLinks;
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
    // Arriving from a guide's checklist line: open that topic on the master list and go to it.
    if (section.id === "checklist") applyFilter();
    const clTarget = section.id === "checklist" && pendingChecklist ? document.getElementById("cl-" + pendingChecklist) : null;
    pendingChecklist = "";
    if (clTarget) {
      clTarget.open = true;
      clTarget.hidden = false; // a list opened from its page always shows, whatever the filter
      clTarget.scrollIntoView({ block: "start" });
      const summary = clTarget.querySelector("summary");
      if (summary) summary.focus({ preventScroll: true });
      return;
    }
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
    document.getElementById("app").addEventListener("input", function (event) {
      if (["catSearch", "catFilter", "catSort"].includes(event.target.id)) updateCatalog();
    });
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
        const id = t.getAttribute("data-check");
        checks[id] = t.checked;
        // The original ids that are the same requirement follow, so the previous version shows the same tick after a
        // rollback. Partial originals are left exactly as the visitor saved them.
        if (MASTER_ITEM[id]) MASTER_ITEM[id].from.forEach(function (a) { checks[a] = t.checked; });
        persist();
        document.querySelectorAll("#app input[data-check]").forEach(function (box) { box.checked = isChecked(box.getAttribute("data-check")); });
        updateCounts();
      }
    });
    document.getElementById("app").addEventListener("click", function (event) {
      const t = event.target;
      const chip = t.closest && t.closest("[data-clf]");
      if (chip) {
        const lid = chip.getAttribute("data-clf");
        clFilter = clFilter.indexOf(lid) === -1 ? clFilter.concat([lid]) : clFilter.filter(function (x) { return x !== lid; });
        safeSet("sos_cl_filter", clFilter);
        applyFilter();
        return;
      }
      if (t.closest && t.closest("[data-clf-all]")) { clFilter = []; safeSet("sos_cl_filter", clFilter); applyFilter(); return; }
      const clLink = t.closest && t.closest("a[data-cl]");
      if (clLink) pendingChecklist = clLink.getAttribute("data-cl");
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
        const target = only ? t.closest(".print-target, .cl-sec") : null;
        if (target) target.classList.add("print-now");
        document.documentElement.classList.toggle("print-only", only);
        window.print();
        if (only) setTimeout(function () {
          document.documentElement.classList.remove("print-only");
          if (target) target.classList.remove("print-now");
        }, 0);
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

  // Refresh every "x of y done" count on the page after a tick.
  function updateCounts() {
    document.querySelectorAll("#app [data-cl-count]").forEach(function (el) {
      el.textContent = progressText(itemsForCount(el.getAttribute("data-cl-count")));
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

  document.addEventListener("DOMContentLoaded", function () {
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
