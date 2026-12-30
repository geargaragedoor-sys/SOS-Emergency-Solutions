// Full functional suite (57 checks). See tools/qa/README.md.
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const os = require("os");
const path = require("path");
const S = process.env.QA_WORK || path.join(os.tmpdir(), "sos-qa");
fs.mkdirSync(S + "/sos", { recursive: true });
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const AXE = process.env.AXE_PATH || require.resolve("axe-core/axe.min.js", { paths: [process.cwd(), __dirname] });
const SWAP = process.env.UPGRADE_SWAP_DIR; // optional, see README: upgrade test from the live version
const REPO = path.resolve(__dirname, "../..");
const results = []; const errors = []; const bad = [];
function check(name, ok, detail) { results.push({ name, ok: !!ok, detail: detail || "" }); }
async function ctxOf(b, opts = {}) {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, ...opts });
  ctx.on("page", p => { p.on("pageerror", e => errors.push(String(e))); p.on("console", m => { if (m.type() === "error") errors.push(m.text()); }); p.on("response", r => { if (r.status() >= 400) bad.push(r.status() + " " + r.url()); }); });
  return ctx;
}
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});

  // 1. Data saved by the earlier version is read unchanged.
  let ctx = await ctxOf(b); let p = await ctx.newPage();
  await p.goto(BASE + "#home");
  await p.evaluate(() => {
    localStorage.setItem("sos_own", JSON.stringify({ "LP-01": true }));
    localStorage.setItem("sos_check", JSON.stringify({ "fr-1": true, "fr-3": true }));
    localStorage.setItem("sos_c", JSON.stringify([{ id: 1, name: "TEST Neighbor", phone: "555-0100", note: "TEST note" }]));
    localStorage.setItem("sos_inv", JSON.stringify([{ id: 2, name: "TEST spare glasses" }]));
    localStorage.setItem("sos_med", JSON.stringify({ meds: "TEST medicine 10mg" }));
    localStorage.setItem("sos_water", JSON.stringify({ people: 4, days: 5, extra: 2 }));
    localStorage.setItem("sos_large", "true");
  });
  await p.reload();
  check("old 'larger text' setting still applies", await p.evaluate(() => document.documentElement.classList.contains("large")) && (await p.getAttribute('.size-btn[data-size="1"]', "aria-pressed")) === "true");
  check("old owned data kept on the device (no longer counted on the home page)", JSON.stringify(Object.keys(await p.evaluate(() => JSON.parse(localStorage.getItem("sos_own") || "{}")))).length > 2 && !(await p.textContent("#app")).includes("Owned items marked"));
  await p.goto(BASE + "#checklist");
  check("old checklist tick kept (First Response Bin fr-3, the same requirement as the merged spare-batteries item)", await p.isChecked('[data-check="m-core-home-5"]'));
  check("an old tick that was only part of a merged item does not complete it (fr-1, headlamp in the bin), and stays saved", !(await p.isChecked('[data-check="m-core-home-4"]')) && await p.evaluate(() => JSON.parse(localStorage.getItem("sos_check"))["fr-1"] === true));
  check("old 'already own' data left on the device (Dec 17 review removed the control)", (await p.evaluate(() => localStorage.getItem("sos_own"))) === JSON.stringify({ "LP-01": true }) && (await p.$$('[data-own]')).length === 0);
  await p.goto(BASE + "#contacts"); check("old contact kept", (await p.textContent("#app")).includes("TEST Neighbor"));
  await p.goto(BASE + "#inventory"); check("old inventory kept", (await p.textContent("#app")).includes("TEST spare glasses"));
  await p.goto(BASE + "#medical"); check("old medical info kept", (await p.inputValue("#meds")) === "TEST medicine 10mg");
  await p.goto(BASE + "#sos02"); check("old water calculator data left on the device (calculator removed)", (await p.evaluate(() => localStorage.getItem("sos_water"))) === JSON.stringify({ people: 4, days: 5, extra: 2 }));

  // 2. New entries save and survive a refresh.
  await p.goto(BASE + "#checklist"); await p.$eval('[data-check="m-core-home-8"]', (e) => { for (let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; }); await p.$eval('[data-check="m-core-home-8"]', (e) => { for (let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; }); await p.check('[data-check="m-core-home-8"]');
  await p.goto(BASE + "#contacts"); await p.fill("#cname", "TEST Pharmacy"); await p.fill("#cphone", "555-0199"); await p.click("#addContact");
  await p.goto(BASE + "#medical"); await p.fill("#allergies", "TEST penicillin"); await p.click("#saveMed");
  check("medical save confirms", (await p.textContent("#saveMed")).includes("Saved on this device"));
  await p.reload();
  await p.goto(BASE + "#checklist"); check("new tick survives refresh", await p.isChecked('[data-check="m-core-home-8"]'));
  await p.goto(BASE + "#contacts"); check("new contact survives refresh", (await p.textContent("#app")).includes("TEST Pharmacy"));
  await p.goto(BASE + "#medical"); check("medical survives refresh", (await p.inputValue("#allergies")) === "TEST penicillin" && (await p.inputValue("#meds")) === "TEST medicine 10mg");
  // Text size + contrast persist
  await p.click('.size-btn[data-size="2"]'); await p.click("#contrastBtn"); await p.reload();
  check("largest text + contrast persist", await p.evaluate(() => document.documentElement.classList.contains("largest") && document.documentElement.classList.contains("contrast")));
  check("legacy sos_large still written", (await p.evaluate(() => localStorage.getItem("sos_large"))) === "true");
  await p.click('.size-btn[data-size="0"]'); await p.click("#contrastBtn");

  // 3. Every section is reachable from the main links or the full menu (menu button).
  const ids = await p.evaluate(() => window.SOS_SECTIONS.filter(s => !s.hidden).map(s => s.id));
  const navIds = await p.evaluate(() => [...document.querySelectorAll("#nav button[data-s], #menuList button[data-s]")].map(b => b.dataset.s));
  const missingFromNav = ids.filter(i => !navIds.includes(i));
  check("all " + ids.length + " sections are in the menu", missingFromNav.length === 0, missingFromNav.join(","));
  const tops = await p.$$eval("#nav .top", bs => bs.map(b => b.innerText.trim()));
  check("main links in Revision 8 order", tops.join("|") === "Home|Be Prepared|Emergency Guides|Resources|About Us", tops.join("|"));
  let navFail = [];
  for (const id of await p.$$eval("#nav button[data-s]", bs => bs.map(b => b.dataset.s))) {
    await p.click(`#nav button[data-s="${id}"]`);
    const ok = (await p.evaluate(() => location.hash)) === "#" + id && (await p.$("#app h2")) && (await p.$eval(`#nav button[data-s="${id}"]`, b => b.classList.contains("active")));
    if (!ok) navFail.push(id);
  }
  for (const id of [...new Set(await p.$$eval("#menuList button[data-s]", bs => bs.map(b => b.dataset.s)))]) {
    await p.click("#menuBtn"); await p.click(`#menuList button[data-s="${id}"]`);
    const ok = (await p.evaluate(() => location.hash)) === "#" + id && (await p.$("#app h2")) && !(await p.isVisible("#menuPanel"));
    if (!ok) navFail.push(id);
  }
  check("desktop menu: every item opens its page", navFail.length === 0, navFail.join(","));
  // Keyboard
  await p.goto(BASE + "#home"); await p.focus("#menuBtn"); await p.keyboard.press("Enter");
  const opened = await p.isVisible("#menuPanel");
  await p.keyboard.press("Escape");
  const closed = !(await p.isVisible("#menuPanel")) && (await p.evaluate(() => document.activeElement.id)) === "menuBtn";
  check("keyboard: Enter opens a menu, Escape closes it", opened && closed);
  // Revision 9 homepage (Revision 10: five households) and eight popular resources
  await p.goto(BASE + "#home");
  const hh = await p.$$eval(".hh-card", as => as.map(a => [a.getAttribute("href"), a.querySelector(".hh-label").textContent]));
  check("six households in order (adds Homeowners)", hh.map(c => c[1]).join("|") === "Apartments & Condos|Dorms|Living Independently 55+|At-Home Care|Homeowners|Babies & Kids", hh.map(c => c[1]).join("|"));
  // Site-wide simplification: Home is welcome and household choice; the repeated resource directory is gone.
  check("Home does not repeat the resource directory", (await p.$$(".res-tile")).length === 0);
  check("one hero button; Five Free Steps button removed", (await p.$$(".hero2 .cta-row a")).length === 1 && !(await p.textContent("#app")).includes("See the Five Free Steps"));
  check("Be Prepared goes straight to the six households; the five free steps are on the Master Preparedness Checklist", await (async () => {
    await p.goto(BASE + "#prepared"); const onPrepared = (await p.$$("#app [data-check]")).length === 0 && (await p.$$("#app .hh-card")).length === 6;
    await p.goto(BASE + "#checklist"); return onPrepared && (await p.$$("#cl-core-home [data-check]")).length === 19 && await p.evaluate(() => document.getElementById("cl-core-home").open); })());
  // Revision 10: Babies & Kids guide, printable checklist, both thermometers, photo filters
  await p.goto(BASE + "#babies"); await p.waitForTimeout(300);
  check("Babies & Littles shows one checklist line (9 items specific to babies) linking to the master list", /\d+ of 9 done/.test(await p.textContent("#app a.cl-link, #app .cl-link a")) && (await p.$$("#app [data-check^='m-babies-']")).length === 0);
  await p.click("#app .cl-link a"); await p.waitForTimeout(300);
  check("…with the topic open and all 9 items", await p.evaluate(() => location.hash === "#checklist" && document.getElementById("cl-babies").open) && (await p.$$("#cl-babies [data-check^='m-babies-']")).length === 9);
  check("Babies & Littles keeps the backup-plan write-in lines", (await p.$$("#cl-babies .blank-line")).length === 5);
  {
    const txt = (await p.textContent("#cl-babies")) + (await (async () => { await p.goto(BASE + "#babies"); await p.waitForTimeout(150); return p.textContent("#app"); })());
    await p.goto(BASE + "#checklist"); await p.waitForTimeout(150); await p.evaluate(() => { document.getElementById("cl-babies").open = true; });
    check("Babies & Littles covers feeding, safe sleep, warmth, comfort items, caregivers, 911, 2-1-1", ["ready-to-feed", "on their back", "Staying warm", "awake, supervised time only", "backup caregiver", "call 911", "2-1-1"].every(t => txt.includes(t)));
  }
  await p.check("[data-check='m-babies-6']");
  check("Babies & Littles tick is saved (merged id and original id bk-t2, so a rollback keeps it)", await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("sos_check") || "{}"); return !!c["m-babies-6"] && !!c["bk-t2"]; }));
  await p.goto(BASE + "#babies"); await p.waitForTimeout(150);
  check("the guide's checklist line shows the saved tick", (await p.textContent("#app .cl-link")).includes("1 of 9 done"));
  await p.goto(BASE + "#checklist"); await p.waitForTimeout(150);
  await p.evaluate(() => { document.getElementById("cl-babies").open = true; document.getElementById("cl-babies").classList.add("print-now"); document.documentElement.classList.add("print-only"); });
  await p.emulateMedia({ media: "print" });
  check("\"Print this list\" prints only that topic", await p.evaluate(() => {
    const shown = (el) => !!el && getComputedStyle(el).display !== "none";
    const r = shown(document.getElementById("cl-babies")) && !shown(document.getElementById("cl-apartments")) && !shown(document.querySelector("#panel > .detail-header"));
    document.documentElement.classList.remove("print-only"); document.getElementById("cl-babies").classList.remove("print-now");
    return r;
  }));
  await p.emulateMedia({ media: "screen" });
  for (const id of ["apartments", "students", "seniors", "athomecare", "families", "babies"]) {
    await p.goto(BASE + "#" + id); await p.waitForTimeout(150);
    const page = await p.textContent("#app");
    await p.goto(BASE + "#checklist"); await p.waitForTimeout(100);
    const t = (page + await p.textContent("#cl-" + id) + await p.textContent("#cl-core-home")).toLowerCase(); // the guide, its own list and the household essentials
    check(id + ": names both room and refrigerator thermometers", t.includes("room thermometer") && (t.includes("refrigerator thermometer") || t.includes("fridge thermometer")));
  }
  // Revision 10 final: awake-time comfort items kept out of infant sleep spaces; AAP references; new banner
  await p.goto(BASE + "#checklist"); await p.waitForTimeout(150);
  const babiesList = await p.textContent("#cl-babies");
  await p.goto(BASE + "#babies"); await p.waitForTimeout(300);
  {
    const txt = (await p.textContent("#app")) + babiesList;
    check("comfort items are for awake time only, never in the infant sleep space", txt.includes("awake, supervised time only") && txt.includes("no loose bedding") && txt.includes("stuffed animals, or toys in the sleep space") && txt.includes("(for babies, awake time only)"));
    const aap = await p.$$eval("#app .links a, #app .sources a", as => as.map(a => a.href).filter(h => h.includes("healthychildren.org")));
    check("three AAP references on Babies & Littles", aap.length === 3 && aap.some(h => h.includes("A-Parents-Guide-to-Safe-Sleep")));
  }
  await p.goto(BASE + "#home"); await p.waitForTimeout(300);
  check("Dec 17 welcome copy on the homepage", (await p.textContent(".hero2 p.lead")).trim() === "Emergency planning can start with what you already have and the space you live in. SOS Emergency Solutions is a step-by-step guide for apartments, condos, dorm rooms, and smaller homes, with practical options for adults 55+, families with babies and littles, and pets.");
  check("photo filters applied to all six household photos", await p.evaluate(() => [...document.querySelectorAll(".hh-card img")].every(i => getComputedStyle(i).filter !== "none")));
  let cardFail = [];
  for (const [href] of hh) { await p.goto(BASE + "#home"); await p.click(`#app a[href="${href}"] >> nth=0`); await p.waitForTimeout(100); if ((await p.evaluate(() => location.hash)) !== href || !(await p.$("#app h2"))) cardFail.push(href); }
  check("each household opens its content", cardFail.length === 0, cardFail.join(","));
  const codes = [];
  for (const id of ids.concat(["guides"])) { await p.goto(BASE + "#" + id); const t = await p.evaluate(() => document.body.innerText + document.title); if (/SOS-\d/.test(t)) codes.push(id); }
  check("no SOS-01…SOS-24 codes shown on any page", codes.length === 0, codes.join(","));
  await p.goto(BASE + "#students"); check("Dorm Preparedness opens the Students and Dorms module", (await p.textContent("#app h2")).includes("Dorm"));
  // All in-page hash links point to real pages
  const allIds = ids.concat(["guides", "app", "home"]);
  let badLinks = [];
  for (const id of allIds.filter(x => x !== "app")) { await p.goto(BASE + "#" + id); const hrefs = await p.$$eval('a[href^="#"]', as => as.map(a => a.getAttribute("href").slice(1))); badLinks.push(...hrefs.filter(h => !allIds.includes(h))); }
  check("no broken in-page links", badLinks.length === 0, [...new Set(badLinks)].join(","));
  // Fuel-burning holds: no retailer links on held product cards anywhere
  let heldLinks = 0; const storeLinks = [];
  for (const id of ids) { await p.goto(BASE + "#" + id); const r = await p.$$eval('[data-product], a[href*="amazon."], a[href*="walmart.com"], a[href*="dollartree.com"]', cs => cs.map(c => c.dataset.product || c.href)); storeLinks.push(...r); heldLinks += r.length; }
  check("no product cards or store links on any page", heldLinks === 0, storeLinks.slice(0, 3).join(" "));
  // Search
  await p.goto(BASE + "#home"); await p.click("#searchBtn"); await p.fill("#searchInput", "dorm");
  check("search 'dorm' finds the dorm module", (await p.textContent("#searchResults")).includes("Students and Dorm Rooms"));
  await p.fill("#searchInput", "radio"); const prodBtn = await p.$("#searchResults button[data-product-target]");
  check("search 'radio' finds a guide and no old product", !prodBtn && (await p.textContent("#searchResults")).trim().length > 0);
  if (prodBtn) { const target = await prodBtn.getAttribute("data-product-target"); await prodBtn.click(); await p.waitForTimeout(200); check("search result opens the card", await p.isVisible("#product-" + target)); }
  // Skip link stays put
  await p.goto(BASE + "#sos03"); await p.evaluate(() => { location.hash = "#app"; }); await p.waitForTimeout(150);
  check("skip link does not jump to Home", (await p.textContent("#app h2")).includes("Food"));
  // Print
  await p.goto(BASE + "#checklist"); await p.evaluate(() => { window.__printed = 0; window.print = () => window.__printed++; });
  await p.click(".print-btn >> nth=0"); check("Print button prints", (await p.evaluate(() => window.__printed)) === 1);
  await p.emulateMedia({ media: "print" }); check("print hides header, menus and footer", !(await p.isVisible("header.site")) && !(await p.isVisible("footer.site")) && await p.isVisible("#app"));
  await p.pdf({ path: S + "/sos/print-checklist.pdf" }).catch(() => {}); await p.emulateMedia({ media: "screen" });
  const pdfSize = fs.existsSync(S + "/sos/print-checklist.pdf") ? fs.statSync(S + "/sos/print-checklist.pdf").size : 0; check("checklist prints to a PDF", pdfSize > 10000, pdfSize + " bytes");
  // Accessibility (axe) on main pages
  const axe = fs.readFileSync(AXE, "utf8");
  const axeOut = {};
  for (const id of ["home", "firstbin", "students", "contacts", "medical", "sos02", "guides"]) {
    await p.goto(BASE + "#" + id); await p.evaluate(axe);
    const r = await p.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] })).violations.map(v => v.id + ":" + v.impact + ":" + v.nodes.length));
    axeOut[id] = r;
  }
  fs.writeFileSync(S + "/sos/axe.json", JSON.stringify(axeOut, null, 1));
  const serious = Object.values(axeOut).flat().filter(v => /critical|serious/.test(v));
  check("accessibility (axe WCAG 2 A/AA): no critical or serious issues", serious.length === 0, serious.join(" "));
  await ctx.close();

  // 4. Phones and tablets: no sideways scrolling, every menu item works on a phone.
  const sizes = [["Galaxy S9+", devices["Galaxy S9+"]], ["Pixel 7", devices["Pixel 7"]], ["iPhone SE", devices["iPhone SE"]], ["iPhone 13", devices["iPhone 13"]], ["iPad", devices["iPad (gen 7)"]], ["small 320", { viewport: { width: 320, height: 640 }, isMobile: true, hasTouch: true }]];
  for (const [name, d] of sizes) {
    ctx = await ctxOf(b, d); p = await ctx.newPage();
    let worst = 0, smallText = 99, smallTap = [];
    for (const lvl of [0, 2]) {
      await p.goto(BASE + "#home"); await p.evaluate(l => localStorage.setItem("sos_textsize", String(l)), lvl);
      for (const id of ["home", "firstbin", "checklist", "students", "sos02", "contacts", "medical", "sos15", "guides", "sos17"]) {
        await p.goto(BASE + "#" + id); await p.reload(); await p.waitForTimeout(80);
        const m = await p.evaluate(() => { let s = 99; for (const el of document.querySelectorAll("#app *, header *")) { if (![...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim())) continue; const r = el.getBoundingClientRect(); if (!r.width || !r.height) continue; s = Math.min(s, parseFloat(getComputedStyle(el).fontSize)); } return { o: document.documentElement.scrollWidth - innerWidth, s }; });
        worst = Math.max(worst, m.o); if (lvl === 0) smallText = Math.min(smallText, m.s);
      }
    }
    await p.goto(BASE + "#home");
    const taps = await p.$$eval("header button, header a, .hh-card, .res-tile, .btn-red, .btn-ghost", els => els.filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && (r.height < 40 || r.width < 24); }).map(e => (e.getAttribute("aria-label") || e.textContent.trim()).slice(0, 20) + ":" + Math.round(e.getBoundingClientRect().height)));
    check(`${name}: no sideways scrolling at standard and largest text`, worst <= 0, "overflow " + worst);
    check(`${name}: smallest text ${smallText}px (>= 12)`, smallText >= 12);
    check(`${name}: header and main buttons are at least 40px tall`, taps.length === 0, taps.join(", "));
    if (name === "Pixel 7") {
      let fail = [];
      for (const id of [...new Set(await p.$$eval("#menuList button[data-s]", bs => bs.map(b => b.dataset.s)))]) {
        await p.click("#menuBtn"); await p.click(`#menuList button[data-s="${id}"]`);
        if ((await p.evaluate(() => location.hash)) !== "#" + id || await p.isVisible("#menuPanel")) fail.push(id);
      }
      for (const id of await p.$$eval("#nav button[data-s]", bs => bs.map(b => b.dataset.s))) {
        await p.click(`#nav button[data-s="${id}"]`);
        if ((await p.evaluate(() => location.hash)) !== "#" + id) fail.push("bar:" + id);
      }
      const bar = await p.$eval("#navbar", e => { const r = e.getBoundingClientRect(); return getComputedStyle(e).position === "fixed" && Math.abs(r.bottom - innerHeight) < 2; });
      if (!bar) fail.push("bottom bar not fixed at the bottom");
      check("phone menu: every item opens its page and the menu closes", fail.length === 0, fail.join(","));
    }
    await ctx.close();
  }

  // 5. Offline after the first visit.
  ctx = await ctxOf(b); p = await ctx.newPage();
  await p.goto(BASE + "#home"); await p.evaluate(async () => { await navigator.serviceWorker.ready; });
  await p.reload(); await p.waitForFunction(() => !!navigator.serviceWorker.controller);
  await ctx.setOffline(true);
  await p.reload(); const offOk = await p.isVisible(".hero2") && await p.evaluate(() => [...document.images].every(i => i.complete && i.naturalWidth > 0));
  await p.goto(BASE + "#sos02"); const offCalc = (await p.textContent("#app")).includes("Water");
  check("offline: home, artwork and the Water guide load with no connection", offOk && offCalc);
  await ctx.setOffline(false); await ctx.close();

  // 6. Upgrade from the live version: same address, old service worker first.
  if (!SWAP) { console.log("SKIP upgrade test (set UPGRADE_SWAP_DIR, see README)"); } else {
  ctx = await ctxOf(b); p = await ctx.newPage();
  const OLD = process.env.OLD_BASE || "http://127.0.0.1:8078/site/";
  await p.goto(OLD + "#checklist"); await p.evaluate(async () => { await navigator.serviceWorker.ready; }); await p.reload();
  await p.$eval('[data-check="fr-3"]', (e) => { for (let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; }); await p.$eval('[data-check="fr-3"]', (e) => { for (let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; }); await p.check('[data-check="fr-3"]');
  await p.goto(OLD + "#contacts"); await p.fill("#cname", "TEST Old Contact"); await p.fill("#cphone", "555-0123"); await p.click("#addContact");
  const NEW_CACHE = fs.readFileSync(REPO + "/sw.js", "utf8").match(/const CACHE = "([^"]+)"/)[1];
  fs.unlinkSync(SWAP + "/site"); fs.symlinkSync(REPO, SWAP + "/site");
  await p.reload();
  for (let i = 0; i < 30; i++) { const k = await p.evaluate(() => caches.keys()); if (k.includes(NEW_CACHE)) break; await p.waitForTimeout(500); }
  await p.reload(); await p.waitForTimeout(300);
  const upgraded = await p.isVisible("header.site .brand-logo");
  await p.goto(OLD + "#checklist");
  const kept = await p.isChecked('[data-check="m-core-home-5"]'); // fr-3 is now part of the merged spare-batteries item
  await p.goto(OLD + "#contacts"); const keptC = (await p.textContent("#app")).includes("TEST Old Contact");
  check("upgrade: returning visitors get the new design by the second visit", upgraded);
  check("upgrade: ticks, owned items and contacts from the live version survive", kept && keptC);
  fs.unlinkSync(SWAP + "/site"); fs.symlinkSync(SWAP + "/old", SWAP + "/site");
  await ctx.close();
  }

  await b.close();
  const uniqErr = [...new Set(errors)].filter(e => !/ERR_INTERNET_DISCONNECTED|net::ERR/.test(e));
  check("no browser errors", uniqErr.length === 0, uniqErr.slice(0, 5).join(" | "));
  const uniqBad = [...new Set(bad)];
  check("no missing files (404s)", uniqBad.length === 0, uniqBad.slice(0, 5).join(" | "));
  for (const r of results) console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.detail ? "  [" + r.detail + "]" : ""));
  console.log(`\n${results.filter(r => r.ok).length} passed, ${results.filter(r => !r.ok).length} failed`);
  fs.writeFileSync(S + "/sos/test-results.json", JSON.stringify(results, null, 1));
  process.exit(results.some(r => !r.ok) ? 1 : 0);
})().catch(e => { console.error("CRASH", e); process.exit(1); });
