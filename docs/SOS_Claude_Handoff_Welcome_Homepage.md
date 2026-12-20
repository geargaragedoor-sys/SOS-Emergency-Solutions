# SOS Emergency Solutions — Claude handoff

December 17, 2026

This handoff covers the revisions made in this review of the SOS website and app. It includes the command for Claude, a page-by-page summary, and the exact code patch. Send this one file to the builder working with Claude.

## Copy-and-paste command for Claude

```text
Implement the December 17 SOS Emergency Solutions review changes from SOS_Claude_Handoff_Welcome_Homepage.md in the existing SOS Emergency Solutions repository. The current public site is https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/#home.

Use the unified diff at the bottom as the source of truth for the reviewed wording and behavior. Extract the contents of the diff fence into a temporary patch and run git apply --check before applying it. If the branch has moved ahead, inspect the overlapping changes and merge the reviewed edits into the current files while preserving any unrelated work. Keep the existing route IDs and checklist IDs for existing entries so bookmarks and saved checkmarks still work.

Use the updated welcome copy and How It Works section in the patch. Preserve the homepage photos and category labels. Keep Start My Emergency Plan linked to First Response Bin. The five household cards stay in one row at wide desktop widths and use the existing stacked layout on phones. The homepage tile still says “Babies & Kids.” The guide title, menu entry, and printable checklist say “Babies & Littles.”

Keep the short safety information visible. Detailed instructions, supplies, and checklists open on demand where the patch specifies. Preserve the existing assets, retail configuration, local storage, and offline support. If this release uses a service worker cache or bundled mobile assets, use the project’s existing update process so users receive the revised files.

Verify that the tap-to-call 2-1-1 link and the local contact options appear on Warmth & Shelter, Babies & Littles, Living Independently 55+, and At-Home Care. Keep Specialty Preparedness Kits hidden for v1. Verify that it is absent from navigation, Resources, All Guides, checklists, and search, and that #sos16 and #specialty-kits return to Home. For v2, clear the hidden flag on sos16. Test on desktop and phone widths. Check Back and Top, browser back and forward, direct guide links, saved checkmarks, the Babies & Littles, Living Independently 55+, Students and Dorm Rooms, At-Home Care, Apartments and Condos, Warmth & Shelter, Safety First, Emergency Food, and Emergency Cooking checklist-only print layouts, and the Amazon and official guidance links. Confirm the desktop homepage layout and mobile stacking. Send Pat a preview and a brief summary of the checks. Verify the Resources hub links, saved checkmarks, and checklist-only print view. Keep these edits in a review branch or preview for approval.
```

## Changes by page

| Page | What changed |
| --- | --- |
| **Extreme Heat & Summer Outages** | Adds a standalone summer outage guide with 911 and cooling center guidance, household tips, shopping searches, and a printable checklist and backup plan. |
| **Why Preparedness Matters** | Adds sourced Census and University of Michigan figures, a product-free six-item printable checklist, a handwritten backup plan, and household guide links. |
| **Safety and weather revisions** | Safety First leads with fire and CO response, keeps fuel links paused, and adds the updated printable backup plan. Weather-Specific Emergencies adds timed steps for seven hazards, a printable plan, and the standalone Extreme Heat guide link. |
| **Resources** | Places emergency help and offline forms before the grouped guide links. Adds saved home and go-bag checkmarks and a printable handwritten backup plan. Specialty Kits stays hidden for v1. |
| **Homepage** | Updates the welcome copy and adds How It Works. Keeps the hero photo, household cards, resource links, and Start My Emergency Plan button to First Response Bin. |
| **About Us · Our Story** | Keeps the family-owned identity and expands the Virginia and Helene story, including the official Asheville notice date. Adds a printable starter checklist, write-in plan, and related guide links. |
| **Lighting and Power** | Adds a printable home and go-bag checklist and write-in power and battery plan. Keeps the three shopping accordions and the safety equipment group with fuel lamp links held. The restored sample battery inventory is expandable. Covers NOAA weather radio, safe charging, and outdoor-only generator placement. |
| **Water and Storage** | Adds home and go-bag checklists and a write-in water plan. Leads with a three-day supply, manageable bottles or jugs, bathtub bladder and flush-only plain tub water, tank backup, and treatment limits. Retains Amazon links and CDC dosing guidance. Includes 2-1-1 for water distribution and local contact options. The calculator remains removed. |
| **Emergency Food** | Adds the printable pantry plan and no-cook checklist, retains all 11 collapsible food categories, and shows a 7- and 14-day pantry table with a one-day no-cook example. Places outage food safety up front and keeps the thermometer card. |
| **Emergency Cooking and Food Preparation** | Adds a printable kitchen backup plan and home/go-bag checklists. Keeps the CO callout, explanation and annual statistic, fridge-first meal order, and thermometer link. Uses compact alarm and cooler cards, explains held fuel links, and covers electric and no-cook options, safe hot water, and conserving wash water. |
| **Warmth & Shelter** | Uses “Warm the body, not the whole unit” up front. Leads with fire, carbon monoxide, hypothermia, and 2-1-1. Adds a printable home and go-bag checklist, paper contacts, and a write-in backup plan. Covers layering, a warm room, insulation below and above, safe localized warmth, and when to leave. Compact shopping rows keep hand and toe warmers separate. |
| **Living Independently 55+** | Uses the revised independence and assistance intro and purpose. Leads with hypothermia, carbon monoxide, and 2-1-1. Adds the printable At home and Go-bag essentials checklists and My backup plan. Learn how covers mobility, accessible food and bathroom supplies, medications and powered equipment, check-ins and evacuation, offline contacts, winter warmth, and icy walkways. |
| **Babies & Littles** | Uses the latest title, byline, and purpose. Hypothermia comes first, followed by CO and fire safety. Includes a warm zone, temperature checks, a heated backup location and early ride, infant feeding and food safety, layering and infant sleep, comfort and screen-free play, when to call 911, and backup caregivers. The latest draft restores optional comfort items and activities. The printable checklist includes **At home**, **Go-bag essentials**, and **Our backup plan**. Retains saved checkmarks and printed write-in lines. Adds 2-1-1 for help finding a warming center or shelter. |
| **Apartments and Condos** | Adds the revised byline, purpose, printable home and go-bag checklists, and write-in backup plan. Uses compact mobile rows for lights, alarms, and charging gear with visible store links and optional details. Covers exit planning, manageable water, no-cook food, warmth, sanitation, and icy access with the two Amazon traction links. |
| **Vehicle Preparedness** | Adds printable year-round and winter checklists and a roadside plan. Brings emergency response forward, includes the I-95 example, NWS winter engine guidance, Virginia 511, and 2-1-1. Retains compact roadside and charging products and keeps combustible flare purchase links held. Removes the travel kettle card from the guide. |
| **Evacuation and Go Bags** | Adds a visible evacuation warning, printable at-home readiness and 14-item go-bag checklists, and a write-in backup plan with 2-1-1. Includes mobility and family tips and compact equipment cards organized by use. |
| **Budget and Specialty Kits** | Budget Kits stays visible. Specialty Preparedness Kits is hidden for v1. Its content and route ID stay in the repository with a reversible hidden flag. |
| **Students and Dorm Rooms** | Adds the revised byline and purpose, the Residence Life and fire/CO callout, a printable dorm checklist and go bag, and three write-in backup plan entries. Learn how covers water, food, warmth, sanitation, storage, and keeping two paper contact lists with 911 and 2-1-1. Specialty Kits shares the updated dorm guidance. |
| **At-Home Care** | Adds an outage care plan, visible CO and 2-1-1 help, two-copy paper contacts, medication and equipment guidance, and a printable home and go-bag checklist with a four-line backup care plan. |
| **Safety First** | Adds a printable home and go-bag checklist and write-in emergency plan. Leads with CO and fire response, then covers alarms, fuel, ventilation, warming, batteries, generators, and accessibility. Uses compact alarm and meter rows and explains the existing fuel link hold. |
| **Sanitation and Hygiene** | Adds the printable household and go-bag checklists and write-in sanitation plan. Brings the sewage-backup warning forward, keeps compact toilet and handwashing cards, and covers safe waste, 20-second handwashing, mobility, and cleaning. |
| **Winter Weatherproofing** | Adds a printable indoor and outdoor/vehicle checklist, visible ventilation and exit guidance, renter-friendly fixes, compact multipurpose supply cards, and safe winter access and vehicle-glass tips. |
| **Medical and First Aid** | Adds a printable home and go-bag checklist and medical backup plan. Brings emergency symptoms and 911 forward, keeps first aid kit and organizer shopping cards, and links the CDC refrigerated-medicine guidance. Covers approved backup power, offline medical records, 2-1-1, and daily care supplies. |
| **Communication and Home Safety** | Adds printable home and go-bag checklists and a write-in check-in plan. Keeps the alarm response visible and adds compact radio shopping rows, offline phone and paper contacts, medical alert and home security guidance, and out-of-area and missed-check-in planning. |
| **Singles and Families** | Explains how to scale supplies for each person and share household tools, includes solo and family tips, and adds printable home, go-bag, and handwritten backup plans. Groups compact shopping cards into food and water, warmth and power, and tools and safety. |
| **Pet Preparedness** | Adds a printable pet checklist and caregiver/lodging plan, with separate water, safe transport, current identification, and vet-directed supplies. Compact cards cover feeding, sanitation, and go-bag records. Includes 2-1-1 for local referrals. |
| **First Response Bin** | Adds the first-five-minutes printable bin checklist, quick-grab go-bag list, and write-in contacts and care plan. Explains where to keep and when to reset the bin. Groups compact shopping cards by lighting, communications, and immediate essentials. |
| **Overall Checklist** | Adds the updated five free steps, a printable at-home and go-bag master checklist, and a write-in household backup plan. Provides guide links by topic while Specialty Kits stays hidden for v1. The five free steps share checkmarks with Be Prepared. |
| **Emergency Help & Resources** | Adds a printable contact directory with 911, 2-1-1, 988, and Eldercare Locator, a by-need resource table, home and go-bag checklists, and write-in local numbers. Explains local alerts and keeping paper copies offline. |
| **Other guides and planning pages** | Shortens openings and removes repeated setup or shopping boilerplate across Emergency Food, Weather-Specific Emergencies, Sanitation and Hygiene, Practical Skills, Why Preparedness Matters, Be Prepared, Resources, Emergency Help, Contacts, Medical Information, and Inventory. |

## Changes shared across the app

- Adds **Back** and **Top** controls to interior pages. Back follows in-app history and goes to Home when a guide is opened directly. Phone controls sit above the bottom navigation.
- Removes **I already own this** controls and ownership notes from product cards. Keeps normal checklists and their saved state.
- Removes product badges such as **Additional** and routine orange reminders. Keeps visible callouts for material safety risks, especially CO, fire, and unsafe water.
- Uses short summaries and **Learn how**, **Learn more**, or **Open checklist** controls where helpful. Safety First and the reviewed Water page retain their direct layouts.

## Exact patch

Generated against the published SOS site’s five corresponding files. Apply from the repository root. Existing images, configuration, and other repository files are outside this patch.

```diff
--- a/index.html
+++ b/index.html
@@ -82,6 +82,10 @@
     </div>
   </div>
   <div class="navbar" id="navbar">
+    <div class="page-navigation no-print" role="group" aria-label="Page navigation" hidden>
+      <button type="button" id="pageBack">← Back</button>
+      <button type="button" id="pageTop">↑ Top</button>
+    </div>
     <nav aria-label="Main"><ul class="mainnav" id="nav"></ul></nav>
   </div>
 </header>
--- a/css/site.css
+++ b/css/site.css
@@ -756,7 +756,9 @@
 .hh-card img[src*="cat-babies-"] { filter: saturate(.62) brightness(1.5) contrast(.93); }
 .print-target h4.print-group { margin: 1rem 0 0.3rem; color: var(--navy); font-size: 1.05rem; }
 @media print {
-  html.print-only #panel > :not(.print-target) { display: none !important; }
+  html.print-only #panel > :not(.print-target):not(:has(.print-target)) { display: none !important; }
+  html.print-only #panel > details:has(.print-target) { border: 0; }
+  html.print-only #panel > details:has(.print-target) > summary { display: none; }
   html.print-only .print-target { border: 0; padding: 0; margin: 0; }
   html.print-only .print-target .checklist-item { padding-top: 0.3rem; padding-bottom: 0.3rem; }
 }
@@ -769,3 +771,54 @@
 /* Five across between 1101 and 1269 px: the longest label ("Living Independently 55+") steps down slightly so it stays on one line. */
 @media (min-width: 1101px) and (max-width: 1219px) { .hh-label { font-size: 0.9rem; } }
 @media (min-width: 1220px) and (max-width: 1269px) { .hh-label { font-size: 1rem; } }
+
+
+.page-navigation {
+  position: fixed;
+  right: 1rem;
+  bottom: 1rem;
+  display: flex;
+  justify-content: flex-end;
+  gap: 0.4rem;
+  z-index: 65;
+}
+.page-navigation[hidden] { display: none; }
+.page-navigation button {
+  min-height: 44px;
+  padding: 0.35rem 0.75rem;
+  border: 1.5px solid var(--navy);
+  border-radius: 0.55rem;
+  background: white;
+  color: var(--navy);
+  font: inherit;
+  font-weight: 700;
+  cursor: pointer;
+}
+@media (max-width: 900px) {
+  .page-navigation {
+    position: static;
+    padding: 0.25rem 0.5rem 0;
+  }
+  body:has(.page-navigation:not([hidden])) {
+    padding-bottom: calc(120px + env(safe-area-inset-bottom));
+  }
+}
+
+.pc-compact.product-card { padding: 0.65rem 0.75rem; }
+.pc-compact h3, .pc-compact p { margin: 0 0 0.3rem; }
+.pc-compact .pc-cost { font-size: 0.9rem; white-space: normal; }
+.pc-compact .pc-actions, .pc-compact .links {
+  display: flex;
+  align-items: flex-start;
+  flex-wrap: wrap;
+  gap: 0.3rem;
+}
+.pc-compact .pc-actions .links { margin: 0; }
+.pc-compact .pc-actions a, .pc-compact .pc-actions summary {
+  min-height: 44px;
+  padding: 0.35rem 0.5rem;
+  font-size: 0.9rem;
+}
+.pc-compact .pc-actions summary { cursor: pointer; }
+.pc-compact .pc-more { margin: 0; }
+.pc-compact .pc-more[open] { flex: 1 0 100%; }
--- a/js/app.js
+++ b/js/app.js
@@ -2,7 +2,10 @@
 (function () {
   const PRODUCTS = window.SOS_PRODUCTS || [];
   const MAP = window.SOS_PRODUCT_MAP || {};
-  const SECTIONS = window.SOS_SECTIONS || [];
+  const allSections = window.SOS_SECTIONS || [];
+  const SECTIONS = allSections.filter(function (section) { return !section.hidden; });
+  const hiddenRoutes = new Set(allSections.filter(function (section) { return section.hidden; })
+    .flatMap(function (section) { return [section.id].concat(section.routeAliases || []); }));
   const CONFIG = window.SOS_CONFIG || {};
   const AFF = CONFIG.affiliate || {};
   const AFF_ON = !!AFF.enabled && !!(AFF.amazonTag || AFF.walmartTemplate);
@@ -63,12 +66,10 @@
     if (el) el.hidden = false;
   }
 
-  let owned = safeGet("sos_own", {});
   let checks = safeGet("sos_check", {});
   let contacts = safeGet("sos_c", []);
   let inventory = safeGet("sos_inv", []);
   let medical = safeGet("sos_med", {});
-  let waterPrefs = safeGet("sos_water", { people: 1, days: 3, extra: 0 });
 
   // Ask the browser to keep saved plans even when storage runs low or the site is not visited for a while
   // (Safari otherwise may clear website storage after seven days without a visit). Browsers may decline.
@@ -81,12 +82,10 @@
 
   function persist() {
     askPersistentStorage();
-    safeSet("sos_own", owned);
     safeSet("sos_check", checks);
     safeSet("sos_c", contacts);
     safeSet("sos_inv", inventory);
     safeSet("sos_med", medical);
-    safeSet("sos_water", waterPrefs);
   }
 
   function escapeHtml(str) {
@@ -128,57 +127,74 @@
     );
   }
 
-  function productCard(id) {
+  // Keep fire, carbon monoxide, and drinking-water cautions visible on product cards.
+  const productWarnings = new Set([
+    "LP-01", "LP-07", "LP-14", "LP-19", "LP-20", "LP-21",
+    "WS-03", "WS-06", "WS-09", "WS-10", "WS-11", "WS-12", "WS-13",
+    "EF-13", "EF-14", "EC-MON", "EC-EXT", "EC-CHAF", "EC-RECHAF", "EC-THERMOS", "EC-KETTLE",
+    "WM-TENT", "WM-BAG", "WM-BED", "WM-BOTTLE", "WM-HBLANK", "WM-EHEAT",
+    "WP-SWEEP", "WP-SHOWER", "WP-CLOTH", "WP-CLAMP",
+    "SH-DRYSH", "SH-SWIPE", "MD-ALC", "MD-TBRUSH",
+    "VH-BIVY", "VH-ELEC", "VH-12BL", "VH-12KET", "PT-CLEAN", "PT-BLANK"
+  ]);
+
+  function productCard(id, compact) {
     const p = MAP[id];
     if (!p) {
       return '<div class="warning">Missing product record ' + escapeHtml(id) + ".</div>";
     }
-    const ownedNow = !!owned[p.id];
     let whereHtml;
     if (p.hold) {
-      whereHtml = '<span class="hold-label">Retailer links held pending safety verification.</span> ' + escapeHtml(p.whereText);
+      whereHtml = '<span class="hold-label">Purchase links withheld for safety.</span> ' + escapeHtml(p.whereText);
     } else if (!p.where.length) {
       whereHtml = escapeHtml(p.whereText || "Pending verification.");
     } else {
       whereHtml = '<span class="links">' + p.where.map(function (link) {
-        return '<a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' + retailerRel(link.url) + '">' + escapeHtml(link.label) + "</a>";
+        return '<a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' + retailerRel(link.url) + '">' + escapeHtml(compact && link.label.startsWith("Dollar Tree") ? "Dollar Tree" : link.label) + "</a>";
       }).join("") + "</span>" + (AFF_ON ? '<span class="aff-note">' + escapeHtml(AFF.disclosure) + "</span>" : "");
     }
     const prep = p.prep ? '<span class="prep">' + escapeHtml(p.prep) + "</span>" : "";
-    const tier = p.tier ? '<span class="tier">' + escapeHtml(p.tier) + "</span>" : "";
     const note = p.costNote ? '<span class="cost-note">' + escapeHtml(p.costNote) + "</span>" : "";
-    const safety = p.safety ? '<div class="safety">' + escapeHtml(p.safety) + "</div>" : "";
-    const unfinished = p.hold || /Pending verification/i.test(p.cost) || p.links === "pending"
-      ? '<p class="unfinished">Not a finished purchase card until the missing price, retailer, or safety check is verified.</p>'
+    const showWarning = p.hold || productWarnings.has(p.id);
+    const safety = showWarning && p.safety ? '<div class="safety">' + escapeHtml(p.safety) + "</div>" : "";
+    const unfinished = /Pending verification/i.test(p.cost) || p.links === "pending"
+      ? '<p class="unfinished">Price or retailer verification pending.</p>'
       : "";
     // Revision 8: compact row. Name, estimated cost, one practical benefit and buying links; no repeated field headings.
-    // Safety lines stay visible. The longer description and price notes fold away.
+    // Serious warnings stay visible. Other product information is available on demand.
     const desc = String(p.what || "").replace(/^[^—]*—\s*/, "");
-    const more = desc || p.costNote
-      ? '<details class="pc-more"><summary>Details</summary>' + (desc ? "<p>" + escapeHtml(desc) + "</p>" : "") + (note ? "<p>" + note + "</p>" : "") + "</details>"
+    const extra = !showWarning && p.safety ? "<p>" + escapeHtml(p.safety) + "</p>" : "";
+    const more = desc || p.costNote || extra
+      ? '<details class="pc-more"><summary>Details</summary>' + (desc ? "<p>" + escapeHtml(desc) + "</p>" : "") + (note ? "<p>" + note + "</p>" : "") + extra + "</details>"
       : "";
+    if (compact) {
+      const tier = p.tier ? ' · ' + escapeHtml(p.tier) : '';
+      const compactDetails = '<details class="pc-more"><summary>Details</summary>' +
+        (desc ? '<p>' + escapeHtml(desc) + '</p>' : '') +
+        (note ? '<p>' + note + '</p>' : '') + extra + '</details>';
+      return '<article class="product-card pc-compact" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '">' +
+        '<h3>' + escapeHtml(p.name) + '</h3><p class="pc-cost">' + escapeHtml(p.cost) + tier + '</p>' +
+        '<p class="pc-why">' + escapeHtml(p.why) + '</p>' +
+        '<div class="pc-actions">' + whereHtml + compactDetails + '</div>' + safety + unfinished + '</article>';
+    }
     return (
       '<article class="product-card pc-row" id="product-' + escapeHtml(p.id) + '" data-product="' + escapeHtml(p.id) + '" data-hold="' + (p.hold ? "true" : "false") + '">' +
       icon(p.visual, p.name) +
       '<div class="pc-body">' +
       '<div class="pc-head"><h3>' + escapeHtml(p.name) + '</h3><span class="pc-cost">' + escapeHtml(p.cost) + "</span></div>" +
-      (tier || prep ? '<div class="meta">' + tier + prep + "</div>" : "") +
+      (prep ? '<div class="meta">' + prep + "</div>" : "") +
       '<p class="pc-why">' + escapeHtml(p.why) + "</p>" +
       '<div class="pc-where">' + whereHtml + "</div>" +
       safety + unfinished + more +
-      '<label class="own"><input type="checkbox" data-own="' + escapeHtml(p.id) + '"' + (ownedNow ? " checked" : "") + "> I already own this</label>" +
       "</div></article>"
     );
   }
 
   function checkItem(item) {
     const on = !!checks[item.id];
-    const ownedNote = item.productId && owned[item.productId]
-      ? '<span class="owned-note">Marked as already owned on the product card. This checklist box is separate.</span>'
-      : "";
     return (
       '<label class="checklist-item"><input type="checkbox" data-check="' + escapeHtml(item.id) + '"' + (on ? " checked" : "") + ">" +
-      "<span>" + escapeHtml(item.text) + ownedNote + "</span></label>"
+      "<span>" + escapeHtml(item.text) + "</span></label>"
     );
   }
 
@@ -194,14 +210,27 @@
           return "<li>" + escapeHtml(item) + "</li>";
         }).join("") + "</ul>";
       }
+      if (block.type === "productLink") {
+        const product = MAP[block.productId];
+        const link = product?.where.find(function (entry) { return entry.label === block.retailer; });
+        if (!link) return "";
+        return '<div class="links"><a href="' + escapeHtml(retailerUrl(link.url)) + '" target="_blank" rel="' +
+          retailerRel(link.url) + '">' + escapeHtml(block.label) + '</a>' +
+          (AFF_ON ? '<span class="aff-note">' + escapeHtml(AFF.disclosure) + '</span>' : '') + '</div>';
+      }
       if (block.type === "links") {
         return '<div class="links">' + block.items.map(function (link) {
           return '<a href="' + escapeHtml(link.url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(link.label) + "</a>";
         }).join("") + "</div>";
       }
-      if (block.type === "calc") return waterCalcHtml();
       if (block.type === "fold") {
-        return '<details class="group fold"><summary>' + escapeHtml(block.title) + '</summary><div class="group-body"><ul class="plain">' +
+        const hasPreview = !!(block.intro || block.preview);
+        const intro = hasPreview ? '<h3 class="block-title">' + escapeHtml(block.title) + '</h3>' : "";
+        const preview = block.preview ? renderBlocks([{ type: "list", items: block.preview }]) :
+          block.intro ? '<p>' + escapeHtml(block.intro) + '</p>' : "";
+        const label = hasPreview ? block.action || "Learn how" : block.title;
+        const accessibleLabel = hasPreview ? ' aria-label="' + escapeHtml(label + " — " + block.title) + '"' : "";
+        return intro + preview + '<details class="group fold"><summary' + accessibleLabel + '>' + escapeHtml(label) + '</summary><div class="group-body"><ul class="plain">' +
           block.items.map(function (item) { return "<li>" + escapeHtml(item) + "</li>"; }).join("") + "</ul></div></details>";
       }
       if (block.type === "table") {
@@ -211,7 +240,7 @@
           }).join("") + "</tbody></table></div>";
       }
       if (block.type === "xref") {
-        return '<ul class="xref">' + block.items.map(function (x) {
+        return '<ul class="xref">' + block.items.filter(function (x) { return !hiddenRoutes.has(x[0]); }).map(function (x) {
           return '<li><a href="#' + escapeHtml(x[0]) + '">' + escapeHtml(x[1]) + ' <span aria-hidden="true">›</span></a></li>';
         }).join("") + "</ul>";
       }
@@ -227,8 +256,11 @@
           }).join("") + "</div>";
       }
       if (block.type === "dial") {
-        return '<ul class="dial">' + DIAL.map(function (d) {
-          return '<li><a href="tel:' + d[0] + '"><strong>' + d[0] + "</strong><span>" + escapeHtml(d[1]) + "</span></a></li>";
+        return '<ul class="dial">' + (block.items || DIAL).map(function (d) {
+          const call = '<a href="' + escapeHtml(d[2] || "tel:" + d[0]) + '"><strong>' + escapeHtml(d[0]) +
+            "</strong><span>" + escapeHtml(d[1]) + "</span></a>";
+          const sms = d[3] ? '<a href="' + escapeHtml(d[3]) + '">Text ' + escapeHtml(d[0]) + '</a>' : "";
+          return "<li>" + call + sms + "</li>";
         }).join("") + "</ul>";
       }
       if (block.type === "directory") {
@@ -241,46 +273,27 @@
           }).join("") + "</tbody></table></div>";
       }
       if (block.type === "group") {
-        const products = (block.productIds || []).map(productCard).join("");
+        const products = (block.productIds || []).map(function (id) { return productCard(id, block.compact); }).join("");
         const items = (block.items || []).map(checkItem).join("");
         const lead = block.lead ? "<p>" + escapeHtml(block.lead) + "</p>" : "";
         return (
-          "<details class=\"group\"" + (block.open ? " open" : "") + ">" +
+          "<details class=\"group\"" + (block.open && !block.productIds?.length ? " open" : "") + ">" +
           "<summary>" + escapeHtml(block.title) + "</summary>" +
-          '<div class="group-body">' + lead + items + products + "</div></details>"
+          '<div class="group-body">' + lead + items +
+          (items && products ? '<details class="group"><summary>Product options</summary>' + products + '</details>' : products) +
+          "</div></details>"
         );
       }
       return "";
     }).join("");
   }
 
-  function waterCalcHtml() {
-    const people = Number(waterPrefs.people) || 1;
-    const days = Number(waterPrefs.days) || 3;
-    const extra = Number(waterPrefs.extra) || 0;
-    const drinking = people * days;
-    return (
-      '<div class="card inset" id="waterCalc">' +
-      "<h3>Drinking-water estimate</h3>" +
-      "<p class=\"muted\">One gallon per person per day. Sanitation-only water is not included. Pet, heat, and illness water stays in the extra field so it is not confused with the drinking minimum.</p>" +
-      '<label>People <input id="wPeople" type="number" min="1" max="20" value="' + people + '"></label>' +
-      '<label>Days <input id="wDays" type="number" min="1" max="30" value="' + days + '"></label>' +
-      '<label>Extra gallons you add for pets, heat, or illness <input id="wExtra" type="number" min="0" max="200" value="' + extra + '"></label>' +
-      '<p><strong>Drinking-water minimum:</strong> <span id="wDrink">' + drinking + "</span> gallons</p>" +
-      '<p><strong>Extra, not part of that minimum:</strong> <span id="wExtraOut">' + extra + "</span> gallons</p>" +
+  function sectionHead(section) {
+    return (
+      '<div class="detail-header"><h2>' + escapeHtml(section.title) + "</h2>" +
+      (section.lede && section.lede !== "Simple Prepping. Own Pace. Safer Home." ? "<p>" + escapeHtml(section.lede) + "</p>" : "") +
+      (section.printable && section.purpose ? "<p>" + escapeHtml(section.purpose) + "</p>" : "") +
       "</div>"
-    );
-  }
-
-  function sectionHead(section) {
-    return (
-      '<div class="detail-header"><h2>' + escapeHtml(section.title) + "</h2>" +
-      (section.lede ? "<p>" + escapeHtml(section.lede) + "</p>" : "") +
-      "</div>" +
-      (section.purpose || section.buying ? '<div class="card">' : "") +
-      (section.purpose ? "<p><strong>Purpose.</strong> " + escapeHtml(section.purpose) + "</p>" : "") +
-      (section.buying ? "<p><strong>Buying guidance.</strong> " + escapeHtml(section.buying) + "</p>" : "") +
-      (section.purpose || section.buying ? "</div>" : "")
     );
   }
 
@@ -289,22 +302,22 @@
     const pr = section.printable;
     return '<div class="card print-target">' +
       "<h3>" + escapeHtml(pr.title) + "</h3>" +
-      (pr.intro ? "<p>" + escapeHtml(pr.intro) + "</p>" : "") +
+      (pr.intro ? "<p>" + escapeHtml(pr.intro) + "</p>" : "") + renderBlocks(pr.before) +
       pr.groups.map(function (g) {
         return '<h4 class="print-group">' + escapeHtml(g[0]) + "</h4>" +
-          section.checklist.filter(function (c) { return c.id.indexOf(g[1]) === 0; }).map(checkItem).join("");
+          section.checklist.filter(function (c) { return Array.isArray(g[1]) ? g[1].includes(c.id) : c.id.startsWith(g[1]); }).map(checkItem).join("");
       }).join("") +
       (pr.blanks ? renderBlocks([Object.assign({ type: "blanks" }, pr.blanks)]) : "") +
-      '<p class="muted no-print">Ticks are saved on this device. The printed copy shows your ticks and blank lines for the backup plan.</p>' +
+      '<p class="muted no-print">' + escapeHtml(pr.savedNote || "Ticks are saved on this device. The printed copy shows your ticks and blank lines for the backup plan.") + '</p>' +
       '<button type="button" class="secondary print-btn" data-print="checklist">Print this checklist</button> ' +
       '<button type="button" class="secondary print-btn">Print the whole guide</button></div>';
   }
 
-  function checklistCard(items, label) {
+  function checklistCard(items, label, footer) {
     if (!items || !items.length) return "";
     return (
       '<div class="card"><h3>' + escapeHtml(label || "Start here") + "</h3>" +
-      items.map(checkItem).join("") +
+      items.map(checkItem).join("") + renderBlocks(footer) +
       '<button type="button" class="secondary print-btn">Print this checklist</button></div>'
     );
   }
@@ -323,7 +336,7 @@
     { href: "sos04", icon: "cook", label: "Food Preparation" },
     { href: "sos15", icon: "dollar", label: "Budget-Friendly Kits" },
     { href: "guides", icon: "book", label: "Emergency Guides" },
-    { href: "help", icon: "help", label: "Emergency Help & Agencies" },
+    { href: "help", icon: "help", label: "Emergency Help & Resources" },
     { href: "sos01", icon: "flashlight", label: "Lighting & Power" },
     { href: "sos14", icon: "car", label: "Car & Go Bag" },
     { href: "sos13", icon: "paw", label: "Pets" }
@@ -346,7 +359,7 @@
   }
 
   function householdTiles() {
-    return '<ul class="households">' + HOUSEHOLDS.map(function (c) {
+    return '<ul class="households">' + HOUSEHOLDS.filter(function (c) { return !hiddenRoutes.has(c.href); }).map(function (c) {
       return '<li><a class="hh-card" href="#' + c.href + '">' +
         '<img src="assets/photos/' + c.img + '-480.webp" srcset="assets/photos/' + c.img + "-480.webp 480w, assets/photos/" + c.img + '-960.webp 960w" sizes="(min-width: 1101px) 20vw, (min-width: 561px) 33vw, 45vw" alt="' + escapeHtml(c.alt) + '" width="' + c.w + '" height="' + c.h + '" loading="lazy" decoding="async">' +
         '<span class="hh-label">' + escapeHtml(c.label) + '</span><span class="hh-go" aria-hidden="true">›</span></a></li>';
@@ -354,7 +367,7 @@
   }
 
   function resourceTiles() {
-    return '<ul class="res-tiles">' + RESOURCES.map(function (r) {
+    return '<ul class="res-tiles">' + RESOURCES.filter(function (r) { return !hiddenRoutes.has(r.href); }).map(function (r) {
       return '<li><a class="res-tile" href="#' + r.href + '">' + svgIcon(r.icon) + "<span>" + escapeHtml(r.label) + "</span></a></li>";
     }).join("") + "</ul>";
   }
@@ -365,12 +378,19 @@
       '<img class="hero-photo" src="assets/photos/hero.webp" srcset="assets/photos/hero-960.webp 960w, assets/photos/hero.webp 1774w" sizes="100vw" alt="Home emergency kit on a wooden table: red first aid bag, bottled water, battery lantern, emergency radio, canned food, emergency blankets, flashlight, batteries, a multi-tool and a wool blanket" width="1774" height="887" fetchpriority="high" decoding="async">' +
       '<div class="hero2-inner"><div class="hero2-text">' +
       '<h2 id="heroTitle">Realistic Emergency Preparedness</h2>' +
-      '<p class="lead">Practical emergency preparedness for apartments, condos, dorms, families with children, adults 55+ and caregivers.</p>' +
+      '<p class="brand-lines"><strong>Simple Prepping. Own Pace. Safer Home.</strong> Be prepared, not scared.</p>' +
+      '<p class="lead">Emergency planning can start with what you already have and the space you live in. <strong>SOS Emergency Solutions</strong> is a step-by-step guide for apartments, condos, dorm rooms, and smaller homes, with practical options for adults 55+, families with babies and littles, and pets.</p>' +
       '<div class="cta-row"><a class="btn-red" href="#firstbin">Start My Emergency Plan <span aria-hidden="true">›</span></a></div>' +
       '</div></div></section>' +
       '<div class="page home-page">' +
-      '<div class="home-motto"><h2>Be Prepared, Not Scared.</h2><p>Prepping One Step at a Time.</p></div>' +
+      '<h2 class="section-title lined"><span>Choose Your Household</span></h2>' +
       '<nav aria-label="Choose your household">' + householdTiles() + "</nav>" +
+      '<section class="card welcome-steps" aria-labelledby="welcomeSteps">' +
+      '<h2 id="welcomeSteps">How It Works</h2><ul class="plain">' +
+      '<li><strong>Start with what you already own.</strong> Check your pantry and linen closet first, then add what people and pets need a few dollars at a time.</li>' +
+      '<li><strong>Plan for small spaces.</strong> Set aside no-cook meals and battery LED lights for outages. In winter, warm the body, not the whole unit, with dry layers and blankets.</li>' +
+      '<li><strong>Keep a paper contact list.</strong> Write down or print family and emergency contacts, 2-1-1, medical notes, and pet records so you can find them when your phone is off.</li>' +
+      '</ul><p><strong>Maintaining dignity. Preserving independence. Building confidence.</strong></p></section>' +
       '<h2 class="section-title lined"><span>Popular Resources</span></h2>' +
       resourceTiles() +
       "</div>"
@@ -378,7 +398,7 @@
   }
 
   function hubLinks(title, items) {
-    return '<div class="card hub"><h3>' + escapeHtml(title) + '</h3><ul class="xref">' + items.map(function (it) {
+    return '<div class="card hub"><h3>' + escapeHtml(title) + '</h3><ul class="xref">' + items.filter(function (it) { return !hiddenRoutes.has(it[0]); }).map(function (it) {
       return '<li><a href="#' + escapeHtml(it[0]) + '">' + escapeHtml(it[1]) + (it[2] ? '<small>' + escapeHtml(it[2]) + "</small>" : "") + ' <span aria-hidden="true">›</span></a></li>';
     }).join("") + "</ul></div>";
   }
@@ -393,42 +413,31 @@
       checklistCard(window.SOS_FIRST_FIVE, "Five free steps") +
       hubLinks("Start here", [["firstbin", "First Response Bin", "Your first five minutes"], ["checklist", "Overall Checklist", "Short lists from every guide"], ["sos15", "Budget Kits ($25 to $200)", "Start with what you already own"]]) +
       hubLinks("More households and situations", [["athomecare", "At-Home Care", "Supporting someone at home"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]]) +
-      hubLinks("Planning tools, saved on this device", [["checklist", "My checklists"], ["sos02", "Water calculator"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"]]) +
+      hubLinks("Planning tools, saved on this device", [["checklist", "My checklists"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"]]) +
       hubLinks("Guides by topic", cards)
     );
   }
 
-  function renderResources() {
-    return (
-      '<div class="page hub-page">' + resourceTiles() + "</div>" +
-      hubLinks("Emergency help", [["help", "Emergency Help & Agencies", "911, 211, 988 and official directories"]]) +
-      hubLinks("Food and water", [["pantry", "Emergency Pantry", "Shop your pantry first"], ["sos03", "Emergency Food"], ["sos04", "Emergency Cooking and Food Preparation"], ["sos02", "Water and Storage"]]) +
-      hubLinks("Kits", [["sos15", "Budget starter kits"], ["sos16", "Specialty kits"], ["firstbin", "First Response Bin"], ["sos14", "Go bag"]]) +
-      hubLinks("Supplies by topic", [["sos01", "Lighting and Power"], ["sos05", "Warmth"], ["sos08", "Sanitation and Hygiene"], ["sos10", "Medical and First Aid"], ["sos11", "Communication and Home Safety"], ["sos17", "Safety First"]]) +
-      hubLinks("Guides", [["guides", "All emergency guides"], ["skills", "Practical skills"], ["why", "Why preparedness matters"]])
-    );
+  function renderResources(section) {
+    return '<div class="card">' + renderBlocks(section.blocks) + "</div>" +
+      section.linkGroups.map(function (group) { return hubLinks(group[0], group[1]); }).join("") +
+      printableCard(section);
   }
 
   function renderGuides() {
     const mods = SECTIONS.filter(function (s) { return s.menu === "Modules"; });
     return (
-      '<div class="detail-header"><h2>Emergency Guides</h2><p>Every preparedness module in one place. Start with Safety First before you buy any fuel-burning equipment.</p></div>' +
+      '<div class="detail-header"><h2>Emergency Guides</h2><p>Read Safety First before buying or using fuel-burning equipment.</p></div>' +
       '<div class="card"><div class="guide-list">' + mods.map(function (s) {
         return '<button type="button" data-s="' + escapeHtml(s.id) + '"><strong>' + escapeHtml(s.nav) + "</strong>" + escapeHtml((/^Simple Prepping\./.test(s.lede || "") ? s.purpose : s.lede) || s.purpose || "") + "</button>";
       }).join("") + "</div></div>"
     );
   }
 
-  function renderChecklistPage() {
-    const five = checklistCard(window.SOS_FIRST_FIVE, "Five free steps");
-    const groups = SECTIONS.filter(function (s) { return s.checklist && s.checklist.length && s.id !== "checklist"; })
-      .map(function (s) {
-        return '<details class="group"><summary>' + escapeHtml(s.title) + "</summary><div class=\"group-body\">" +
-          s.checklist.map(checkItem).join("") +
-          '<p><a href="#' + escapeHtml(s.id) + '">Open this section</a></p></div></details>';
-      }).join("");
-    return five + '<div class="card"><h3>Every section</h3>' + groups +
-      '<button type="button" class="secondary print-btn">Print checklists</button></div>';
+  function renderChecklistPage(section) {
+    const introduction = section.blocks[0];
+    return '<div class="card">' + renderBlocks([introduction]) + "</div>" +
+      printableCard(section) + '<div class="card">' + renderBlocks(section.blocks.slice(1)) + "</div>";
   }
 
   function renderContacts() {
@@ -492,15 +501,47 @@
   function renderSection(section) {
     if (section.kind === "home") return renderHome();
     let body = sectionHead(section);
-    if (section.kind === "checklist") return body + renderChecklistPage();
+    if (section.kind === "checklist" || section.kind === "help") return body + renderChecklistPage(section);
     if (section.kind === "prepared") return body + renderPrepared();
-    if (section.kind === "resources") return body + renderResources();
+    if (section.kind === "resources") return body + renderResources(section);
+    if (section.kind === "about" || section.id === "why") {
+      const nextSteps = section.blocks.slice(-2);
+      return body + '<div class="card">' + renderBlocks(section.blocks.slice(0, -2)) + "</div>" +
+        printableCard(section) + '<div class="card">' + renderBlocks(nextSteps) + "</div>";
+    }
     if (section.kind === "contacts") return body + renderContacts();
     if (section.kind === "medical") return body + renderMedical();
     if (section.kind === "inventory") return body + renderInventory();
     const label = section.id === "sos14" ? "14-item go-bag checklist" : "Start here";
-    body += section.printable ? printableCard(section) : checklistCard(section.checklist, label);
-    body += '<div class="card">' + renderBlocks(section.blocks) + "</div>";
+    const blocks = section.blocks || [];
+    const simplifiedGuide = (section.menu === "Modules" || section.menu === "Who it's for" ||
+      ["firstbin", "sos15", "students", "skills"].includes(section.id)) &&
+      !["sos02", "sos04", "sos05", "sos17"].includes(section.id);
+    const liftWarnings = simplifiedGuide || ["sos04", "sos05", "sos17"].includes(section.id);
+    const alerts = liftWarnings ? blocks.filter(function (block) { return block.type === "warn"; }) : [];
+    if (alerts.length) body += renderBlocks(alerts);
+    if (section.lead) body += '<div class="card">' + renderBlocks(section.lead) + "</div>";
+    if (section.warmingCenterHelp) {
+      body += '<div class="card"><p>Need a warm place to go? Call 2-1-1 for help finding a local warming center or shelter.</p>' +
+        '<div class="links"><a href="tel:211">Call 2-1-1</a>' +
+        '<a href="https://www.211.org/about-us/your-local-211" target="_blank" rel="noopener noreferrer">Find local text and online options</a></div></div>';
+    }
+
+    const checklist = section.printable ? printableCard(section) : checklistCard(section.checklist, label, section.checklistFooter);
+    const foldChecklist = section.foldChecklist || simplifiedGuide;
+    if (!foldChecklist) body += checklist;
+
+    const guidance = liftWarnings ? blocks.filter(function (block) { return block.type !== "warn"; }) : blocks;
+    if (guidance.length) {
+      const details = renderBlocks(guidance);
+      body += simplifiedGuide
+        ? '<details class="group card"><summary>Learn how</summary><div class="group-body">' + details + '</div></details>'
+        : '<div class="card">' + details + "</div>";
+    }
+    if (foldChecklist && checklist) {
+      const checklistLabel = section.id === "sos05" ? "Warmth checklist" : "Open checklist";
+      body += '<details class="group"><summary>' + checklistLabel + '</summary>' + checklist + "</details>";
+    }
     return body;
   }
 
@@ -526,9 +567,9 @@
   // The full menu (menu button): every page that the earlier drop-down menus offered, plus the new ones.
   const MENU_GROUPS = [
     { label: "Be Prepared", items: [["prepared", "Be Prepared"], ["firstbin", "First Response Bin"], ["checklist", "Overall Checklist"], ["sos15", "Budget Kits ($25 to $200)"]] },
-    { label: "Who it's for", items: [["apartments", "Apartments & Condos"], ["students", "Dorms"], ["seniors", "Living Independently 55+"], ["athomecare", "At-Home Care"], ["babies", "Babies & Kids"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]] },
-    { label: "Planning tools, saved on this device", items: [["checklist", "My checklists"], ["sos02", "Water calculator"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"]] },
-    { label: "Resources", items: [["resources", "All resources"], ["help", "Emergency Help & Agencies"], ["pantry", "Emergency Pantry"], ["sos16", "Specialty kits"]] },
+    { label: "Who it's for", items: [["apartments", "Apartments & Condos"], ["students", "Dorms"], ["seniors", "Living Independently 55+"], ["athomecare", "At-Home Care"], ["babies", "Babies & Littles"], ["families", "Singles & Families"], ["sos12", "Vehicle"], ["sos13", "Pets"], ["sos14", "Go Bag"]] },
+    { label: "Planning tools, saved on this device", items: [["checklist", "My checklists"], ["contacts", "Emergency contacts"], ["medical", "Medical information form"], ["inventory", "My inventory"]] },
+    { label: "Resources", items: [["resources", "All resources"], ["help", "Emergency Help & Resources"], ["pantry", "Emergency Pantry"], ["sos16", "Specialty kits"]] },
     { label: "Emergency Guides", items: [["guides", "All emergency guides"]] },
     { label: "Guides", menu: "Modules" },
     { label: "About", items: [["about", "Our story"], ["why", "Why preparedness matters"], ["skills", "Practical skills"]] }
@@ -538,7 +579,7 @@
     if (group.menu) {
       return SECTIONS.filter(function (s) { return s.menu === group.menu && s.nav; }).map(function (s) { return [s.id, s.nav]; });
     }
-    return group.items;
+    return group.items.filter(function (item) { return !hiddenRoutes.has(item[0]); });
   }
 
   function renderNav() {
@@ -619,7 +660,15 @@
     }).join("") : '<li class="muted">No matches. Try a simpler word, like water, light or medicine.</li>';
   }
 
-  function show(id, productTarget) {
+  function show(id, productTarget, fromLocation) {
+    if (hiddenRoutes.has(id)) {
+      id = "home";
+      productTarget = null;
+      fromLocation = true;
+    } else {
+      const alias = SECTIONS.find(function (section) { return section.routeAliases?.includes(id); });
+      if (alias) id = alias.id;
+    }
     let section;
     if (id === "guides") {
       section = { id: "guides", title: "Emergency Guides" };
@@ -663,15 +712,21 @@
     document.title = section.id === "home"
       ? "SOS Emergency Solutions · Realistic Emergency Preparedness"
       : section.title + " · SOS Emergency Solutions";
-    if (location.hash.replace("#", "") !== section.id) {
-      history.replaceState(null, "", "#" + section.id);
-    }
+    if (location.hash !== "#" + section.id) {
+      if (fromLocation) {
+        history.replaceState(history.state, "", "#" + section.id);
+      } else {
+        history.pushState({ sosDepth: (history.state?.sosDepth || 0) + 1 }, "", "#" + section.id);
+      }
+    }
+    document.querySelector(".page-navigation").hidden = section.id === "home";
     window.scrollTo(0, 0);
     if (productTarget) {
       const card = document.getElementById("product-" + productTarget);
       if (card) {
-        const det = card.closest("details");
-        if (det) det.open = true;
+        for (let group = card.closest("details"); group; group = group.parentElement.closest("details")) {
+          group.open = true;
+        }
         card.scrollIntoView({ block: "start" });
       }
     } else if (section.id !== "home" && heading && document.activeElement && document.activeElement !== document.body) {
@@ -691,6 +746,24 @@
     document.addEventListener("click", function (event) {
       const panel = document.getElementById("menuPanel");
       if (!panel.hidden && !event.target.closest("#menuPanel") && !event.target.closest("#menuBtn")) closeAll();
+      const link = event.target.closest('a[href^="#"]');
+      if (!link || event.defaultPrevented || event.button !== 0 ||
+          event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
+      const route = link.hash.slice(1);
+      if (route !== "guides" && !SECTIONS.some(function (s) { return s.id === route; })) return;
+      event.preventDefault();
+      show(route);
+    });
+    document.getElementById("pageBack").addEventListener("click", function () {
+      if (history.state?.sosDepth > 0) history.back();
+      else {
+        show("home", null, true);
+        document.querySelector("#app h2")?.focus({ preventScroll: true });
+      }
+    });
+    document.getElementById("pageTop").addEventListener("click", function () {
+      document.querySelector("#app h2")?.focus({ preventScroll: true });
+      window.scrollTo(0, 0);
     });
     document.addEventListener("keydown", function (event) {
       if (event.key === "Escape") {
@@ -737,10 +810,7 @@
     });
     document.getElementById("app").addEventListener("change", function (event) {
       const t = event.target;
-      if (t.matches("[data-own]")) {
-        owned[t.getAttribute("data-own")] = t.checked;
-        persist();
-      } else if (t.matches("[data-check]")) {
+      if (t.matches("[data-check]")) {
         checks[t.getAttribute("data-check")] = t.checked;
         persist();
       }
@@ -797,25 +867,13 @@
         show(t.closest("button[data-s]").getAttribute("data-s"));
       }
     });
-    document.getElementById("app").addEventListener("input", function (event) {
-      if (event.target.id === "wPeople" || event.target.id === "wDays" || event.target.id === "wExtra") {
-        waterPrefs = {
-          people: Number(document.getElementById("wPeople").value) || 1,
-          days: Number(document.getElementById("wDays").value) || 1,
-          extra: Number(document.getElementById("wExtra").value) || 0
-        };
-        document.getElementById("wDrink").textContent = String(waterPrefs.people * waterPrefs.days);
-        document.getElementById("wExtraOut").textContent = String(waterPrefs.extra);
-        persist();
-      }
-    });
     window.addEventListener("beforeprint", function () {
       document.querySelectorAll("#app details").forEach(function (d) { d.open = true; });
     });
     window.addEventListener("hashchange", function () {
       const id = location.hash.replace("#", "");
       // Only real pages: the skip link (#app) must not send people to Home.
-      if (id && (id === "guides" || SECTIONS.some(function (s) { return s.id === id; }))) show(id);
+      if (id && (id === "guides" || hiddenRoutes.has(id) || SECTIONS.some(function (s) { return s.id === id || s.routeAliases?.includes(id); }))) show(id, null, true);
     });
   }
 
@@ -883,7 +941,7 @@
     setTextSize(safeGet("sos_textsize", large ? 1 : 0));
     setContrast(safeGet("sos_contrast", false));
     const start = location.hash.replace("#", "") || "home";
-    show(start);
+    show(start, null, true);
     applyInstitution();
     loadAnalytics();
     // The Android and iOS apps ship every file inside the app, so they need no offline cache of their own.
--- a/js/products.js
+++ b/js/products.js
@@ -206,10 +206,10 @@
       costNote: "A student note estimates a collapsible five-gallon container with a spigot at $8–15. SOS-15 uses about $10. Verify the container you buy.",
       why: "Saves space until you need it. A full five-gallon container weighs about 42 pounds. Support it when full and keep it away from sharp objects.",
       safety: "Empty capacity is not stored water. Five gallons already stored, plus three empty five-gallon containers, is only 20 gallons of potential capacity." }),
-    P({ id: "WS-09", name: "Emergency bathtub water bladder", tier: "Additional", visual: "water", links: "packed", query: "emergency bathtub water storage bladder", tags: ["water"],
-      what: "Emergency bathtub water bladder — a liner that holds water in a tub, filled before an expected outage while tap water is still safe to use.",
+    P({ id: "WS-09", name: "Bathtub drinking-water bladder", tier: "Additional", visual: "water", links: "packed", query: "emergency bathtub water storage bladder", tags: ["water"],
+      what: "Bathtub drinking-water bladder — a compact reservoir for safe tap water. Open it inside the tub before a forecast outage.",
       cost: "$25–50 (estimate)",
-      why: "Stores a larger amount without a closet full of jugs. Follow the bladder and tub limits, and use the pump that comes with it.",
+      why: "Holds 50 gallons or more in a suitable tub, depending on the model. Look for an included dispensing spigot or hand pump.",
       safety: "Do not assume the water is safe to drink unless the product instructions and current water conditions both say so. This may be cleaning or flushing water only." }),
     P({ id: "WS-10", name: "Water purification tablets", tier: "Additional", visual: "safety", links: "packed", query: "drinking water purification tablets", tags: ["water"],
       what: "Drinking-water purification tablets — tablets labeled for treating drinking water.",
@@ -508,14 +508,12 @@
       what: "Thermal base layers — a light long-sleeve top and long bottoms worn under clothing.",
       cost: "$15–25 (estimate)",
       costNote: "SOS-05 grouped base layers, socks, hats, and gloves at $10–40. The dorm kit prices thermals at $15–25. This card uses the dorm figure for this split item.",
-      why: "Loose, dry layers hold heat better than one tight heavy layer.",
-      safety: "Avoid anything tight that cuts circulation. Stay dry." }),
+      why: "Wear these under your clothes to stay warm." }),
     P({ id: "WM-SOCKS", name: "Warm socks", tier: "Additional", visual: "warmth", links: "split", query: "warm thermal socks", tags: ["warmth"],
-      what: "Warm socks — dry socks for sleep and for walking indoors. Choose a fit that is warm without being tight.",
+      what: "Warm socks — dry socks for sleep and for walking indoors.",
       cost: "$5–10 (estimate)",
       costNote: "A $25 warmth example uses about $7. SOS-05 grouped socks with other clothing at $10–40. The $5–10 figure is from the dorm kit.",
-      why: "Cold feet are a common problem in an outage. Dry socks help. They do not heat the room.",
-      safety: "Skip tight socks that leave marks. Use nonslip footwear if you get up at night." }),
+      why: "Keep a dry pair handy for bedtime." }),
     P({ id: "WM-HAT", name: "Warm hat", tier: "Additional", visual: "warmth", links: "split", query: "warm winter hat indoor", tags: ["warmth"],
       what: "Warm hat — a hat you can wear indoors to slow heat loss from your head.",
       cost: "$5–10 (estimate)",
@@ -683,8 +681,8 @@
     P({ id: "OW-CLEAT", name: "Ice cleats or shoe grippers", tier: "Seasonal", visual: "winter", links: "proposed", query: "ice cleats shoe grippers", tags: ["winter", "senior"],
       what: "Ice cleats or shoe grippers — stretch-on traction for shoes on outdoor ice.",
       cost: "$10–20 (estimate)",
-      why: "Improves grip on icy sidewalks. Apartment residents may still face uncleared walks even when management is responsible for common areas.",
-      safety: "Take cleats off before you walk on indoor floors. They are slippery indoors. Avoid unnecessary trips on ice. Report hazardous common areas to management. Do not take on drive lanes or work near moving vehicles." }),
+      why: "Improves grip on icy sidewalks.",
+      safety: "Take cleats off before walking on indoor floors." }),
     P({ id: "OW-SHOVEL", name: "Lightweight or collapsible snow shovel", tier: "Seasonal", visual: "winter", links: "proposed", query: "collapsible snow shovel", tags: ["winter"],
       what: "Lightweight or collapsible snow shovel — a small shovel for a doorway or the area right around your own vehicle.",
       cost: "$12–25 (estimate)",
@@ -1220,8 +1218,8 @@
       costNote: "Retail check, December 2026: Auto Drive accordion sunshade 63x28.5 in, Walmart $10.66–14.84. Prices change; confirm before buying.",
       why: "Slows heat buildup. It does not make a closed car safe for a person or a pet.",
       safety: "Never leave a person or a pet in a hot vehicle. A shade is not shade for a living being left inside." }),
-    P({ id: "VH-CTOWEL", name: "Cooling towel", tier: "Not a finished shopping card", visual: "warmth", links: "pending", tags: ["vehicle"],
-      what: "Cooling towel — a cloth you wet to help with heat while you are awake and can get to real cooling.",
+    P({ id: "VH-CTOWEL", name: "Cooling towel and mist bottle", tier: "Additional", visual: "warmth", links: "proposed", query: "cooling towel and mist spray bottle", dollar: true, tags: ["vehicle"],
+      what: "Cooling towel — wet the towel or mist exposed skin with cool water for temporary relief.",
       cost: "$10–17 (estimate)",
       costNote: "Retail check, December 2026: Frogg Toggs Chilly Pad, Walmart $9.88–16.99. Prices change; confirm before buying.",
       why: "A comfort measure in heat, along with water and light clothing.",
@@ -1483,13 +1481,19 @@
       why: "Keeps pet supplies from being left behind when you grab your own bag. The pack’s search is a small duffel.",
       safety: "Identify pet-friendly lodging before the storm. Arrange a backup caregiver who has access instructions. Never leave pets behind if you can evacuate with them safely. Never leave them in a parked vehicle." }),
 
+    P({ id: "HEAT-COOLER", name: "Insulated cooler bag and reusable ice packs", tier: "Additional", visual: "medical", links: "proposed", query: "insulated cooler bag reusable ice packs", tags: ["medical", "heat"],
+      what: "Small insulated bag — use with a thermometer and reusable packs when your pharmacist recommends cooling.",
+      cost: "$10–25 (estimate)",
+      why: "Helps transport prescriptions that need to stay cool.",
+      safety: "Ask your pharmacist about the safe range and whether the medication needs protection from direct contact with frozen packs." }),
+
     /* ---------- Summer specialty ---------- */
-    P({ id: "SF-FAN", name: "Battery-operated fan", tier: "Not a finished shopping card", visual: "warmth", links: "pending", tags: ["warmth"],
+    P({ id: "SF-FAN", name: "Battery-operated fan", tier: "Additional", visual: "warmth", links: "proposed", query: "portable battery operated desk fan", tags: ["warmth"],
       what: "Battery-operated fan — a fan that runs on batteries or a charged pack during a power outage.",
       cost: "$10–25 (estimate)",
       costNote: "Retail check, December 2026: O2COOL battery fans, Walmart: 5-in $9.97; 10-in $24.44–34.27. Prices change; confirm before buying.",
       why: "Moves air when the power is out. It does not lower the room to a safe temperature in extreme heat.",
-      safety: "Not a finished shopping card. Fans alone are not enough in dangerous heat. Move to air conditioning early. Confusion or collapse can be heat stroke: call 911 and start cooling as dispatch instructs." })
+      safety: "Use a fan only below 90°F indoors. At 90°F or higher, head to an air-conditioned location." })
   ];
 
   const map = {};
--- a/js/sections.js
+++ b/js/sections.js
@@ -14,26 +14,62 @@
 
   add({
     id: "about",
+    kind: "about",
     nav: "About Us",
     menu: "Start",
     title: "About Us · Our Story",
     lede: "Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.",
-    purpose: "A standalone story of why this guide exists: practical preparedness for apartments, condos, dorms, seniors, students, and smaller homes.",
-    buying: "Nothing on this page is for sale. Safety guidance and printable forms in the rest of the guide stay free.",
-    checklist: [],
-    blocks: [
-      { type: "p", text: "SOS Emergency Solutions was born out of personal experience, concern for family and friends, and the realization that emergency preparedness doesn't have to be complicated, expensive, or intimidating." },
-      { type: "p", text: "Living in Virginia, we have experienced winter storms, ice storms, and unexpected weather events that reinforced the importance of being prepared." },
-      { type: "p", text: "In 2024, Hurricane Helene devastated Western North Carolina. While assisting family members affected by the storm, we gained a greater understanding of the challenges of living without electricity, running water, and internet access for two weeks or longer. Food shortages and limited gasoline supplies made everyday living even more difficult, including keeping generators running." },
-      { type: "p", text: "Even after water service was restored, water still had to be boiled for days." },
-      { type: "p", text: "Imagine having to boil water, wait for it to cool, and then use a bucket to wash your hair or bathe. Imagine not being able to flush your toilet, take a hot shower, prepare a normal meal, or simply connect to the internet to find out what was happening around you." },
-      { type: "p", text: "Everyday conveniences we take for granted suddenly became daily challenges. These were not hypothetical situations. They were real-life experiences that affected people we love." },
-      { type: "p", text: "Much emergency preparedness information is geared toward homeowners with garages, generators, outdoor cooking equipment, and ample storage. But what about apartments, condominiums, college dormitories, and smaller homes? Seniors living independently, students away from home, single adults, and families working within limited budgets?" },
-      { type: "p", text: "We wanted to create something different. SOS Emergency Solutions brings together practical, affordable, and resourceful ideas designed for everyday people living in everyday spaces. Our goal is to help you use what you already own, make informed decisions, and gradually build your emergency supplies at a pace that works for you." },
-      { type: "p", text: "You don't have to prepare for everything today. Every small step makes you a little more prepared than you were yesterday." },
-      { type: "p", text: "We believe preparedness should build confidence, not create anxiety." },
-      { type: "tip", text: "Maintaining dignity. Preserving independence. Building confidence. Simple Prepping. Own Pace. Safer Home. Be prepared, not scared." },
-      { type: "p", text: "The Helene account is our family’s experience. Public records show the scale of the water outage: the City of Asheville lifted its systemwide boil water notice on November 18, 2024, about seven weeks after the storm (U.S. Environmental Protection Agency news release)." }
+    purpose: "Family-owned and built from experience. Free safety guides, checklists, and printable forms for apartments, condos, dorms, adults 55+, and families with babies and littles.",
+    printable: {
+      title: "About Us | Printable Checklist",
+      intro: "New to SOS Emergency Solutions? Print this starter card and check off your first steps at your own pace.",
+      groups: [["At-Home First Steps (Free Today)", "about-h"], ["Go-Bag Essentials (Start Small)", "about-g"]],
+      blanks: {
+        title: "Handwritten Backup Plan",
+        note: "Keep a printed copy by your bed and one in your go-bag. An out-of-area contact can check news, fuel availability, and local resources for you. Call 2-1-1 for local shelter and disaster assistance.",
+        rows: [
+          ["Out-of-area contact", "Phone and text check-in plan"],
+          ["Building manager or RA, utility outage, and non-emergency numbers"],
+          ["Medications, allergies, doctors, and pet care"]
+        ]
+      },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "about-h1", text: "Gather extra blankets, flashlights, spare batteries, and ready-to-eat food you already own" },
+      { id: "about-h2", text: "Test your smoke and carbon monoxide alarms" },
+      { id: "about-h3", text: "Set aside dry wool or fleece layers, warm socks, and hats. Warm the body, not the whole unit." },
+      { id: "about-h4", text: "Build toward at least one gallon of safe water per person per day for drinking, food prep, and basic hygiene. Set aside extra for pets." },
+      { id: "about-g1", text: "Choose a backpack or duffel you already own and check that you can carry it when packed" },
+      { id: "about-g2", text: "Pack a light, whistle, bottles of water, easy-to-eat snacks, and a change of warm socks and layers" },
+      { id: "about-g3", text: "Protect copies of your photo ID and medical list in a waterproof pouch. Pack an emergency prescription supply as arranged with your pharmacist." }
+    ],
+    blocks: [
+      { type: "list", title: "Where This Guide Started", items: [
+        "Virginia ice storms taught us how fast a normal day can turn dark and cold when the power goes out.",
+        "After Hurricane Helene hit Western North Carolina in 2024, our relatives went without power, running water, or internet for two weeks or longer. From Virginia, we followed local news, told them where gas was still available, and ordered supplies to send their way.",
+        "Gas was scarce and store shelves emptied fast. Everyday routines meant cooling boiled water in a bucket to wash hair and figuring out how to flush a toilet without running water. Asheville lifted its systemwide boil-water notice on November 18, 2024, more than seven weeks after the storm reached the city."
+      ] },
+      { type: "links", items: [{ label: "City of Asheville water recovery update", url: "https://www.ashevillenc.gov/news/utility-billing-resumes-post-helene/" }] },
+      { type: "list", title: "Why We Built Something Different", items: [
+        "Most emergency advice assumes you have a garage, yard, generator, and storage space. We built SOS around the space and supplies people actually have.",
+        "Apartment, condo, and dorm residents need supplies that fit and can be used safely indoors.",
+        "Adults 55+ may need lighter supplies within easy reach and a backup plan if the elevator stops.",
+        "Families with babies and littles need safe sleep options, familiar feeding supplies, and a few comforts. Singles, students, and busy families need a plan they can afford."
+      ] },
+      { type: "list", title: "Our Core Beliefs", items: [
+        "Start with what you own. Pull out extra blankets, flashlights, and pantry staples before you spend.",
+        "Keep it safe and practical. Choose battery LED lights, keep generators and outdoor stoves outside, and warm the body, not the whole unit.",
+        "Go at your own pace. Each small step helps you prepare for the next outage."
+      ] },
+      { type: "p", text: "Maintaining dignity. Preserving independence. Building confidence." },
+      { type: "p", text: "We built SOS so that when a storm cuts the power or the water stops running, you already have a plan that fits your home and the people who count on you." },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "xref", items: [
+        ["firstbin", "First Response Bin · Your First Five Minutes"], ["sos17", "Safety First"],
+        ["apartments", "Apartments and Condos"], ["students", "Students and Dorm Rooms"],
+        ["seniors", "Living Independently 55+"], ["babies", "Babies & Littles"], ["families", "Singles and Families"]
+      ] }
     ]
   });
 
@@ -42,27 +78,56 @@
     nav: "First Response Bin",
     menu: "Start",
     title: "First Response Bin · Your First Five Minutes",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "A small, labeled bin for the first minutes of an outage or storm. It is not a go bag and it is not a two-week supply.",
-    buying: "Start with lights and a power bank you may already own. Prices on the cards are planning estimates.",
-    checklist: [
-      { id: "fr-1", text: "Headlamp", productId: "LP-01" },
-      { id: "fr-2", text: "Flashlight or lantern", productId: "LP-03" },
-      { id: "fr-3", text: "Spare batteries", productId: "LP-04" },
-      { id: "fr-4", text: "Charged power bank and cable", productId: "LP-07" },
-      { id: "fr-5", text: "Emergency radio", productId: "CM-NOAA" },
-      { id: "fr-6", text: "Whistle", productId: "CM-WHISTLE" },
-      { id: "fr-7", text: "Written emergency contacts" },
-      { id: "fr-8", text: "Drinking water", productId: "WS-02" },
-      { id: "fr-9", text: "Snack", productId: "EF-10" },
-      { id: "fr-10", text: "Emergency blanket", productId: "WM-MYLAR" }
-    ],
-    blocks: [
-      { type: "p", text: "Gather immediate essentials in a clearly labeled, easy-open bin. Keep it near the front of a bedroom closet or under the bed. Use a waist-height shelf if bending is difficult. Keep a separate light within reach of the bed." },
-      { type: "tip", text: "Check charges and batteries periodically. Return items after use. This is not a Go Bag or an extended home supply kit." },
-      { type: "group", title: "Bin supplies", lead: "The same stable product records used in the modules.", open: true, productIds: ["LP-01", "LP-03", "LP-02", "LP-04", "LP-05", "LP-07", "LP-08", "CM-NOAA", "CM-AMFM", "CM-WHISTLE", "WS-02", "EF-10", "WM-MYLAR"] }
-    ]
-  });
+    lede: "Simple Prepping. Own Pace. Safer Home. A small, labeled bin for the first few minutes of a sudden power outage or storm in your apartment, condo, dorm, or home.",
+    printable: {
+      title: "First Response Bin | Printable checklist",
+      intro: "Print this page and mark your progress as you stock the bin at your own pace. Keep a separate packed go bag ready if you must leave.",
+      groups: [["At-Home Bin Essentials (The First Five Minutes)", "fr-"], ["Go-Bag Essentials (Quick Grab If You Must Leave)", "frg-"]],
+      blanks: { title: "Handwritten Backup Plan", note: "Write these in by hand. Keep one printed copy inside the bin lid and one by your bed. Include 2-1-1 for shelters, warming or cooling centers, and local outage assistance.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Utility outage and local non-emergency numbers"], ["Daily medications, allergies, and pet care instructions"]] },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "fr-1", text: "Hands-free headlamp in the bin and a separate light within reach of the bed", productId: "LP-01" },
+      { id: "fr-2", text: "Backup flashlight or battery LED lantern", productId: "LP-03" },
+      { id: "fr-3", text: "Matching spare AA or AAA batteries in their original packaging", productId: "LP-04" },
+      { id: "fr-4", text: "Charged USB power bank and labeled cable for your phone", productId: "LP-07" },
+      { id: "fr-5", text: "Battery AM/FM or NOAA weather radio for local information", productId: "CM-NOAA" },
+      { id: "fr-6", text: "Emergency whistle to signal someone nearby", productId: "CM-WHISTLE" },
+      { id: "fr-7", text: "Printed emergency contacts inside the lid" },
+      { id: "fr-8", text: "Two or three easy-to-open bottles of drinking water", productId: "WS-02" },
+      { id: "fr-9", text: "Ready-to-eat snacks, such as soft protein or granola bars", productId: "EF-10" },
+      { id: "fr-10", text: "Reflective emergency blanket for quick body warmth", productId: "WM-MYLAR" },
+      { id: "frg-1", text: "Lightweight backpack or duffel you can carry on your exit route" },
+      { id: "frg-2", text: "ID, cash, and spare keys in a waterproof pouch", productId: "PT-POUCH" },
+      { id: "frg-3", text: "Three to seven days of medications if approved by your pharmacist, plus a medical list and any glasses, hearing-aid batteries, or mobility items you need" },
+      { id: "frg-4", text: "Bottled water, snacks, a change of clothes, warm layers, and a rain poncho" },
+      { id: "frg-5", text: "Personal light, whistle, and charged power bank" }
+    ],
+    blocks: [
+      { type: "list", title: "How to Use This Bin", items: [
+        "Keep light, alerts, and a few comfort items together for the first five minutes. Use a separate go bag for evacuation and keep longer-term supplies at home.",
+        "Start with flashlights, spare batteries, and a charging cord you already have. Fill the gaps as your budget allows.",
+        "Keep the bin near the front of the closet, under the bed, or on a waist-height shelf. Keep a separate light within arm’s reach of the bed and keep the exit route clear.",
+        "Check batteries and power bank charge every few months. Restock the bin after each use."
+      ] },
+      { type: "h", text: "Bin Supplies" },
+      { type: "group", title: "Light & Spare Batteries", compact: true, productIds: ["LP-01", "LP-03", "LP-02", "LP-04", "LP-05"] },
+      { type: "group", title: "Phone Power & Weather Alerts", compact: true, productIds: ["LP-07", "LP-08", "CM-NOAA", "CM-AMFM"] },
+      { type: "group", title: "Signal, Water, Snacks & Body Warmth", compact: true, productIds: ["CM-WHISTLE", "WS-02", "EF-10", "WM-MYLAR"] },
+      { type: "p", text: "Use a whistle as a backup signal. For a life-threatening emergency, call 911 if you can. Text only if calling isn’t possible and text-to-911 is available locally." },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "p", text: "Fill out your Emergency Contacts and Medical Information on this device. Tape a printed copy of emergency contacts inside the bin lid." },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos14", "Go Bags (14-item list)"], ["families", "Singles and Families"], ["sos13", "Pets"], ["babies", "Babies & Littles"], ["sos17", "Safety First"]] }
+    ]
+  });
+
+  const firstFive = [
+    { id: "ff-1", text: "1. Gather supplies you have: blankets, flashlights, batteries, and pantry staples." },
+    { id: "ff-2", text: "2. Pick an interior storm room and map two exits if available. Plan for elevator outages. In a fire, use stairs unless firefighters direct otherwise." },
+    { id: "ff-3", text: "3. Check your flashlights and headlamps. Test smoke and carbon monoxide alarms." },
+    { id: "ff-4", text: "4. Count three days of no-cook food. Set aside at least one gallon of safe water per person per day, plus extra for pets." },
+    { id: "ff-5", text: "5. Write down emergency contacts, including an out-of-area contact, doctors, building management or RA, and 2-1-1." }
+  ];
 
   add({
     id: "checklist",
@@ -70,40 +135,104 @@
     nav: "Overall Checklist",
     menu: "Start",
     title: "Overall Checklist",
-    lede: "Short lists from every section, in one place.",
-    purpose: "A single printable pass across the guide. Each module still stands on its own.",
-    buying: "Checking an item here means it is on your plan. “I already own this” on a product card is a separate saved choice."
+    lede: "Simple Prepping. Own Pace. Safer Home. A printable master checklist with the core steps from across the guide.",
+    printable: {
+      title: "Printable Master Checklist",
+      intro: "Print this sheet or check off items on this device as you go.",
+      groups: [["Five Free Steps to Start Today", "ff-"], ["At-Home Essentials (All Units & Households)", "master-h"], ["Go-Bag Essentials (Ready to Leave Fast)", "master-g"]],
+      blanks: { title: "Handwritten Backup Plan", note: "Keep a printed copy near your bed or First Response Bin and another in a waterproof pouch in your go bag. Add 2-1-1 for local shelter, warming or cooling centers, and disaster aid.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Utility outage / Local non-emergency numbers"], ["Outside meeting spot", "Neighborhood backup spot"], ["Helpers for children, pets, or people who need assistance"], ["Medications, doses, allergies, and medical and veterinary contacts"]] },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: firstFive.concat([
+      { id: "master-h1", text: "First Response Bin: Headlamp, flashlight or lantern, batteries, charged power bank, whistle, two or three bottles of water, and snacks within reach." },
+      { id: "master-h2", text: "Lighting & Power: Battery LED lights, matching spare batteries, and labeled cables." },
+      { id: "master-h3", text: "Water & Storage: At least one gallon of safe water per person per day. Keep manageable bottles or jugs on low shelves and plan separately for pets and sanitation." },
+      { id: "master-h4", text: "Emergency Food: Three days of ready-to-eat meals per person and a tested manual can opener." },
+      { id: "master-h5", text: "Warmth & Shelter: Warm the body, not the whole unit. Gather dry blankets, socks, hats, layers, and reflective emergency blankets." },
+      { id: "master-h6", text: "Winter Weatherproofing: Gather draft stoppers, removable window coverings, and extra towels. Keep vents and exits clear." },
+      { id: "master-h7", text: "Sanitation & Hygiene: Bags, toilet paper, unscented wipes, soap, sanitizer, and a bucket or liner plan." },
+      { id: "master-h8", text: "Medical & First Aid: Easy-open kit, emergency prescriptions as agreed with your pharmacist, spare glasses or hearing-aid batteries, and a printed medication list." },
+      { id: "master-h9", text: "Communication & Home Safety: Battery or NOAA radio, working smoke and CO alarms, a fire extinguisher, and room and fridge thermometers." },
+      { id: "master-g1", text: "14-item go bag: Lightweight bag, IDs and documents, cash and keys, medications, paper contacts, water and snacks, headlamp, power bank, whistle, first aid, reflective blanket, poncho, clothes, and hygiene supplies." },
+      { id: "master-g2", text: "Babies & Littles: Feeding supplies, formula if used, diapers, wipes, optional comfort items, and a recent printed photo." },
+      { id: "master-g3", text: "Adults 55+ and mobility needs: Bedside light and whistle, labeled walking aid, incontinence supplies if used, and a named helper." },
+      { id: "master-g4", text: "Pets: Reachable carrier, leash and ID, familiar food, separate water, collapsible bowls, waste supplies, and printed vet records." },
+      { id: "master-g5", text: "Vehicle kit if you drive: Jumper cables, flashlight, scraper or shovel, warm blanket, water, snacks, and first aid supplies." }
+    ]),
+    blocks: [
+      { type: "list", title: "How to Use This Page", items: [
+        "Start free with the five steps below and supplies you already have.",
+        "Print the master sheet and work through one section at a time.",
+        "Focus on battery lighting, no-cook food, safe drinking water, and keeping people warm."
+      ] },
+      { type: "h", text: "Browse Every Section in the App" },
+      { type: "h", text: "Quick Start & Core Supplies" },
+      { type: "xref", items: [["sos17", "Safety First"], ["firstbin", "First Response Bin · Your First Five Minutes"], ["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos03", "Emergency Food"], ["sos04", "Emergency Cooking and Food Preparation"], ["sos05", "Warmth & Shelter"], ["sos08", "Sanitation and Hygiene"], ["sos10", "Medical and First Aid"], ["sos11", "Communication and Home Safety"]] },
+      { type: "h", text: "Home Type & Weather" },
+      { type: "xref", items: [["apartments", "Apartments and Condos"], ["students", "Students and Dorm Rooms"], ["sos06", "Winter Weatherproofing"], ["sos07", "Weather-Specific Emergencies"], ["extreme-heat", "Extreme Heat & Summer Outages"], ["sos12", "Vehicle Preparedness"]] },
+      { type: "h", text: "People, Pets & Evacuation" },
+      { type: "xref", items: [["families", "Singles and Families"], ["seniors", "Living Independently 55+"], ["babies", "Babies & Littles"], ["athomecare", "At-Home Care"], ["sos13", "Pet Preparedness"], ["sos14", "Evacuation and Go Bags"], ["sos16", "Specialty Preparedness Kits"], ["skills", "Practical Skills"]] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "p", text: "Print this master sheet or open a guide for its own checklist. Fill in your household contacts and medical form on this device and print copies for your bedside and go bags." },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"]] }
+    ]
   });
 
   add({
     id: "sos01",
     nav: "SOS-01 Lighting",
     menu: "Modules",
-    title: "SOS-01 · Lighting and Power",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "See and move safely when the power fails, then keep a phone charged. Battery lighting comes first.",
-    buying: "Twenty-one lighting and safety records. Prices are planning estimates, not live quotes. Retailer results are searches, not endorsements. Dollar Tree stock varies. Use its homepage for basic supplies and check locally.",
-    checklist: [
-      { id: "s01-1", text: "Headlamp within reach of the bed", productId: "LP-01" },
-      { id: "s01-2", text: "Room lantern and a backup flashlight", productId: "LP-02" },
-      { id: "s01-3", text: "Spare batteries that match those devices", productId: "LP-04" },
-      { id: "s01-4", text: "Power bank charged, with the right cable", productId: "LP-07" },
-      { id: "s01-5", text: "Smoke alarm and carbon monoxide alarm tested", productId: "LP-19" },
-      { id: "s01-6", text: "Candles and oil lamps are not the routine lighting plan" }
-    ],
-    blocks: [
-      { type: "p", text: "Start with battery-operated lighting, then add rechargeable equipment and backup charging. Keep a hands-free headlamp within reach of your bed. Avoid candles and oil lanterns as routine outage lighting because of fire and burn risks." },
-      { type: "group", title: "Essential lights and charging", productIds: ["LP-01", "LP-02", "LP-03", "LP-04", "LP-05", "LP-07", "LP-08"] },
-      { type: "group", title: "Additional lights and charging", productIds: ["LP-06", "LP-09", "LP-10", "LP-11", "LP-12", "LP-13", "LP-14"] },
-      { type: "group", title: "Advanced power", lead: "Power stations are not automatically suitable for heaters or medical devices.", productIds: ["LP-15", "LP-16"] },
-      { type: "h", text: "Battery inventory example" },
-      { type: "p", text: "Example only. Your devices will differ. Record the device, battery type, quantity, spare sets, expiration, and charging cable." },
-      { type: "list", items: ["Headlamp — AAA — 3", "Lantern — AA — 4", "Flashlight — AA — 2", "Radio — AA — 3", "Thermometer — AAA — 2", "Carbon monoxide detector — AA — 2", "Example total — AA 11 / AAA 5"] },
-      { type: "p", text: "Store batteries cool and dry, away from metal objects. Do not mix old and new cells or different chemistries. Follow the device instructions. Check lights, expiration dates, and charge levels regularly and before storms. Recharge power banks as the manufacturer says. Use compatible chargers. Stop using swollen, damaged, or overheating batteries. Keep charging equipment away from bedding and exits." },
-      { type: "warn", text: "Never use a fuel-burning generator indoors, in a garage, or on an apartment balcony. Keep solar equipment and cables clear of exits." },
-      { type: "h", text: "A $50 illustration, not a calculator" },
-      { type: "p", text: "One example from the pack: a headlamp about $12, batteries about $6, a phone power bank about $22, and five individual gallons of water about $10, for about $50 before tax. The $100 tier adds supplies. It does not replace this set. Five gallons is only a starting water supply. Mark ownership on each card. The prices stay estimates." },
-      { type: "group", title: "Safety equipment, including fuel lamps with links held", lead: "See Safety First (SOS-17) before any fuel-burning product. No specific fuel-burning model is endorsed.", productIds: ["LP-19", "LP-20", "LP-21", "LP-17", "LP-18"] }
+    title: "Lighting and Power",
+    lede: "Simple Prepping. Own Pace. Safer Home. Practical, fire-safe ways to light your home and keep essential devices charged when the power goes out.",
+    purpose: "See and move safely in the dark first. Keep your phone charged and plan separately for supplier-approved backup power for medical devices.",
+    printable: {
+      title: "Lighting and Power | Printable checklist",
+      intro: "A starting sample of helpful options—check what you already own, match spare batteries to your actual devices, and skip the rest.",
+      groups: [["At home", "s01-"], ["Go-bag essentials", "s01g-"]],
+      blanks: { title: "My power & battery plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Spare batteries needed (AA / AAA / C / D)"], ["Utility outage reporting number", "Account #"], ["Heated or powered backup spot (or 2-1-1)"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your power plan."
+    },
+    checklist: [
+      { id: "s01-1", text: "Hands-free LED headlamp within arm’s reach of the bed", productId: "LP-01" },
+      { id: "s01-2", text: "Battery-operated room lantern and a backup LED flashlight in a fixed, easy-to-find spot", productId: "LP-02" },
+      { id: "s01-3", text: "Spare batteries matched to each light, thermometer, radio, and alarm", productId: "LP-04" },
+      { id: "s01-4", text: "Charged USB phone power bank, labeled charging cables, and a wall adapter", productId: "LP-07" },
+      { id: "s01-5", text: "Working smoke alarms and carbon monoxide alarms with fresh battery backup", productId: "LP-19" },
+      { id: "s01-7", text: "Battery motion lights or nightlights along the path to the bathroom and exit", productId: "LP-11" },
+      { id: "s01-8", text: "Battery-operated or hand-crank NOAA weather radio for alerts if cell service drops", productId: "CM-NOAA" },
+      { id: "s01-9", text: "Printed emergency contacts at home and in the go bag, including family, utility outage line, building management, 911, and 2-1-1" },
+      { id: "s01g-1", text: "Small LED flashlight or headlamp with fresh batteries", productId: "LP-03" },
+      { id: "s01g-2", text: "Fully charged phone power bank and the cable that fits your phone", productId: "LP-07" },
+      { id: "s01g-3", text: "Printed emergency contacts, including family, utility outage line, 911, and 2-1-1" },
+      { id: "s01g-4", text: "Spare batteries in their packaging or a battery case, away from loose coins and metal" }
+    ],
+    blocks: [
+      { type: "warn", text: "Use battery LED lights during outages. Keep fuel-burning generators outdoors at least 20 feet from buildings, doors, windows, and vents, with exhaust pointed away. Keep generators out of garages and off balconies." },
+      { type: "list", title: "Start with safe battery lighting", items: [
+        "Choose battery LEDs for routine outage lighting to reduce fire and burn risks.",
+        "Keep a hands-free headlamp beside the bed. Use a lantern for a shared room and keep a backup flashlight in the same easy-to-find spot."
+      ] },
+      { type: "group", title: "Essential lights and charging", compact: true, productIds: ["LP-01", "LP-02", "LP-03", "LP-04", "LP-05", "LP-07", "LP-08"] },
+      { type: "group", title: "Additional lights and charging", compact: true, productIds: ["LP-06", "LP-09", "LP-10", "LP-11", "LP-12", "LP-13", "LP-14", "CM-NOAA"] },
+      { type: "group", title: "Advanced power", compact: true, lead: "Check device wattage and runtime. For medical equipment, confirm backup power with the supplier.", productIds: ["LP-15", "LP-16"] },
+      { type: "h", text: "Track your batteries before a storm" },
+      { type: "p", text: "Check each device for battery type, quantity, or charging cable. Keep a working set and one matching spare set where the device uses replaceable batteries." },
+      { type: "fold", title: "Battery inventory example (sample household)", items: [
+        "Headlamp — 3 AAA",
+        "Room lantern — 4 AA",
+        "Backup flashlight — 2 AA",
+        "Weather radio — 3 AA",
+        "Room thermometer — 2 AAA",
+        "Carbon monoxide alarm — 2 AA",
+        "Sample spare total: 11 AA and 5 AAA."
+      ] },
+      { type: "p", text: "Store spare batteries in their packaging or a battery case in a cool, dry place away from loose metal. Keep battery types and old and new sets separate. Check dates and charge levels before storms." },
+      { type: "list", title: "Charging & power safety", items: [
+        "Recharge power banks as directed and use compatible, undamaged cables. Stop using packs that are unusually hot, smell odd, swell, or look damaged. Charge away from bedding and exits.",
+        "Keep solar-panel cords clear of walking paths and doorways."
+      ] },
+      { type: "group", title: "Safety equipment, including fuel lamps with links held", compact: true, productIds: ["LP-19", "LP-20", "LP-21", "LP-17", "LP-18"] },
+      { type: "xref", items: [["sos17", "Safety First"], ["sos15", "Budget Kits"], ["contacts", "Emergency Contacts"]] }
     ]
   });
 
@@ -111,32 +240,52 @@
     id: "sos02",
     nav: "SOS-02 Water",
     menu: "Modules",
-    title: "SOS-02 · Water and Storage",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "Store enough drinking water to start, without counting wash water as drinking water.",
-    buying: "Fifteen water records. Prices are planning estimates. One gallon weighs about 8.3 pounds. Five gallons weighs about 42 pounds, not counting the container.",
-    checklist: [
-      { id: "s02-1", text: "Plan at least 1 gallon of drinking water per person per day", productId: "WS-01" },
-      { id: "s02-2", text: "Start with three days and work toward 14 when you can" },
-      { id: "s02-3", text: "Five gallons is a useful first purchase, not a complete supply" },
-      { id: "s02-4", text: "Label drinking water and the fill date", productId: "WS-15" },
-      { id: "s02-5", text: "Keep sanitation-only water in a different, labeled container", productId: "WS-13" }
-    ],
-    blocks: [
-      { type: "p", text: "Plan for at least one gallon per person per day for drinking and basic sanitation needs that truly require potable water. Start with three days and work toward 14 days. Allow extra for pets, heat, illness, and individual needs. The calculator below counts a drinking-water minimum only. Add pet and heat needs yourself. Do not type sanitation-only gallons into the drinking total." },
-      { type: "calc" },
-      { type: "group", title: "Start with a manageable supply", open: true, productIds: ["WS-01", "WS-02", "WS-03"] },
-      { type: "group", title: "Storage and dispensing", productIds: ["WS-04", "WS-05", "WS-06", "WS-07", "WS-08"] },
-      { type: "group", title: "Emergency reserves and treatment", productIds: ["WS-09", "WS-10", "WS-11", "WS-12"] },
-      { type: "group", title: "Sanitation and organization", productIds: ["WS-13", "WS-14", "WS-15"] },
-      { type: "h", text: "Safe storage and treatment" },
-      { type: "p", text: "Keep water cool, away from sunlight, fuel, and chemicals. Follow commercial bottle dates. Replace home-filled stored water every six months. Never reuse a container that held toxic substances. Do not drink floodwater or water you suspect of chemical contamination. Boiling and disinfection cannot make that water safe. Follow local boil-water notices." },
-      { type: "p", text: "Expandable storage note: a five-gallon collapsible potable container with a spigot stores empty and can be filled in place before a storm. A full container weighs about 42 pounds. Five stored gallons plus three empty five-gallon containers is 20 gallons of potential capacity, not water you already have." },
-      { type: "links", items: [
-        { label: "CDC emergency water guidance", url: "https://www.cdc.gov/water-emergency/" },
-        { label: "Ready.gov water", url: "https://www.ready.gov/water" }
-      ] },
-      { type: "tip", text: "Cross-reference Seniors (SOS-09) for lifting limits and Safety First (SOS-17) before any fuel-based boiling plan." }
+    title: "Water and Storage",
+    lede: "Simple Prepping. Own Pace. Safer Home. Start with three days of safe water for your household—using bottles, jugs, and small-space backups you can actually lift and store.",
+    purpose: "Keep safe water on hand for drinking, no-cook meals, and basic hygiene when tap water stops or a boil-water advisory hits.",
+    foldChecklist: true,
+    printable: {
+      title: "Water and Storage | Printable checklist",
+      intro: "A starting sample of helpful options—calculate what fits your household size and storage space, and check off what you have ready.",
+      groups: [["At home", "s02-"], ["Go-bag essentials", "s02g-"]],
+      blanks: { title: "My water plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Household size (people + pets)"], ["3-day water goal (gallons)"], ["Local water utility / Building maintenance phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your water plan."
+    },
+    checklist: [
+      { id: "s02-1", text: "Three days of sealed, store-bought water, at least 1 gallon per person per day, in a cool, dark spot", productId: "WS-01" },
+      { id: "s02-4", text: "Manageable gallon jugs or individual water bottles you can lift and store", productId: "WS-02" },
+      { id: "s02-5", text: "Extra water for infant formula if used, pets, hot weather, or medical needs" },
+      { id: "s02-6", text: "Reusable water bottles, a clean pitcher, and electrolyte packets" },
+      { id: "s02-7", text: "Food-grade drinking-water bladder to fill before a predicted storm", productId: "WS-09" },
+      { id: "s02-8", text: "Drinking-water purification tablets or plain, unscented household bleach with a dropper and printed CDC dosing chart", productId: "WS-10" },
+      { id: "s02-9", text: "Printed emergency contacts at home and in your go bag, including water utility, building management, family, 911, and 2-1-1" },
+      { id: "s02g-1", text: "Full reusable water bottle or sealed water bottles or pouches" },
+      { id: "s02g-2", text: "Electrolyte packets and drinking-water purification tablets" },
+      { id: "s02g-3", text: "Printed emergency contacts, including the local water utility and 2-1-1" }
+    ],
+    blocks: [
+      { type: "list", title: "Start with three days of safe water", items: [
+        "Set aside at least 1 gallon of safe water per person per day for drinking, food prep, and basic hygiene. Build gradually toward two weeks.",
+        "Add extra for pets, hot weather, breastfeeding, infant formula if used, or illness.",
+        "Keep sealed water for outages without warning. Choose bottles or gallon jugs you can lift. Store them in a cool, dark place with exits clear. A full five-gallon container weighs about 42 pounds."
+      ] },
+      { type: "group", title: "Bottled water and gallon jugs", compact: true, productIds: ["WS-01", "WS-02"] },
+      { type: "list", title: "Bathtub water (when a storm is coming)", items: [
+        "Fill a clean, food-grade drinking-water bladder with safe cold tap water before the storm. A suitable tub and model can hold 50 gallons or more. Dispense with the spigot or hand pump.",
+        "Plain tub water can pick up soap, shampoo, or cleaning residue. Use it only for flushing when your sewer is working and local guidance allows it."
+      ] },
+      { type: "productLink", productId: "WS-09", retailer: "Amazon", label: "Find bathtub drinking-water bladders on Amazon" },
+      { type: "list", title: "Water heater backup (if you have your own tank)", items: [
+        "An accessible household water heater tank that supplies your taps can provide backup water. A 40-gallon tank is one example. Use your heater’s manual for shutoff and draining instructions. Shut off power or gas as directed and let the water cool completely before opening the drain valve.",
+        "Discard the first draw if it contains sediment. Follow local drinking-water advisories before drinking."
+      ] },
+      { type: "list", title: "Treating questionable water", items: [
+        "If the concern is germs and boiling is unavailable, use drinking-water purification tablets as directed. Read the label for which germs they treat, how much water to treat, and how long to wait.",
+        "Plain, unscented household bleach can disinfect clear water. Use the CDC dosing chart for the right bleach concentration, dose, and wait time.",
+        "Tablets and bleach cannot remove soap, shampoo, heavy metals, or other chemicals. Use another source if floodwater or chemicals may be present. Call 2-1-1 for help locating local resources such as emergency water distribution. Text options vary by area."
+      ] },
+      { type: "productLink", productId: "WS-10", retailer: "Amazon", label: "Find drinking-water purification tablets on Amazon" },
+      { type: "links", items: [{ label: "CDC water disinfection and bleach dosing chart", url: "https://www.cdc.gov/water-emergency/about/index.html" }, { label: "Find local 2-1-1 contact options", url: "https://www.211.org/about-us/your-local-211" }] }
     ]
   });
 
@@ -144,19 +293,40 @@
     id: "sos03",
     nav: "SOS-03 Food",
     menu: "Modules",
-    title: "SOS-03 · Emergency Food",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "Familiar food you can eat with little or no cooking, grouped by what it is and labeled by how you prepare it.",
-    buying: "Buy locally when that is cheaper. Card prices are illustrative, not verified. Common seasonings and snack extras stay on the checklists without their own prices.",
-    checklist: [
-      { id: "s03-1", text: "Three days of food you can eat if the stove is off" },
-      { id: "s03-2", text: "Manual can opener tested", productId: "EF-18" },
-      { id: "s03-3", text: "Each food marked ready to eat, add hot water, heat and serve, or stovetop" },
-      { id: "s03-4", text: "Appliance thermometer for the refrigerator and freezer", productId: "EF-19" },
-      { id: "s03-5", text: "Allergy and medical diets accounted for" }
-    ],
-    blocks: [
-      { type: "p", text: "Start with familiar foods that can be eaten without heat or refrigeration before opening. Choose single portions and easy-open packages when you can. Preparation labels used here: Ready to eat, Add hot water, Heat and serve, Stovetop cooking, or Check the label." },
+    title: "Emergency Food",
+    lede: "Simple Prepping. Own Pace. Safer Home. Familiar, no-cook and low-prep foods built for small kitchens, shared buildings, and power outages.",
+    purpose: "Build a practical, familiar food supply you can eat without a working stove or refrigerator, grouped by food type and labeled by how you prepare it.",
+    printable: {
+      title: "Emergency Food | Printable checklist",
+      intro: "A starting sample of helpful options—every household’s tastes, allergies, and storage space are different, so check what fits your routine and skip the rest.",
+      groups: [["At home", ["s03-1", "s03-2", "s03h-3", "s03-5", "s03-4", "s03h-6", "s03h-7", "s03h-8"]], ["Go-bag essentials", "s03g-"]],
+      blanks: { title: "My pantry plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Current pantry goal (3 days / 7 days / 14 days)"], ["Next stock rotation check date"], ["Dietary / allergy notes"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your pantry plan."
+    },
+    checklist: [
+      { id: "s03-1", text: "Three days of familiar, no-cook food you can eat with the stove and microwave off" },
+      { id: "s03-2", text: "Tested manual can opener, plus pull-tab cans and easy-open pouches where possible", productId: "EF-18" },
+      { id: "s03h-3", text: "Single-serving portions to avoid leftovers that need refrigeration" },
+      { id: "s03-5", text: "Allergy, medical, infant (ready-to-feed formula if used), and pet diets accounted for" },
+      { id: "s03-4", text: "Appliance thermometers in the refrigerator and freezer", productId: "EF-19" },
+      { id: "s03h-6", text: "Disposable plates, bowls, cups, utensils, and heavy-duty trash bags to save water on dishes" },
+      { id: "s03h-7", text: "Food stored within easy reach" },
+      { id: "s03h-8", text: "Printed emergency contacts at home and in the go bag, including family, pharmacy, 911, and 2-1-1 for food or shelter assistance" },
+      { id: "s03g-1", text: "Three days of lightweight, ready-to-eat snacks, such as protein bars, nut butter packets, trail mix, crackers, or applesauce pouches" },
+      { id: "s03g-2", text: "Reusable water bottle and electrolyte packets" },
+      { id: "s03g-3", text: "Manual can opener, travel spoon or spork, and napkins or wipes" },
+      { id: "s03g-4", text: "Allergy or medical diet notes and printed emergency contacts, including 2-1-1" }
+    ],
+    blocks: [
+      { type: "warn", text: "Keep the fridge and freezer closed. A closed fridge stays cold for about 4 hours. Discard perishables that have been above 40°F for 2 hours or more. Never taste food to check if it’s safe." },
+      { type: "h", text: "How this guide is organized" },
+      { type: "p", text: "Start with familiar foods that need no heat or refrigeration before opening. Choose single portions and easy-open packages." },
+      { type: "list", items: [
+        "Ready to eat — open and eat.",
+        "Add hot water — use safe water from a thermos filled before the outage or a permitted electric kettle, as the package directs.",
+        "Heat and serve / stovetop cooking — save for when power returns or you can cook safely outdoors.",
+        "Check the label — verify storage and preparation instructions."
+      ] },
       { type: "group", title: "Protein", lead: "Ready-to-eat protein first.", productIds: ["EF-01", "EF-02", "EF-04", "EF-09", "EF-12"], items: [
         { id: "s03-pro-1", text: "Shelf-stable meats for later sandwiches — ready to eat only if the label says shelf-stable before opening." }
       ] },
@@ -169,14 +339,14 @@
       { type: "group", title: "Produce", productIds: ["EF-06", "EF-07"], items: [
         { id: "s03-pr-1", text: "Fresh fruit before a predicted storm — ready to eat. Use it first. It will not keep like cans." }
       ] },
-      { type: "group", title: "Milk alternatives", lead: "Shelf-stable dairy milk and plant milk are separate records.", productIds: ["EF-08", "EF-08P"] },
+      { type: "group", title: "Milk alternatives", productIds: ["EF-08", "EF-08P"] },
       { type: "group", title: "Supplements", lead: "Nutrition shakes and electrolyte packets. Not a medical nutrition plan.", productIds: ["EF-09", "VH-ELEC"] },
       { type: "group", title: "Pantry staples", productIds: ["EF-14", "EF-15", "EF-18"] },
       { type: "group", title: "Beverages", productIds: ["EF-16"], items: [
         { id: "s03-bev-1", text: "Cocoa and powdered cider — add hot water, only with safe water and a safe way to heat it." }
       ] },
       { type: "group", title: "Snacks", productIds: ["EF-05", "EF-10", "EF-11", "EF-12"], items: [
-        { id: "s03-sn-1", text: "Sweets and salty snacks you already like, ready to eat: milk or dark chocolate, candy, cookies, mints, shelf-stable gelatin or pudding cups, chips, pretzels, popcorn, savory crackers, snack mixes. No individual prices in the pack." }
+        { id: "s03-sn-1", text: "Sweets and salty snacks you already like, ready to eat: milk or dark chocolate, candy, cookies, mints, shelf-stable gelatin or pudding cups, chips, pretzels, popcorn, savory crackers, snack mixes." }
       ] },
       { type: "group", title: "Seasonings", lead: "Common household items. No individual prices or retailer cards.", items: [
         { id: "s03-se-1", text: "Sugar or other sweetener — ready to use." },
@@ -193,14 +363,23 @@
         { id: "s03-sw-4", text: "Shelf-stable cheese — ready to eat only if the package says it is shelf-stable before opening." }
       ] },
       { type: "h", text: "Build a 7- or 14-day pantry" },
-      { type: "p", text: "Example for one adult: plan three meals and snacks per day. This is a shopping framework, not a prescribed diet. Adjust for energy, medical, and dietary needs." },
-      { type: "list", items: ["Breakfast portions — 7 days: 7 · 14 days: 14", "Lunch portions — 7 · 14", "Dinner portions — 7 · 14", "Fruit or vegetable sides — 14 · 28", "Snack portions — 14 · 28"] },
-      { type: "h", text: "Example no-cook day" },
-      { type: "p", text: "Breakfast: shelf-stable milk, cereal, and a fruit cup. Lunch: tuna pouch, crackers, and applesauce. Dinner: ready-to-eat beans, canned vegetables, and crackers. Snacks: nut butter, a nutrition shake, or bars. Adjust the amounts to the person eating." },
-      { type: "h", text: "Food safety" },
-      { type: "p", text: "Use easy-open single servings, familiar textures, and foods that match allergies or medical diets. Store food within easy reach. Rotate stock. Follow package dates. Discard leaking, bulging, or badly damaged cans. Refrigerate opened perishable food promptly, or throw leftovers out if you cannot keep them cold." },
-      { type: "warn", text: "During an outage, an unopened refrigerator generally keeps food cold for about four hours. A full freezer is about 48 hours, and a half-full freezer about 24 hours. Discard refrigerated perishable food after 4 hours without power, or once it has been above 40°F for 2 hours or more. Never taste food to decide if it is safe. Use safe refrigerated food first. Source: USDA Food Safety and Inspection Service and FoodSafety.gov power-outage guidance. Follow local health instructions if they differ." },
-      { type: "group", title: "Cold-storage thermometer", productIds: ["EF-19"] }
+      { type: "p", text: "Start with three days of no-cook food and build gradually. Here’s a starting point for one adult. Adjust for energy, medical, and dietary needs." },
+      { type: "table", head: ["Portions", "7 days", "14 days"], rows: [["Breakfast", "7", "14"], ["Lunch", "7", "14"], ["Dinner", "7", "14"], ["Fruit or vegetable sides", "14", "28"], ["Snacks", "14", "28"]] },
+      { type: "list", title: "Example no-cook day", items: [
+        "Breakfast — shelf-stable milk, cereal, and a fruit cup.",
+        "Lunch — tuna or chicken pouch, crackers, and applesauce.",
+        "Dinner — ready-to-eat seasoned beans, canned vegetables, and crackers.",
+        "Snacks — nut butter packet, nutrition shake, or protein bar."
+      ] },
+      { type: "list", title: "Outage food safety", items: [
+        "Keep doors closed. An unopened fridge stays cold for about 4 hours, a full freezer about 48 hours, and a half-full freezer about 24 hours.",
+        "Discard refrigerated perishables after 4 hours without power unless they stayed at 40°F or below. Discard perishables exposed to temperatures above 40°F for 2 hours or more. Never taste food to test its safety.",
+        "Eat safe refrigerated items first. Choose single portions, discard leaking, bulging, or badly dented cans, and rotate stock by package dates.",
+        "Use charcoal grills and propane camp stoves outdoors. Keep gas ovens off for room heating."
+      ] },
+      { type: "links", items: [{ label: "Food safety during a power outage (FoodSafety.gov)", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }] },
+      { type: "xref", items: [["sos17", "Safety First"], ["sos04", "Emergency Cooking"]] },
+      { type: "group", title: "Cold-storage thermometer", compact: true, productIds: ["EF-19"] }
     ]
   });
 
@@ -208,35 +387,65 @@
     id: "sos04",
     nav: "SOS-04 Cooking",
     menu: "Modules",
-    title: "SOS-04 · Emergency Cooking and Food Preparation",
-    lede: "Carbon monoxide safety first. Cooking only. This page is not a room-heating guide.",
-    purpose: "Heat water or food only with equipment that is actually allowed in your home. Ready-to-eat food remains the simplest backup.",
-    buying: "Fuel-burning stoves, canned heat, lamp-style fuels, and the Vesta cooker have no retailer links until residential suitability and the approved fuel are verified. Electric options keep search links.",
-    checklist: [
-      { id: "s04-1", text: "Carbon monoxide alarm that works in an outage", productId: "LP-19" },
+    title: "Emergency Cooking and Food Preparation",
+    lede: "Carbon monoxide safety first. Prepare food and hot drinks safely during an outage.",
+    purpose: "Heat water or food only with equipment approved for your home and allowed by building rules. Keep ready-to-eat meals as your simplest backup.",
+    foldChecklist: true,
+    printable: {
+      title: "Emergency Cooking and Food Preparation | Printable checklist",
+      intro: "A starting sample of helpful options—check what fits your kitchen and building rules, and skip the rest.",
+      groups: [["At home", "s04-"], ["Go-bag essentials", "s04g-"]],
+      blanks: { title: "My kitchen backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Safe hot-water backup (thermos / permitted electric kettle)"], ["Nearest campus or community warming/dining hub"], ["Emergency contact", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "s04-1", text: "Battery-backed carbon monoxide alarm installed and tested", productId: "LP-19" },
       { id: "s04-2", text: "Smoke alarm tested", productId: "LP-20" },
-      { id: "s04-3", text: "Fire extinguisher location known — leave if the fire is not small", productId: "EC-EXT" },
-      { id: "s04-4", text: "No-cook meals available", productId: "EF-03" },
-      { id: "s04-5", text: "Manual can opener", productId: "EF-18" },
-      { id: "s04-6", text: "Thermos, if you will heat water once", productId: "EC-THERMOS" },
-      { id: "s04-7", text: "Safe drinking water", productId: "WS-01" },
-      { id: "s04-8", text: "Disposable dining supplies, if you want to save wash water" },
-      { id: "s04-9", text: "Cooler and appliance thermometer", productId: "EF-19" }
-    ],
-    blocks: [
-      { type: "warn", text: "Use only equipment and fuel expressly approved for the residential indoor use you intend, and only where housing rules permit. Follow ventilation and clearance instructions. Alarms do not make outdoor-only equipment safe indoors. Never leave fuel burning unattended. If carbon monoxide rises, stop use if you can do that safely and move to fresh air. If an alarm sounds, evacuate and call 911 from outside. Never use outdoor-only combustion indoors, in a tent, or in a dorm. Room heating belongs on SOS-05, not here." },
-      { type: "group", title: "1. Safety equipment first", open: true, productIds: ["LP-19", "EC-MON", "LP-21", "LP-20", "EC-EXT"] },
-      { type: "group", title: "2. Canned heat and related equipment — links held", lead: "Sterno is a brand of canned heat. Gel and wick fuels are separate. These links stay off.", productIds: ["EC-STERNO", "EC-WICK", "EC-STAND", "EC-CHAF", "EC-RECHAF", "EC-FONDUE", "EC-THERMOS"] },
-      { type: "group", title: "3. Portable stoves — links held", lead: "Butane, alcohol, and Vesta equipment stay unlinkable until the exact model and fuel are verified. The stove and the fuel are separate records.", productIds: ["EC-BUTANE", "EC-BUTFUEL", "EC-ALC", "EC-ALCFUEL", "EC-VESTA"] },
-      { type: "group", title: "4. Electric and no-cook alternatives", productIds: ["EC-KETTLE", "EC-PLATE", "LP-15", "EF-18", "EF-03"] },
-      { type: "p", text: "A manual can opener and, only if you already have a safe stovetop method, a compatible stovetop coffee percolator are mentioned in the pack. No price or link was supplied for a percolator, so it is not a finished product card. Check what you already own before you buy anything." },
-      { type: "h", text: "5. Make the most of hot water" },
-      { type: "p", text: "Instant coffee, tea, hot chocolate, powdered cider, instant oatmeal, grits, instant potatoes, bouillon, and instant soups. Follow the package. Some of these still need cooking beyond hot water. Use safe drinking water. See SOS-03 for preparation labels." },
-      { type: "h", text: "6. Conserve water and protect food" },
-      { type: "p", text: "Disposable dining supplies, with no individual prices: paper plates, bowls, cups suitable for hot or cold drinks, plastic utensils, napkins, paper towels, and heavy-duty garbage bags. Disposable aluminum pans reduce cleanup. Shop Dollar Tree, Walmart, or Amazon and check what is actually on the shelf." },
-      { type: "p", text: "Keep a cooler, ice packs, and an appliance thermometer. An unopened refrigerator generally stays cold about four hours. A full freezer is about 48 hours, and a half-full freezer about 24 hours. Keep perishable food at or below 40°F. Never taste food to test it." },
-      { type: "group", title: "Cooler supplies", productIds: ["EC-COOLER", "EC-ICE", "EF-19"] },
-      { type: "tip", text: "See Safety First (SOS-17) before you purchase or use any fuel-burning product." }
+      { id: "s04-3", text: "Household fire extinguisher kept near an exit", productId: "EC-EXT" },
+      { id: "s04-4", text: "Ready-to-eat meals set aside", productId: "EF-03" },
+      { id: "s04-5", text: "Tested manual can opener, plus pull-tab cans or pouches", productId: "EF-18" },
+      { id: "s04-6", text: "Insulated thermos to fill with hot water before a predicted outage", productId: "EC-THERMOS" },
+      { id: "s04-7", text: "Safe drinking water in manageable jugs or bottles", productId: "WS-01" },
+      { id: "s04-8", text: "Disposable plates, bowls, cups, utensils, napkins, and heavy-duty trash bags" },
+      { id: "s04-9", text: "Cooler, ice packs, and appliance thermometers for the refrigerator and freezer", productId: "EF-19" },
+      { id: "s04-10", text: "Printed emergency contacts at home and in the go bag, including family, poison control, building management, 911, and 2-1-1" },
+      { id: "s04g-1", text: "Ready-to-eat snacks and single-serving meals" },
+      { id: "s04g-2", text: "Reusable water bottle and electrolyte packets" },
+      { id: "s04g-3", text: "Manual can opener, travel spork, and wipes or napkins" },
+      { id: "s04g-4", text: "Printed emergency contacts, including 911 and 2-1-1" }
+    ],
+    blocks: [
+      { type: "warn", text: "Keep grills, charcoal, and camp stoves outdoors, away from enclosed balconies, garages, and tents. Use only cooking equipment and fuel approved for the intended indoor use and permitted by housing rules. If a CO alarm sounds, get everyone outside and call 911." },
+      { type: "p", text: "Carbon monoxide (CO) is a poisonous gas you can’t see, smell, or taste. It can build up indoors when fuel burns. A CO alarm does not make outdoor cooking equipment safe indoors." },
+      { type: "p", text: "The CDC reports that accidental carbon monoxide poisoning from causes other than fires kills more than 400 people in the U.S. each year." },
+      { type: "list", title: "What to eat first", items: [
+        "Fridge first. Use perishables while they’re still safe.",
+        "Freezer next. Use food that still has ice crystals or is 40°F or below.",
+        "Save canned goods and other shelf-stable food for last."
+      ] },
+      { type: "group", title: "Safety equipment first", compact: true, productIds: ["LP-19", "EC-MON", "LP-21", "LP-20", "EC-EXT"] },
+      { type: "h", text: "Canned heat and related equipment" },
+      { type: "p", text: "Shopping links are held for Sterno gel, wick canned heat, stands, fondue sets, and liquid fuels until the exact setup and approved fuel are verified for residential use. Check housing rules and stay with any open flame." },
+      { type: "h", text: "Portable stoves" },
+      { type: "p", text: "Keep propane, butane, and alcohol camp stoves, Vesta cookers, and charcoal grills outdoors. Fuel-burning stove links are held pending exact-model safety verification." },
+      { type: "list", title: "Electric and no-cook alternatives", items: [
+        "Try canned proteins, beans, nut butter, crackers, or ready-to-eat pouches when cooking is unavailable.",
+        "If your housing allows it, an auto-shutoff electric kettle can run on a power station rated for that kettle’s wattage. Check what you already have, including a manual can opener or a percolator you can use with an approved heat source."
+      ] },
+      { type: "group", title: "Electric and no-cook supplies", compact: true, productIds: ["EC-KETTLE", "EC-PLATE", "EC-THERMOS", "EF-18"] },
+      { type: "list", title: "Make the most of hot water", items: [
+        "Fill a thermos with safe hot water before the outage, or use a permitted electric kettle if power is available.",
+        "Try instant coffee, tea, cocoa, powdered cider, oatmeal, grits, instant potatoes, bouillon, or cup soups.",
+        "Check the package. Some instant foods need to simmer. Use safe drinking water."
+      ] },
+      { type: "list", title: "Conserve water and protect food", items: [
+        "Disposable plates, cups, utensils, napkins, paper towels, pans, and heavy-duty bags can save wash water. Look for packs at Dollar Tree, Walmart, or Amazon.",
+        "Keep the fridge and freezer closed. A closed fridge stays cold for about 4 hours, a full freezer about 48 hours, and a half-full freezer about 24 hours.",
+        "Use a cooler with ice and a thermometer to keep perishables at 40°F or below. Never taste food to test its safety."
+      ] },
+      { type: "productLink", productId: "EF-19", retailer: "Amazon", label: "Find a refrigerator thermometer on Amazon" },
+      { type: "group", title: "Cooler supplies", compact: true, productIds: ["EC-COOLER", "EC-ICE", "EF-19"] },
+      { type: "xref", items: [["sos03", "Emergency Food and food safety"], ["sos05", "Warmth & Shelter"], ["sos17", "Read Safety First before purchasing or using fuel-burning equipment"]] }
     ]
   });
 
@@ -244,50 +453,68 @@
     id: "sos05",
     nav: "SOS-05 Warmth",
     menu: "Modules",
-    title: "SOS-05 · Warmth & Shelter",
-    lede: "Room warmth and body warmth only. Cooking fuel is on SOS-04. Safety rules are on SOS-17.",
-    purpose: "Keep people warm in one accessible room. Do not try to heat the whole apartment. Do not use outdoor or fuel-burning heaters for this job.",
-    buying: "Start with what you already own. Prices are planning estimates.",
-    checklist: [
-      { id: "s05-4", text: "Hat, dry socks, and loose layers", productId: "WM-HAT" },
-      { id: "s05-1", text: "Choose one accessible room and keep the exit clear" },
-      { id: "s05-2", text: "Layer bedding you already own, then add a bag or blanket only if you need it", productId: "WM-BLANKET" },
-      { id: "s05-3", text: "Room thermometer with a large display", productId: "WM-THERM" },
-      { id: "s05-5", text: "A backup heated place to go, plus a way to get there" },
-      { id: "s05-6", text: "Smoke and carbon monoxide alarms working", productId: "LP-19" },
-      { id: "s05-7", text: "No fuel-burning heater, oven, grill, or candle used as heat" }
-    ],
-    blocks: [
-      { type: "p", text: "Concentrate on keeping people warm, not on heating every room. Close unused rooms. Gather bedding, water, lighting, medications, and a phone in the room you chose. See SOS-06 for draft control." },
-      { type: "group", title: "1. Dress for warmth first", open: true, lead: "Start with thermal layers, warm socks, slippers, hats, gloves, scarves and outerwear. Dry, loose layers keep body heat in; change damp clothing promptly.", productIds: ["WM-BASE", "WM-SOCKS", "WM-HAT", "OW-GLOVE", "WM-HAND", "WM-TOE"] },
-      { type: "h", text: "Start with what you already own" },
-      { type: "p", text: "Gather blankets, quilts, dry cardboard only where it is suitable, storage containers, warm clothing, socks, hats, and a thermometer if you have one. Use a thermos you already own for a warm drink. Identify the warm room and a backup heated location. Keep a clear walking path and a headlamp within reach. Start with what you already own." },
-      { type: "tip", text: "Build gradually. A $25 illustration from the pack: draft stopper about $8, warm socks about $7, reflective blanket about $5, thermometer about $5. A $50–$100 illustration adds a sleeping bag or more bedding, thermal curtains, or a covered hot water bottle if you actually need them. Buy the gap, not the whole list. Dollar Tree may carry basic hats, gloves, and reflective blankets in season. Check locally." },
-      { type: "group", title: "2. Create a warm room", productIds: ["WM-THERM", "WM-DRAFT", "WM-CURTAIN"] },
-      { type: "h", text: "3. Winterize the sleeping space" },
-      { type: "p", text: "Insulate below. Layer above. Shelter around. Dress for warmth. Warm from within. A resting adult produces roughly 70–100 watts of metabolic heat. A small ventilated shelter may hold some of that heat, but the gain varies. It is not a substitute for a safe indoor temperature." },
-      { type: "list", items: [
-        "Insulate below — a dry wool blanket, fleece, or quilt under you, secured under the fitted sheet if you can. Optional dry, flat cardboard between mattress and foundation only if the manufacturer allows it. Under-bed storage may cut a draft, but the thermal benefit is uncertain. Keep ventilation, mattress support, and exits. Keep combustibles away from heaters.",
-        "Layer above — quilts and blankets you own, plus a sleeping bag, wool or fleece, or a reflective blanket if you need them. Keep reflective material off the face and away from flames.",
-        "Shelter around — a substantial double-wall cold-weather tent only after you verify it. Never seal vents. Never use a flame or heater inside any tent.",
-        "Bed placement — preferred for many older adults when the shelter is made for a bed and you can get in and out at bed height by yourself. Check mattress fit, ceiling-fan clearance, assembly, and the path to the bathroom. Do not improvise an unstable camping tent on a bed.",
-        "Floor placement — only if you can get up from the floor safely. Cold air and cold floors pull heat away. Use rugs, dry cardboard, foam, or an insulated pad under bedding. An ordinary air mattress alone may not insulate."
-      ] },
-      { type: "group", title: "Sleeping supplies", productIds: ["WM-BAG", "WM-BLANKET", "WM-MYLAR", "WM-TENT", "WM-BED", "WM-PAD"] },
-      { type: "group", title: "4. Localized warmth", productIds: ["WM-BOTTLE", "WM-HCLOTH", "WM-HBLANK"] },
-      { type: "h", text: "5. Warm from within" },
-      { type: "p", text: "Warm drinks and a normal meal give modest, temporary comfort and energy for the heat your body already makes. Sip warm tea, coffee, cocoa, broth, or cider. Eat soup, oatmeal, or grits if you can prepare them safely. Stay hydrated. Do not use alcohol as a warming strategy. A warm drink cannot fix an unsafe room temperature. See SOS-04 before you heat water." },
-      { type: "group", title: "Thermos", productIds: ["EC-THERMOS"] },
-      { type: "group", title: "6. Electric heating and power", lead: "Fuel-burning heaters are not listed as products. Do not buy one from this guide.", productIds: ["LP-15", "WM-EHEAT"] },
-      { type: "warn", text: "Fuel-burning heaters: no product and no purchase link until an indoor-use listing, the instructions, the building rules, and the ventilation requirements are verified for that exact heater. Never use outdoor heaters, grills, ovens, candles, or improvised flame heaters to warm a room. Never run combustion equipment while you sleep or inside a tent. See Safety First (SOS-17)." },
-      { type: "group", title: "7. Alarms and the decision to leave", productIds: ["LP-20", "LP-19"] },
-      { type: "p", text: "Plan a heated destination, transportation, pet arrangements, and check-ins. Older adults and people with medical conditions may become dangerously cold sooner. Seek warmth early. Confusion, slurred speech, or unusual drowsiness can be hypothermia: call 911." },
-      { type: "h", text: "Senior and mobility notes" },
-      { type: "p", text: "Prefer bed-height sleeping, easy zippers, lightweight bedding, storage you can reach, and a large-display thermometer. Avoid trip hazards, heavy lifting, a hard tent setup, and hot items on fragile skin. Arrange a check-in and help moving before the apartment is unsafe." },
-      { type: "h", text: "Babies and children" },
-      { type: "p", text: "Babies lose heat quickly. Watch the room thermometer and how your child is doing, and go to a heated place while travel is safe. The sleeping bags, emergency blankets, bed tents and heated items on this page are for older children and adults, not for babies under one." },
-      { type: "p", text: "For every sleep, place a baby on their back in their own crib, bassinet or portable play yard with a firm, flat mattress and only a fitted sheet. A properly fitted, unweighted sleep sack can add warmth. Keep the sleep space free of soft objects and loose bedding." },
-      { type: "xref", items: [["babies", "Babies & Kids"]] },
+    title: "Warmth & Shelter",
+    lede: "Warm the body, not the whole unit. Practical, indoor-safe ways to hold in heat and know when to head somewhere warm. See Emergency Cooking for food preparation and Safety First for fire and carbon monoxide.",
+    purpose: "Keep everyone warm in one accessible room using layers, insulated bedding, and safe indoor habits—with a clear backup plan before indoor temperatures drop too low.",
+    warmingCenterHelp: true,
+    foldChecklist: true,
+    printable: {
+      title: "Warmth & Shelter | Printable checklist",
+      intro: "A starting sample of helpful options—start with what you already own, and check off what fits your household.",
+      groups: [["At home", "s05-"], ["Go-bag essentials", "s05g-"]],
+      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated place to stay (friend, hotel, or warming center)"], ["Ride / Accessible transport", "Phone"], ["Check-in buddy", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "s05-6", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
+      { id: "s05-1", text: "One small, accessible room with a clear path to the bathroom and exit" },
+      { id: "s05-4", text: "Thermal base layers, dry socks, warm hat, gloves, and nonslip footwear", productId: "WM-BASE" },
+      { id: "s05-2", text: "Extra blankets, quilts, sleeping bag, or pop-up tent for body warmth", productId: "WM-BLANKET" },
+      { id: "s05-3", text: "Easy-to-read battery room thermometer and spare batteries", productId: "WM-THERM" },
+      { id: "s05-8", text: "Headlamp, battery lantern, and charged power bank within reach", productId: "LP-01" },
+      { id: "s05-9", text: "Insulated thermos to fill with a hot drink before the power goes out", productId: "EC-THERMOS" },
+      { id: "s05-10", text: "Printed emergency contacts at home and in your go bag, including family, your ride, building management, 911, and 2-1-1" },
+      { id: "s05g-1", text: "Warm outerwear, slip-resistant boots, dry socks, gloves, and a hat" },
+      { id: "s05g-2", text: "Water, easy-open snacks, and a multi-day supply of medications" },
+      { id: "s05g-3", text: "Phone, charging cable, charged power bank, and small flashlight" },
+      { id: "s05g-4", text: "Printed emergency contacts, including your heated backup spot and 2-1-1" }
+    ],
+    blocks: [
+      { type: "warn", text: "Fire and carbon monoxide: Keep generators, grills, camp stoves, and outdoor heaters outside. Use battery lights and keep ovens off for heating. Keep fuel-burning equipment out of tents and turn it off before sleeping. If a CO alarm sounds, get outside and call 911." },
+      { type: "warn", text: "Hypothermia: Babies, older adults, and people with some medical conditions are especially vulnerable. Call 911 for suspected hypothermia, including confusion, slurred speech, unusual drowsiness, or loss of coordination." },
+      { type: "p", text: "Carbon monoxide (CO) is a poisonous gas you can’t see, smell, or taste. It can build up indoors when fuel burns." },
+      { type: "list", title: "Dress for warmth first", items: [
+        "Start with loose, dry thermal layers, socks, slippers, a hat, and gloves. Change damp or sweaty layers promptly.",
+        "Use hand and toe warmers according to their labels. Reduced sensation or poor circulation can make burns harder to notice. Keep packets off bare skin and avoid using them while asleep."
+      ] },
+      { type: "group", title: "Clothing and warmers", compact: true, productIds: ["WM-BASE", "WM-SOCKS", "WM-HAT", "OW-GLOVE", "WM-HAND", "WM-TOE"] },
+      { type: "list", title: "Create one small warm room", items: [
+        "Pick a small room with few windows. Close off unused rooms and bring bedding, safe water, battery lights, medications, and a phone.",
+        "Block drafts with rolled towels or removable window film. Keep exits, vents, sprinklers, and detectors clear."
+      ] },
+      { type: "list", title: "Winterize your sleeping space", items: [
+        "Insulate below. Put dry wool, fleece, or a quilt under the fitted sheet. If you sleep on the floor, add an insulated pad under your bedding.",
+        "Layer above. Use quilts, blankets, or a sleeping bag. Keep reflective blankets clear of your face and away from heat sources.",
+        "Shelter around. A small, ventilated indoor tent can help retain body heat. Use a bed-height model made for your mattress only if it’s easy to exit. Keep tent vents open and heaters and flames outside."
+      ] },
+      { type: "list", title: "Localized warmth & warming from within", items: [
+        "Use a covered hot water bottle or air-activated hand warmers according to the package directions.",
+        "Warm tea, broth, cocoa, or a safely prepared meal can be comforting. Stay hydrated and skip alcohol as a way to warm up."
+      ] },
+      { type: "list", title: "Safe heat & carbon monoxide protection", items: [
+        "Choose blankets, clothing, and battery lights for indoor warmth and lighting. Read Safety First before using fuel-burning equipment."
+      ] },
+      { type: "list", title: "Alarms & knowing when to leave", items: [
+        "Keep smoke and CO alarms working with backup batteries. Check the room thermometer and arrange a heated place, a ride, a pet plan, and a check-in buddy before roads get icy.",
+        "Keep one printed contact list at home and one in your go bag. Include 911 for emergencies and 2-1-1 for help finding a warming center or local transportation. Text options vary by area.",
+        "Call 911 if you suspect hypothermia. Act on symptoms such as confusion, slurred speech, unusual sleepiness, or loss of coordination."
+      ] },
+      { type: "h", text: "Senior & mobility notes" },
+      { type: "p", text: "If getting up from the floor is difficult, use your own bed or recliner. Choose lightweight layers, easy zippers, reachable storage, and a large-display thermometer. Arrange a check-in and accessible ride early." },
+      { type: "h", text: "Babies & Littles" },
+      { type: "p", text: "Babies lose heat quickly. Watch the room temperature and move to a heated place while travel is safe. For babies under one, use dry, fitted layers and an unweighted sleep sack in their own firm, flat, clear sleep space, separate from tents and loose blankets." },
+      { type: "group", title: "Warm-room and bedding supplies", compact: true, productIds: ["WM-THERM", "WM-DRAFT", "WM-BAG", "WM-BLANKET", "WM-BED", "WM-BOTTLE", "WM-EHEAT", "EC-THERMOS"] },
+      { type: "xref", items: [["babies", "Babies & Littles"], ["seniors", "Living Independently 55+"], ["sos06", "Weatherproofing"], ["sos04", "Emergency Cooking"], ["sos17", "Safety First"], ["contacts", "Emergency Contacts"]] }
     ]
   });
 
@@ -295,38 +522,53 @@
     id: "sos06",
     nav: "SOS-06 Weatherproofing",
     menu: "Modules",
-    title: "SOS-06 · Weatherproofing",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "Keep the warmth or coolness you already have, with removable, renter-friendly steps. Start with the room you use most.",
-    buying: "Illustrative US estimates, not verified offers. Outdoor winter access supplies from the supplement are included here and repeated on SOS-07, SOS-09, SOS-12, and SOS-16.",
-    checklist: [
-      { id: "s06-1", text: "Treat the room you actually use before you buy for every window" },
-      { id: "s06-2", text: "Escape windows, vents, and sprinklers stay usable", productId: "WP-FILM" },
-      { id: "s06-3", text: "Smoke and carbon monoxide alarms still work", productId: "LP-19" },
-      { id: "s06-4", text: "Locate ice cleats, boots, and gloves", productId: "OW-CLEAT" },
-      { id: "s06-5", text: "Shovel, approved ice melt, and traction sand only for small areas you are allowed to treat", productId: "OW-SHOVEL" },
-      { id: "s06-6", text: "Windshield cover or a safely secured tarp, plus scraper and de-icer, before a storm", productId: "OW-COVER" },
-      { id: "s06-7", text: "Read management notices. Arrange help if you cannot reach the vehicle safely" }
-    ],
-    blocks: [
+    title: "Winter Weatherproofing",
+    lede: "Simple Prepping. Own Pace. Safer Home. Hold in the warmth you already have using removable, renter-friendly winter steps.",
+    purpose: "Seal drafts in the one room you use most. Follow your lease, keep escape routes clear, and ask for help reaching high windows.",
+    printable: {
+      title: "Winter Weatherproofing | Printable checklist",
+      intro: "A starting sample of helpful options—start with curtains, towels, and blankets you already own, and check off what fits your space.",
+      groups: [["Inside your home", ["s06-1", "s06-i1", "s06-i2", "s06-2", "s06-3", "s06-i3", "s06-i4"]], ["Outdoor & vehicle access", ["s06-4", "s06-6", "s06-5", "s06-o1", "s06-7"]]],
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "s06-1", text: "One main living or sleeping room chosen to seal first" },
+      { id: "s06-i1", text: "Rolled towels, draft stoppers, or spare blankets for drafty doors and windows" },
+      { id: "s06-i2", text: "Removable window film, weatherstripping, or a tension rod and curtain if needed", productId: "WP-FILM" },
+      { id: "s06-2", text: "Escape windows, air vents, radiators, and sprinklers clear and usable" },
+      { id: "s06-3", text: "Working smoke and carbon monoxide alarms with fresh battery backup", productId: "LP-19" },
+      { id: "s06-i3", text: "Battery room thermometer in your main room", productId: "WM-THERM" },
+      { id: "s06-i4", text: "Printed contacts at home and in the go bag, including management, emergency maintenance, family, 911, and 2-1-1" },
+      { id: "s06-4", text: "Slip-resistant boots, warm gloves, and removable ice cleats for outdoor use", productId: "OW-CLEAT" },
+      { id: "s06-6", text: "Windshield cover or clean tarp and a scraper or brush", productId: "OW-COVER" },
+      { id: "s06-5", text: "Traction sand or pet-safe ice melt for small personal areas if building rules allow it", productId: "OW-SAND" },
+      { id: "s06-o1", text: "Lock de-icer kept at home or in a coat pocket", productId: "OW-LOCK" },
+      { id: "s06-7", text: "Help or a ride arranged if parking lots or walkways ice over" }
+    ],
+    blocks: [
+      { type: "warn", text: "Keep exits, escape windows, vents, combustion-air openings, radiators, sprinklers, and detectors clear. Secure rugs and cords. Ask for help reaching high windows." },
       { type: "h", text: "Start with what you already own" },
-      { type: "p", text: "Use curtains, rugs, rolled towels at draft gaps that are not exits, and spare blankets as removable curtains. A $25 illustration: about $10 of weatherstripping, an $8 draft stopper, and a $5 shower liner or clips, about $23 before tax. Buy only what solves a real draft. Start with what you already own." },
-      { type: "group", title: "1. Windows", productIds: ["WM-CURTAIN", "WP-FILM", "WP-STRIP", "WP-WCOVER"] },
-      { type: "group", title: "2. Doors", productIds: ["WM-DRAFT", "WP-SWEEP", "WP-DCURT"] },
-      { type: "group", title: "3. Cold closets and exterior walls", productIds: ["WP-CLOSET", "WP-PANEL"] },
-      { type: "p", text: "Report persistent cold spots, leaks, condensation, or mold to management. Do not install salvaged packaging foam or exposed combustible insulation on walls." },
-      { type: "group", title: "4. Floors", productIds: ["WP-RUG", "WP-RPAD", "WP-FOAM"] },
-      { type: "group", title: "5. Temporary draft barriers", productIds: ["WP-SHOWER", "WP-CLOTH", "WP-ROD", "WP-CLIP"] },
-      { type: "p", text: "Dollar Tree may carry shower liners, tablecloths, and clips. Check the local store." },
-      { type: "group", title: "6. Summer weatherproofing", productIds: ["WP-BLACK", "WP-SHADE", "WP-SFILM"] },
-      { type: "group", title: "Multipurpose supplies", lead: "Cord, tape, clamps, and hooks. Different jobs, separate records. Follow load limits and housing rules.", productIds: ["WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK"] },
-      { type: "warn", text: "Never seal required ventilation, combustion-air openings, or escape routes. Avoid loose rugs, cords, and climbing on furniture. Ask for help with high windows. Weatherproofing cannot make an unsafe temperature safe. Relocate when you need heat or cooling. See SOS-05 and SOS-17." },
-      { type: "h", text: "Outdoor winter access" },
-      { type: "p", text: "Apartment and condominium residents may depend on property management for snow and ice removal. During a severe storm, crews may not clear sidewalks, stairs, parking lots, and drive lanes quickly. A few personal supplies can make your own access safer. They do not make you responsible for common areas." },
-      { type: "p", text: "Avoid unnecessary trips on ice. Remove ice cleats before indoor floors. Follow ice-melt directions and keep melt away from pets. Avoid strenuous shoveling if it is unsafe for you. Report hazardous common areas to management. Do not try to clear drive lanes or work near moving vehicles." },
-      { type: "group", title: "Sidewalks, entrances, and a small personal area", productIds: ["OW-CLEAT", "OW-SHOVEL", "OW-MELT", "OW-SPREAD", "OW-SAND", "OW-GLOVE", "OW-BOOT"] },
-      { type: "group", title: "Vehicle glass before the storm", lead: "Also used on the vehicle page.", productIds: ["OW-COVER", "OW-TARP", "OW-DEICE", "OW-LOCK", "OW-SCRAPE"] },
-      { type: "tip", text: "The $3 tarp: a small clean waterproof tarp may cover a windshield if the doors still close and latch on the thin edges only, grommets stay off the paint, and you remove it completely before driving. Skip it in high wind. It may not cover mirrors. Never pour hot water on frozen glass. A cover does not make icy roads safe. Keep lock de-icer in the home, not locked in the car." }
+      { type: "p", text: "Warm the body, not the whole unit. Close curtains at night, use rugs on cold floors, and block drafts with rolled towels or spare blankets. Keep exits clear. Buy only what fixes a draft in the room you use." },
+      { type: "list", title: "Windows, doors, and floors", items: [
+        "Windows: Open curtains during sunny hours and close them after sundown. Use removable film or weatherstripping if permitted. Keep escape windows easy to open.",
+        "Doors: Use a fabric draft stopper or rolled towel at a drafty closed door. Keep your main exit unobstructed. Check building rules before adding weatherstripping.",
+        "Cold closets and walls: Close closet doors along exterior walls. Report persistent cold spots, leaks, heavy condensation, or mold. Keep salvaged packing foam and exposed combustible insulation off apartment walls.",
+        "Floors: Use secured rugs or mats at sitting and sleeping spots. Wear dry socks and nonslip slippers or shoes."
+      ] },
+      { type: "h", text: "Temporary draft barriers" },
+      { type: "p", text: "Use a lightweight shower liner, plastic tablecloth, or fleece blanket on an existing rod or suitable removable hooks. Keep it clear of radiators, vents, sprinklers, detectors, and exits. Keep heavy blankets off overhead fixtures. Dollar Tree may carry liners, tablecloths, and clips." },
+      { type: "group", title: "Multipurpose supplies", compact: true, productIds: ["WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "WP-ROD", "WP-CLIP", "WP-FILM", "WP-STRIP", "WM-DRAFT", "WP-SHOWER"] },
+      { type: "list", title: "Outdoor winter access", items: [
+        "Avoid unnecessary trips on ice. Wear slip-resistant boots and remove ice cleats before stepping onto smooth indoor floors.",
+        "Follow building notices and ice-melt directions. Choose a product suitable for areas where pets walk. Skip strenuous shoveling and keep away from moving vehicles and shared drive lanes. Report hazardous walkways to management."
+      ] },
+      { type: "group", title: "Ice and traction supplies", compact: true, productIds: ["OW-CLEAT", "OW-MELT", "OW-SAND", "OW-BOOT", "OW-GLOVE"] },
+      { type: "list", title: "Vehicle glass before the storm", items: [
+        "Use a fitted windshield cover or clean, lightweight waterproof tarp. If using a tarp, latch only the thin edges in the front doors and keep grommets off the paint. Skip it in high winds and remove it fully before driving.",
+        "Keep a scraper or brush handy and lock de-icer at home or in your pocket. Keep hot water off frozen glass. Leave while roads are safe or wait until they’re treated."
+      ] },
+      { type: "group", title: "Windshield and de-icing supplies", compact: true, productIds: ["OW-COVER", "OW-TARP", "OW-DEICE", "OW-LOCK", "OW-SCRAPE"] },
+      { type: "xref", items: [["sos05", "Warmth & Shelter"], ["sos17", "Safety First"], ["sos12", "Vehicle Preparedness"]] }
     ]
   });
 
@@ -334,38 +576,144 @@
     id: "sos07",
     nav: "SOS-07 Weather",
     menu: "Modules",
-    title: "SOS-07 · Weather-Specific Emergencies",
+    title: "Weather-Specific Emergencies",
     lede: "Simple Prepping. Own Pace. Safer Home. Be prepared, not scared.",
-    purpose: "What to do for ice, snow, heat, hurricanes, tornadoes, flooding, and severe thunderstorms in an apartment, condo, dorm, or smaller home.",
-    buying: "Follow local emergency instructions first. A watch means prepare. A warning means take protective action promptly. Outdoor winter supplies are repeated in the ice and snow sections.",
-    checklist: [
-      { id: "s07-1", text: "Emergency alerts on, and the local forecast checked" },
-      { id: "s07-2", text: "Shelter and evacuation destination identified" },
-      { id: "s07-3", text: "Phones, power banks, and lights charged or located", productId: "LP-07" },
-      { id: "s07-4", text: "Drinking-water containers filled while the tap is safe", productId: "WS-01" },
-      { id: "s07-5", text: "Ready-to-eat food and medications gathered" },
-      { id: "s07-6", text: "Pets, rides, and check-ins arranged" },
-      { id: "s07-7", text: "If an evacuation order comes, leave. Do not stay to finish this list." }
-    ],
-    blocks: [
-      { type: "p", text: "Enable emergency alerts and check the local forecast. Identify your shelter and where you would evacuate. Charge phones, power banks, and rechargeable lights. Locate battery lights and a radio. Fill clean food-grade water containers before service stops. Gather ready-to-eat food and medications. Check on pets. Arrange help, transportation, and check-ins for anyone who needs them. Follow evacuation orders promptly." },
-      { type: "h", text: "1. Ice storms" },
-      { type: "p", text: "Before: prepare for a long outage. Charge devices, store water and food, and arrange a heated backup location. Set out ice cleats, boots, and gloves. Use a small shovel, approved ice melt, or traction sand only on areas you are allowed to treat. Do not clear drive lanes. During: avoid travel and downed lines. Layer clothing and bedding. Never use outdoor cooking equipment indoors. Leave before the indoor cold is dangerous. After: avoid falling ice and damaged trees. Report downed lines and uncleared common areas. Check food temperatures. Related sections: SOS-01, SOS-02, SOS-03, SOS-05, SOS-06, SOS-17." },
-      { type: "group", title: "Ice access supplies", productIds: ["OW-CLEAT", "OW-BOOT", "OW-GLOVE", "OW-MELT", "OW-SAND", "OW-SCRAPE", "OW-TARP"] },
-      { type: "h", text: "2. Snowstorms" },
-      { type: "p", text: "Before: refill medications, gather supplies, and plan for blocked entrances or delayed help. During: stay inside when that is safe, and keep exits usable. Avoid strenuous snow removal if it is medically unwise. After: check building access and icy walks. Follow management instructions. Related sections: SOS-05, SOS-06, SOS-09, SOS-12." },
-      { type: "p", text: "Management may not clear common areas quickly. Report hazards. Do not take responsibility for drive lanes. Arrange a ride or an escort if you cannot reach your vehicle safely." },
-      { type: "h", text: "3. Extreme heat" },
-      { type: "p", text: "Before: identify an air-conditioned place and a way to get there. Prepare water, light clothing, and a thermometer. During: drink water unless a clinician has restricted fluids. Cool showers or damp cloths help. Fans alone are not enough in dangerous heat. Move to air conditioning early. Confusion or collapse may be heat stroke: call 911 and begin cooling. After: check on neighbors and pets, refill water, and review the cooling plan. Related sections: SOS-02, SOS-09, SOS-10, SOS-13." },
-      { type: "group", title: "Heat supplies named in this guide", productIds: ["WS-01", "VH-ELEC", "WM-THERM", "SF-FAN", "VH-CTOWEL", "WP-BLACK"] },
-      { type: "h", text: "4. Hurricanes" },
-      { type: "p", text: "Before: know your evacuation zone, route, and destination. Secure balcony items if you can do that safely. Gather documents and medications. During: follow evacuation orders. If you are sheltering, stay away from windows, use a safe interior area, and heed flood warnings. After: return only when officials say it is safe. Avoid damaged buildings, floodwater, and downed lines. Related sections: SOS-01, SOS-02, SOS-11, SOS-13, SOS-14." },
-      { type: "h", text: "5. Tornadoes" },
-      { type: "p", text: "Before: identify a basement or the lowest accessible interior room away from windows. Coordinate an accessible shelter with management. During: when warned, shelter immediately. Protect your head and neck with your arms, a pillow, or a helmet if you have one. Do not use elevators during an outage. After: watch for debris, gas odors, and damaged wiring. Leave an unsafe building and call emergency services when you need them. Related sections: SOS-09, SOS-11, SOS-14." },
-      { type: "h", text: "6. Flooding" },
-      { type: "p", text: "Before: know the flood risk and the route to higher ground. Move essential items higher if you have time. During: move to higher ground when told. Never walk or drive through floodwater. Do not enter a flooded basement or touch wet electrical equipment. After: return only when cleared. Discard contaminated food and follow water advisories. Report damage to management. Related sections: SOS-02, SOS-10, SOS-14." },
-      { type: "h", text: "7. Severe thunderstorms" },
-      { type: "p", text: "Before: secure loose balcony items before the wind arrives. Charge devices and identify interior shelter. During: go inside a substantial building. Stay away from windows, plumbing, and corded electrical equipment during lightning. Wait at least 30 minutes after the last thunder before you go outside. After: avoid downed lines and damaged trees. Report hazards and check outage supplies. Related sections: SOS-01, SOS-11, SOS-17." }
+    purpose: "What to do before, during, and after ice, snow, extreme heat, hurricanes, tornadoes, flooding, and severe thunderstorms.",
+    lead: [
+      { type: "list", title: "How to Read Alerts & Act Fast", items: [
+        "Watch means prepare. Charge your devices and review your plan.",
+        "Warning means act. Follow the instructions for that hazard now.",
+        "Warm the body, not the whole unit in winter. Cool the body with shade and damp cloths in summer."
+      ] }
+    ],
+    printable: {
+      title: "Weather-Specific Emergencies | Printable Checklist",
+      intro: "Check off your seasonal preparations and print a copy for home and your go-bag.",
+      groups: [["At-Home Weather Readiness", "s07-"], ["Go-Bag Essentials (Ready If You Must Leave)", "s07g-"]],
+      blanks: {
+        title: "Handwritten Backup Plan",
+        note: "Keep one copy by your bed and one in your go-bag. Call 2-1-1 for local shelters, warming or cooling centers, and disaster assistance.",
+        rows: [["Out-of-area contact", "Phone and text check-in plan"], ["Building or RA, utility outages, and non-emergency numbers"], ["Interior shelter, warming or cooling center, and evacuation destination"], ["Prescriptions, allergies, clinicians, and vet contacts"]]
+      },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "s07-1", text: "Turn on emergency alerts and keep a battery or NOAA weather radio ready" },
+      { id: "s07-4", text: "Store at least three days of safe water and no-cook food. Plan at least one gallon per person per day for drinking, food prep, and basic hygiene, plus extra for pets." },
+      { id: "s07-3", text: "Ready your LED lights, matching spare batteries, and charged power banks" },
+      { id: "s07-9", text: "Set aside dry winter layers and blankets, or light clothing and cooling cloths for summer" },
+      { id: "s07-10", text: "Test smoke and CO alarms and locate room and refrigerator thermometers" },
+      { id: "s07-2", text: "Secure loose balcony items and choose an interior shelter, two exit routes, and an evacuation destination" },
+      { id: "s07-5", text: "Gather ready-to-eat food and check prescription supplies" },
+      { id: "s07-6", text: "Arrange rides, check-ins, and a plan for pets" },
+      { id: "s07-7", text: "Review your plan to leave promptly if officials order evacuation" },
+      { id: "s07g-1", text: "Emergency medication supply as arranged with your pharmacist, a medical list, and any glasses, hearing-aid batteries, or mobility items" },
+      { id: "s07g-2", text: "Waterproof pouch with ID, insurance information, and a little cash" },
+      { id: "s07g-3", text: "Sturdy shoes, a rain poncho, and seasonal layers" },
+      { id: "s07g-4", text: "Individual water bottles and easy-to-eat snacks" },
+      { id: "s07g-5", text: "Headlamp, whistle, charged power bank, and pet carrier or supplies as needed" }
+    ],
+    blocks: [
+      { type: "warn", text: "Follow evacuation orders immediately. Leave supplies behind if stopping to gather them would delay you." },
+      { type: "fold", title: "1. Ice Storms", intro: "Stay off icy roads and away from downed wires. Warm the body, not the whole unit. Use dry layers and leave for a heated location before the indoor cold becomes dangerous. Keep outdoor cooking gear and generators outdoors.", action: "Before and after", items: ["Before. Charge devices, stock safe water and no-cook food, and arrange a heated backup spot. Set out boots, gloves, and removable ice cleats.", "After. Watch for falling limbs and ice. Report downed lines from a safe distance. Check the refrigerator thermometer and use the outage food-safety chart."] },
+      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos03", "Emergency Food"], ["sos05", "Warmth & Shelter"], ["sos06", "Winter Weatherproofing"], ["sos17", "Safety First"]] },
+      { type: "group", title: "Ice traction supplies", compact: true, productIds: ["OW-CLEAT", "OW-BOOT", "OW-SAND"] },
+      { type: "fold", title: "2. Snowstorms", intro: "Stay warm and dry and keep the exit usable. Arrange help if clearing snow would put you at risk.", action: "Before and after", items: ["Before. Refill prescriptions, gather three days of food and water, and make a plan for delayed rides or blocked exits.", "After. If paths are still icy or uncleared, use appropriate traction or ask for a ride or escort."] },
+      { type: "xref", items: [["sos05", "Warmth & Shelter"], ["sos06", "Winter Weatherproofing"], ["seniors", "Living Independently 55+"], ["sos12", "Vehicle Preparedness"]] },
+      { type: "fold", title: "3. Extreme Heat", intro: "Cool your skin with damp cloths or a cool shower. Use fans only below 90°F indoors and move to air conditioning early. For suspected heat stroke, call 911 and start cooling right away.", action: "Before and after", items: ["Before. Choose an air-conditioned place and plan your ride. Call 2-1-1 to ask about local cooling centers.", "After. Check on neighbors and pets, refill water bottles, and restock cooling supplies."] },
+      { type: "xref", items: [["extreme-heat", "Extreme Heat & Summer Outages"], ["sos02", "Water and Storage"], ["seniors", "Living Independently 55+"], ["sos10", "Medical and First Aid"], ["sos13", "Pets"]] },
+      { type: "fold", title: "4. Hurricanes", intro: "Leave promptly when officials advise evacuation. If sheltering from wind, stay in an interior room away from glass. Follow flood alerts and move to higher ground if flooding threatens.", action: "Before and after", items: ["Before. Know your evacuation zone, route, and destination. Bring loose balcony items inside early and gather medications, IDs, and go-bags.", "After. Return when officials say it is safe. Stay clear of floodwater, damaged buildings, and downed lines."] },
+      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos11", "Communication and Home Safety"], ["sos13", "Pets"], ["sos14", "Evacuation and Go Bags"]] },
+      { type: "fold", title: "5. Tornadoes", intro: "On a tornado warning, shelter immediately and cover your head and neck. Use stairs where safe and accessible.", action: "Before and after", items: ["Before. Pick a basement or the lowest accessible interior room away from windows. Plan an accessible route ahead of time.", "After. Watch for broken glass, debris, and downed wires. If you smell gas, leave without using switches and call 911 from outside."] },
+      { type: "xref", items: [["seniors", "Living Independently 55+"], ["sos11", "Communication and Home Safety"], ["sos14", "Evacuation and Go Bags"]] },
+      { type: "fold", title: "6. Flooding", intro: "Move to higher ground when warned. Keep out of floodwater and flooded basements. Avoid wet cords and appliances.", action: "Before and after", items: ["Before. Check the flood risk and identify a route to higher ground. Move essentials onto high shelves if time allows.", "After. Return when officials clear the area. Discard food that touched floodwater, ask a pharmacist about affected medicines, and follow drinking-water advisories."] },
+      { type: "xref", items: [["sos02", "Water and Storage"], ["sos10", "Medical and First Aid"], ["sos14", "Evacuation and Go Bags"]] },
+      { type: "fold", title: "7. Severe Thunderstorms", intro: "Shelter in a sturdy building away from windows, plumbing, and plugged-in devices. Wait at least 30 minutes after the last thunder to go outside.", action: "Before and after", items: ["Before. Bring loose outdoor items inside early and charge phones and power banks.", "After. Stay clear of downed wires and broken branches. Report hazards from a safe spot and check your outage supplies."] },
+      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos11", "Communication and Home Safety"], ["sos17", "Safety First"]] },
+      { type: "links", items: [{ label: "National Weather Service safety guides", url: "https://www.weather.gov/safety/" }, { label: "FoodSafety.gov outage chart", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos17", "Safety First"], ["sos05", "Warmth & Shelter"], ["apartments", "Apartments and Condos"], ["seniors", "Living Independently 55+"], ["babies", "Babies & Littles"]] }
+    ]
+  });
+
+  add({
+    id: "extreme-heat",
+    routeAliases: ["extreme-heat-and-summer-outages"],
+    nav: "Extreme Heat & Summer Outages",
+    menu: "Modules",
+    title: "Extreme Heat & Summer Outages",
+    lede: "Simple Prepping. Own Pace. Safer Home. Stay cool and hydrated when the power goes out in your apartment, condo, dorm, or home.",
+    purpose: "Cool the body, not the whole unit. Plan where to go if your home gets too hot.",
+    lead: [
+      { type: "list", title: "How to Plan", items: [
+        "Cool your skin with a damp cloth or cool shower. Wear loose, lightweight clothes and sip water regularly. Follow your clinician’s advice if you limit fluids.",
+        "Close blinds or curtains on sun-facing windows early. Use no-cook meals to keep extra heat out of the kitchen.",
+        "Use a fan only below 90°F indoors. Move early to an air-conditioned library, community center, or other cool place. Call 2-1-1 to ask what’s open and about ride options."
+      ] },
+      { type: "links", items: [{ label: "Call 2-1-1 for local cooling options", url: "tel:211" }] }
+    ],
+    printable: {
+      title: "Extreme Heat & Summer Outages | Printable Checklist",
+      intro: "Check what fits your household. Print a copy for home and one for your go-bag.",
+      groups: [["At-Home Essentials (Beat the Heat)", "heat-h"], ["Go-Bag Essentials (Heading to a Cooling Center or Shelter)", "heat-g"]],
+      blanks: {
+        title: "Handwritten Backup Plan",
+        note: "Write in your local numbers and plans. Call 2-1-1 for local cooling options, transportation referrals, or utility assistance.",
+        rows: [
+          ["Out-of-area contact", "Phone and twice-daily check-in plan"],
+          ["Air-conditioned backup spot", "Address, hours, and ride"],
+          ["Building or RA, electric utility outage, and non-emergency numbers"],
+          ["Heat-sensitive medications, doctor or pharmacy, and pet or vet notes"]
+        ]
+      },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "heat-h1", text: "At least one gallon of safe water per person per day for drinking, food prep, and basic hygiene. Store extra for heat and pets." },
+      { id: "heat-h2", text: "Optional electrolyte packets for heavy sweating. Check with your clinician if you limit fluids or sodium." },
+      { id: "heat-h3", text: "Three days of no-cook food and a tested manual can opener" },
+      { id: "heat-h4", text: "Damp cloth or cooling towel, spray bottle, light clothing, and a battery fan for indoor temperatures below 90°F" },
+      { id: "heat-h5", text: "Blinds or curtains, room thermometer, refrigerator thermometer, and ice packs" },
+      { id: "heat-h6", text: "Battery LED lights, matching spare batteries, and a charged phone power bank" },
+      { id: "heat-h7", text: "Tested smoke and carbon monoxide alarms" },
+      { id: "heat-g1", text: "Easy-to-carry water bottles and any electrolyte packets you use" },
+      { id: "heat-g2", text: "Cooling towel and wide-brim hat" },
+      { id: "heat-g3", text: "Emergency prescriptions as arranged with your pharmacist, medication list, and a cooling pouch if needed" },
+      { id: "heat-g4", text: "Printed contacts, ID, and a little cash in a waterproof pouch" },
+      { id: "heat-g5", text: "Charged power bank, labeled cable, and personal light" }
+    ],
+    blocks: [
+      { type: "warn", text: "Suspect heat stroke? Call 911 immediately for confusion, slurred speech, collapse, or very high body temperature in the heat. Move the person somewhere cooler and start cooling them with cool water or wet cloths while help is on the way. Stay with them and follow the dispatcher’s instructions." },
+      { type: "list", title: "Apartments, Condos & Dorms", items: [
+        "If an upper floor gets hot, head to a cooler lower floor if accessible, or go to an air-conditioned location.",
+        "Keep fire-rated doors closed and exit routes clear. Use battery lights and keep grills, camp stoves, and generators outdoors, away from doors, windows, and vents. Keep generators at least 20 feet from buildings and off balconies."
+      ] },
+      { type: "list", title: "Adults 55+ & Medication Safety", items: [
+        "Set up twice-daily check-ins during a heat advisory. Ask your clinician how much to drink if you take medicines that affect fluid balance or have a fluid restriction.",
+        "Ask your pharmacist how to store your specific medicines during an outage, including how to keep them cool without freezing them. Keep a backup location for powered medical equipment."
+      ] },
+      { type: "list", title: "Babies, Littles & Pets", items: [
+        "Dress babies in light layers. Choose shade and keep air moving around strollers and cribs. Keep blankets off stroller openings and out of infant sleep spaces.",
+        "Offer breast milk or correctly prepared formula more often as needed. For babies under six months, give plain water only if their pediatrician directs it.",
+        "Give pets access to shade and fresh water and avoid hot pavement. Take children and pets with you when leaving a parked car."
+      ] },
+      { type: "list", title: "Food & Medicine During an Outage", items: [
+        "Keep the refrigerator closed. Discard refrigerated perishables after four hours without power unless you can verify they stayed at 40°F or colder, or if they were above 40°F for more than two hours.",
+        "Use the storage limits for each prescription. Ask your pharmacist about medicines that got too warm."
+      ] },
+      { type: "group", title: "Helpful Gear · Body Cooling & Hydration", compact: true, productIds: ["SF-FAN", "VH-CTOWEL", "WS-01", "WS-02", "VH-ELEC"] },
+      { type: "group", title: "Helpful Gear · Temperature Checks, Light & Medication Cooling", compact: true, productIds: ["WM-THERM", "EF-19", "HEAT-COOLER", "LP-01", "LP-07"] },
+      { type: "links", items: [
+        { label: "CDC heat safety", url: "https://www.cdc.gov/extreme-heat/about/index.html" },
+        { label: "FoodSafety.gov outage chart", url: "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage" }
+      ] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "xref", items: [
+        ["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"],
+        ["sos07", "Weather-Specific Emergencies · Hurricanes & Summer Storms"],
+        ["sos02", "Water and Storage"], ["seniors", "Living Independently 55+"],
+        ["babies", "Babies & Littles"], ["help", "Emergency Help & Resources"]
+      ] }
     ]
   });
 
@@ -373,37 +721,60 @@
     id: "sos08",
     nav: "SOS-08 Sanitation",
     menu: "Modules",
-    title: "SOS-08 · Sanitation and Hygiene",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "Stay clean and contain waste with dignity when water or sewer service stops. Adapt the home you have. Do not turn it into a campsite.",
-    buying: "Use supplies you already own first. Prices are planning estimates. A $25 illustration is an example list, not a complete system and not a calculator.",
-    checklist: [
-      { id: "s08-1", text: "Know what you will do if you cannot flush", productId: "SH-LINER" },
-      { id: "s08-2", text: "Bags, a lid, gloves, and an absorbent that fits that plan", productId: "SH-BAG" },
-      { id: "s08-3", text: "Soap and a way to wash hands for 20 seconds", productId: "SH-SPRAY" },
-      { id: "s08-4", text: "Sanitizer with at least 60% alcohol as a backup only", productId: "SH-SANI" },
-      { id: "s08-5", text: "Waste kept away from food, children, and pets" },
-      { id: "s08-6", text: "Local disposal rules checked before you put waste out" }
-    ],
-    blocks: [
-      { type: "group", title: "1. Emergency toilet options", open: true, lead: "If flushing is prohibited or the sewer has failed, do not flush. If sewage is backing up, stop and follow public-health instructions.", productIds: ["SH-LINER", "SH-COMMODE", "SH-BUCKET", "SH-SEAT"] },
-      { type: "tip", text: "Two bathrooms, two purposes: if local guidance allows it, use one lined toilet for urine and another for solid waste. Label both. A commode or bucket can be the second toilet in a one-bathroom home. Separation can reduce how fast bags soak through. It does not disinfect waste." },
-      { type: "group", title: "2. Waste containment and absorbents", lead: "Each absorbent is its own record because dust, scent, and suitability differ.", productIds: ["SH-BAG", "SH-LITTER", "SH-PELLET", "SH-SAW", "SH-PINE", "SH-POWDER", "SH-CLINER"] },
-      { type: "p", text: "Do not let liners get heavy. Wear gloves, seal without squeezing, and use a second bag if needed. Store bags in a dedicated covered container away from food, children, and pets. Do not assume normal trash pickup will take this waste." },
-      { type: "group", title: "3. Personal hygiene", productIds: ["SH-HWIPE", "SH-BWIPE", "SH-SANI", "SH-DRYSH", "SH-MENST"] },
-      { type: "list", title: "Babies and children", items: ["Diapers or pull-ups, wipes, diaper cream, soap and disposal bags", "Spare outfits in current sizes"] },
-      { type: "list", title: "Household hygiene to gather, without individual cards", items: ["Soap", "Toilet paper", "Toothbrush and toothpaste (cards are on SOS-10)", "Clean towels", "Deodorant", "Paper towels"] },
-      { type: "p", text: "Wash hands with soap and safe water after the toilet and before food. Scrub all surfaces for at least 20 seconds, rinse, and dry with a clean towel. If you cannot wash, sanitizer with at least 60% alcohol is interim, especially until you can wash visibly soiled hands. Alcohol-based hand wipes with at least 60% alcohol are also interim. Never use surface wipes on skin. Do not flush wipes." },
-      { type: "h", text: "Two-bottle handwashing station" },
-      { type: "p", text: "Label one continuous-spray bottle SOAP and the other RINSE. Put safe water and a small amount of mild liquid soap in the first, if the bottle can handle it. Put safe water only in the second. Mix diluted soap fresh. Do not store it. Wet, soap, scrub 20 seconds, rinse, and dry. If misting cannot remove dirt and soap, use a small dispenser with a spigot. Use the sink you have. If the sewer is down, catch the wastewater and follow local disposal rules." },
-      { type: "group", title: "Handwashing bottles", productIds: ["SH-SPRAY"] },
-      { type: "p", text: "Sanitizing is not washing. Sanitizer does not remove dirt or grease. Washing is preferred after the toilet, after waste handling, and before food. Sanitizer after a good wash is generally unnecessary. If you cannot wash, sanitizer is a stopgap, not proof that dirty hands are clean." },
-      { type: "group", title: "4. Senior personal care", productIds: ["SH-IPAD", "SH-IUND", "SH-GWIPE", "SH-BARRIER", "SH-CLINER"] },
-      { type: "p", text: "Keep a headlamp nearby, keep the path clear, and arrange caregiver help if you need it. See Seniors (SOS-09)." },
-      { type: "group", title: "5. Cleaning and disinfection", productIds: ["SH-GLOVE", "SH-SWIPE", "SH-DISINF", "SH-BIN"] },
-      { type: "warn", text: "Never mix cleaning chemicals. Keep them away from food and drinking water. If sewage backs up, avoid contact, notify management, and follow public-health instructions." },
-      { type: "h", text: "A $25 illustration" },
-      { type: "p", text: "Example, not a cart total and not a calculator: heavy-duty bags about $6, absorbent about $5, gloves about $3, soap about $2, toilet paper about $3, antibacterial hand wipes about $3, sanitizer about $3. About $25 before tax. Reuse a lidded container you already have. Dollar Tree may carry basic hygiene items. Check local prices. This is a starter, not a complete sanitation system." }
+    title: "Sanitation and Hygiene",
+    lede: "Simple Prepping. Own Pace. Safer Home. Stay clean and contain waste with dignity when water or sewer service stops. Adapt the home you have.",
+    purpose: "Practical, dignified ways to handle toileting, handwashing, and personal hygiene in an apartment, condo, or dorm when water pressure drops or toilets cannot be flushed.",
+    printable: {
+      title: "Sanitation and Hygiene | Printable checklist",
+      intro: "A starting sample of helpful options—every home and building setup is different, so check what fits your routine and skip the rest.",
+      groups: [["At home", "s08-"], ["Go-bag essentials", "s08g-"]],
+      blanks: { title: "My sanitation plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Toilet backup method (lined toilet / commode / lidded bucket)"], ["Building management / Maintenance phone"], ["Local water / Public health info line (or 2-1-1)"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "s08-1", text: "Plan for a toilet outage or loss of sewer service", productId: "SH-LINER" },
+      { id: "s08-2", text: "Heavy-duty liners or contractor bags, disposable gloves, and unscented absorbent", productId: "SH-BAG" },
+      { id: "s08-7", text: "Lidded five-gallon bucket with snap-on seat or an adjustable bedside commode", productId: "SH-COMMODE" },
+      { id: "s08-5", text: "Dedicated covered container for sealed waste bags, away from food, children, and pets" },
+      { id: "s08-3", text: "Liquid hand soap, safe water, and two spray bottles or a spigot jug for 20-second handwashing", productId: "SH-SPRAY" },
+      { id: "s08-4", text: "Hand sanitizer with at least 60% alcohol and alcohol-based hand wipes as backups", productId: "SH-SANI" },
+      { id: "s08-8", text: "Toilet paper, paper towels, clean towels, body wipes, deodorant, and menstrual supplies" },
+      { id: "s08-9", text: "Diapers or pull-ups, wipes, diaper cream, and disposal bags if needed" },
+      { id: "s08-10", text: "Headlamp or battery motion light along the bathroom path", productId: "LP-01" },
+      { id: "s08-11", text: "Printed contacts at home and in your go bag, including building management, emergency maintenance, local public health or water utility, 911, and 2-1-1" },
+      { id: "s08g-1", text: "Travel sanitizer with at least 60% alcohol, alcohol-based hand wipes, and a small bar or bottle of soap" },
+      { id: "s08g-2", text: "Body wipes, tissues or toilet paper, toothbrush, toothpaste, and deodorant" },
+      { id: "s08g-3", text: "Menstrual supplies, incontinence items, or baby diapers and wipes as needed" },
+      { id: "s08g-4", text: "Small zip-top disposal bags and spare clean underwear and socks" },
+      { id: "s08g-5", text: "Printed emergency contacts, including building management and 2-1-1" }
+    ],
+    blocks: [
+      { type: "warn", text: "If the sewer fails or flushing is prohibited, stop flushing. If sewage backs up, stop using affected toilets or drains, avoid contact, notify building management, and follow local public-health instructions." },
+      { type: "h", text: "Emergency toilet options" },
+      { type: "p", text: "Use a liner in an otherwise usable toilet, a bedside commode, or a stable bucket with a fitted seat. Keep liners out of the plumbing. Skip a lined toilet if sewage is backing up into it." },
+      { type: "group", title: "Toilet liners, commode, bucket, and seat", compact: true, productIds: ["SH-LINER", "SH-COMMODE", "SH-BUCKET", "SH-SEAT"] },
+      { type: "tip", text: "If local guidance allows, use one labeled lined toilet for urine and another lined toilet, commode, or bucket for solid waste. This helps keep bags lighter. Both still need safe handling and disposal." },
+      { type: "list", title: "Waste containment and absorbents", items: [
+        "Use unscented cat litter or waste gel for moisture. Change liners before they get heavy.",
+        "Wear disposable gloves, tie bags closed without squeezing them, and double-bag if needed. Keep sealed bags in a dedicated covered container away from food, children, and pets.",
+        "Check local public-health or building instructions before putting bags out. Call 2-1-1 if you need help finding the right local office."
+      ] },
+      { type: "list", title: "Personal hygiene & handwashing", items: [
+        "Keep liquid soap, toilet paper, dental supplies, clean towels, deodorant, paper towels, and menstrual supplies together. Add diapers, wipes, diaper cream, disposal bags, and spare outfits if needed.",
+        "Wash with soap and safe water for at least 20 seconds after using the toilet or handling waste, and before eating. Rinse and dry with a clean towel.",
+        "Use hand sanitizer or hand wipes with at least 60% alcohol as a backup until you can wash. Wash visibly dirty or greasy hands with soap and water. Use surface wipes on surfaces and keep all wipes out of the toilet."
+      ] },
+      { type: "list", title: "Two-bottle handwashing station", items: [
+        "Label two bottles SOAP and RINSE. Mix safe water and a small drop of mild liquid soap in the first, and fill the second with plain safe water. Mix the soap fresh.",
+        "Wet hands, apply soap, scrub for 20 seconds, rinse, and dry. Use a spigot jug and basin if bottles don’t provide enough rinse water. Catch wastewater if drains are unusable and follow local disposal guidance."
+      ] },
+      { type: "group", title: "Handwashing bottles", compact: true, productIds: ["SH-SPRAY"] },
+      { type: "h", text: "Senior & mobility care" },
+      { type: "p", text: "Keep a headlamp or motion light within reach of the bed. Clear the path to the bathroom or commode and arrange caregiver help if needed." },
+      { type: "h", text: "Cleaning and disinfection" },
+      { type: "p", text: "Use household cleaners separately and keep them away from food and drinking water. Never mix bleach with ammonia or other cleaners. Follow public-health guidance if sewage backs up." },
+      { type: "links", items: [{ label: "Emergency hygiene guidance (CDC)", url: "https://www.cdc.gov/water-emergency/safety/guidelines-for-personal-hygiene-during-an-emergency.html" }] },
+      { type: "xref", items: [["seniors", "Living Independently 55+"], ["contacts", "Emergency Contacts"]] }
     ]
   });
 
@@ -411,55 +782,77 @@
     id: "seniors",
     nav: "Living Independently 55+",
     menu: "Who it's for",
-    title: "SOS-09 · Living Independently 55+",
-    lede: "Senior and mobility preparedness. Prepare for independence. Plan for assistance.",
-    purpose: "Build around your abilities, not a generic checklist. Keep daily routines possible in an outage, and arrange help before you need it.",
-    buying: "Start with what you already own: mobility aids, glasses, medications, chargers, flashlights, and printed contacts. A sample addition in the pack is a motion light about $8, batteries about $5, a jar opener about $7, and a whistle about $5, before tax.",
-    checklist: [
-      { id: "s09-1", text: "Usual cane, walker, or rollator within reach, with spare tips if they fit", productId: "SN-TIP" },
-      { id: "s09-2", text: "Clear path to the bathroom and the exit. Nonslip footwear on.", productId: "SN-SHOE" },
-      { id: "s09-3", text: "Medication list, pharmacy, and clinician numbers written large" },
-      { id: "s09-4", text: "Ask the pharmacist about an emergency supply and about medicines that need cold storage" },
-      { id: "s09-5", text: "Powered medical equipment has a supplier-approved backup plan, not an improvised one" },
-      { id: "s09-6", text: "Printed contacts in large type, plus a check-in person", productId: "CM-WHISTLE" },
-      { id: "s09-7", text: "Accessible transportation and a heated or cooled destination chosen" },
-      { id: "s09-8", text: "Ice plan: cleats off indoors, no strenuous shoveling, help arranged", productId: "OW-CLEAT" },
-      { id: "s09-9", text: "Room thermometer you can read easily, and a refrigerator thermometer", productId: "WM-THERM" }
-    ],
-    blocks: [
-      { type: "h", text: "Mobility and fall prevention" },
-      { type: "p", text: "Keep your usual walking aid within reach. Check tips, brakes, and wheels. For a powered mobility device, arrange manufacturer-approved charging and a backup way to move. Do not change walking aids without a fitting. Clear routes. Secure cords and rugs. Keep glasses and the walking aid beside the bed. Avoid sleeping on the floor if getting up is difficult." },
-      { type: "group", title: "Mobility supplies", open: true, productIds: ["SN-TIP", "SN-REACH", "SN-SHOE", "LP-01", "LP-11", "LP-03"] },
-      { type: "h", text: "Hands, food, and the bathroom" },
-      { type: "p", text: "Test packaging before an outage. Keep a manual backup for any electric opener. Use smaller water bottles or gallon jugs instead of lifting a full five-gallon container (about 42 pounds). Keep supplies between waist and shoulder height when you can. Ask for help moving heavy items. Do not improvise grab bars. See SOS-08 for waste and hygiene." },
-      { type: "group", title: "Opening food and reaching the toilet", productIds: ["EF-18", "SN-JAR", "SH-COMMODE", "SN-RAISE", "SN-FRAME", "WS-01", "WS-02"] },
-      { type: "h", text: "Health, communication, and evacuation" },
-      { type: "p", text: "Keep a current medication list, a refill plan, pharmacy and clinician contacts, spare glasses, and hearing-aid batteries. For CPAP, oxygen, or other powered equipment, confirm approved backup power, runtime, and an alternate powered location with the supplier. Do not change a prescribed treatment on your own. Oxygen stays away from flames and ignition sources." },
-      { type: "p", text: "Keep a charged phone, a power bank, a whistle, printed contacts, and a medical alert device if that is appropriate for you. Confirm the alert works in an outage. Agree on a check-in and on what happens if you do not answer." },
-      { type: "p", text: "Ask management about evacuation and accessible exits. Do not rely on elevators in a fire. Plan for the walking aid, medications, pets, and essential equipment. Call emergency services if you need immediate help." },
-      { type: "group", title: "Communication and medical backups", productIds: ["LP-07", "CM-WHISTLE", "CM-ALARM", "SN-ALERT", "MD-KIT", "MD-PILL"] },
-      { type: "h", text: "Paper contacts that work offline" },
-      { type: "p", text: "Do not depend on the internet or a charged phone. Keep a large-print paper copy in an agreed place, a copy in the kit, and a wallet card. Include family, trusted friends, neighbors, caregivers, doctors, pharmacy, medical-equipment suppliers, apartment management, emergency maintenance, utilities, local non-emergency police and fire, accessible transportation, and the veterinarian. In the United States, 911 is for immediate emergencies." },
-      { type: "p", text: "Also save numbers in the phone’s contacts, a screenshot or PDF stored on the device itself rather than only in the cloud, and lock-screen emergency information if you want it. Lock-screen details may be visible to anyone holding the phone. Test in airplane mode with Wi-Fi off, then turn connections back on. Offline storage does not mean a call will go through." },
-      { type: "tip", text: "Use the free Contacts and Medical form pages in this app. They stay on this device." },
-      { type: "h", text: "Staying warm at home in winter" },
-      { type: "p", text: "Aim to keep your room at least 68–70°F. If the heat fails and the room is cooling, arrange a ride to a heated place early. Even 60–65°F indoors can put older adults at risk of hypothermia. Leave sooner if you feel cold, need help getting out or expect icy roads. If you cannot travel safely, call for help." },
-      { type: "warn", text: "Call 911 for suspected hypothermia, including new confusion, slurred speech, unusual drowsiness or loss of coordination. Do not wait for a specific temperature." },
-      { type: "links", items: [{ label: "Indoor temperatures and older adults (National Institutes of Health)", url: "https://wellnessatnih.ors.od.nih.gov/news/Pages/Hypothermia-Staying-Safe-in-Cold-Weather.aspx" }, { label: "Recognizing hypothermia (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/recognizing-hypothermia.html" }] },
-      { type: "h", text: "Outdoor winter and accessibility" },
-      { type: "p", text: "Ice cleats come off before indoor floors. Choose slip-resistant boots. Skip shoveling that is unsafe for you. Report icy common areas. Ask for an escort to the vehicle rather than crossing an uncleared lot alone. See SOS-06 and SOS-12." },
-      { type: "group", title: "Winter access", productIds: ["OW-CLEAT", "OW-BOOT", "OW-GLOVE", "OW-SHOVEL", "WM-THERM"] },
-      { type: "h", text: "Short senior kit list (also on SOS-16)" },
-      { type: "list", items: [
-        "Water in jugs you can lift, and easy-open ready-to-eat food",
-        "Headlamp, motion lights, batteries, power bank, and radio",
-        "Ergonomic can and jar openers, lightweight cookware",
-        "Warm bedding, thermal clothing, and a plan for unsafe temperatures",
-        "Mobility aids, nonslip footwear, and clear paths",
-        "Commode or another accessible toilet option, liners, hygiene, and incontinence supplies",
-        "Medications, medical-equipment backup, glasses, and hearing supplies",
-        "Printed medical and contact information, a personal alarm, and an assistance plan"
-      ] }
+    title: "Living Independently 55+",
+    lede: "Practical outage preparedness for adults 55+ and anyone managing mobility or medical routines. Prepare for independence—and plan ahead for assistance.",
+    purpose: "Build around your own routines and abilities so daily life stays manageable at home and support is already lined up if you need to leave.",
+    warmingCenterHelp: true,
+    printable: {
+      title: "Living Independently 55+ | Printable checklist",
+      intro: "A starting sample of helpful options—every household is different, so check what fits your routine and skip the rest.",
+      groups: [["At home", "s09-"], ["Go-bag essentials", "s09g-"]],
+      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated or cooled place to stay"], ["Accessible ride", "Phone"], ["Daily check-in buddy", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "s09-10", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
+      { id: "s09-1", text: "Usual cane, walker, or rollator within reach, with spare tips if used", productId: "SN-TIP" },
+      { id: "s09-11", text: "Battery motion lights or easy-grip flashlights along the path to the bathroom and exit", productId: "LP-11" },
+      { id: "s09-2", text: "Nonslip footwear beside the bed, with rugs and cords clear of walkways", productId: "SN-SHOE" },
+      { id: "s09-12", text: "Water in manageable gallon jugs or smaller bottles, plus easy-open, no-cook food", productId: "WS-01" },
+      { id: "s09-13", text: "Ergonomic manual can and jar openers, plus lightweight cookware", productId: "EF-18" },
+      { id: "s09-14", text: "Thermal layers, warm bedding, and towels for blocking window or door drafts", productId: "WM-BASE" },
+      { id: "s09-9", text: "Easy-to-read battery room thermometer and refrigerator thermometer", productId: "WM-THERM" },
+      { id: "s09-3", text: "Large-print list of medications, dosages, pharmacy, and doctor numbers" },
+      { id: "s09-4", text: "Emergency medication supply and cold-storage plan confirmed with your pharmacist" },
+      { id: "s09-5", text: "Supplier-approved backup power plan for powered medical or mobility equipment" },
+      { id: "s09-15", text: "Spare glasses, hearing-aid batteries, and a personal whistle or medical alert device", productId: "CM-WHISTLE" },
+      { id: "s09-16", text: "Bedside commode if needed, liners, hygiene, and incontinence supplies", productId: "SH-COMMODE" },
+      { id: "s09-6", text: "Large-print emergency contacts, check-in buddy, and 2-1-1 written down for help finding local rides or shelters" },
+      { id: "s09g-1", text: "Water, easy-open snacks, and a multi-day supply of medications" },
+      { id: "s09g-2", text: "Warm clothing, outerwear, slip-resistant boots, socks, gloves, and hat" },
+      { id: "s09g-3", text: "Spare glasses, hearing-aid batteries, and chargers or a power bank for your phone and devices" },
+      { id: "s09g-4", text: "Large-print contacts, medical summary, and insurance and ID cards" },
+      { id: "s09g-5", text: "Walking aid, personal alarm or whistle, and essential medical gear" }
+    ],
+    blocks: [
+      { type: "warn", text: "Hypothermia happens when your body loses heat faster than it can make it. Watch for new confusion, slurred speech, unusual drowsiness, or loss of coordination. Call 911 if you suspect it." },
+      { type: "warn", text: "Carbon monoxide is a poisonous gas you can’t see, smell, or taste. Keep grills and generators outdoors. If a CO alarm sounds, get outside and call 911." },
+      { type: "list", title: "Mobility & fall prevention", items: [
+        "Keep glasses, hearing aids, a flashlight, and your usual cane, walker, or rollator beside the bed. Check tips, brakes, and wheels ahead of time.",
+        "Place battery motion lights along the route to the bathroom and exit. Secure loose rugs or cords and wear nonslip footwear.",
+        "Use a familiar, properly fitted walking aid. If getting up from the floor is difficult, layer up in your bed or recliner.",
+        "For a power chair or scooter, confirm manufacturer-approved backup charging and a manual way to get around."
+      ] },
+      { type: "list", title: "Hands, food & bathroom access", items: [
+        "Test cans, jars, and packaging ahead of time. Keep an ergonomic manual opener handy. Choose smaller bottles or gallon jugs you can lift easily. Five gallons of water weighs about 42 pounds.",
+        "Keep daily supplies between waist and shoulder height. Ask for help moving heavy items.",
+        "Use properly mounted grab bars and keep a bedside commode, liners, or hygiene supplies within reach if bathroom access is limited."
+      ] },
+      { type: "xref", items: [["sos08", "Sanitation and Hygiene"]] },
+      { type: "h", text: "Medications & powered equipment" },
+      { type: "p", text: "Keep a current medication list, a refill plan, spare glasses, and extra hearing-aid batteries. For CPAP, oxygen, or other powered medical gear, confirm supplier-approved backup power, battery runtime, and an alternate powered location. Keep oxygen away from flames and ignition sources. Follow your prescribed treatment plan." },
+      { type: "list", title: "Check-ins & building evacuation", items: [
+        "Keep a charged phone, power bank, whistle, and medical alert device handy. Confirm with your provider that the alert works during an outage. Agree on a daily check-in and what your buddy should do if you don’t answer.",
+        "Ask building management about accessible evacuation routes. Plan a route you can use if elevators are out, and make a plan for your walking aid, medications, pets, and essential gear. Call 911 if you need immediate help."
+      ] },
+      { type: "list", title: "Paper contacts that work offline", items: [
+        "Keep a large-print contact sheet in an obvious place at home, a copy in your go bag, and a wallet card. Include family, neighbors, caregivers, doctors, pharmacy, equipment suppliers, building management, accessible transit, and your vet. Add 911 for emergencies and 2-1-1 for local assistance.",
+        "Save contacts on your phone and keep a screenshot or PDF on the device. Test it in airplane mode with Wi-Fi off, then reconnect. The app’s Contacts and Medical Information entries stay on this device."
+      ] },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"]] },
+      { type: "list", title: "Staying warm at home in winter", items: [
+        "Warm the body, not the whole unit. Use thermal layers and warm blankets. Choose battery lights and keep gas ovens and unvented heaters out of your heating plan.",
+        "Watch the room temperature. Aim for 68–70°F. Even 60–65°F indoors can put older adults at risk for hypothermia.",
+        "If the heat fails and the room is getting colder, arrange an accessible ride to a heated place while roads are safe. Call 2-1-1 for help finding local warming centers or transportation. Text options vary by area.",
+        "Call 911 for suspected hypothermia, including new confusion, slurred speech, unusual drowsiness, or loss of coordination. Act as soon as you notice symptoms."
+      ] },
+      { type: "list", title: "Outdoor winter & shared walkways", items: [
+        "Wear slip-resistant boots outdoors. Take ice cleats off before stepping onto smooth indoor floors.",
+        "Skip strenuous shoveling, report icy steps or walkways to building management, and ask someone to walk with you across an uncleared parking lot."
+      ] },
+      { type: "xref", items: [["sos06", "Weatherproofing"], ["sos12", "Vehicle Preparedness"]] },
+      { type: "group", title: "Mobility and outage supplies", productIds: ["SN-TIP", "SN-REACH", "SN-SHOE", "LP-11", "EF-18", "SN-JAR", "SH-COMMODE", "SN-RAISE", "SN-FRAME", "CM-ALARM", "SN-ALERT", "OW-CLEAT", "WM-THERM"] },
+      { type: "links", items: [{ label: "Indoor temperatures and older adults (NIH)", url: "https://wellnessatnih.ors.od.nih.gov/news/Pages/Hypothermia-Staying-Safe-in-Cold-Weather.aspx" }, { label: "Recognizing hypothermia (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/recognizing-hypothermia.html" }] }
     ]
   });
 
@@ -467,38 +860,64 @@
     id: "sos10",
     nav: "SOS-10 Medical",
     menu: "Modules",
-    title: "SOS-10 · Medical and First Aid",
-    lede: "Maintain everyday healthcare when normal services are interrupted.",
-    purpose: "Stock what you already use, keep a written record, and know when to call 911. This page does not replace a clinician or a pharmacist.",
-    buying: "Shop your own medicine cabinet first. Check dates and batteries. Example $25 piece list, not a calculator and not a complete kit: bandages about $5, gauze about $5, tape about $3, gloves about $5, saline about $4, scissors about $3, before tax.",
-    checklist: [
-      { id: "s10-1", text: "Basic first aid supplies located and in date", productId: "MD-KIT" },
-      { id: "s10-2", text: "Medication list current. Pharmacist asked about refills and storage." },
-      { id: "s10-3", text: "Refrigerated medicines have a cold plan", productId: "MD-CARRIER" },
-      { id: "s10-4", text: "Offline medical form filled and printed" },
-      { id: "s10-5", text: "Backup pharmacy, ride, and caregiver named" },
-      { id: "s10-6", text: "911 for trouble breathing, stroke signs, chest pain, or bleeding you cannot stop" }
-    ],
-    blocks: [
-      { type: "group", title: "1. Basic first aid", open: true, productIds: ["MD-KIT"] },
-      { type: "list", title: "Babies and children", items: ["A medical thermometer, each child’s medicines and a dosing syringe", "Written allergies and medicine instructions for each child, with a copy for each regular caregiver"] },
-      { type: "h", text: "2. Everyday medications" },
-      { type: "p", text: "Keep a current list. Ask the pharmacist about an emergency supply, refill timing, and insurance limits. Rotate stock. Keep labeled containers. Do not skip, ration, share, or change doses on your own." },
-      { type: "group", title: "Organizer", productIds: ["MD-PILL"] },
-      { type: "h", text: "3. Over-the-counter medicines" },
-      { type: "p", text: "Consider familiar pain relievers, allergy medicines, digestive aids, and oral rehydration supplies only if they fit your health. Ask a pharmacist about interactions, allergies, and duplicate ingredients. Follow labels. A planning budget in the pack is about $5–$15 per item. Do not buy medicines you do not need. This guide does not name brands and does not offer purchase links for drugs." },
-      { type: "group", title: "4. Refrigerated medications", productIds: ["MD-CARRIER", "MD-THERM"] },
-      { type: "group", title: "5. Monitoring devices", lead: "Only devices your clinician already recommends. Split because each one answers a different question.", productIds: ["MD-THERM", "MD-BP", "MD-GLU", "MD-OX"] },
-      { type: "h", text: "6. Essential equipment" },
-      { type: "p", text: "Plan backup power for CPAP, powered mobility devices, and other prescribed equipment with the supplier. Confirm voltage, wattage, runtime, and compatibility. Keep hearing-aid batteries, glasses, and spare supplies where you can reach them. Oxygen users need the supplier’s backup plan. Keep oxygen away from flames. Do not improvise power connections. Move to a powered location before backup power runs out." },
-      { type: "h", text: "7. Written medical information" },
-      { type: "p", text: "Large print: medications, doses, allergies, conditions, device settings as your clinician directed, doctors, pharmacy, emergency contacts, and insurance. Paper copy, wallet card, and a protected copy on the phone. Test airplane mode. Share only with people you trust. The form in this app is stored on this device only." },
-      { type: "h", text: "8. Assistance" },
-      { type: "p", text: "Name a backup pharmacy, transportation, a caregiver, and a heated or cooled destination. Ask what local emergency programs can and cannot do. Call 911 for emergencies. Do not wait for the power to return." },
-      { type: "group", title: "9. Topical supplies", lead: "Alcohol and peroxide are not for routine open-wound cleaning in this guide.", productIds: ["MD-ALC", "MD-PEROX", "MD-SALINE", "MD-HCORT", "MD-CALAM", "MD-ABOINT", "MD-PETRO", "MD-AWIPE", "MD-ALOE", "MD-FUNGAL"] },
-      { type: "group", title: "10. Vision and eye care", productIds: ["MD-CLSOL", "MD-CLCASE", "MD-CLENS", "MD-DROPS", "MD-EYEWASH", "MD-RXGLASS", "MD-READ", "MD-REPAIR", "MD-CLOTH"] },
-      { type: "group", title: "11. Dental and denture care", productIds: ["MD-DENTADH", "MD-DTAB", "MD-DCUP", "MD-DBRUSH", "MD-TBRUSH", "MD-TPASTE", "MD-FLOSS", "MD-MOUTH", "MD-DREPAIR", "MD-WAX", "MD-DRYMOUTH"] },
-      { type: "p", text: "The pack points non-medication searches at denture-care supplies and contact-lens solution as examples. Cards above use their own proposed searches. Prices and links are unverified. See SOS-08 for handwashing. Prefer glasses when hygiene is limited." }
+    title: "Medical and First Aid",
+    lede: "Simple Prepping. Own Pace. Safer Home. Maintain everyday healthcare and handle minor injuries when normal services are interrupted.",
+    purpose: "Stock what you already use, keep a paper medical record, and know when to call 911. Ask your clinician or pharmacist about your treatment and medicines.",
+    printable: {
+      title: "Medical and First Aid | Printable checklist",
+      intro: "A starting sample of helpful options—shop your own medicine cabinet first, check expiration dates and batteries, and check off what fits your household.",
+      groups: [["At home", "s10-"], ["Go-bag essentials", "s10g-"]],
+      blanks: { title: "My medical backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Primary & backup pharmacy", "Phone"], ["Doctor / Medical equipment supplier", "Phone"], ["Ride / Caregiver / Heated or cooled spot (or 2-1-1)"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your medical backup plan."
+    },
+    checklist: [
+      { id: "s10-1", text: "Basic first aid supplies in date and stored in one easy-to-reach spot", productId: "MD-KIT" },
+      { id: "s10-2", text: "Current medication list with doses, allergies, conditions, and medical device model and serial numbers" },
+      { id: "s10-7", text: "Emergency medication supply and refill timing confirmed with your pharmacist" },
+      { id: "s10-3", text: "Cooler, ice packs, and appliance thermometer for refrigerated medications", productId: "MD-CARRIER" },
+      { id: "s10-8", text: "Supplier-approved backup power plan for CPAP, oxygen, or powered mobility devices" },
+      { id: "s10-9", text: "Familiar over-the-counter medicines checked for expiration dates and interactions" },
+      { id: "s10-10", text: "Spare glasses, contact-lens solution, denture supplies, and extra hearing-aid batteries" },
+      { id: "s10-11", text: "Medical thermometer, children’s medicines, a marked dosing syringe, and written allergy and care instructions if needed", productId: "MD-THERM" },
+      { id: "s10-4", text: "Large-print Medical Information Form and Emergency Contacts at home and in the go bag, including your doctor, pharmacy, equipment supplier, 911, and 2-1-1" },
+      { id: "s10g-1", text: "Multi-day supply of prescriptions in labeled containers, plus a cooler pouch if needed" },
+      { id: "s10g-2", text: "Printed Medical Information Form, Emergency Contacts with 2-1-1, insurance cards, and ID" },
+      { id: "s10g-3", text: "Spare glasses, hearing-aid batteries, and travel first aid supplies" },
+      { id: "s10g-4", text: "Phone, charger, charged power bank, and small flashlight" }
+    ],
+    blocks: [
+      { type: "warn", text: "Call 911 immediately for trouble breathing, chest pain, stroke symptoms, severe bleeding, or suspected hypothermia or heat stroke. Seek help right away during an outage." },
+      { type: "list", title: "Basic first aid", items: [
+        "Gather supplies you already use, such as bandages, sterile gauze, medical tape, gloves, saline wound wash, and scissors.",
+        "Babies & littles: Keep a thermometer, each child’s current medicines, a properly marked dosing syringe, and written allergy and dosing instructions together at home and in the go bag."
+      ] },
+      { type: "group", title: "Basic first aid kit", compact: true, productIds: ["MD-KIT"] },
+      { type: "h", text: "Everyday medications" },
+      { type: "p", text: "Keep a current prescription and dose list. Ask your doctor or pharmacist about an emergency supply, refill timing, and insurance limits. Rotate stock by expiration date, keep original labels, and follow the prescribed doses." },
+      { type: "group", title: "Medication organizer", compact: true, productIds: ["MD-PILL"] },
+      { type: "h", text: "Over-the-counter medicines" },
+      { type: "p", text: "Keep familiar pain relievers, allergy medicines, digestive aids, or oral rehydration packets if appropriate for you. Ask a pharmacist about interactions, allergies, and duplicate ingredients. Follow package directions." },
+      { type: "h", text: "Refrigerated medications" },
+      { type: "p", text: "Set aside a cooler, ice packs, and a thermometer. Ask a pharmacist how to keep each medicine within its labeled temperature range. CDC advises discarding medicines that require refrigeration after a day or more without power unless the label says otherwise. If a life depends on the medicine, use it only until a replacement is available and contact a pharmacist right away." },
+      { type: "links", items: [{ label: "Refrigerated medicines during an outage (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/refrigerated-drugs.html" }] },
+      { type: "h", text: "Monitoring devices" },
+      { type: "p", text: "Keep matching spare batteries for the thermometers, blood pressure cuffs, glucose meters, or pulse oximeters you use. Store test strips according to package directions, away from temperature extremes." },
+      { type: "h", text: "Essential powered equipment" },
+      { type: "p", text: "Confirm voltage, wattage, battery runtime, and approved backup power for CPAP, oxygen, powered beds, and mobility devices with your supplier. Keep spare glasses and hearing-aid batteries near your bed." },
+      { type: "p", text: "Oxygen safety: Make a backup oxygen plan with your supplier. Keep oxygen away from flames and heat, use approved power connections, and move to a powered location before backup power runs out." },
+      { type: "h", text: "Written medical information" },
+      { type: "p", text: "Keep a large-print paper copy at home, a wallet card, and a protected offline copy on your phone. Test the copy in airplane mode with Wi-Fi off. Include medications, doses, allergies, conditions, clinician-directed device settings, doctors, pharmacy, insurance, and emergency contacts. Share only with people you trust. The app’s Medical Information and Emergency Contacts entries stay on this device." },
+      { type: "xref", items: [["medical", "Medical Information Form"], ["contacts", "Emergency Contacts"]] },
+      { type: "h", text: "Assistance & when to call 911" },
+      { type: "p", text: "Choose a backup pharmacy, accessible ride, caregiver or check-in buddy, and a heated or cooled place to go. Call 2-1-1 for help finding local shelters or rides. Text options vary by area. For immediate medical emergencies, call 911." },
+      { type: "links", items: [{ label: "Find local 2-1-1 contact options", url: "https://www.211.org/about-us/your-local-211" }] },
+      { type: "h", text: "Topical supplies" },
+      { type: "p", text: "Keep familiar antiseptic wipes, topical products, and barrier ointment in a sealed bag. Follow labels and check expiration dates once a year." },
+      { type: "h", text: "Vision and eye care" },
+      { type: "p", text: "Keep spare glasses in a hard case near the bed and in the go bag if possible. Use glasses when clean handwashing is limited. Keep fresh contact-lens solution handy if you wear contacts." },
+      { type: "h", text: "Dental and denture care" },
+      { type: "p", text: "Pack a toothbrush, toothpaste, floss, and any denture adhesive, cleanser, and lidded soaking cup you use. Use safe water for rinsing when tap water is disrupted." },
+      { type: "xref", items: [["sos08", "Sanitation and Hygiene"], ["athomecare", "At-Home Care"]] }
     ]
   });
 
@@ -506,34 +925,56 @@
     id: "sos11",
     nav: "SOS-11 Communication",
     menu: "Modules",
-    title: "SOS-11 · Communication and Home Safety",
-    lede: "Stay informed. Stay connected. Stay secure.",
-    purpose: "More than one way to get warnings, reach people, and leave if an alarm sounds.",
-    buying: "A $25 illustration, not a calculator: battery AM/FM radio about $12, spare batteries about $5, whistle about $3, charging cable about $5. A basic radio is not necessarily a NOAA alert radio. Check what you own first.",
-    checklist: [
-      { id: "s11-1", text: "A radio you have tested at home", productId: "CM-AMFM" },
-      { id: "s11-2", text: "Phone power bank and cable", productId: "LP-07" },
-      { id: "s11-3", text: "Whistle or personal alarm by the bed", productId: "CM-WHISTLE" },
-      { id: "s11-4", text: "Printed contact list", },
-      { id: "s11-5", text: "Smoke alarm, carbon monoxide alarm, and extinguisher plan", productId: "LP-20" },
-      { id: "s11-6", text: "Check-in person and a missed-check-in plan" },
-      { id: "s11-7", text: "Exits unlocked from the inside. No barricade." }
-    ],
-    blocks: [
-      { type: "group", title: "1. Emergency information", open: true, productIds: ["CM-NOAA", "CM-AMFM"] },
-      { type: "p", text: "Enable local emergency alerts. Do not rely on a single source. Fully charge a crank or solar radio before a storm. Crank and solar power are supplements." },
-      { type: "group", title: "2. Phone and offline access", productIds: ["LP-07", "CM-SOLARP", "LP-08", "LP-14", "LP-16"] },
-      { type: "p", text: "Texts may go through when calls are congested. Download maps and contacts. Test airplane mode. Low-power mode helps. Separate solar panels are on SOS-01. Vehicle charging is on SOS-12. A small solar panel on a power bank is slow." },
-      { type: "h", text: "3. Contact information" },
-      { type: "p", text: "Large-print lists, a wallet card, and an offline phone copy. Include family, neighbors, pharmacy, doctors, building management, utilities, and local help. Use the free Contacts and Medical Form pages in this app. Put on the lock screen only what you are willing for a stranger to see." },
-      { type: "group", title: "4. Signaling", productIds: ["CM-WHISTLE", "LP-01", "LP-03", "CM-ALARM"] },
-      { type: "p", text: "Medical alert devices may need cellular service, a charge, or a subscription. Verify that with the provider. A whistle does not guarantee rescue." },
-      { type: "group", title: "5. Home security", productIds: ["CM-DOOR", "LP-11", "LP-03"] },
-      { type: "p", text: "Renter-friendly installs only. Keep exits usable. Confirm the identity of anyone who says they are there for utilities or repairs before you let them in." },
-      { type: "group", title: "6. Household safety", lead: "Smoke alarms, carbon monoxide alarms, and extinguishers are separate records.", productIds: ["LP-20", "LP-19", "EC-EXT"] },
-      { type: "warn", text: "If a fire or carbon monoxide alarm sounds, evacuate and call 911 from safety. Do not delay escape to fight a fire. See SOS-17." },
-      { type: "h", text: "7. Backup communication plan" },
-      { type: "p", text: "Agree on a check-in schedule, an out-of-area contact, a nearby neighbor, and a meeting place. Decide what a missed check-in means. If someone needs urgent help, call 911 when you can. If service fails, seek help through the neighbor or the meeting place you chose. Ask management about outage procedures and accessible evacuation. Do not assume an elevator will run." }
+    title: "Communication and Home Safety",
+    lede: "Simple Prepping. Own Pace. Safer Home. Stay informed, stay connected, and keep your home and exits secure when power or cell service drops.",
+    purpose: "Set up more than one way to get emergency alerts, reach family or help, and exit safely if an alarm sounds.",
+    printable: {
+      title: "Communication and Home Safety | Printable checklist",
+      intro: "A starting sample of helpful options—check what you already own and check off what fits your household.",
+      groups: [["At home", "s11-"], ["Go-bag essentials", "s11g-"]],
+      blanks: { title: "My communication & check-in plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Daily check-in buddy & time", "Phone"], ["Out-of-area contact", "Phone"], ["Outside meeting spot", "Neighbor contact"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your communication plan."
+    },
+    checklist: [
+      { id: "s11-1", text: "Tested NOAA weather radio or battery AM/FM radio with spare batteries", productId: "CM-AMFM" },
+      { id: "s11-2", text: "Charged USB phone power bank with labeled cables", productId: "LP-07" },
+      { id: "s11-3", text: "Whistle or personal alarm within reach of the bed", productId: "CM-WHISTLE" },
+      { id: "s11-4", text: "Printed contacts at home and in the go bag, including family, an out-of-area contact, a trusted neighbor, management, utilities, doctors or pharmacy, 911, and 2-1-1" },
+      { id: "s11-5", text: "Working smoke and carbon monoxide alarms with fresh battery backup and a reachable fire extinguisher", productId: "LP-20" },
+      { id: "s11-6", text: "Daily check-in buddy and a plan for a missed check-in" },
+      { id: "s11-7", text: "Clear exits that open from inside without a key" },
+      { id: "s11g-1", text: "Fully charged phone power bank and the cable that fits your phone", productId: "LP-07" },
+      { id: "s11g-2", text: "Small LED flashlight and whistle or personal alarm", productId: "LP-03" },
+      { id: "s11g-3", text: "Printed contact sheet or wallet card with 911, 2-1-1, and your out-of-area contact" },
+      { id: "s11g-4", text: "ID, keys, and essential medications" }
+    ],
+    blocks: [
+      { type: "warn", text: "If a smoke or carbon monoxide alarm sounds, get everyone outside to fresh air and call 911 from outside. Leave belongings behind and stay out until responders say it’s safe." },
+      { type: "h", text: "Emergency information & weather alerts" },
+      { type: "p", text: "Turn on Wireless Emergency Alerts on your phone and test a battery or hand-crank radio at home. Charge a rechargeable radio before a storm. Basic AM/FM radios provide local updates, and a NOAA weather radio with an alert feature can sound a warning automatically." },
+      { type: "group", title: "Weather and local news radios", compact: true, productIds: ["CM-NOAA", "CM-AMFM"] },
+      { type: "list", title: "Phone & offline access", items: [
+        "For routine check-ins, try texting when voice lines are congested. Switch to low-power mode early.",
+        "Download local maps and keep contact screenshots or PDFs on the phone. Test them in airplane mode with Wi-Fi off, then reconnect. Small solar panels built into power banks can charge slowly."
+      ] },
+      { type: "xref", items: [["sos01", "Lighting and Power"], ["sos12", "Vehicle Preparedness"]] },
+      { type: "list", title: "Contact information on paper", items: [
+        "Keep a large-print contact sheet at home and a copy in your go bag or wallet. Include family, neighbors, medical contacts, management, maintenance, utilities, local non-emergency police and fire, 911, and 2-1-1.",
+        "The app’s Emergency Contacts and Medical Information entries stay on this device. Only display lock-screen details you’re comfortable letting someone else see."
+      ] },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"]] },
+      { type: "h", text: "Signaling & medical alerts" },
+      { type: "p", text: "Keep a whistle or personal alarm by your bed and in your go bag. A whistle can signal people nearby. If you use a medical alert device, keep it charged and ask the provider what happens during a power or cellular outage." },
+      { type: "list", title: "Home security during an outage", items: [
+        "Use lease-approved hardware. Keep doors easy to open from the inside and keep escape windows clear.",
+        "Confirm unexpected utility or repair visits through property management or a trusted number before opening the door."
+      ] },
+      { type: "list", title: "Backup communication & check-in plan", items: [
+        "Set a daily check-in time and agree on what to do if someone misses it, such as calling a neighbor or building management.",
+        "Pick an out-of-area contact who can relay updates if local phone lines are congested.",
+        "Ask property management or Residence Life about accessible evacuation routes and plan for elevator outages."
+      ] },
+      { type: "xref", items: [["sos17", "Safety First"], ["help", "Emergency Help & Resources"]] }
     ]
   });
 
@@ -541,50 +982,70 @@
     id: "sos12",
     nav: "Vehicle · SOS-12",
     menu: "Who it's for",
-    title: "SOS-12 · Vehicle Preparedness",
-    lede: "Prepare for 24 hours, even when you only planned a 20-minute trip.",
-    purpose: "Supplies that live in the vehicle through the season, not only when a storm is already in the forecast.",
-    buying: "A $25 illustration, not a calculator: reflective vest about $5, flashlight about $5, batteries about $5, whistle about $2, water about $3, wipes about $3, snacks about $2. Add blankets and clothing you already own. Dollar Tree may have wipes, tissues, bags, and basic supplies. Check locally.",
-    checklist: [
-      { id: "s12-1", text: "Reflective vest and a plan to stay out of traffic", productId: "VH-VEST" },
-      { id: "s12-2", text: "Light, batteries, power bank, and whistle", productId: "LP-03" },
-      { id: "s12-3", text: "Water and snacks that can handle heat and cold in a car", productId: "WS-02" },
-      { id: "s12-4", text: "Blanket or sleeping bag, and a clear plan not to use flames", productId: "WM-BLANKET" },
-      { id: "s12-5", text: "Winter: ice cleats, windshield cover or tarp, scraper, de-icer, and lock de-icer kept at home", productId: "OW-SCRAPE" },
-      { id: "s12-6", text: "Someone knows your route and when you should arrive" },
-      { id: "s12-7", text: "Seasonal clothing bag checked" }
-    ],
-    blocks: [
-      { type: "warn", text: "In January 2022, a winter storm and a crash stranded hundreds of motorists overnight on I-95 near Fredericksburg, Virginia, some for 20 hours or more (news reports, January 4, 2022). A short routine drive can still become a long wait. Keep seasonal supplies in the vehicle before the storm, not only after the warning." },
-      { type: "group", title: "Roadside safety", open: true, lead: "Combustible flares have no purchase link.", productIds: ["VH-VEST", "VH-TRI", "VH-FLARE", "VH-LED"] },
-      { type: "group", title: "Vehicle essentials", productIds: ["VH-CABLE", "VH-JUMP", "VH-INFL", "VH-GAUGE"] },
-      { type: "group", title: "Lighting and communication", productIds: ["LP-01", "LP-03", "LP-04", "LP-07", "LP-14", "CM-WHISTLE"] },
-      { type: "p", text: "Keep offline maps and printed contacts in the vehicle." },
-      { type: "group", title: "Winter warmth in the vehicle", lead: "Silver mylar blankets and bivy sacks are separate. Never use candles or fuel-burning heaters in a vehicle.", productIds: ["WM-BLANKET", "WM-BAG", "OW-SCRAPE", "WM-HAND", "WM-MYLAR", "VH-BIVY", "VH-12BL"] },
-      { type: "p", text: "Keep your face uncovered. Keep ventilation. Insulate under you and over you. If snow blocks the exhaust, do not run the engine until it is clear. If you run the engine for heat, the National Weather Service advises about 10 minutes each hour, with the exhaust clear and a window slightly open. Do not sleep with the engine running. Never run an engine in a garage or other enclosed space." },
-      { type: "group", title: "Before-the-storm vehicle cover", productIds: ["OW-COVER", "OW-TARP", "OW-DEICE", "OW-LOCK", "OW-SCRAPE", "OW-CLEAT", "OW-GLOVE"] },
-      { type: "group", title: "Summer", productIds: ["VH-SHADE", "VH-CTOWEL", "WS-01"] },
-      { type: "p", text: "Never stay in a dangerously hot parked vehicle. Seek a cooled place. Never leave a person or a pet in one." },
-      { type: "h", text: "Food, sanitation, and personal items" },
-      { type: "p", text: "Water, protein bars, crackers, and shelf-stable snacks. Rotate them. Cars freeze and they bake, so follow temperature limits on the food. Carry temperature-sensitive medicines with you. Do not leave them in the car." },
-      { type: "group", title: "Hydration and sanitation", productIds: ["WS-02", "EF-10", "EF-05", "VH-ELEC", "VH-URINE", "VH-ALINER", "SH-HWIPE", "SH-BAG", "SH-SANI"] },
-      { type: "list", title: "Also pack, as household items", items: ["Tissues", "A small first aid kit (see SOS-10)", "Spare glasses", "A little cash", "Printed emergency contacts"] },
-      { type: "list", title: "Traveling with children", items: ["An appropriate car seat for each child", "Water, food, feeding supplies, diapers, wipes and a change of clothes", "A favorite stuffed animal, blanket or small game (for babies, awake time only)", "Arrange a ride early if roads may ice over"] },
-      { type: "group", title: "Tools and personal safety", productIds: ["VH-TOOL", "VH-KNIFE", "VH-PEPPER", "CM-ALARM", "VH-CUTTER", "VH-WINDOW"] },
-      { type: "h", text: "Seasonal clothing — checklist only" },
-      { type: "p", text: "Keep a clothing bag in the vehicle and rotate it with the season. Start with clothes you already own. Pack a complete dry change." },
-      { type: "list", title: "Winter clothing", items: ["Thermal top", "Thermal bottoms", "Extra jeans or warm trousers (fleece-lined if conditions are wet)", "Long-sleeved shirt", "Fleece or sweatshirt", "Backup insulated coat", "Waterproof outer layer", "Gloves", "Warm hat", "Scarf or neck warmer", "Extra warm socks", "Underwear", "Spare shoes or waterproof boots"] },
-      { type: "list", title: "Summer clothing", items: ["Breathable shirt", "Lightweight trousers or shorts", "Underwear", "Socks", "Walking shoes", "Sun hat", "Rain jacket or poncho", "Cooling towel", "Sunglasses"] },
-      { type: "h", text: "Before you drive, and if you are stranded" },
-      { type: "p", text: "Check the forecast and the roads. Postpone a trip that is unsafe. Keep the fuel tank at least half full when you can. Charge devices. Check tires. Tell someone the route and when you should arrive." },
-      { type: "p", text: "If you are stranded: pull off the road if that is safe, turn on hazard lights, call for help, and share your location. Stay with the vehicle when you are safely out of traffic and other hazards. Follow responders. If snow blocks the exhaust, do not run the engine until it is clear. If you run the engine for heat, the National Weather Service advises about 10 minutes each hour, with the exhaust clear and a window slightly open. Do not sleep with the engine running. Never run an engine in an enclosed space." },
-      { type: "p", text: "A 12-volt kettle is optional and not a finished shopping card. Warm the person, not the whole vehicle. See SOS-17." },
-      { type: "group", title: "Optional 12-volt kettle", productIds: ["VH-12KET"] },
+    title: "Vehicle Preparedness",
+    lede: "Simple Prepping. Own Pace. Safer Home. Prepare for 24 hours in your vehicle—even when you only planned a 20-minute trip.",
+    purpose: "Keep seasonal essentials in your car year-round so you’re ready for a sudden storm, crash, or highway shutdown.",
+    printable: {
+      title: "Vehicle Preparedness | Printable checklist",
+      intro: "A starting sample of helpful options—rotate supplies with the season, check what you already own, and skip the rest.",
+      groups: [["Year-round in the vehicle", ["s12-1", "s12-2", "s12-8", "s12-3", "s12-9", "s12-10", "s12-11", "s12-7"]], ["Winter add-ons (in the car & at home)", ["s12-4", "s12-5", "s12w-1", "s12w-2", "s12w-3"]]],
+      blanks: { title: "My travel & roadside plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved. Virginia road conditions: 511. Local shelter and assistance: 2-1-1.", rows: [["Roadside assistance / Insurance phone"], ["Route check-in contact", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your travel plan."
+    },
+    checklist: [
+      { id: "s12-1", text: "Reflective vest and warning triangles or rechargeable LED road lights, reachable from the driver’s seat", productId: "VH-VEST" },
+      { id: "s12-2", text: "LED flashlight or headlamp, spare batteries, and a whistle or personal alarm", productId: "LP-03" },
+      { id: "s12-8", text: "Phone cable, car adapter, and charged USB power bank", productId: "LP-07" },
+      { id: "s12-3", text: "Bottled water and shelf-stable snacks, rotated as temperatures change", productId: "WS-02" },
+      { id: "s12-9", text: "Small first aid kit, tissues, hand sanitizer with at least 60% alcohol, body wipes, and zip-top disposal bags", productId: "MD-KIT" },
+      { id: "s12-10", text: "Spare glasses, a little cash, and offline maps downloaded to your phone" },
+      { id: "s12-11", text: "Printed contacts in the glovebox: family, roadside assistance, insurance, 911, Virginia 511, and 2-1-1" },
+      { id: "s12-7", text: "Seasonal clothing bag checked and rotated each spring and fall" },
+      { id: "s12-4", text: "Wool or fleece blanket or sleeping bag", productId: "WM-BLANKET" },
+      { id: "s12-5", text: "Windshield cover or clean tarp, scraper or brush, folding shovel, and traction sand or cat litter", productId: "OW-SCRAPE" },
+      { id: "s12w-1", text: "Removable ice cleats for outdoor use. Take them off before walking on smooth indoor floors.", productId: "OW-CLEAT" },
+      { id: "s12w-2", text: "Lock de-icer kept at home or in a coat pocket", productId: "OW-LOCK" },
+      { id: "s12w-3", text: "Fuel tank at least half full during winter weather" }
+    ],
+    blocks: [
+      { type: "warn", text: "If stranded, get out of traffic if you can do so safely, turn on hazard lights, and share your exact location. Call 911 for immediate danger or medical emergencies. Keep the engine off if the exhaust is blocked or you’re in an enclosed space." },
+      { type: "h", text: "Why keep supplies in the car year-round?" },
+      { type: "p", text: "In January 2022, a winter storm and crashes stranded hundreds of drivers overnight on I-95 near Fredericksburg, Virginia. Some waited 20 hours or more. Ice, flooding, or downed lines can turn a short errand into an overnight wait." },
+      { type: "group", title: "Roadside safety", compact: true, lead: "Rechargeable LED lights provide a flameless warning. Combustible flares have no purchase links. Stay out of active lanes when placing warning devices.", productIds: ["VH-VEST", "VH-TRI", "VH-FLARE", "VH-LED"] },
+      { type: "group", title: "Vehicle essentials", compact: true, productIds: ["VH-CABLE", "VH-JUMP", "VH-INFL", "VH-GAUGE"] },
+      { type: "group", title: "Lighting and communication", compact: true, productIds: ["LP-01", "LP-03", "LP-04", "LP-07", "LP-14", "CM-WHISTLE"] },
+      { type: "list", title: "Winter warmth in the vehicle", items: [
+        "Warm the body, not the whole vehicle. Insulate underneath and on top with a coat, blanket, or sleeping bag. Keep your face uncovered. Keep candles, Sterno, and camp stoves out of the car.",
+        "Check and clear snow or ice from the tailpipe only when it’s safe to step out. If you can’t confirm the exhaust is clear, keep the engine off. Outdoors with the exhaust clear, the National Weather Service advises running the engine about 10 minutes each hour for heat with a window slightly open. Turn it off before sleeping.",
+        "Keep a windshield cover or clean lightweight tarp and scraper handy. Keep lock de-icer at home or in your coat pocket."
+      ] },
+      { type: "list", title: "Summer heat & vehicle safety", items: [
+        "A parked car can become dangerous even with windows cracked. Take children, older adults, and pets with you. Seek air conditioning if stranded. Call 911 for immediate danger or signs of heat stroke, or 2-1-1 for help finding a cooling center.",
+        "Carry temperature-sensitive medications with you. Follow the label or ask your pharmacist how to transport them."
+      ] },
+      { type: "list", title: "Food, hydration & personal basics", items: [
+        "Pack sealed water and shelf-stable snacks, and rotate them seasonally. Check packages after extreme heat or freezing.",
+        "Keep a first aid kit, tissues, wipes, sanitizer, spare glasses, cash, and printed emergency contacts in the car."
+      ] },
+      { type: "list", title: "Traveling with Babies & Littles", items: [
+        "Use a properly installed, age-appropriate car seat for each child. Bring extra water, snacks, feeding supplies and ready-to-feed formula if used, diapers, wipes, and a full change of clothes.",
+        "Pack a favorite comfort item or small screen-free game if helpful. Leave while roads are safe, or postpone travel."
+      ] },
+      { type: "fold", title: "Seasonal clothing bag (checklist only)", items: [
+        "Winter: Thermals, warm trousers, long-sleeved shirt, fleece, insulated coat, waterproof outer layer, warm hat, gloves, scarf, warm socks, underwear, and waterproof boots.",
+        "Summer: Breathable shirt, lightweight pants or shorts, underwear, socks, walking shoes, sun hat, rain jacket or poncho, cooling towel, and sunglasses."
+      ] },
+      { type: "list", title: "Before you drive — and if you get stranded", items: [
+        "Check the forecast and road conditions. Postpone unsafe trips. Keep your tank at least half full in winter, charge your phone, download offline maps, and tell someone your route and arrival time.",
+        "Pull as far off the road as you safely can, use hazard lights, and call roadside assistance or 911 if there’s immediate danger. Share your exact location. Stay buckled inside if that’s the safest place, and follow responders’ directions.",
+        "Keep easy-to-eat snacks and water within reach while you wait."
+      ] },
       { type: "links", items: [
-        { label: "Amazon vehicle kit search (broad)", url: "https://www.amazon.com/s?k=vehicle+emergency+kit" },
-        { label: "Walmart vehicle kit search (broad)", url: "https://www.walmart.com/search?q=vehicle+emergency+kit" },
-        { label: "Dollar Tree (check locally)", url: "https://www.dollartree.com/" }
-      ] }
+        { label: "Virginia 511 road conditions", url: "https://511.vdot.virginia.gov/" },
+        { label: "Winter storm safety (National Weather Service)", url: "https://www.weather.gov/safety/winter-during" },
+        { label: "Find local 2-1-1 options", url: "https://www.211.org/about-us/your-local-211" }
+      ] },
+      { type: "xref", items: [["sos06", "Winter Weatherproofing"], ["sos10", "Medical and First Aid"], ["babies", "Babies & Littles"], ["sos17", "Safety First"]] }
     ]
   });
 
@@ -592,41 +1053,60 @@
     id: "sos13",
     nav: "Pets · SOS-13",
     menu: "Who it's for",
-    title: "SOS-13 · Pet Preparedness",
-    lede: "While you prepare for yourself, prepare for those who depend on you.",
-    purpose: "Familiar food, water, a way to travel, and records for each animal. Build toward about two weeks where that is practical.",
-    buying: "Start with supplies already at home. Estimates are illustrative. A $25 illustration: familiar food about $8, water about $4, waste bags about $3, a collapsible bowl about $5, litter or pads about $5. Reallocate for the species and for what you own. Not a complete kit and not a calculator.",
-    checklist: [
-      { id: "s13-1", text: "Familiar food and separate drinking water for each animal", productId: "PT-DRY" },
-      { id: "s13-2", text: "Carrier you can move, including on stairs", productId: "PT-HARD" },
-      { id: "s13-3", text: "Leash, collar or harness, and a current ID tag", productId: "PT-LEASH" },
-      { id: "s13-4", text: "Printed vet records, rabies certificate, and microchip info" },
-      { id: "s13-5", text: "Medications asked about with the veterinarian" },
-      { id: "s13-6", text: "Pet go bag packed", productId: "PT-PBAG" },
-      { id: "s13-7", text: "Backup caregiver and a pet-friendly destination" }
-    ],
-    blocks: [
-      { type: "group", title: "1. Food and water", open: true, productIds: ["PT-DRY", "PT-CAN", "WS-01", "PT-BOWL", "PT-BIN", "EF-18", "PT-TREAT"] },
-      { type: "p", text: "Extra drinking water is about $1–$2 per gallon in the pack and is stored on top of the human supply. Ask the vet what each animal needs. The human drinking-water calculator does not silently include pets." },
-      { type: "group", title: "2. Sanitation", productIds: ["SH-LITTER", "PT-TRAY", "PT-WBAG", "PT-PAD", "PT-PWIPE", "PT-BOX", "PT-SCOOP", "PT-CLEAN"] },
-      { type: "list", title: "Also have on hand", items: ["Paper towels", "A scoop you do not use for people food"] },
-      { type: "h", text: "3. Medical needs" },
-      { type: "list", items: [
-        "Medications and prescription food — ask the vet about a reserve and temperature limits. Price varies.",
-        "Medication instructions and routine preventives — ask about a two-week reserve.",
-        "Printed vaccination records, prescriptions, and vet contacts. No purchase.",
-        "Rabies tag and certificate where they apply.",
-        "Microchip registration updated.",
-        "Recent photos of you with each pet, printed and saved offline on the device.",
-        "Ownership or adoption papers copied."
-      ] },
-      { type: "group", title: "Pet first aid and records pouch", productIds: ["PT-FAID", "PT-POUCH"] },
-      { type: "group", title: "4. Warmth and cooling", productIds: ["PT-BLANK", "PT-SWEAT", "PT-JACK", "PT-COAT", "PT-BOOT", "PT-BALM", "PT-SMAT", "PT-FLEECE", "PT-BED", "PT-CMAT"] },
-      { type: "group", title: "5. Transportation", productIds: ["PT-HARD", "PT-SOFT", "PT-CRATE", "PT-LINER", "PT-ROLL", "PT-LEASH", "PT-COLLAR", "PT-HARN", "PT-VREST"] },
-      { type: "group", title: "6. Identification", productIds: ["PT-TAG", "PT-POUCH"] },
-      { type: "group", title: "7. Comfort and 8. Pet go bag", productIds: ["PT-TOY", "PT-SCRATCH", "PT-PBAG"] },
-      { type: "p", text: "Pack food, water, bowls, waste supplies, medications, records, a leash, and a comfort item. Find pet-friendly lodging and shelters before the event. Give a backup caregiver access instructions. Do not leave animals behind if you can evacuate with them safely. Keep carriers where you can grab them. Plan for stairs if elevators stop." },
-      { type: "warn", text: "Use smaller food and litter packages. Store them where you can reach them. Test whether you can move a loaded carrier. Keep pets away from open flames, unsafe heaters, and extreme temperatures. Never leave them in a hot or cold parked vehicle. Never give human medicine unless a veterinarian directs it for that animal." }
+    title: "Pet Preparedness",
+    lede: "Simple Prepping. Own Pace. Safer Home. While you prepare for yourself, prepare for the animals who depend on you.",
+    printable: {
+      title: "Pet Preparedness | Printable checklist",
+      intro: "Print this page and mark your progress as you gather items at your own pace.",
+      groups: [["At-Home Essentials", ["s13-1", "s13h-2", "s13h-3", "s13h-4", "s13h-5", "s13-2"]], ["Pet Go-Bag Essentials", ["s13-6", "s13g-2", "s13-3", "s13g-4", "s13-5", "s13g-6"]], ["Backup Records and Contacts", ["s13-4", "s13p-2", "s13p-3", "s13p-4", "s13-7"]]],
+      blanks: { title: "Handwritten Backup Plan", note: "Keep one printed copy in the pet go bag’s waterproof pouch and another by your bed. Share building access instructions privately with your backup caregiver.", rows: [["Veterinary clinic and phone", "Microchip number / Registry phone"], ["Backup caregiver", "Phone"], ["Pet-friendly stay or boarding option 1"], ["Pet-friendly stay or boarding option 2"]] },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "s13-1", text: "Separate bottled drinking water for pets. Ask your vet how much each animal needs daily.", productId: "WS-01" },
+      { id: "s13h-2", text: "Up to two weeks of familiar dry food or single-serving wet food", productId: "PT-DRY" },
+      { id: "s13h-3", text: "Dedicated manual opener tested on pet food cans", productId: "EF-18" },
+      { id: "s13h-4", text: "Extra litter, pads, waste bags, paper towels, and a dedicated scoop", productId: "PT-WBAG" },
+      { id: "s13h-5", text: "Dry towels and blankets for the crate or carrier", productId: "PT-BLANK" },
+      { id: "s13-2", text: "Carrier within reach that you can move safely", productId: "PT-HARD" },
+      { id: "s13-6", text: "Three to seven days of familiar food and bottled water in manageable portions for the pet go bag", productId: "PT-PBAG" },
+      { id: "s13g-2", text: "Collapsible food and water bowls. Wash them with safe water.", productId: "PT-BOWL" },
+      { id: "s13-3", text: "Leash, fitted collar or harness, and ID tags with current contact information", productId: "PT-LEASH" },
+      { id: "s13g-4", text: "Waste bags, litter, or pads for travel and a temporary stay", productId: "PT-WBAG" },
+      { id: "s13-5", text: "Vet-approved reserve of prescriptions and preventives, plus basic pet first aid", productId: "PT-FAID" },
+      { id: "s13g-6", text: "Familiar toy or small blanket from home" },
+      { id: "s13-4", text: "Printed vet contacts, rabies and vaccine records, and prescription list", productId: "PT-POUCH" },
+      { id: "s13p-2", text: "Microchip ID, registry contact, and copies of adoption or ownership papers" },
+      { id: "s13p-3", text: "Recent printed photos of you with each pet" },
+      { id: "s13p-4", text: "Backup caregiver briefed on food, medicines, and access" },
+      { id: "s13-7", text: "Two pet-friendly places to stay or board outside your area, plus 2-1-1 for local shelter referrals" }
+    ],
+    blocks: [
+      { type: "warn", text: "Take pets with you when you evacuate if you can do so safely. Keep them away from open flames and heaters, and keep them out of parked vehicles in extreme heat or cold." },
+      { type: "list", title: "How to Plan", items: [
+        "Start with spare bowls, leashes, towels, and familiar food. Build toward two weeks of supplies at your own pace.",
+        "Set aside extra drinking water for pets beyond the household supply. Ask your vet how much each animal needs.",
+        "Buy smaller packages you can lift and store them on low shelves. Test the carrier’s loaded weight on level ground and plan for stairs if elevators stop."
+      ] },
+      { type: "h", text: "Key Care & Safety Rules" },
+      { type: "list", title: "Warmth & Cooling", items: [
+        "Use dry towels, blankets, or familiar bedding for warmth. Keep carrier vents clear and choose a cool place in hot weather."
+      ] },
+      { type: "list", title: "Transportation & Identification", items: [
+        "Keep a sturdy carrier and a suitable leash, collar, or harness within reach. Keep ID tags and microchip information current.",
+        "Keep printed photos of you with each pet in case you get separated."
+      ] },
+      { type: "list", title: "Medical & Feeding Safety", items: [
+        "Ask your vet about a two-week reserve of prescriptions, preventives, or special food and how to store them during an outage.",
+        "Give human medications only if your veterinarian directs it for your pet. Stick to familiar food and ask your vet before offering unfamiliar foods or scraps."
+      ] },
+      { type: "h", text: "Supplies for Your Pets" },
+      { type: "group", title: "Food, Water & Feeding", compact: true, productIds: ["PT-DRY", "PT-CAN", "WS-01", "PT-BOWL", "PT-BIN", "EF-18", "PT-TREAT"] },
+      { type: "group", title: "Sanitation, Records & Go-Bag Gear", compact: true, productIds: ["SH-LITTER", "PT-TRAY", "PT-PAD", "PT-WBAG", "PT-SCOOP", "PT-POUCH", "PT-FAID", "PT-PBAG"] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "p", text: "Add your vet, microchip information, and backup caregiver to your printed household records. Confirm pet policies with hotels, boarding facilities, or shelters in advance. Call 2-1-1 for local referrals." },
+      { type: "links", items: [{ label: "Pet disaster preparedness kit (CDC)", url: "https://www.cdc.gov/healthy-pets/emergency-preparedness/preparedness-kit.html" }] },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos14", "Go Bags (14-item list)"], ["families", "Singles and Families"], ["babies", "Babies & Littles"], ["sos17", "Safety First"]] }
     ]
   });
 
@@ -634,45 +1114,59 @@
     id: "sos14",
     nav: "Go Bag · SOS-14",
     menu: "Who it's for",
-    title: "SOS-14 · Evacuation and Go Bags",
-    lede: "A little preparation today can bring peace of mind tomorrow.",
-    purpose: "Leave quickly with a bag you can carry. The 14-item list below is the working checklist. Older detail lists are reference only.",
-    buying: "Start with a bag and clothing you already own. A $25 illustration, not a calculator: waterproof pouch about $3, emergency blanket about $3, whistle about $2, flashlight and batteries about $7, water and snacks about $5, hygiene supplies about $5. Prices vary. This is not a complete kit.",
-    checklist: [
-      { id: "s14-1", text: "Lightweight backpack or duffel" },
-      { id: "s14-2", text: "ID and important documents", productId: "PT-POUCH" },
-      { id: "s14-3", text: "Emergency cash and spare keys" },
-      { id: "s14-4", text: "Medications and medical information" },
-      { id: "s14-5", text: "Written emergency contacts" },
-      { id: "s14-6", text: "Bottled water and protein bars", productId: "WS-02" },
-      { id: "s14-7", text: "Headlamp and spare batteries", productId: "LP-01" },
-      { id: "s14-8", text: "Charged power bank and cable", productId: "LP-07" },
-      { id: "s14-9", text: "Whistle or personal alarm", productId: "CM-WHISTLE" },
-      { id: "s14-10", text: "Compact first aid kit", productId: "MD-KIT" },
-      { id: "s14-11", text: "Silver emergency blanket", productId: "WM-MYLAR" },
-      { id: "s14-12", text: "Rain poncho" },
-      { id: "s14-13", text: "Change of clothing, underwear, and socks" },
-      { id: "s14-14", text: "Travel-size hygiene supplies", productId: "SH-SANI" }
-    ],
-    blocks: [
-      { type: "p", text: "Personalize the 14 items with seasonal clothing and footwear, glasses or contact supplies, hearing-aid batteries, denture supplies, incontinence supplies, and pet supplies. Last-minute grab, only if you still have time: phone, wallet, keys, the day’s medication, mobility aids, and pets when that is safe. Never delay an urgent evacuation to collect things. Know the route, the ride, and the meeting place. Pack it. Lift it. Walk with it." },
-      { type: "group", title: "Products that match the 14-item list", open: true, productIds: ["PT-POUCH", "WS-02", "EF-10", "LP-01", "LP-04", "LP-07", "LP-08", "CM-WHISTLE", "CM-ALARM", "MD-KIT", "WM-MYLAR", "SH-SANI", "SH-BWIPE"] },
-      { type: "list", title: "For each child, including Comfort & Play", items: ["Water, food, feeding supplies, medicines, diapers, wipes and a change of clothes", "Favorite stuffed animal, blanket or “comfy” (for babies, awake time only)", "Small toys, games, playing cards, books or coloring supplies", "Paper contacts, allergies, care instructions and a recent photo of each child", "Phone, charger, light, baby carrier if used and appropriate car seat for each child"] },
-      { type: "xref", items: [["babies", "Babies & Kids"]] },
-      { type: "p", text: "A rain poncho and a backpack were not given individual verified prices. Start with what you already own. A poncho is also on the summer clothing checklist. No separate purchase card is shown for them." },
-      { type: "group", title: "Additional reference details (older lists)", lead: "Open only if you want the longer packing notes. The 14-item list above is the one to use first.", items: [
-        { id: "s14-r-bag", text: "Bag options: backpack, lightweight duffel, or rolling backpack." },
-        { id: "s14-r-doc", text: "Documents and money: ID copies, insurance cards and policies, emergency contacts, medical information, small bills, spare keys, waterproof pouch." },
-        { id: "s14-r-med", text: "Medical and accessibility: essential medications, prescription list, first aid kit, spare eyeglasses, hearing-aid batteries, incontinence supplies." },
-        { id: "s14-r-com", text: "Communication and safety: charged power bank, cables, headlamp, spare batteries, whistle, personal alarm." },
-        { id: "s14-r-food", text: "Food and water: bottled water, protein bars or other shelf-stable snacks, electrolyte packets." },
-        { id: "s14-r-cloth", text: "Clothing and warmth: change of clothing, underwear, socks, seasonal layers, silver emergency blanket, compact bivy sack." },
-        { id: "s14-r-hyg", text: "Hygiene: toothbrush, toothpaste, personal wipes, hand sanitizer, tissues." },
-        { id: "s14-r-plan", text: "Keep printed copies in a waterproof pouch and offline digital copies where that is practical. Know building exits and alternate routes. Arrange transportation, a meeting place, and an out-of-area contact. Plan for elevators that do not run and for mobility help. Follow official evacuation instructions. Pets: see SOS-13." },
-        { id: "s14-r-grab", text: "Last-minute grab list to tape on the bag: daily medications, phone, wallet and ID, keys, eyeglasses, hearing aids, medical and mobility equipment, pets and their supplies when safe. Never delay escape for belongings." },
-        { id: "s14-r-store", text: "Store the bag near your normal exit without blocking it. Keep it light enough to manage. Review it seasonally. Replace expired items. Pack it. Lift it. Walk with it." }
-      ] },
-      { type: "group", title: "Reference products from the older list", productIds: ["VH-ELEC", "VH-BIVY", "MD-READ", "SH-MENST", "PT-PBAG"] }
+    title: "Evacuation and Go Bags",
+    lede: "Simple Prepping. Own Pace. Safer Home. A little preparation today helps you leave quickly and calmly if you need to evacuate your apartment, condo, dorm, or home.",
+    printable: {
+      title: "Evacuation and Go Bags | Printable checklist",
+      intro: "Print this page and mark your progress as you pack at your own pace.",
+      groups: [["At-Home Readiness (Before You Leave)", "s14h-"], ["Go-Bag Essentials (The 14-Item Checklist)", "s14-"]],
+      blanks: { title: "Handwritten Backup Plan", note: "Fill this in by hand. Keep one printed copy inside the waterproof go-bag pouch and another by your bed. Include 2-1-1 for local shelters, warming or cooling centers, and assistance.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Local non-emergency numbers"], ["Outside building meeting spot", "Neighborhood meeting spot"], ["Medical and pet notes (allergies, medications, care, and carriers)"]] },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "s14h-1", text: "Know two exit routes if available. Plan for stairs during a fire unless firefighters direct otherwise, and for elevators being unavailable in a power outage." },
+      { id: "s14h-2", text: "Store go bags near the door or bed with the walking path clear" },
+      { id: "s14h-3", text: "Keep backup copies of IDs and medical papers safely at home" },
+      { id: "s14h-4", text: "Plan your ride or transit route and your outside meeting spot" },
+      { id: "s14-1", text: "1. Lightweight backpack or duffel you can carry or roll" },
+      { id: "s14-2", text: "2. Copies of IDs, insurance cards, and housing information in a waterproof pouch", productId: "PT-POUCH" },
+      { id: "s14-3", text: "3. Small bills or coins and spare apartment, dorm, or car keys" },
+      { id: "s14-4", text: "4. A 3–7-day supply of prescriptions if approved by your pharmacist, plus a printed dose and allergy list" },
+      { id: "s14-5", text: "5. Printed emergency contacts, including 911 and 2-1-1" },
+      { id: "s14-6", text: "6. Bottled water and easy-to-eat protein bars or other snacks", productId: "WS-02" },
+      { id: "s14-7", text: "7. Headlamp and matching spare batteries", productId: "LP-01" },
+      { id: "s14-8", text: "8. Charged power bank and labeled charging cable", productId: "LP-07" },
+      { id: "s14-9", text: "9. Whistle or personal alarm", productId: "CM-WHISTLE" },
+      { id: "s14-10", text: "10. Compact first aid kit with easy-open bandages and basic wound care", productId: "MD-KIT" },
+      { id: "s14-11", text: "11. Reflective emergency blanket", productId: "WM-MYLAR" },
+      { id: "s14-12", text: "12. Rain poncho" },
+      { id: "s14-13", text: "13. Change of clothing, underwear, and socks in a zip-top bag" },
+      { id: "s14-14", text: "14. Travel-size sanitizer, bathing wipes, toothbrush, and tissues", productId: "SH-SANI" }
+    ],
+    blocks: [
+      { type: "warn", text: "Leave promptly if officials order an evacuation or a smoke or carbon monoxide alarm sounds. If you can’t exit safely, call 911 and give your location. Leave belongings behind during an urgent evacuation." },
+      { type: "list", title: "How to Build Your Bag", items: [
+        "Start with a backpack, duffel, or rolling bag and sturdy clothes you already own.",
+        "Build a few dollars at a time. Sample estimates: whistle $2, reflective blanket $3, waterproof pouch $3, and water and snacks $5.",
+        "Pack it. Lift it. Walk with it. Choose a weight you can manage on your route and assign a helper for anyone who needs one."
+      ] },
+      { type: "h", text: "Tailoring Your Bag" },
+      { type: "list", title: "Personal & Mobility Needs", items: [
+        "Add seasonal layers, closed-toe shoes, glasses or contact supplies, hearing-aid batteries, denture supplies, or incontinence items as needed.",
+        "If time and safety allow, take your phone, wallet, keys, medications, mobility aids, and pets."
+      ] },
+      { type: "list", title: "Babies & Littles", items: [
+        "Pack water, shelf-stable baby food, ready-to-feed formula if used, feeding supplies, diapers, wipes, medications, and a change of clothes.",
+        "Bring a favorite comfort item for awake time or a small book, game, or coloring supplies if helpful.",
+        "Keep printed contacts, allergy and care instructions, and a recent photo of each child. Bring a carrier if used and a properly fitted car seat."
+      ] },
+      { type: "h", text: "Gear That Matches the 14-Item List" },
+      { type: "group", title: "Documents, Power & Light", compact: true, productIds: ["PT-POUCH", "LP-01", "LP-04", "LP-07", "LP-08"] },
+      { type: "group", title: "Water, Food & Warmth", compact: true, productIds: ["WS-02", "EF-10", "WM-MYLAR"] },
+      { type: "group", title: "Signals, First Aid & Hygiene", compact: true, productIds: ["CM-WHISTLE", "CM-ALARM", "MD-KIT", "SH-SANI", "SH-BWIPE"] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "p", text: "Fill in your Emergency Contacts and Medical Information on this device, then print copies for the waterproof pouch and bedside." },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["babies", "Babies & Littles"], ["sos13", "Pets"], ["families", "Singles and Families"], ["sos17", "Safety First"]] }
     ]
   });
 
@@ -680,10 +1174,8 @@
     id: "sos15",
     nav: "Budget Kits · SOS-15",
     menu: "Start",
-    title: "SOS-15 · Budget-Based Starter Kits",
-    lede: "Choose a budget that works for you. Check what you already have before you buy.",
-    purpose: "Four cumulative spending targets: $25, $50, $100, and $200. They are not complete kits. Start with what you already own. The tiers begin at $25.",
-    buying: "Prices are illustrative, not verified. Dollar Tree availability and the $1.25 figures vary. Prioritize missing water, food, and medications. Mark “I already own this” on product cards. Checking a budget line only means it is on your plan.",
+    title: "Budget Kits",
+    lede: "Choose a spending target. Prices are estimates. Budget separately for food and any additional water your household needs.",
     checklist: [
       { id: "s15-0", text: "I looked at what I already own before using a tier" },
       { id: "s15-25", text: "I am using the $25 tier as a first purchase target" },
@@ -692,29 +1184,28 @@
       { id: "s15-200", text: "I am using the $200 tier (includes earlier tiers)" }
     ],
     blocks: [
-      { type: "warn", text: "Do not treat these dollar amounts as a quote. Several $1.25 lines disagree with price ranges on the product cards. The card explains the conflict. Owning an item does not calculate a refund or a savings total in this app." },
-      { type: "group", title: "$25 — Everyday essentials", open: true, lead: "Subtotal in the pack is $21.25, with $3.75 held back for tax or price differences.", productIds: ["WS-01", "LP-03", "LP-04", "LP-05", "SH-HWIPE", "SH-BWIPE", "SH-SANI", "SH-BAG", "SH-GLOVE", "WP-TAPE", "WP-CORD", "EF-18", "WP-SHOWER", "WP-HOOK", "MD-KIT"], items: [
-        { id: "b25-1", text: "Water, three gallons — $3.75 planning figure" },
-        { id: "b25-2", text: "Flashlight — $1.25 planning figure" },
-        { id: "b25-3", text: "AA batteries — $1.25 planning figure" },
-        { id: "b25-4", text: "AAA batteries — $1.25 planning figure" },
-        { id: "b25-5", text: "Antibacterial hand wipes — $1.25 planning figure" },
-        { id: "b25-6", text: "Body wipes — $1.25 planning figure" },
-        { id: "b25-7", text: "Hand sanitizer — $1.25 planning figure" },
-        { id: "b25-8", text: "Heavy-duty bags — $1.25 planning figure" },
-        { id: "b25-9", text: "Gloves — $1.25 planning figure" },
-        { id: "b25-10", text: "Duct tape — $1.25 planning figure" },
-        { id: "b25-11", text: "Utility cord — $1.25 planning figure" },
-        { id: "b25-12", text: "Manual can opener — $1.25 planning figure" },
-        { id: "b25-13", text: "Plastic shower curtain — $1.25 planning figure" },
-        { id: "b25-14", text: "Adhesive hooks — $1.25 planning figure" },
-        { id: "b25-15", text: "Bandages — $1.25 planning figure" }
-      ] },
-      { type: "group", title: "$50 — Basic preparedness", lead: "Previous tier plus these additions.", productIds: ["LP-01", "LP-07"], items: [
+      { type: "group", title: "$25 — Everyday essentials", lead: "Estimated subtotal $21.25. Allow $3.75 for tax or price differences.", productIds: ["WS-01", "LP-03", "LP-04", "LP-05", "SH-HWIPE", "SH-BWIPE", "SH-SANI", "SH-BAG", "SH-GLOVE", "WP-TAPE", "WP-CORD", "EF-18", "WP-SHOWER", "WP-HOOK", "MD-KIT"], items: [
+        { id: "b25-1", text: "Water, three gallons — about $3.75" },
+        { id: "b25-2", text: "Flashlight — about $1.25" },
+        { id: "b25-3", text: "AA batteries — about $1.25" },
+        { id: "b25-4", text: "AAA batteries — about $1.25" },
+        { id: "b25-5", text: "Antibacterial hand wipes — about $1.25" },
+        { id: "b25-6", text: "Body wipes — about $1.25" },
+        { id: "b25-7", text: "Hand sanitizer — about $1.25" },
+        { id: "b25-8", text: "Heavy-duty bags — about $1.25" },
+        { id: "b25-9", text: "Gloves — about $1.25" },
+        { id: "b25-10", text: "Duct tape — about $1.25" },
+        { id: "b25-11", text: "Utility cord — about $1.25" },
+        { id: "b25-12", text: "Manual can opener — about $1.25" },
+        { id: "b25-13", text: "Plastic shower curtain — about $1.25" },
+        { id: "b25-14", text: "Adhesive hooks — about $1.25" },
+        { id: "b25-15", text: "Bandages — about $1.25" }
+      ] },
+      { type: "group", title: "$50 — Basic preparedness", lead: "Add these to the $25 tier.", productIds: ["LP-01", "LP-07"], items: [
         { id: "b50-1", text: "Headlamp — about $10 in this tier" },
         { id: "b50-2", text: "Power bank — about $15 in this tier" }
       ] },
-      { type: "group", title: "$100 — Expanded preparedness", lead: "Previous tiers plus these additions.", productIds: ["LP-02", "MD-KIT", "WM-MYLAR", "WS-01", "WS-08", "LP-04"], items: [
+      { type: "group", title: "$100 — Expanded preparedness", lead: "Add these to the earlier tiers.", productIds: ["LP-02", "MD-KIT", "WM-MYLAR", "WS-01", "WS-08", "LP-04"], items: [
         { id: "b100-1", text: "Lantern — about $12" },
         { id: "b100-2", text: "First aid kit — about $10" },
         { id: "b100-3", text: "Emergency blankets — about $5" },
@@ -722,7 +1213,7 @@
         { id: "b100-5", text: "Collapsible water container — about $10" },
         { id: "b100-6", text: "Batteries — about $5" }
       ] },
-      { type: "group", title: "$200 — Extended preparedness", lead: "Previous tiers plus these additions.", productIds: ["CM-NOAA", "LP-19", "WM-BAG", "WS-10", "CM-WHISTLE"], items: [
+      { type: "group", title: "$200 — Extended preparedness", lead: "Add these to the earlier tiers.", productIds: ["CM-NOAA", "LP-19", "WM-BAG", "WS-10", "CM-WHISTLE"], items: [
         { id: "b200-1", text: "Hand-crank solar radio — about $30" },
         { id: "b200-2", text: "Carbon monoxide alarm — about $25" },
         { id: "b200-3", text: "Cold-weather sleeping bag — about $30" },
@@ -733,31 +1224,30 @@
   });
 
   const studentBlocks = [
-    { type: "p", text: "Small space. Small budget. Smart preparation. Before you buy, ask college housing or residence life what appliances, heaters, sanitation options, storage, and emergency procedures are allowed. Rules differ by campus." },
-    { type: "warn", text: "No open-flame stoves and no Sterno in dorm rooms. No combustion in a tent. Battery lighting and permitted electric kettles only. A carbon monoxide alarm does not make a prohibited fuel stove acceptable." },
-    { type: "list", title: "Essentials checklist", items: [
-      "Water and hydration",
-      "Ready-to-eat food and a manual opener",
-      "Sleeping bag and extra blankets",
-      "Headlamp, batteries, and a power bank",
-      "Personal hygiene and sanitation",
-      "Medications and first aid",
-      "Personal alarm or whistle",
-      "Compact go bag and campus emergency contacts"
+    { type: "warn", text: "Check Residence Life rules before buying gear. To prevent fire and carbon monoxide poisoning, keep candles, Sterno, camp stoves, and fuel heaters out of dorm rooms and indoor tents. Use battery lights and housing-approved appliances." },
+    { type: "list", title: "Water & no-cook food", items: [
+      "Set aside one gallon of safe water per person per day for three days. Use gallon jugs or fill a drinking-water container before a predicted outage. Store it under the bed if it fits and the exit stays clear.",
+      "Pack a reusable bottle, electrolyte packets, canned meals with pull-tabs or a manual opener, protein bars, cereal, shelf-stable milk, and familiar snacks.",
+      "If your dorm allows an auto-shutoff electric kettle, fill a thermos before the power goes out. Know where campus posts emergency dining and warming-hub locations."
     ] },
-    { type: "h", text: "Water and food" },
-    { type: "p", text: "Planning figures from the pack: three gallon jugs about $5–$7, bottled water about $4–$7, a collapsible five-gallon potable container with spigot about $8–$15 (store it empty and fill it before a predicted disruption), a reusable bottle about $5–$15, purification tablets about $8–$15 if the label fits the water, electrolytes about $3–$10. Start with one gallon per person per day for three days. Store under the bed without blocking the exit. Food: ready-to-eat canned meals, protein bars, cereal, shelf-stable milk, and snacks, plus a manual opener." },
-    { type: "h", text: "Hot water" },
-    { type: "p", text: "If housing allows it: an auto-shutoff electric kettle about $15–$30. A thermos about $15–$25 filled before the outage. An insulated mug about $8–$15. A compatible power station about $150–$350 and a low-wattage kettle about $15–$30 only if both are permitted and the station can actually run the kettle. Know the campus warming location and dining backup. Instant oatmeal, grits, coffee, cocoa, noodles, and soup follow the package labels." },
-    { type: "h", text: "Warmth" },
-    { type: "p", text: "Sleeping bag about $30–$60. Extra fleece or wool blankets about $10–$30. Thermals about $15–$25. Socks about $5–$10. Sweatshirt you may already own, up to about $20 if you must buy one. Hat about $5–$10. Hand and toe warmers about $5–$10 as a group. Hot water bottle about $8–$15. Layer under and over you on the bed you have. Any temporary draft barrier must be secured and must stay clear of sprinklers, detectors, ventilation, and exits. Do not hang heavy blankets overhead. Move to a safe warm place if the room is unsafe. No combustion in a sleeping shelter." },
-    { type: "h", text: "Hygiene" },
-    { type: "p", text: "Body wipes (the pack mentions DUDE Wipes as an example, not an endorsement) about $3–$8. Antibacterial hand wipes about $2–$5. Sanitizer with at least 60% alcohol about $2–$5. Surface wipes about $2–$5, not for skin. Waterless shampoo about $5–$10. Toothbrush and paste about $2–$5. Deodorant about $3–$6. Menstrual supplies about $5–$10. Soap about $1.25–$3. Two-bottle handwashing supplies about $8–$15. Wash with safe water and soap for 20 seconds. Sanitizer does not replace washing dirty hands." },
-    { type: "p", text: "Only if campus approves and the designated toilets are unavailable: bucket with storage lid about $5–$8, compatible snap-on seat with hinged lid about $10–$20, heavy-duty leak-resistant bags about $5–$10, absorbent or unscented litter about $5–$10, gloves about $2–$5, toilet paper about $3–$6. Store the supplies in the bucket until needed. Follow campus waste rules. Specialty urine bags are optional, not an extra requirement." },
-    { type: "h", text: "Multipurpose tools and the rest" },
-    { type: "p", text: "Multi-tool about $10–$25 if blades are allowed. Paracord about $1.25–$5. Duct tape about $1.25–$5. Whistle about $1.25–$5. Spring clamps about $3–$6. Removable hooks about $5–$12. Follow weight ratings. Do not climb or hang heavy loads overhead. Also: headlamp about $10–$20, spare batteries about $5–$10, lantern about $10–$20, power bank about $15–$30 and a cable, first aid kit about $10–$20, your medications, a personal alarm about $10–$25, cash, printed campus contacts, and a go bag. Keep a First Response Bin under the bed or on a reachable wardrobe shelf, and a separate light within reach of the bed." },
-    { type: "tip", text: "Be prepared. Be responsible. Be campus compliant. Supplies should fit residence-hall rules and the campus emergency plan." },
-    { type: "group", title: "Student product records", productIds: ["WS-01", "WS-02", "WS-08", "WS-10", "VH-ELEC", "EF-03", "EF-10", "EF-08", "EF-18", "EC-KETTLE", "EC-THERMOS", "LP-15", "WM-BAG", "WM-BLANKET", "WM-BASE", "WM-SOCKS", "WM-HAT", "WM-HAND", "WM-TOE", "WM-BOTTLE", "SH-BWIPE", "SH-HWIPE", "SH-SANI", "SH-SWIPE", "SH-DRYSH", "SH-MENST", "SH-SPRAY", "SH-BUCKET", "SH-SEAT", "SH-BAG", "SH-LITTER", "SH-GLOVE", "LP-01", "LP-04", "LP-02", "LP-07", "MD-KIT", "CM-ALARM", "CM-WHISTLE", "WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "VH-TOOL", "OW-CLEAT", "OW-GLOVE"] }
+    { type: "list", title: "Warmth & dorm safety", items: [
+      "Warm the body, not the whole room. Wear thermals, warm socks, a sweatshirt, and a hat. Layer blankets on the bed or use a sleeping bag. Hand and toe warmers or a hot water bottle filled before the outage can add warmth.",
+      "If housing allows a draft barrier or a small indoor tent, keep sprinklers, smoke detectors, air vents, and exits clear. Keep heavy blankets off overhead fixtures and keep heat sources out of tents.",
+      "Check the room thermometer. Head to a campus warming hub or your off-campus backup while travel is safe if the room gets too cold."
+    ] },
+    { type: "list", title: "Hygiene & dorm sanitation", items: [
+      "Pack body wipes, hand wipes, sanitizer with at least 60% alcohol, surface wipes, waterless shampoo, deodorant, menstrual supplies, and dental basics. Use surface wipes on surfaces. Wash visibly dirty hands with safe water and soap for 20 seconds.",
+      "If campus housing approves and restrooms are unavailable, keep a lidded bucket, snap-on toilet seat, heavy-duty leak-resistant bags, unscented absorbent litter, gloves, and toilet paper. Store supplies in the bucket and follow campus waste instructions."
+    ] },
+    { type: "list", title: "Tools & smart storage", items: [
+      "Check campus blade rules before packing a multi-tool. Use paracord, duct tape, spring clamps, or removable hooks for permitted draft barriers. Follow weight ratings and keep heavy items off overhead fixtures.",
+      "Keep a bedside flashlight within reach and a First Response Bin under the bed or on a reachable shelf. Keep your packed go bag near the door and the path clear."
+    ] },
+    { type: "h", text: "Keep a printed contact list" },
+    { type: "p", text: "If your phone battery dies or cell service drops, keep a paper copy handy. Store one in your dorm and a second in your go bag or wallet. Include family, neighbors, campus security, Residence Life or building management, doctors and pharmacy, 911, and 2-1-1." },
+    { type: "xref", items: [["firstbin", "First Response Bin"], ["contacts", "Emergency Contacts"], ["help", "Emergency Help & Resources"]] },
+    { type: "tip", text: "Be prepared. Be responsible. Be campus compliant." },
+    { type: "group", title: "Dorm supplies and shopping links", productIds: ["WS-01", "WS-02", "WS-08", "WS-10", "VH-ELEC", "EF-03", "EF-10", "EF-08", "EF-18", "EC-KETTLE", "EC-THERMOS", "LP-15", "WM-BAG", "WM-BLANKET", "WM-BASE", "WM-SOCKS", "WM-HAT", "WM-HAND", "WM-TOE", "WM-BOTTLE", "SH-BWIPE", "SH-HWIPE", "SH-SANI", "SH-SWIPE", "SH-DRYSH", "SH-MENST", "SH-SPRAY", "SH-BUCKET", "SH-SEAT", "SH-BAG", "SH-LITTER", "SH-GLOVE", "LP-01", "LP-04", "LP-02", "LP-07", "MD-KIT", "CM-ALARM", "CM-WHISTLE", "WP-CORD", "WP-TAPE", "WP-CLAMP", "WP-HOOK", "VH-TOOL", "OW-CLEAT", "OW-GLOVE"] }
   ];
 
   add({
@@ -765,29 +1255,45 @@
     nav: "Dorms",
     menu: "Who it's for",
     title: "Students and Dorm Rooms",
-    lede: "Small space. Small budget. Smart preparation.",
-    purpose: "A standalone dorm plan. The same material is included inside SOS-16 Specialty Kits.",
-    buying: "Housing rules outrank this list. If an item is prohibited, do not buy it. Fuel-burning stoves are not an option in a dorm in this guide.",
-    checklist: [
-      { id: "stu-1", text: "Asked housing what is allowed before buying appliances or sanitation gear" },
-      { id: "stu-2", text: "Water and ready-to-eat food for three days started", productId: "WS-01" },
-      { id: "stu-3", text: "Headlamp, batteries, and power bank", productId: "LP-01" },
-      { id: "stu-4", text: "No open flame, no Sterno, no fuel heater" },
-      { id: "stu-5", text: "Campus alerts, a go bag, and printed campus contacts", productId: "CM-WHISTLE" },
-      { id: "stu-6", text: "First Response Bin separate from the go bag" },
-      { id: "stu-7", text: "Room thermometer, and a refrigerator thermometer if you have a mini fridge", productId: "WM-THERM" }
+    lede: "Small space. Small budget. Smart preparation. Practical outage prep built around residence-hall rules, under-bed storage, and campus resources.",
+    purpose: "A realistic, dorm-compliant plan to stay warm, hydrated, and connected during a multi-day campus outage—whether sheltering in your room or heading to a campus warming hub.",
+    printable: {
+      title: "Students and Dorm Rooms | Printable checklist",
+      intro: "A starting sample of helpful options—campus housing rules vary, so check with Residence Life first and check off what fits your room.",
+      groups: [["In your dorm room", "stu-"], ["Go-bag essentials", "stug-"]],
+      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Campus warming center / dining backup"], ["Off-campus place to stay (friend / family)"], ["Ride / Emergency contact", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "stu-1", text: "Campus housing rules checked before buying appliances, heaters, or sanitation gear" },
+      { id: "stu-7", text: "Working smoke detector and battery room thermometer, plus a fridge thermometer if you have a mini-fridge", productId: "WM-THERM" },
+      { id: "stu-2", text: "Three days of safe water at one gallon per person per day, stored with a clear path to the exit", productId: "WS-01" },
+      { id: "stu-8", text: "Ready-to-eat meals, snacks, and a manual can opener", productId: "EF-18" },
+      { id: "stu-3", text: "Headlamp, battery lantern, spare batteries, and a charged power bank with cable", productId: "LP-01" },
+      { id: "stu-9", text: "Sleeping bag, fleece or wool blankets, thermal layers, warm socks, and a hat", productId: "WM-BAG" },
+      { id: "stu-10", text: "Body wipes, hand sanitizer with at least 60% alcohol, toothbrush, toothpaste, and other hygiene supplies", productId: "SH-SANI" },
+      { id: "stu-11", text: "Medications, basic first aid kit, and a personal alarm or whistle", productId: "MD-KIT" },
+      { id: "stu-12", text: "Housing-approved pop-up tent or removable hooks or clamps for drafts, clear of sprinklers, detectors, vents, and exits", productId: "WP-HOOK" },
+      { id: "stu-5", text: "Printed emergency contacts, including campus security, Residence Life, family, doctors, 911, and 2-1-1" },
+      { id: "stu-6", text: "First Response Bin under the bed or on a reachable shelf, separate from your go bag" },
+      { id: "stug-1", text: "Reusable water bottle and easy-open snacks" },
+      { id: "stug-2", text: "Warm layers, outerwear, sturdy boots, gloves, and a hat" },
+      { id: "stug-3", text: "Phone, charger, charged power bank, and small flashlight" },
+      { id: "stug-4", text: "Student ID, driver’s license, insurance card, and a little cash" },
+      { id: "stug-5", text: "Medications, glasses or contacts, and basic hygiene items" },
+      { id: "stug-6", text: "Printed emergency contacts, Residence Life desk number, 911, and 2-1-1" }
     ],
     blocks: studentBlocks
   });
 
   add({
     id: "sos16",
+    hidden: true,
+    routeAliases: ["specialty-kits"],
     nav: "SOS-16 Specialty Kits",
     menu: "Modules",
-    title: "SOS-16 · Specialty Preparedness Kits",
-    lede: "Simple Prepping. Own Pace. Safer Home.",
-    purpose: "Short kits for dorms, seniors, winter, summer, and sanitation. They repeat module records so each kit can stand alone.",
-    buying: "Confirm rules and what you already own. Outdoor winter access items are part of the winter kit.",
+    title: "Specialty Preparedness Kits",
+    lede: "Choose a kit for dorms, older adults, winter, summer, or sanitation.",
     checklist: [
       { id: "s16-1", text: "Picked the kit that matches this season and this home" },
       { id: "s16-2", text: "Checked housing or building rules" },
@@ -815,41 +1321,79 @@
     id: "sos17",
     nav: "SOS-17 Safety First",
     menu: "Modules",
-    title: "SOS-17 · Safety First",
-    lede: "Fire, fuel, and carbon monoxide. Read this before any fuel-burning purchase.",
-    purpose: "The safety hub for the whole guide. Prefer no-cook food, battery lighting, and suitable electric equipment.",
-    buying: "Retailer links for fuel-burning equipment stay off across the app until the exact model’s residential use and approved fuel are verified. Alarm and extinguisher links remain available because they are not fuel.",
-    checklist: [
-      { id: "s17-1", text: "Listed carbon monoxide alarms with battery backup, tested", productId: "LP-19" },
-      { id: "s17-2", text: "Listed smoke alarms in bedrooms, outside sleeping areas, and on each level", productId: "LP-20" },
-      { id: "s17-3", text: "Extinguisher accessible, but the exit comes first", productId: "EC-EXT" },
-      { id: "s17-4", text: "No outdoor cooking equipment used indoors" },
-      { id: "s17-5", text: "No combustion inside a tent, a dorm, or while sleeping" },
-      { id: "s17-6", text: "Generator plan is outdoors only, far from openings — or no generator" },
-      { id: "s17-7", text: "If an alarm sounds: everyone out, call 911, stay out" }
-    ],
-    blocks: [
-      { type: "warn", text: "Follow each appliance’s manual, its approved fuel, its safety listing, and local fire rules. Retailer links for fuel-burning equipment stay off until those are verified for the exact model. A carbon monoxide alarm does not make unsafe equipment safe." },
-      { type: "h", text: "1. Carbon monoxide alarms and monitors" },
-      { type: "p", text: "Install listed residential carbon monoxide alarms with battery backup, following the manufacturer, on each level and outside sleeping areas. Test them. Replace them at end of life. A digital alarm may not show low readings. A supplemental continuous meter can show changes. Look for documented accuracy, 1 ppm resolution, and continuous operation. It never replaces an alarm, and it never proves that burning fuel indoors is safe." },
-      { type: "group", title: "Alarms and meters", open: true, productIds: ["LP-19", "LP-21", "EC-MON"] },
-      { type: "h", text: "2. Smoke alarms and fire extinguishers" },
-      { type: "p", text: "These are separate devices. Maintain listed smoke alarms in bedrooms, outside sleeping areas, and on each level. Test monthly. Choose a suitable residential extinguisher, keep it reachable near an exit, and learn the instructions before a fire. Fight a small fire only if you are trained and the way out is clear. Otherwise leave and call 911." },
-      { type: "group", title: "Smoke alarms and extinguishers", productIds: ["LP-20", "EC-EXT"] },
-      { type: "h", text: "3. Fuel and appliance selection" },
-      { type: "p", text: "Prefer no-cook food, battery lighting, and compatible electric equipment. Sterno, butane, alcohol, and Vesta products need an exact-model review. Do not assume catering fuel or an “indoor” label is right for an apartment. Propane camping stoves, charcoal grills, and outdoor cooking appliances stay outdoors. Never use a gas oven to heat a home." },
-      { type: "p", text: "Links held in this app: liquid-fuel lamp (LP-17), lamp fuel (LP-18), Sterno gel, wick canned heat, canned-heat stand, fondue set, butane stove, butane fuel, alcohol stove, alcohol fuel, Vesta cooker, and combustible road flares. Fuel-burning heaters have no product card and no link." },
-      { type: "h", text: "4. Ventilation and fuel storage" },
-      { type: "p", text: "Follow the manufacturer’s requirements and the building’s rules. An open window, a larger room, or a zero reading on a meter does not prove safety. If carbon monoxide rises while something is burning, stop the combustion if you can do that safely and get fresh air. Keep fuel in original containers, away from heat, children, and pets, and within the amounts you are allowed to store. Never refill a hot or lit device." },
-      { type: "h", text: "5. Open flames and warm rooms" },
-      { type: "p", text: "Battery LEDs are preferred to candles and oil lamps. Never leave a flame unattended. Never burn fuel while you sleep. Never use a combustion device inside any tent. Keep exits clear. Do not block vents with draft barriers. Warmth guidance is on SOS-05. Cooking guidance is on SOS-04." },
-      { type: "h", text: "6. Battery and generator safety" },
-      { type: "p", text: "Use compatible chargers and listed equipment. Follow rated loads. Stop using swollen, damaged, or overheating batteries. Keep charging away from bedding and exits. Generators belong outdoors, at least 20 feet from buildings and openings, with the exhaust pointed away. Never in a garage. Never on an apartment balcony." },
-      { type: "h", text: "7. Apartment and senior accessibility" },
-      { type: "p", text: "Check the lease, dorm rules, condominium rules, and local fire requirements. Keep walking routes clear. Keep controls easy to reach. Consider alarms you can hear, see, or feel, and a plan for help with mobility. Keep a separate outage plan for medical equipment." },
-      { type: "h", text: "8. Emergency response" },
-      { type: "p", text: "If a carbon monoxide alarm sounds, or you suspect carbon monoxide poisoning, get everyone outside to fresh air and call 911. Do not go back in until responders say it is safe. If a fire starts, leave, close doors if you can do that safely, call 911 from outside, and stay out. Do not delay evacuation to collect supplies." },
-      { type: "group", title: "Safer defaults already in the guide", productIds: ["LP-01", "LP-07", "EF-03", "EC-KETTLE", "WM-EHEAT"] }
+    title: "Safety First",
+    lede: "Simple Prepping. Own Pace. Safer Home. Read this before using any heat source, stove, or backup power during an outage.",
+    purpose: "Help prevent fire and carbon monoxide emergencies in small spaces with no-cook food, battery lighting, and safe indoor habits.",
+    foldChecklist: true,
+    printable: {
+      title: "Safety First | Printable checklist",
+      intro: "A starting sample of helpful safety checks—review your building rules and check off what is already set up in your home.",
+      groups: [["At-Home Safety Essentials", "s17-"], ["Go-Bag Essentials", "s17g-"]],
+      blanks: { title: "Handwritten Backup Plan", note: "Keep a copy by your bed and one in your go-bag. Call 911 for fire, a CO alarm, or a medical emergency. Call 2-1-1 for local shelter or disaster aid.", rows: [["Building, RA, and gas or electric emergency contacts"], ["Out-of-area check-in contact", "Phone"], ["Primary exit", "Backup exit"], ["Outside meeting spot"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your emergency plan."
+    },
+    checklist: [
+      { id: "s17-1", text: "Listed carbon monoxide alarms with fresh battery backup on each level and outside sleeping areas", productId: "LP-19" },
+      { id: "s17-2", text: "Listed smoke alarms in bedrooms, outside sleeping areas, and on each level, tested monthly", productId: "LP-20" },
+      { id: "s17-3", text: "Household fire extinguisher reachable along your exit path with the doorway clear", productId: "EC-EXT" },
+      { id: "s17-8", text: "Battery LED lights and headlamps ready", productId: "LP-01" },
+      { id: "s17-4", text: "Everyone knows to keep outdoor stoves, grills, and charcoal outdoors" },
+      { id: "s17-5", text: "Everyone knows to keep fuel-burning heat out of tents and dorms and turn it off before sleeping" },
+      { id: "s17-6", text: "Battery-only backup or generator outdoors at least 20 feet from buildings, doors, windows, and vents, clear of garages and balconies" },
+      { id: "s17-7", text: "Everyone knows the emergency plan: get outside, call 911, and stay out" },
+      { id: "s17-10", text: "Dry blankets and layers within reach. Keep exits and stair routes clear, and keep charging cords away from bedding and walkways." },
+      { id: "s17-9", text: "Printed emergency contacts at home and in the go bag, including 911, local non-emergency fire and police, poison control, management, family, and 2-1-1" },
+      { id: "s17g-1", text: "Small LED flashlight or headlamp, matching spare batteries, and a whistle", productId: "LP-01" },
+      { id: "s17g-2", text: "Phone, charging cable, and an undamaged charged power bank", productId: "LP-07" },
+      { id: "s17g-5", text: "Sturdy shoes and a warm layer near your bed" },
+      { id: "s17g-3", text: "Printed emergency contacts, including 911, family, management, and 2-1-1" },
+      { id: "s17g-4", text: "Essential medications, ID, and keys in a ready pouch near your exit" }
+    ],
+    blocks: [
+      { type: "warn", text: "CO alarm or suspected poisoning: Dizziness, nausea, or confusion can be warning signs when CO exposure is possible. Get everyone outside to fresh air immediately and call 911. Wait for responders to say it’s safe to go back inside." },
+      { type: "warn", text: "Fire: Leave immediately, close doors behind you if safe, call 911 from outside, and stay out. Leave supplies behind." },
+      { type: "list", title: "Our Safer Defaults", items: [
+        "Start with no-cook food, battery LED lights, and housing-approved electric gear.",
+        "Fuel-burning retailer links stay paused while exact product suitability is verified. Alarm and extinguisher links remain available.",
+        "Keep outdoor camp stoves, charcoal grills, and generators outside. An open window or a CO alarm cannot make them safe indoors."
+      ] },
+      { type: "list", title: "Carbon monoxide alarms and monitors", items: [
+        "Carbon monoxide is an invisible, odorless, poisonous gas that can build up quickly indoors. Install listed residential CO alarms with battery backup on each level and outside sleeping areas. Follow the manufacturer’s placement instructions, test monthly, and replace at end of life.",
+        "A supplemental meter can show low-level changes. Keep listed CO alarms in place and treat outdoor fuel-burning gear as outdoor-only, regardless of the reading."
+      ] },
+      { type: "group", title: "Alarms and meters", compact: true, productIds: ["LP-19", "LP-21", "EC-MON"] },
+      { type: "list", title: "Smoke alarms and fire extinguishers", items: [
+        "Use both smoke alarms and CO alarms. Test smoke alarms monthly. Keep a suitable residential extinguisher near an exit, check its condition and gauge if present, and learn how to operate it ahead of time.",
+        "Use an extinguisher only if you know how, the fire is small and contained, and your exit is clear. If you’re unsure, leave and call 911."
+      ] },
+      { type: "group", title: "Smoke alarms and extinguishers", compact: true, productIds: ["LP-20", "EC-EXT"] },
+      { type: "list", title: "Fuel and appliance selection", items: [
+        "Use no-cook food, battery lights, and housing-approved electric gear. Keep propane camp stoves, charcoal grills, and outdoor cooking appliances outdoors and off apartment balconies. Keep gas ovens and ranges off for home heating.",
+        "Shopping links for fuel-burning products are held until the exact model’s indoor-use listing, approved fuel, and ventilation requirements are verified. This includes fuel lamps, canned heat and stands, fondue sets, butane and alcohol stoves and fuels, Vesta cookers, and combustible road flares. Fuel-burning heaters are excluded."
+      ] },
+      { type: "list", title: "Ventilation and fuel storage", items: [
+        "Follow the manufacturer’s manual and building fire rules. An open window, a larger room, or a zero meter reading can’t make unvented combustion safe.",
+        "If CO levels rise while something is burning, get everyone to fresh air. Turn the equipment off only if you can do so safely on your way out. Call 911 if a CO alarm sounds or you suspect poisoning.",
+        "Store permitted fuel in its original closed container away from heat, children, and pets. Follow building limits and let equipment cool before refueling."
+      ] },
+      { type: "list", title: "Open flames and warm rooms", items: [
+        "Warm the body, not the whole unit. Use dry layers, blankets, and battery lights. Stay with any open flame and extinguish it before sleeping. Keep heaters and flames out of indoor tents.",
+        "Keep hallways and exits clear. Keep draft barriers away from vents, sprinklers, and detectors."
+      ] },
+      { type: "list", title: "Battery and generator safety", items: [
+        "Use compatible chargers and listed power stations within their rated loads. Stop using a battery that is hot, smells unusual, or is swollen or damaged. Charge away from bedding and exits.",
+        "Use generators outdoors at least 20 feet from buildings, doors, windows, and vents, with exhaust pointed away. Keep generators out of apartments, basements, garages, and off balconies."
+      ] },
+      { type: "list", title: "Apartment, dorm, and senior accessibility", items: [
+        "Check housing rules and fire codes before buying gear. Keep walking routes clear and controls within reach.",
+        "Consider strobe or bed-shaker alarms if someone needs them. Make a separate backup power plan for medical devices and arrange check-ins."
+      ] },
+      { type: "links", items: [
+        { label: "CPSC carbon monoxide safety", url: "https://www.cpsc.gov/Safety-Education/Safety-Education-Centers/Carbon-Monoxide-Information-Center" },
+        { label: "U.S. Fire Administration smoke alarm guidance", url: "https://www.usfa.fema.gov/prevention/home-fires/prepare-for-fire/smoke-alarms/" }
+      ] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["firstbin", "First Response Bin"], ["sos05", "Warmth & Shelter"], ["sos04", "Emergency Cooking and Food Preparation"], ["apartments", "Apartments and Condos"], ["seniors", "Living Independently 55+"], ["help", "Emergency Help & Resources"]] }
     ]
   });
 
@@ -858,31 +1402,50 @@
     nav: "Apartments & Condos",
     menu: "Who it's for",
     title: "Apartments and Condos",
-    lede: "Smaller homes. Shared buildings. Renter-friendly steps.",
-    purpose: "A standalone starting point if you do not have a garage, a yard, or control over the sidewalks and the boiler.",
-    buying: "Prefer battery lights, bottled or jug water you can lift, no-cook food, and removable draft fixes. Fuel equipment links stay held. Ask management before you attach anything.",
-    checklist: [
-      { id: "apt-1", text: "Building exits, stairs, and assembly point walked. Elevators are not the fire plan." },
-      { id: "apt-2", text: "Management, maintenance, and a neighbor in the contact list" },
-      { id: "apt-3", text: "Three days of drinking water you can actually move", productId: "WS-01" },
-      { id: "apt-4", text: "Headlamp, lantern, and a charged power bank", productId: "LP-01" },
-      { id: "apt-5", text: "No-cook food and a manual opener", productId: "EF-18" },
-      { id: "apt-6", text: "One-room warmth plan with no outdoor heater indoors", productId: "WM-THERM" },
-      { id: "apt-7", text: "Toilet plan if the stack cannot be flushed", productId: "SH-LINER" },
-      { id: "apt-8", text: "Carbon monoxide and smoke alarms tested", productId: "LP-19" },
-      { id: "apt-9", text: "Ice: report common-area hazards. Do not clear drive lanes.", productId: "OW-CLEAT" },
-      { id: "apt-10", text: "Room thermometer and refrigerator thermometer", productId: "WM-THERM" }
-    ],
-    blocks: [
-      { type: "p", text: "Most preparedness advice assumes a house, a generator, and outdoor cooking. This page repeats the parts that matter in an apartment or condo: storage you can reach, rules you did not write, and exits you share." },
-      { type: "warn", text: "No generators in the unit, the garage, or on the balcony. No outdoor stoves, grills, or charcoal indoors. No fuel heater purchased from this guide. See SOS-17." },
-      { type: "group", title: "Light, alarms, and a phone charge", open: true, productIds: ["LP-01", "LP-02", "LP-03", "LP-07", "LP-08", "LP-19", "LP-20", "EC-EXT"] },
-      { type: "group", title: "Water you can lift", productIds: ["WS-01", "WS-02", "WS-03", "WS-06"] },
-      { type: "group", title: "No-cook food", productIds: ["EF-01", "EF-02", "EF-03", "EF-04", "EF-05", "EF-18"] },
-      { type: "group", title: "Warmth without combustion", productIds: ["WM-THERM", "WM-MYLAR", "WM-SOCKS", "WM-BAG", "WM-CURTAIN", "WM-DRAFT"] },
-      { type: "group", title: "Sanitation", productIds: ["SH-LINER", "SH-BAG", "SH-SANI", "SH-HWIPE", "SH-SPRAY"] },
-      { type: "group", title: "Winter access on the property", productIds: ["OW-CLEAT", "OW-MELT", "OW-BOOT", "OW-GLOVE", "OW-TARP"] },
-      { type: "p", text: "Keep a First Response Bin by the bed and a go bag near the door you actually use. Full modules: SOS-01 through SOS-08, SOS-14, and SOS-17." }
+    lede: "Smaller homes. Shared buildings. Renter-friendly steps. Practical outage prep built around storage you can reach, rules you did not write, and exits you share.",
+    purpose: "A realistic starting point for multi-day outages when you don’t have a garage, a yard, or control over the sidewalks and the boiler.",
+    printable: {
+      title: "Apartments and Condos | Printable checklist",
+      intro: "A starting sample of helpful options—every building is different, so check what fits your space and lease rules and skip the rest.",
+      groups: [["In your apartment or condo", "apt-"], ["Go-bag essentials", "aptg-"]],
+      blanks: { title: "My backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated or cooled place to stay"], ["Ride / Emergency contact", "Phone"], ["Neighbor / Building contact", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "apt-8", text: "Working smoke and carbon monoxide alarms with fresh backup batteries, plus a household fire extinguisher", productId: "LP-19" },
+      { id: "apt-1", text: "Walk the building exit routes and stairs. Pick an outside meeting point. Use stairs in a fire unless firefighters direct otherwise." },
+      { id: "apt-2", text: "Printed emergency contacts at home and in the go bag, including management, emergency maintenance, a trusted neighbor, family, 911, and 2-1-1" },
+      { id: "apt-3", text: "Three days of safe water in bottles or gallon jugs you can lift", productId: "WS-01" },
+      { id: "apt-5", text: "Ready-to-eat food and a manual can opener", productId: "EF-18" },
+      { id: "apt-4", text: "LED headlamp, battery lantern, flashlight, spare batteries, and a charged power bank with labeled cables", productId: "LP-01" },
+      { id: "apt-6", text: "One-room warmth setup with blankets, thermal layers, a sleeping bag or pop-up tent, and removable draft blockers", productId: "WM-THERM" },
+      { id: "apt-10", text: "Battery room thermometer and refrigerator thermometer", productId: "WM-THERM" },
+      { id: "apt-7", text: "Emergency toilet backup with a lidded bucket, heavy-duty liners, and hygiene supplies if plumbing goes offline", productId: "SH-LINER" },
+      { id: "apt-11", text: "First Response Bin within reach of the bed, separate from the go bag" },
+      { id: "aptg-1", text: "Reusable water bottle and easy-open snacks" },
+      { id: "aptg-2", text: "Warm clothing, outerwear, slip-resistant boots, gloves, and a hat" },
+      { id: "aptg-3", text: "Phone, charging cable, charged power bank, and small flashlight" },
+      { id: "aptg-4", text: "ID, lease or renter’s insurance information, medications, glasses, and a little cash" },
+      { id: "aptg-5", text: "Printed emergency contacts, including management, a trusted neighbor, 911, and 2-1-1" }
+    ],
+    blocks: [
+      { type: "warn", text: "To protect you and your neighbors from carbon monoxide and fire, skip generators (even on balconies or in garages) and keep grills, charcoal, and camp stoves outdoors. This guide excludes fuel heaters altogether. See Safety First." },
+      { type: "p", text: "Most preparedness advice assumes a house, a generator, and outdoor cooking. This page covers what fits an apartment or condo: storage you can reach, rules you did not write, and exits you share." },
+      { type: "group", title: "Light, alarms, and a phone charge", compact: true, productIds: ["LP-01", "LP-02", "LP-03", "LP-07", "LP-08", "LP-19", "LP-20", "EC-EXT"] },
+      { type: "h", text: "Water you can lift" },
+      { type: "p", text: "Store one gallon of safe water per person per day for three days. Use small bottles or gallon jugs you can lift. Five gallons weighs about 42 pounds. Keep jugs low and within reach." },
+      { type: "h", text: "No-cook food" },
+      { type: "p", text: "Stock familiar ready-to-eat food, such as canned proteins, beans, crackers, cereal, shelf-stable milk, and dried fruit. Keep a manual can opener and disposable utensils handy." },
+      { type: "h", text: "Warmth without combustion" },
+      { type: "p", text: "Warm the body, not the whole unit. Use one small room with few windows, close the door, and block drafts with towels or removable window film. Keep vents and exits clear. Layer thermal clothes and blankets. Keep a pop-up tent ventilated and keep heaters and flames outside it. Check the room temperature and head to a warm backup spot or call 2-1-1 before roads ice over." },
+      { type: "h", text: "Sanitation" },
+      { type: "p", text: "If toilets can’t be used, keep a lidded five-gallon bucket, leak-resistant liners, unscented absorbent litter, and toilet paper together. Set aside body wipes, hand sanitizer with at least 60% alcohol, and menstrual and hygiene supplies." },
+      { type: "h", text: "Winter access on the property" },
+      { type: "p", text: "Wear slip-resistant boots outdoors. Slip-on cleats and a flip-up cane ice tip can help on ice. Remove cleats and flip up the cane tip before indoor floors. Report icy stairs, walkways, or parking lots to property management and walk your stairwell exits before an outage." },
+      { type: "productLink", productId: "OW-CLEAT", retailer: "Amazon", label: "Find slip-on ice cleats on Amazon" },
+      { type: "links", items: [{ label: "Find flip-up cane ice tips on Amazon", url: "https://www.amazon.com/s?k=flip-up+cane+ice+tip" }] },
+      { type: "p", text: "Keep a First Response Bin by the bed and a go bag near the door you use." },
+      { type: "xref", items: [["firstbin", "First Response Bin"], ["sos01", "Lighting and Power"], ["sos02", "Water and Storage"], ["sos03", "Emergency Food"], ["sos05", "Warmth & Shelter"], ["sos08", "Sanitation and Hygiene"], ["sos14", "Go Bags"], ["sos17", "Safety First"]] }
     ]
   });
 
@@ -891,26 +1454,54 @@
     nav: "Singles & Families",
     menu: "Who it's for",
     title: "Singles and Families",
-    lede: "Scale the same supplies to the people who live here.",
-    purpose: "One person living alone and a household of several people use the same modules. Amounts change. The safety rules do not.",
-    buying: "Water and food are planned per person. Shared tools (opener, radio, extinguisher) usually do not multiply. Budget tiers start at $25 on SOS-15. Start with what you already own.",
-    checklist: [
-      { id: "fam-1", text: "Drinking water: at least 1 gallon per person per day to start", productId: "WS-01" },
-      { id: "fam-2", text: "Ready-to-eat food portions for each person", productId: "EF-03" },
-      { id: "fam-3", text: "Medications and a copy of the medical list for each person" },
-      { id: "fam-4", text: "A go bag each person can carry, or a named helper for anyone who cannot", productId: "LP-01" },
-      { id: "fam-5", text: "An out-of-area check-in contact" },
-      { id: "fam-6", text: "Pets included if they live here", productId: "PT-PBAG" },
-      { id: "fam-7", text: "Smoke and carbon monoxide alarms tested", productId: "LP-19" },
-      { id: "fam-8", text: "Room thermometer and refrigerator thermometer", productId: "WM-THERM" }
-    ],
-    blocks: [
-      { type: "p", text: "Singles: you do not have another adult in the next room. Put the contact list, the whistle, and the headlamp where you can reach them from bed. Arrange a check-in. The About page and the senior module both speak to living independently." },
-      { type: "p", text: "Families: multiply drinking water and meal portions by the number of people. The SOS-03 framework (three meals and snacks per person per day) is a shopping sketch, not a diet. Children and adults with medical diets need the foods they already tolerate. For babies and children, see Babies & Kids." },
-      { type: "p", text: "Shared household items usually stay one-per-home: manual can opener, radio, fire extinguisher, room thermometer, sanitation setup. Lights and blankets often need to cover everyone at once. Each person who may leave needs identification, medications, and a layer of clothing in a bag they can carry. Someone who cannot carry a bag needs a person assigned to help, not a heavier bag." },
-      { type: "group", title: "Scale these records", open: true, productIds: ["WS-01", "WS-02", "EF-01", "EF-02", "EF-03", "EF-05", "EF-18", "LP-01", "LP-07", "MD-KIT", "WM-MYLAR", "WM-BLANKET", "CM-WHISTLE", "SH-SANI", "LP-19", "LP-20"] },
-      { type: "p", text: "If animals live with you, open Pets (SOS-13). Their water is extra. It is not inside the human gallon. Budget targets are on SOS-15. The go-bag 14-item list is on SOS-14. Safety rules are on SOS-17." },
-      { type: "tip", text: "The free contact list and medical form are for the household. They stay on this device. Print a copy for the bag." }
+    lede: "Simple Prepping. Own Pace. Safer Home. Scale your emergency basics to fit the people living in your apartment, condo, dorm, or home.",
+    printable: {
+      title: "Singles and Families | Printable checklist",
+      intro: "Print this page and mark your progress as you gather items at your own pace.",
+      groups: [["At-Home Essentials", ["fam-1", "fam-2", "fam-9", "fam-10", "fam-11", "fam-12", "fam-13", "fam-7", "fam-8"]], ["Go-Bag Essentials (One Per Person)", ["famg-1", "famg-2", "fam-3", "famg-4", "famg-5"]]],
+      blanks: { title: "Handwritten Backup Plan", note: "Write these in by hand on the printed copy. Keep a printed copy near the bed and one in each go bag. Include 2-1-1 for local shelter and assistance.", rows: [["Out-of-area check-in contact", "Phone / Text plan"], ["Building management or RA / Local non-emergency numbers"], ["Who carries each bag / Who helps each person"], ["Allergy, medication, and pet food or water notes"]] },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "fam-1", text: "At least 1 gallon of safe water per person per day for drinking, food prep, and basic hygiene. Store jugs low and within reach.", productId: "WS-01" },
+      { id: "fam-2", text: "Three days of ready-to-eat food per person, such as canned meals, beans, pouches, and crackers", productId: "EF-03" },
+      { id: "fam-9", text: "Manual can opener tested on a real can", productId: "EF-18" },
+      { id: "fam-10", text: "Battery LED headlamp or flashlight for each person", productId: "LP-01" },
+      { id: "fam-11", text: "Dry blankets, warm socks, and hats for everyone", productId: "WM-BLANKET" },
+      { id: "fam-12", text: "Charged USB power bank and matching cable", productId: "LP-07" },
+      { id: "fam-13", text: "Basic first aid kit, soap, and hand sanitizer. Use soap and safe water after using the toilet and before eating.", productId: "MD-KIT" },
+      { id: "fam-7", text: "Working smoke and carbon monoxide alarms", productId: "LP-19" },
+      { id: "fam-8", text: "Room and refrigerator thermometers", productId: "WM-THERM" },
+      { id: "famg-1", text: "Easy-to-carry water bottles for each person", productId: "WS-02" },
+      { id: "famg-2", text: "Ready-to-eat snacks, such as tuna or chicken pouches, crackers, or nut butter packets", productId: "EF-02" },
+      { id: "fam-3", text: "Prescriptions, as agreed with your pharmacist, copies of photo IDs, and a written medical list" },
+      { id: "famg-4", text: "Reflective emergency blanket and an extra dry layer", productId: "WM-MYLAR" },
+      { id: "famg-5", text: "Small flashlight or headlamp and an emergency whistle", productId: "CM-WHISTLE" }
+    ],
+    blocks: [
+      { type: "list", title: "How to Plan", items: [
+        "Scale water, ready-to-eat food, medications, warm layers, and go-bag supplies to the number of people.",
+        "Share tools such as a manual can opener, weather radio, room thermometer, and sanitation setup. Follow Safety First for alarm placement and fire extinguisher guidance.",
+        "Start with blankets, flashlights, and pantry staples you already have. Add missing items as your budget allows."
+      ] },
+      { type: "h", text: "Household Tips" },
+      { type: "list", title: "Living Solo", items: [
+        "Keep printed contacts, a whistle, and a headlamp within reach of your bed or mobility aid.",
+        "Arrange a daily or emergency check-in with an out-of-area friend, neighbor, or relative."
+      ] },
+      { type: "list", title: "Families, Roommates, and Multi-Gen Homes", items: [
+        "Plan at least one gallon of safe water per person per day. Use three simple meals and snacks per person per day as a starting point. Choose familiar foods that fit each person’s dietary needs.",
+        "Give everyone a battery light and dry layers. Warm the body, not the whole unit.",
+        "Keep each go bag light enough for its carrier. Name a helper for babies, littles, and anyone who needs mobility or carrying help.",
+        "Set aside extra water for pets."
+      ] },
+      { type: "h", text: "Supplies to Scale" },
+      { type: "group", title: "Water & No-Cook Food (Multiply Per Person)", compact: true, productIds: ["WS-01", "WS-02", "EF-01", "EF-02", "EF-03", "EF-05"] },
+      { type: "group", title: "Warmth, Light & Power", compact: true, productIds: ["WM-MYLAR", "WM-BLANKET", "LP-01", "LP-07"] },
+      { type: "group", title: "Tools, Hygiene & Safety", compact: true, productIds: ["EF-18", "MD-KIT", "CM-WHISTLE", "SH-SANI", "LP-19", "LP-20"] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "p", text: "Fill in your Emergency Contacts and Medical Information on this device. Print copies for your bedside and go bags." },
+      { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos13", "Pets"], ["babies", "Babies & Littles"], ["sos14", "Go Bags (14-item list)"], ["sos17", "Safety First"]] }
     ]
   });
 
@@ -920,8 +1511,6 @@
     menu: "Records",
     title: "Practical Skills",
     lede: "Practice once while the lights are on.",
-    purpose: "Three skills already in the longer modules, kept here so they are easy to find.",
-    buying: "No purchases required to practice.",
     checklist: [
       { id: "sk-1", text: "Filled and labeled one drinking-water container", productId: "WS-03" },
       { id: "sk-2", text: "Opened one can with the manual opener", productId: "EF-18" },
@@ -929,7 +1518,7 @@
     ],
     blocks: [
       { type: "h", text: "Water storage basics" },
-      { type: "p", text: "Use clean food-grade containers. Fill them with treated tap water while the supply is safe. Label the date in large print. Store them cool and dark, away from fuel and chemicals. Replace home-filled water every six months. Details and the drinking-water calculator are on SOS-02." },
+      { type: "p", text: "Use clean food-grade containers. Fill them with treated tap water while the supply is safe. Label the date in large print. Store them cool and dark, away from fuel and chemicals. Replace home-filled water every six months. See Water and Storage for details." },
       { type: "h", text: "Manual can opener" },
       { type: "p", text: "Place the opener on the rim. Turn the handle steadily. Wash it after you practice. If the grip does not work for your hands, find a different opener before an outage, not during one. See SOS-03 and SOS-04." },
       { type: "h", text: "A warmer room" },
@@ -940,18 +1529,65 @@
 
   add({
     id: "why",
-    nav: "Why",
+    nav: "Why Preparedness Matters",
     menu: "Records",
     title: "Why Preparedness Matters",
-    lede: "A few published figures that show why simple steps are worth doing.",
-    purpose: "Context for why simple steps are worth doing. Each figure names its published source.",
-    buying: "No products on this page.",
-    checklist: [],
-    blocks: [
-      { type: "p", text: "In 2024, 38.5 million U.S. households, 29% of all households, were one person living alone. Source: U.S. Census Bureau, America’s Families and Living Arrangements, 2024." },
-      { type: "p", text: "Fewer than a third of adults aged 50 to 80 had put together an emergency kit with essential supplies and medicines. Source: University of Michigan National Poll on Healthy Aging, September 2019." },
-      { type: "p", text: "Only about a quarter of those who rely on electrically powered medical equipment had a backup power source. Source: University of Michigan National Poll on Healthy Aging, September 2019." },
-      { type: "tip", text: "If you have no plan yet, use the First Response Bin and the five free steps on the overall checklist. If you have no supplies yet, start with what you already own, then look at the $25 tier on SOS-15." }
+    lede: "Simple Prepping. Own Pace. Safer Home. A few real-world numbers show why small steps at home matter. Everything on this page is free to use.",
+    printable: {
+      title: "Why Preparedness Matters | Printable Checklist",
+      intro: "Print this page and check off six simple steps you can start today with what you have.",
+      groups: [["At-Home Quick Wins", "why-h"], ["Go-Bag Essentials (Start Small)", "why-g"]],
+      blanks: {
+        title: "Handwritten Backup Plan",
+        note: "Keep a copy near your bed and one in your go-bag. Call 2-1-1 for local disaster assistance or to ask about shelters. Call or text Eldercare Locator at 1-800-677-1116 for services for older adults and caregivers.",
+        rows: [
+          ["Out-of-area check-in contact", "Phone and text check-in plan"],
+          ["Local shelter or backup destination", "Phone and transportation"],
+          ["Building manager or RA, electric and water utilities, pharmacy, and doctor"]
+        ]
+      },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "why-h1", text: "Put a flashlight or headlamp and a whistle within reach of your bed" },
+      { id: "why-h2", text: "Check how many days of medication you have, print a list of doses, and ask your pharmacist about keeping a 3–7 day emergency supply" },
+      { id: "why-h3", text: "Ask your equipment supplier about approved backup power and runtime. Ask your utility about medical registration and confirm a backup location with power." },
+      { id: "why-h4", text: "Set aside the dry blankets, layers, warm socks, and hats you already own" },
+      { id: "why-g1", text: "Choose a backpack or duffel you already own and check that you can carry it when packed" },
+      { id: "why-g2", text: "Pack bottled water, easy-to-eat snacks, warm socks and layers, and copies of your ID and medical list in a waterproof pouch" }
+    ],
+    blocks: [
+      { type: "h", text: "What the Numbers Show" },
+      { type: "list", title: "Living Solo Is Common", items: [
+        "The U.S. Census Bureau counted 38.5 million one-person households in 2024 (29% of all households) and estimated 40.5 million in 2026 (30%).",
+        "When you live alone, a bedside light, water you can lift, and a check-in plan can help you get through an outage."
+      ] },
+      { type: "links", items: [
+        { label: "U.S. Census Bureau · 2024 estimates", url: "https://www.census.gov/newsroom/press-releases/2024/families-and-living-arrangements.html" },
+        { label: "U.S. Census Bureau · 2026 estimates", url: "https://www.census.gov/newsroom/press-releases/2026/new-estimates-on-families-and-living-arrangements.html" }
+      ] },
+      { type: "list", title: "Most Older Adults Did Not Have a Kit Ready", items: [
+        "In a September 2019 University of Michigan poll, 29% of U.S. adults ages 50 to 80 reported having a stocked emergency kit.",
+        "Gather water, a bedside light, and a medication list ahead of time so the basics are easy to find when a storm hits."
+      ] },
+      { type: "list", title: "Medical Power Backups Are Often Missing", items: [
+        "In the same poll, only about one in four adults who relied on electrically powered medical equipment had a backup power source.",
+        "If you use a CPAP, oxygen concentrator, nebulizer, or power wheelchair, check approved backup options with your equipment supplier and arrange a place with reliable power. Call 2-1-1 for local referrals and confirm that a shelter can support your equipment before relying on it."
+      ] },
+      { type: "links", items: [
+        { label: "University of Michigan National Poll on Healthy Aging · September 2019 report", url: "https://ihpi.umich.edu/sites/default/files/2019-09/NPHA_Emergency-Preparedness-Report_FINAL_3.pdf" }
+      ] },
+      { type: "list", title: "How to Turn These Facts Into Action", items: [
+        "Start with what you already own. Gather your spare lights, blankets, and pantry basics.",
+        "Keep it light and reachable. Store water in containers you can lift and put lights and snacks where you can reach them in the dark.",
+        "Warm the body, not the whole unit. Use dry blankets, layers, and warm socks during a winter outage."
+      ] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "xref", items: [
+        ["firstbin", "First Response Bin · Your First Five Minutes"], ["seniors", "Living Independently 55+"],
+        ["families", "Singles and Families"], ["apartments", "Apartments and Condos"],
+        ["students", "Students and Dorm Rooms"], ["babies", "Babies & Littles"]
+      ] }
     ]
   });
 
@@ -961,9 +1597,7 @@
     nav: "Contacts",
     menu: "Records",
     title: "Emergency Contacts",
-    lede: "Saved only on this device. Works offline. Not uploaded.",
-    purpose: "A large-print list you can fill without an account. Print it for the kit and the wallet card.",
-    buying: "Free. Include family, friends, neighbors, caregivers, doctors, pharmacy, equipment suppliers, management, utilities, local non-emergency numbers, transportation, and the veterinarian. Use 911 for immediate emergencies in the United States.",
+    lede: "Keep your contacts on this device and print a copy for your kit.",
     checklist: []
   });
 
@@ -973,9 +1607,7 @@
     nav: "Medical Form",
     menu: "Records",
     title: "Medical Information Form",
-    lede: "Saved only on this device. Works offline. Not uploaded.",
-    purpose: "The written medical list from SOS-10, in a form you can print. Share the paper only with people you trust.",
-    buying: "Free. This form does not send information anywhere and it is not a medical record at a clinic.",
+    lede: "Save your information on this device. Print a copy for someone you trust.",
     checklist: []
   });
 
@@ -985,9 +1617,7 @@
     nav: "Inventory",
     menu: "Records",
     title: "My Inventory",
-    lede: "A free-form list of what you already own.",
-    purpose: "Separate from product-card ownership and from kit checklists. Use it for items that do not have a card.",
-    buying: "Nothing is priced here.",
+    lede: "List the supplies you keep at home.",
     checklist: []
   });
 
@@ -999,7 +1629,7 @@
     nav: "Be Prepared",
     menu: "Start",
     title: "Be Prepared",
-    lede: "Prepping one step at a time. Choose what best fits your needs.",
+    lede: "Choose the guide that fits your household.",
     checklist: []
   });
 
@@ -1009,40 +1639,126 @@
     nav: "Resources",
     menu: "Start",
     title: "Resources",
-    lede: "Supplies, kits, help directories and planning tools in one place.",
-    checklist: []
+    lede: "Simple Prepping. Own Pace. Safer Home. Emergency guides, supply lists, free help directories, and printable tools for small spaces and the people who live in them.",
+    blocks: [
+      { type: "list", title: "How to Use This Hub", items: [
+        "Start with what you own. Check your pantry and linen closet before shopping.",
+        "Pick one step today. Open the guide that fits your home, household, or weather.",
+        "Use battery LED lights, keep outdoor grills and camp stoves outside, and warm the body, not the whole unit."
+      ] }
+    ],
+    linkGroups: [
+      ["Quick Help & Offline Directories", [
+        ["help", "Emergency Help & Resources", "911, 2-1-1, 988, Eldercare Locator (1-800-677-1116), and official directories for local help."],
+        ["contacts", "Emergency Contacts", "Save household numbers on this device and print a copy."],
+        ["medical", "Medical Information Form", "Save your medication list on this device and print a copy."]
+      ]],
+      ["Food & Water", [
+        ["pantry", "Emergency Pantry", "Check your shelves for no-cook staples you already have."],
+        ["sos03", "Emergency Food", "No-cook meals and shelf-stable staples that fit your household."],
+        ["sos04", "Emergency Cooking and Food Preparation", "Safe ways to prepare food and hot drinks during an outage."],
+        ["sos02", "Water and Storage", "Store at least one gallon of safe water per person per day for drinking, food prep, and basic hygiene. Set aside extra for pets."]
+      ]],
+      ["Kits & Grab-and-Go Gear", [
+        ["firstbin", "First Response Bin · Your First Five Minutes", "Keep light, alerts, and a few essentials within reach."],
+        ["sos14", "Evacuation and Go Bags", "A 14-item checklist for a bag you can comfortably carry."],
+        ["sos12", "Vehicle Preparedness", "Seasonal clothing, water, blankets, and roadside basics."],
+        ["sos13", "Pets", "Separate water, familiar food, carriers, and printed vet records."]
+      ]],
+      ["Supplies by Topic", [
+        ["sos17", "Safety First", "Fire, carbon monoxide, and outage safety."],
+        ["sos01", "Lighting and Power", "Battery lights, spare batteries, and phone charging."],
+        ["sos05", "Warmth & Shelter", "Layers, bedding, and a backup plan for cold rooms."],
+        ["sos08", "Sanitation and Hygiene", "Handwashing and toilet backups when water stops."],
+        ["sos10", "Medical and First Aid", "First aid, prescription planning, and medical equipment backups."],
+        ["sos11", "Communication and Home Safety", "Weather alerts, check-ins, and home alarms."]
+      ]],
+      ["Living Spaces, Households & Skills", [
+        ["guides", "All Emergency Guides", "Explore guides by household, living space, and weather."],
+        ["extreme-heat", "Extreme Heat & Summer Outages", "Cooling centers, heat-stroke response, and a printable summer outage plan."],
+        ["skills", "Practical Skills", "Step-by-step help for common outage tasks."],
+        ["why", "Why Preparedness Matters", "Build confidence at your own pace."]
+      ]]
+    ],
+    printable: {
+      title: "Resources | Printable Checklist",
+      intro: "Print this checklist and mark your progress as you gather supplies at your own pace.",
+      groups: [["At-Home Quick Start", "resources-h"], ["Go-Bag Essentials (Ready to Leave Fast)", "resources-g"]],
+      blanks: {
+        title: "Handwritten Backup Plan",
+        note: "Keep a copy by your bed and one in your go-bag. Write down 2-1-1 for local shelters, warming and cooling centers, and disaster aid.",
+        rows: [
+          ["Out-of-area check-in contact", "Phone and text check-in plan"],
+          ["Building manager or RA, utilities, and local non-emergency numbers"],
+          ["Prescriptions, allergies, doctors, and veterinarian contacts"]
+        ]
+      },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "resources-h1", text: "Shop your pantry and closets for flashlights, blankets, and ready-to-eat food" },
+      { id: "resources-h2", text: "Build a First Response Bin with a headlamp, spare batteries, charged power bank, whistle, and two or three bottles of water" },
+      { id: "resources-h3", text: "Test your smoke and carbon monoxide alarms" },
+      { id: "resources-h4", text: "Set aside dry layers, warm socks, and hats to warm the body, not the whole unit" },
+      { id: "resources-g1", text: "Pack the 14-item go-bag with water, snacks, layers, a rain poncho, light, whistle, power bank, and first aid supplies" },
+      { id: "resources-g2", text: "Pack an emergency supply of prescriptions as arranged with your pharmacist, plus printed ID and insurance copies in a waterproof pouch" },
+      { id: "resources-g3", text: "Pack what fits your kids and pets, including food, water, diapers, wipes, carriers, or familiar comfort items" }
+    ]
   });
 
   add({
     id: "help",
     kind: "help",
-    nav: "Emergency Help & Agencies",
+    nav: "Emergency Help & Resources",
     menu: "Resources",
     title: "Emergency Help & Resources",
-    lede: "Find food, safe drinking water, shelter and assistance before, during and after an emergency.",
-    purpose: "Free assistance directories you can use without an account. For an immediate emergency in the United States, call 911.",
-    checklist: [],
-    blocks: [
-      { type: "dial" },
-      { type: "directory", title: "I need help with…", rows: [
-        { need: "Food and safe drinking water", where: [{ label: "211.org", url: "https://www.211.org/" }, { label: "FeedingAmerica.org", url: "https://www.feedingamerica.org/find-your-local-foodbank" }, "Local emergency management"] },
-        { need: "Emergency shelter", where: [{ label: "RedCross.org", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/find-an-open-shelter.html" }, "Local emergency management"] },
-        { need: "Government financial assistance", where: [{ label: "DisasterAssistance.gov", url: "https://www.disasterassistance.gov/" }] },
-        { need: "Disaster recovery", where: [{ label: "FEMA.gov", url: "https://www.fema.gov/" }] },
-        { need: "Power outages and water advisories", where: ["Local electric and water providers"] },
-        { need: "Warming and cooling centers", where: [{ label: "211", url: "https://www.211.org/" }, "Local emergency management"] },
-        { need: "Weather warnings", where: [{ label: "Weather.gov", url: "https://www.weather.gov/" }] },
-        { need: "Evacuation and local alerts", where: ["State and local emergency management", { label: "USA.gov/state-emergency-management", url: "https://www.usa.gov/state-emergency-management" }] },
-        { need: "Assistance for seniors", where: [{ label: "Eldercare.acl.gov", url: "https://eldercare.acl.gov/" }] }
-      ] },
-      { type: "h", text: "Find your local emergency management office" },
-      { type: "p", text: "Choose your state in the official USA.gov directory. It links to each state's emergency management agency, which lists county and city offices, shelters and local alert sign-ups. You can also dial 211 and ask for your local emergency management office." },
-      { type: "links", items: [{ label: "State emergency management directory (USA.gov)", url: "https://www.usa.gov/state-emergency-management" }] },
-      { type: "tip", text: "Official alerts: sign up for your county or city alert service and keep Wireless Emergency Alerts turned on in your phone settings. This guide does not send alerts or live updates." },
-      { type: "h", text: "Keep a copy that works offline" },
-      { type: "p", text: "Print this page or save your own numbers on the Emergency Contacts page of this guide. Add your county emergency management office, utilities, building management, pharmacy and doctors. Directory last checked: December 2026." },
-      { type: "xref", items: [["contacts", "Emergency Contacts (saved on this device)"], ["medical", "Medical Information Form"]] },
-      { type: "print", label: "Print this directory" }
+    lede: "Simple Prepping. Own Pace. Safer Home. Find food, safe drinking water, shelter, warming or cooling centers, and local support before, during, and after an emergency.",
+    printable: {
+      title: "Emergency Help & Resources | Printable directory",
+      intro: "Print the quick numbers and check off each step as you set up an offline copy.",
+      before: [
+        { type: "h", text: "Quick Numbers to Know" },
+        { type: "dial", items: [
+          ["911", "Fire, medical emergencies, gas leaks, carbon monoxide alarms, or immediate danger. Call if you can. Text only if calling isn’t possible and text-to-911 is available locally."],
+          ["2-1-1", "Free, confidential local help, including shelters, warming and cooling centers, food banks, utility assistance, and caregiver support.", "tel:211"],
+          ["988", "988 Suicide & Crisis Lifeline. Call or text for crisis support.", "tel:988?oai_link_source=model_response_hotline", "sms:988?oai_link_source=model_response_hotline"],
+          ["1-800-677-1116", "Eldercare Locator. Call or text for referrals to local aging, transportation, and caregiver services.", "tel:18006771116", "sms:18006771116"]
+        ] },
+        { type: "directory", title: "Where to Go by Need", rows: [
+          { need: "Warming and cooling centers", where: ["Call 2-1-1", "City or county emergency management"] },
+          { need: "Food and safe drinking water", where: [{ label: "211.org", url: "https://www.211.org/" }, { label: "Feeding America food bank locator", url: "https://www.feedingamerica.org/find-your-local-foodbank" }] },
+          { need: "Emergency shelter", where: ["Call 2-1-1", { label: "Red Cross open shelters", url: "https://www.redcross.org/get-help/disaster-relief-and-recovery-services/find-an-open-shelter.html" }, "Local emergency management"] },
+          { need: "Support for older adults and caregivers", where: ["Call or text 1-800-677-1116", { label: "Eldercare Locator", url: "https://eldercare.acl.gov/home" }] },
+          { need: "Power outages and water advisories", where: ["Local electric, gas, and water utilities"] },
+          { need: "Weather warnings and alerts", where: [{ label: "Weather.gov", url: "https://www.weather.gov/" }, "City or county alert sign-up"] },
+          { need: "Evacuation and local emergency offices", where: [{ label: "State emergency management (USA.gov)", url: "https://www.usa.gov/state-emergency-management" }, "Call 2-1-1 for local referrals"] },
+          { need: "Disaster recovery and financial aid", where: [{ label: "DisasterAssistance.gov", url: "https://www.disasterassistance.gov/" }, { label: "FEMA.gov", url: "https://www.fema.gov/" }] }
+        ] }
+      ],
+      groups: [["At-Home Offline Directory Setup", "help-h"], ["Go-Bag Essentials (Records & Contact Copies)", "help-g"]],
+      blanks: { title: "Handwritten Backup Plan", note: "Fill in your local numbers by hand. Keep one copy by your bed and one in your go bag. For local help call 2-1-1. For Eldercare Locator call or text 1-800-677-1116.", rows: [["Out-of-area check-in contact", "Phone"], ["County / City emergency management phone"], ["Building manager / Landlord / Dorm RA phone"], ["Electric and water utility outage numbers"], ["Primary doctor and pharmacy phone numbers"]] },
+      savedNote: "Your checkmarks stay saved on this device."
+    },
+    checklist: [
+      { id: "help-h1", text: "Turn on Wireless Emergency Alerts in your phone settings" },
+      { id: "help-h2", text: "Sign up for local city or county alerts, or ask 2-1-1 how to find your local program" },
+      { id: "help-h3", text: "Print this directory and keep it near the bed or inside your First Response Bin" },
+      { id: "help-h4", text: "Write down nearby warming and cooling options and check which ones are open before leaving" },
+      { id: "help-g1", text: "Waterproof pouch with this directory, household contacts, and a medical list", productId: "PT-POUCH" },
+      { id: "help-g2", text: "Charged power bank and labeled cable", productId: "LP-07" },
+      { id: "help-g3", text: "Battery or NOAA weather radio for local updates", productId: "CM-NOAA" },
+      { id: "help-g4", text: "Small cash and photo ID" }
+    ],
+    blocks: [
+      { type: "list", title: "How to Use This Directory", items: [
+        "Use these public numbers and directories to look up help. Aid programs may have their own application or eligibility requirements.",
+        "Print important numbers before an outage. Paper stays readable when a phone battery dies or cell networks overload.",
+        "SOS does not send live storm alerts. Sign up for local alerts and keep Wireless Emergency Alerts turned on."
+      ] },
+      { type: "h", text: "Next Steps in Your App" },
+      { type: "p", text: "Add local utilities, building contacts, family, prescriptions, allergies, and equipment needs to your on-device forms. Print copies for your home and go bag." },
+      { type: "xref", items: [["contacts", "Emergency Contacts (saved on this device)"], ["medical", "Medical Information Form"], ["sos17", "Safety First"], ["seniors", "Living Independently 55+"], ["apartments", "Apartments and Condos"], ["students", "Students and Dorm Rooms"], ["sos14", "Evacuation and Go Bags"]] },
+      { type: "p", text: "Directory last checked: December 2026. Data stays on this device. For an immediate emergency in the United States, call 911." }
     ]
   });
 
@@ -1072,8 +1788,8 @@
       { type: "fold", title: "Pantry essentials and accessories", items: ["Manual can opener", "digital food thermometer", "refrigerator/freezer thermometer", "insulated thermos", "food storage bags"] },
       { type: "fold", title: "Babies and children", items: ["Safe drinking water and familiar, age-appropriate foods you can serve without cooking", "Ready-to-feed formula if your baby uses formula. Never add water to it or dilute formula.", "The cup or spoon your child likes, and clean feeding supplies", "Check every food for allergies"] },
       { type: "h", text: "Shopping and safety reminders" },
-      { type: "p", text: "Shop Dollar Tree, Walmart, Aldi, local grocery stores or warehouse clubs; compare unit prices. Choose familiar foods, easy-open packages and single servings. Prioritize no-cook meals; reserve safe water for preparation. Follow cooking and storage labels, rotate supplies and discard unsafe perishables. See Water and Storage for water and Emergency Cooking and Food Preparation for safe food preparation." },
-      { type: "xref", items: [["babies", "Babies & Kids"], ["sos02", "Water and Storage"], ["sos04", "Emergency Cooking and Food Preparation"], ["sos17", "Safety First"], ["sos03", "Emergency Food supply cards"]] },
+      { type: "p", text: "Shop Dollar Tree, Walmart, Aldi, local grocery stores or warehouse clubs; compare unit prices. Choose familiar foods, easy-open packages and single servings. Prioritize no-cook meals; reserve safe water for preparation. Follow cooking and storage labels, rotate supplies and discard unsafe perishables. See Water and Storage for water and Emergency Cooking for safe food preparation." },
+      { type: "xref", items: [["babies", "Babies & Littles"], ["sos02", "Water and Storage"], ["sos04", "Emergency Cooking"], ["sos17", "Safety First"], ["sos03", "Emergency Food supply cards"]] },
       { type: "h", text: "A simple 7- or 14-day plan" },
       { type: "p", text: "Example for one adult: plan three meals and snacks per day. This is a shopping framework, not a prescribed diet. Adjust portions for energy, medical and dietary needs." },
       { type: "table", head: ["Food group", "7 days", "14 days"], rows: [["Breakfast portions", "7", "14"], ["Lunch portions", "7", "14"], ["Dinner portions", "7", "14"], ["Fruit/vegetable sides", "14", "28"], ["Snack portions", "14", "28"]] },
@@ -1091,77 +1807,136 @@
     nav: "At-Home Care",
     menu: "Who it's for",
     title: "At-Home Care",
-    lede: "For anyone supporting another person at home, at any age.",
-    purpose: "A short plan for caregivers and the people they support: who steps in, how you check in, and how care continues when the power or the usual help is out.",
-    buying: "Start with what the household already has: medications, supplies for a few extra days, chargers and printed contacts. Ask the doctor and the equipment supplier before buying any backup power.",
-    checklist: [],
-    blocks: [
-      { type: "p", text: "Care at home depends on routines: medications on time, equipment that works, and people who show up. An emergency can interrupt all three. Plan with the person you support, and keep the plan where others can find it." },
-      { type: "list", title: "Backup caregivers", items: ["Name at least two people who can step in if the usual caregiver cannot get there.", "Write down the daily routine: medications, meals, mobility help, personal care and anything the person prefers.", "Give a trusted backup a spare key and building access information."] },
-      { type: "list", title: "Check-ins", items: ["Arrange for people in the support network to check in regularly by phone, text or visit.", "Decide together in advance who will check on the person in person if nobody can reach them.", "For an immediate emergency in the United States, call 911."] },
-      { type: "list", title: "Care contacts", items: ["Doctors, pharmacy, home health agency, equipment supplier and insurance, written on paper and saved on the phone.", "A current medication list with doses, allergies and conditions, plus the style and serial numbers of medical devices.", "Consider a medical alert ID tag or bracelet.", "Keep the Medical Information Form and Emergency Contacts from this guide printed and up to date."] },
-      { type: "list", title: "Essential supplies", items: ["Talk to the doctor or pharmacist about keeping several days of medications on hand.", "For medicines that need refrigeration, keep a cooler and ice packs. CDC: if the power is out for a day or more, throw away refrigerated medicine unless its label says otherwise; if a life depends on it, keep using it until a new supply is available, and ask a pharmacist.", "Personal-care, wound-care and hygiene supplies for several days.", "Spare glasses, hearing-aid batteries, chargers and a power bank.", "Easy-to-eat food and drinking water for both the person and the caregiver.", "A room thermometer and a refrigerator thermometer, so you know when to move and what food is still safe."] },
-      { type: "list", title: "Equipment and power", items: ["For oxygen, CPAP, powered beds, lifts or other powered equipment, make a power plan with the doctor and the equipment supplier: battery runtime, backup power and an alternate powered location.", "Keep a backup oxygen supply if the person uses oxygen, extra batteries for powered wheelchairs and scooters, and a manual wheelchair as backup if possible.", "Tell your electric utility if someone in the home depends on powered medical equipment; many utilities keep a priority list.", "If the person receives dialysis or other regular treatment, know more than one facility that can provide it.", "Ask your local emergency management office whether it keeps a voluntary registry for people with disabilities or medical needs.", "Change treatment only on the clinician's advice. Never run a generator indoors, and never use a gas range, oven or portable camp stove to heat the home. Keep working carbon monoxide alarms with battery backup."] },
-      { type: "list", title: "Accessible transport and evacuation", items: ["Identify accessible transport and a heated or cooled place to go.", "Plan for mobility aids, medications, equipment, service animals and pets.", "Ask building management about evacuation procedures and accessible exits. Do not rely on elevators during a fire."] },
-      { type: "xref", items: [["seniors", "Living Independently 55+"], ["medical", "Medical Information Form"], ["contacts", "Emergency Contacts"], ["sos10", "Medical and First Aid"], ["sos17", "Safety First"], ["help", "Emergency Help & Agencies"]] },
-      { type: "links", items: [{ label: "Preparedness for people with disabilities (Ready.gov)", url: "https://www.ready.gov/people-disabilities" }, { label: "Preparedness for older adults (Ready.gov)", url: "https://www.ready.gov/older-adults" }, { label: "Caregivers (Ready.gov)", url: "https://www.ready.gov/caregivers" }, { label: "Power outages and medicine (CDC)", url: "https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html" }] }
-    ]
-  });
-
-  // Revision 10: Babies & Kids, the fifth household guide.
+    lede: "For anyone supporting another person at home, at any age. Plan ahead for routines, backup help, and safe power when the lights go out.",
+    purpose: "A realistic plan for caregivers and the people they support—lining up backup help, check-ins, and safe indoor care during a multi-day outage.",
+    warmingCenterHelp: true,
+    printable: {
+      title: "At-Home Care | Printable checklist",
+      intro: "A starting sample of helpful options—every care routine is different, so check what fits your household and skip the rest.",
+      groups: [["At home", "care-h"], ["Go-bag essentials", "care-g"]],
+      blanks: { title: "Our backup care plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Backup caregiver #1", "Phone"], ["Backup caregiver #2", "Phone"], ["Heated or cooled place to stay"], ["Accessible ride", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "care-h1", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
+      { id: "care-h2", text: "Printed emergency contacts at home and in the go bag, including doctors, pharmacy, home health agency, equipment supplier, family, neighbors, 911, and 2-1-1" },
+      { id: "care-h3", text: "Current medication list with doses, allergies, and conditions, plus device model and serial numbers" },
+      { id: "care-h4", text: "Multi-day supply of medications confirmed with the doctor or pharmacist" },
+      { id: "care-h5", text: "Cooler and ice packs for refrigerated medications, refrigerator thermometer, and battery room thermometer", productId: "EF-19" },
+      { id: "care-h6", text: "Supplier-approved backup power for oxygen, CPAP, powered beds, lifts, or mobility devices, plus a manual backup if used" },
+      { id: "care-h7", text: "Utility notified of power-dependent equipment and local voluntary medical or disability registry checked" },
+      { id: "care-h8", text: "Spare glasses, hearing-aid batteries, chargers, and a charged power bank", productId: "LP-07" },
+      { id: "care-h9", text: "Multi-day supply of personal-care, wound-care, and hygiene items" },
+      { id: "care-h10", text: "Easy-to-eat food and drinking water for the person receiving care and the caregiver" },
+      { id: "care-h11", text: "Extra blankets, thermal layers, and towels for blocking drafts", productId: "WM-BASE" },
+      { id: "care-h12", text: "Spare key and building access instructions shared with a trusted backup caregiver" },
+      { id: "care-g1", text: "Multi-day supply of medications, cooler and ice packs for refrigerated medicines, and dosing instructions" },
+      { id: "care-g2", text: "Printed Medical Information Form, Emergency Contacts with 2-1-1, insurance cards, and ID" },
+      { id: "care-g3", text: "Spare glasses, hearing-aid batteries, phone charger, and power bank" },
+      { id: "care-g4", text: "Personal-care, wound-care, and hygiene supplies" },
+      { id: "care-g5", text: "Warm clothing, outerwear, nonslip footwear, and extra layers" },
+      { id: "care-g6", text: "Mobility aids, device chargers or batteries, and supplies for service animals or pets" }
+    ],
+    blocks: [
+      { type: "warn", text: "For an immediate medical emergency, call 911. Keep generators and camp stoves outdoors, and use battery lights. If a carbon monoxide alarm sounds, get outside and call 911." },
+      { type: "h", text: "Set up backup caregivers & check-ins" },
+      { type: "p", text: "An outage can interrupt medications, powered equipment, and visits from the usual caregiver. Make a plan with the person you support and keep it where helpers can find it." },
+      { type: "list", items: [
+        "Line up two backup caregivers. Give a trusted backup a spare key and building access instructions.",
+        "Print the daily routine, including medication times, meals, mobility help, personal care, and preferences.",
+        "Arrange daily check-ins by phone, text, or visit. Agree on who will check in person if nobody can reach the home."
+      ] },
+      { type: "list", title: "Keep printed contacts & medical details offline", items: [
+        "Keep one paper contact list at home and another in your go bag or wallet. Include doctors, pharmacy, home health agency, equipment supplier, insurance, family, neighbors, building management, accessible transit, 911, and 2-1-1.",
+        "Keep an updated list of medications, doses, allergies, conditions, and device model and serial numbers. Consider a medical alert ID. The app’s Medical Information and Emergency Contacts entries stay on this device."
+      ] },
+      { type: "xref", items: [["medical", "Medical Information Form"], ["contacts", "Emergency Contacts"]] },
+      { type: "list", title: "Manage medications & daily supplies", items: [
+        "Ask your doctor or pharmacist about keeping several extra days of prescriptions. Follow the clinician’s advice on any treatment changes.",
+        "Keep a cooler, ice packs, and a thermometer ready for refrigerated medicines. Ask a pharmacist how to store and replace each medicine. CDC advises discarding medicines that need refrigeration after a day or more without power unless the label says otherwise. If a life depends on the medicine, use it until a replacement is available and replace it as soon as possible.",
+        "Keep several days of wound-care, personal-care, and hygiene supplies. Set aside spare glasses, hearing-aid batteries, easy-to-eat food, and drinking water for both people."
+      ] },
+      { type: "list", title: "Plan ahead for powered equipment & safe warmth", items: [
+        "Ask the doctor and equipment supplier about battery runtime, approved backup power, and an alternate powered location for oxygen, CPAP, powered beds, lifts, or wheelchairs. Plan for backup oxygen, extra chair batteries, or a manual wheelchair as appropriate. Identify two facilities for dialysis or other regular treatments.",
+        "Tell the electric utility about power-dependent medical equipment. Ask about its outage programs and whether local emergency management offers a voluntary medical or disability registry.",
+        "Warm the body, not the whole room. Use blankets, dry layers, and a room thermometer. Keep carbon monoxide alarms working with fresh backup batteries. Keep candles and indoor fuel heat out of the plan, including gas ovens and camp stoves."
+      ] },
+      { type: "list", title: "Plan accessible transport & building exits", items: [
+        "Arrange an accessible ride and a heated or cooled place to stay before travel becomes unsafe. Call 2-1-1 for help finding warming centers or rides. Text options vary by area.",
+        "Ask building management about accessible evacuation routes. Plan for elevator outages and follow firefighters’ directions during a fire. Bring mobility aids, medications, equipment, and supplies for service animals or pets."
+      ] },
+      { type: "xref", items: [["seniors", "Living Independently 55+"], ["sos10", "Medical and First Aid"], ["sos17", "Safety First"], ["help", "Emergency Help & Resources"]] },
+      { type: "links", items: [
+        { label: "Caregiver preparedness (Ready.gov)", url: "https://www.ready.gov/caregivers" },
+        { label: "Preparedness for people with disabilities (Ready.gov)", url: "https://www.ready.gov/people-disabilities" },
+        { label: "Refrigerated medicines during an outage (CDC)", url: "https://www.cdc.gov/natural-disasters/psa-toolkit/refrigerated-drugs.html" }
+      ] }
+    ]
+  });
+
+  // Revision 10: Babies & Littles, the fifth household guide.
   add({
     id: "babies",
-    nav: "Babies & Kids",
+    nav: "Babies & Littles",
     menu: "Who it's for",
-    title: "Babies & Kids",
-    lede: "What would you need if the power went out just before supper and stayed off overnight?",
-    purpose: "Start with what your child uses between dinner and breakfast. Then add what you would need if you had to leave.",
-    buying: "Start with what you already have. Shared items such as the thermometers, lights and first aid kit count once per household. Baby and child supplies are listed without store links. Choose what your child already uses.",
-    printable: {
-      title: "Babies & Kids | Printable checklist",
-      intro: "Check what you have and cross out what you don’t need. Circle anything you still need to pick up. Keep a copy with each regular caregiver.",
-      groups: [["At home", "bk-h"], ["Ready to take with you", "bk-t"]],
-      blanks: { title: "Our backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated place to stay"], ["Who can drive us", "Phone"], ["Backup caregiver", "Phone"]] }
-    },
-    checklist: [
+    title: "Babies & Littles",
+    lede: "Practical ways to keep infants and children warm, fed, and protected when the heat goes out in small spaces.",
+    warmingCenterHelp: true,
+    purpose: "Practical, indoor-safe steps to keep babies and little ones warm, fed, and sleeping safely during a multi-day outage—at home or on the go.",
+    printable: {
+      title: "Babies & Littles | Printable checklist",
+      intro: "A starting sample of helpful options. Every family is different, so check what fits your routine and skip the rest.",
+      groups: [["At home", "bk-h"], ["Go-bag essentials", "bk-t"]],
+      blanks: { title: "Our backup plan", note: "Write these in by hand on the printed copy. Nothing in this box is typed in or saved.", rows: [["Heated place to stay"], ["Who can drive us", "Phone"], ["Backup caregiver", "Phone"]] },
+      savedNote: "Your checkmarks stay saved on this device. When printed, the page includes your checked items and blank lines for your backup plan."
+    },
+    checklist: [
+      { id: "bk-h10", text: "Working smoke and carbon monoxide alarms with fresh backup batteries", productId: "LP-19" },
       { id: "bk-h1", text: "Battery room thermometer and spare batteries", productId: "WM-THERM" },
       { id: "bk-h2", text: "Refrigerator thermometer and a cooler with ice packs", productId: "EF-19" },
-      { id: "bk-h3", text: "Battery lantern, headlamp, charged power bank and phone cable", productId: "LP-02" },
-      { id: "bk-h4", text: "Safe water, familiar no-cook foods, cups, utensils and manual can opener", productId: "EF-18" },
-      { id: "bk-h5", text: "Usual feeding supplies, clean bottles and nipples, ready-to-feed formula if used" },
-      { id: "bk-h6", text: "Diapers or pull-ups, wipes, diaper cream, soap and disposal bags" },
-      { id: "bk-h7", text: "Dry layers, warm pajamas, socks and spare outfits in current sizes" },
-      { id: "bk-h8", text: "For babies, a fitted sleep sack, portable crib and fitted sheet" },
-      { id: "bk-h9", text: "First aid kit, medical thermometer, medicines and dosing syringe", productId: "MD-KIT" },
-      { id: "bk-t1", text: "Water, food, feeding supplies, medicines, diapers, wipes and a change of clothes" },
-      { id: "bk-t2", text: "Favorite stuffed animal, blanket or “comfy” (for babies, awake time only)" },
-      { id: "bk-t3", text: "Small toys, games, playing cards, books or coloring supplies" },
-      { id: "bk-t4", text: "Paper contacts, allergies, care instructions and a recent photo of each child" },
-      { id: "bk-t5", text: "Phone, charger, light, baby carrier if used and appropriate car seat for each child" }
-    ],
-    blocks: [
-      { type: "h", text: "First, get everyone settled" },
-      { type: "p", text: "Gather in a room where you can close the door to hold in warmth. Set out a battery lantern, check the room thermometer and call someone who can offer a heated place to stay. Arrange a ride early if roads may ice over." },
-      { type: "h", text: "Feeding and clean water" },
-      { type: "p", text: "Set aside safe drinking water and familiar, age-appropriate foods. Pack the cup or spoon your child likes. Choose foods you can serve without cooking and check for allergies." },
-      { type: "p", text: "If breastfeeding, plan for feeds during the outage. If you pump, have a manual option or backup power. For formula-fed babies, ready-to-feed formula is the safest emergency choice. Pack clean feeding supplies. Never add water to ready-to-feed formula or stretch formula by diluting it." },
-      { type: "p", text: "Check the refrigerator thermometer. Aim for 40°F or below and keep the door closed. Without power, a closed refrigerator generally keeps food cold for about four hours. After that, discard perishable food unless you know it stayed at 40°F or below. Follow separate storage guidance for breast milk and formula." },
-      { type: "h", text: "Comfort & Play" },
-      { type: "p", text: "Let each child choose a favorite stuffed animal, blanket or “comfy” and a few things to do without electricity. A familiar bedtime story can help an unfamiliar place feel more like home." },
-      { type: "warn", text: "For babies under one, stuffed animals, comfort blankets and toys are for awake, supervised time only. They never go in the crib, bassinet or play yard. A familiar bedtime story or routine can comfort a baby without anything in the sleep space." },
-      { type: "p", text: "Babies and toddlers may like a board book or a favorite toy. For older kids, try playing cards, travel games, puzzles, crayons and a drawing pad. A round of I Spy takes no packing at all." },
-      { type: "h", text: "Keeping children warm" },
-      { type: "p", text: "Watch the room temperature and how your child is doing. If you cannot keep the room comfortably warm, go to a heated location while travel is safe. Babies lose heat quickly. Don’t wait for a particular thermometer reading." },
-      { type: "h", text: "Babies under one year" },
-      { type: "p", text: "Start with dry, fitted clothing. In general, use no more than one layer more than you would wear to feel comfortable. A properly fitted, unweighted sleep sack can add warmth. Check baby’s chest. If it feels hot or baby is sweating, remove a layer." },
-      { type: "p", text: "For every sleep, place baby on their back in their own crib, bassinet or portable play yard with a firm, flat mattress and only a fitted sheet. Keep the sleep space free of soft objects and loose bedding: no pillows, blankets, bumpers, stuffed animals or toys. Keep baby’s head uncovered indoors. Skip adult beds, bed tents, heating pads and hot water bottles." },
-      { type: "h", text: "Toddlers and school-age children" },
-      { type: "p", text: "Change damp clothing promptly. Try warm pajamas, dry socks and a fleece layer. Keep a spare outfit handy. During the day, move play away from drafts and cold floors. Try a dance break or a game of follow-the-leader." },
-      { type: "h", text: "When to get help" },
-      { type: "warn", text: "Call 911 if you suspect hypothermia. A baby may have cold, bright red skin and very little energy. An older child may become confused, unusually sleepy or clumsy, or have slurred speech. Move them somewhere warm and replace wet clothing with dry layers while help is on the way." },
-      { type: "h", text: "Grandparents and other caregivers" },
-      { type: "p", text: "If a parent cannot get home tonight, who can help? Keep a paper copy of contacts, allergies, feeding routines, medicine instructions and pickup permissions. Agree on a meeting place and who has a suitable car seat. Check clothing and diaper sizes each fall and as children grow." },
-      { type: "group", title: "Supplies already in this guide", productIds: ["WM-THERM", "EF-19", "LP-02", "LP-01", "LP-07", "EF-18", "MD-KIT", "MD-THERM"] },
+      { id: "bk-h3", text: "Battery lantern, headlamp, charged power bank, and phone cable", productId: "LP-02" },
+      { id: "bk-h11", text: "Small pop-up tent, sleeping bags, extra blankets, and towels for blocking drafts", productId: "WM-BED" },
+      { id: "bk-h4", text: "Safe water, familiar no-cook foods, cups, utensils, and manual can opener", productId: "EF-18" },
+      { id: "bk-h5", text: "Usual feeding supplies, clean bottles and nipples, ready-to-feed formula, and manual pump (if used)" },
+      { id: "bk-h6", text: "Diapers or pull-ups, wipes, diaper cream, soap, and disposal bags" },
+      { id: "bk-h7", text: "Dry layers, warm pajamas, socks, and spare outfits in current sizes" },
+      { id: "bk-h8", text: "For babies: fitted sleep sack, portable crib, and fitted sheet" },
+      { id: "bk-h9", text: "First aid kit, medical thermometer, medicines, and dosing syringe", productId: "MD-KIT" },
+      { id: "bk-t1", text: "Water, food, feeding supplies, medicines, diapers, and wipes" },
+      { id: "bk-t6", text: "Warm clothing, outerwear, shoes, socks, boots, gloves, and hats" },
+      { id: "bk-t2", text: "Favorite stuffed animal, blanket, or “comfy”" },
+      { id: "bk-t3", text: "Small toys, games, playing cards, books, or coloring supplies" },
+      { id: "bk-t4", text: "Paper contacts, allergies, care instructions, and a recent photo of each child" },
+      { id: "bk-t5", text: "Phone, charger, light, baby carrier (if used), and appropriate car seat for each child" }
+    ],
+    blocks: [
+      { type: "warn", text: "Hypothermia happens when the body loses heat too fast. Watch for cold, bright red skin and low energy in babies, or shivering, confusion, or clumsiness in children. Call 911 if you suspect it." },
+      { type: "warn", text: "Carbon monoxide is an invisible, poisonous gas. Never use candles (fire risk) or warm an apartment with gas ovens, camp stoves, grills, or generators. If a CO alarm sounds, get kids outside and call 911." },
+      { type: "list", title: "First, build one small warm zone", items: [
+        "Warm the body, not the whole unit. Choose a small room with few windows. Close the door and block drafts with blankets or rolled towels, keeping vents and exits clear. Use battery lights.",
+        "A ventilated pop-up tent with sleeping bags and blankets can help older children and adults hold body heat. Keep flames and heaters outside it. Babies under one need their own firm, flat sleep surface outside the tent, with a fitted sheet and no loose bedding."
+      ] },
+      { type: "list", title: "Monitor the temp & know when to go", items: [
+        "Keep a battery thermometer in your warm zone to track the indoor temperature. Plan ahead for a heated friend’s home, hotel, or local warming center. Call 2-1-1 for help finding local options.",
+        "Confirm a ride early if roads may ice over. Babies lose heat fast, so leave while travel is still safe if you can’t keep the room warm."
+      ] },
+      { type: "list", title: "Feeding & clean water", items: [
+        "Kids and toddlers: Set aside safe water, familiar no-cook foods that fit their allergies, and their favorite cup or spoon.",
+        "Infants: For babies who use formula, ready-to-feed is the safest formula option during an outage. Never add water to it. If you pump, keep a manual pump or charged battery backup and clean feeding supplies.",
+        "Fridge safety: Keep the door closed. An unopened fridge stays cold for about four hours. Discard perishable food after four hours unless it stayed at 40°F or below. Follow CDC’s separate storage guidance for breast milk and formula."
+      ] },
+      { type: "h", text: "Comfort & screen-free play" },
+      { type: "p", text: "A favorite stuffed animal, blanket, or “comfy” can come along. Pack board books, cards, travel games, puzzles, or coloring supplies. I Spy and a familiar bedtime story work without packing anything." },
+      { type: "list", title: "Keeping children warm", items: [
+        "Use dry layers and replace sweaty or damp clothes promptly.",
+        "Babies under one: Try about one more fitted layer than you’re wearing and a fitted, unweighted sleep sack. Remove a layer if their chest feels hot or they’re sweating.",
+        "Toddlers and older kids: Try dry socks, warm pajamas, and a fleece layer. A quick dance break or game of follow-the-leader can help them warm up."
+      ] },
+      { type: "h", text: "When to call 911" },
+      { type: "p", text: "Call 911 if you suspect hypothermia. Watch for cold, bright red skin and low energy in babies, or confusion, clumsiness, unusual sleepiness, or slurred speech in older children. Move them somewhere warm and replace wet clothes with dry layers while waiting." },
+      { type: "h", text: "Grandparents & backup caregivers" },
+      { type: "p", text: "If ice or snow strands you, give your backup caregiver a paper copy of emergency contacts, allergies, feeding routines, medicine doses, and pickup permissions. Agree on a meeting spot and make sure they have the right car seat." },
+      { type: "group", title: "Supplies for a winter outage", productIds: ["WM-THERM", "EF-19", "LP-02", "LP-01", "LP-07", "EF-18", "MD-KIT", "MD-THERM"] },
       { type: "xref", items: [["contacts", "Emergency Contacts"], ["medical", "Medical Information Form"], ["sos05", "Warmth & Shelter"], ["pantry", "Emergency Pantry"], ["sos10", "Medical and First Aid"], ["sos14", "Evacuation and Go Bags"], ["sos12", "Vehicle Preparedness"], ["families", "Singles & Families"]] },
       { type: "links", items: [
         { label: "Keeping kids warm during a winter power outage (American Academy of Pediatrics)", url: "https://www.healthychildren.org/English/tips-tools/ask-the-pediatrician/Pages/warm-when-the-power-goes-out.aspx" },
@@ -1224,11 +1999,5 @@
     { href: "sos08", icon: "🧴", title: "Sanitation", text: "Dignity and waste containment when the water stops.", border: "#2563eb", color: "#1e3a8a" }
   ];
 
-  window.SOS_FIRST_FIVE = [
-    { id: "ff-1", text: "Identify supplies you already own" },
-    { id: "ff-2", text: "Choose a safe room and note the exits" },
-    { id: "ff-3", text: "Find flashlights and check batteries" },
-    { id: "ff-4", text: "Locate three days of shelf-stable food and plan water" },
-    { id: "ff-5", text: "Create an emergency contact list" }
-  ];
+  window.SOS_FIRST_FIVE = firstFive;
 })();
```
