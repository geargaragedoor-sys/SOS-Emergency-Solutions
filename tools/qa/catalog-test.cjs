// Preparedness Products: the page matches Pat's spreadsheet exactly; search, sorting and category filters work;
// links that are on hold or not yet checked stay off; layout and accessibility hold at phone, tablet and desktop sizes.
const fs = require("node:fs"), path = require("node:path"), crypto = require("node:crypto");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const AXE = process.env.AXE_PATH || (() => { try { return require.resolve("axe-core/axe.min.js"); } catch (e) { return ""; } })();
// Fingerprint of "entry|category|name|link" for all 180 rows, taken from the spreadsheet itself, with its two short links replaced by the pages they open (31 December 2026).
const SHEET = "cf88a819e4e2bba9b2f8bd24d8f93e89248a9d3c0997df9dc5c28e5b6ea18336";
const HOLD = [77, 78, 79, 80, 81, 82, 83, 124, 125, 164], CHECK = [148, 161, 162];
const results = []; const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage(); const errors = [];
  p.on("pageerror", (e) => errors.push(e.message)); p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  await p.goto(BASE + "index.html#supplies"); await p.waitForSelector(".cat-item");
  const cat = await p.evaluate(() => window.SOS_CATALOG);
  const rows = cat.flatMap((c) => c.items.map((i) => ({ ...i, cat: c.title })));
  check("list matches the spreadsheet exactly: names, categories, order, links", crypto.createHash("sha256").update(rows.map((r) => `${r.id}|${r.cat}|${r.name}|${r.url}`).join("\n")).digest("hex") === SHEET);
  check("180 products in 17 categories", rows.length === 180 && cat.length === 17 && new Set(rows.map((r) => r.id)).size === 180, rows.length + " / " + cat.length);
  const shown = () => p.$$eval(".cat-group", (gs) => gs.filter((g) => !g.hidden).map((g) => ({ title: g.querySelector("h3").textContent, items: [...g.querySelectorAll(".cat-item")].filter((i) => !i.hidden).map((i) => ({ id: +i.dataset.entry, name: i.querySelector("h4").textContent, href: (i.querySelector("a") || { getAttribute() { return null; } }).getAttribute("href"), rel: (i.querySelector("a") || {}).rel, text: i.textContent })) })));
  const all = await shown(); const items = all.flatMap((g) => g.items);
  check("every product is on the page under its own category heading", all.length === 17 && all.every((g, i) => g.title === cat[i].title && g.items.map((x) => x.name).join("|") === cat[i].items.map((x) => x.name).join("|")));
  const off = items.filter((i) => !i.href).map((i) => i.id).sort((a, z) => a - z);
  check("only the 10 fuel-burning products and 3 with an open check are switched off", off.join() === [...HOLD, ...CHECK].sort((a, z) => a - z).join(), off.join());
  check("…and each says why", items.filter((i) => !i.href).every((i) => HOLD.includes(i.id) ? /on hold until/.test(i.text) : /verification pending/.test(i.text)));
  const on = items.filter((i) => i.href);
  check("167 links go to amazon.com with the tracking ID unchanged, marked as paid", on.length === 167 && on.every((i) => /^https:\/\/www\.amazon\.com\/dp\/[A-Z0-9]{10}\/ref=nosim\?tag=prepguide010b-20$/.test(i.href) && /sponsored/.test(i.rel) && /noopener/.test(i.rel) && /paid link/.test(i.text)), on.length);
  const page = await p.textContent(".catalog");
  check("affiliate disclosure and illustration note are visible above the products", page.includes("As an Amazon Associate I earn from qualifying purchases.") && page.includes("not photos of the products") && (await p.$eval(".cat-note", (n) => n.getBoundingClientRect().top < innerHeight)));
  check("each category has its own drawing, labelled as an illustration", (await p.$$eval(".cat-defs symbol", (s) => new Set(s.map((x) => x.innerHTML)).size)) === 17 && items.every((i) => i.text.startsWith("Illustration")));

  await p.selectOption("#catFilter", "pets"); let v = await shown();
  check("category filter shows only that category", v.length === 1 && v[0].title === "Pets" && v[0].items.length === 2 && (await p.textContent("#catCount")) === "2 products");
  await p.selectOption("#catFilter", ""); await p.fill("#catSearch", "LANTERN battery"); v = (await shown()).flatMap((g) => g.items);
  const want = rows.filter((r) => /lantern/i.test(r.name) && /battery/i.test(r.name)).map((r) => r.id).join();
  check("search finds products by any words, in any case", want && v.map((x) => x.id).join() === want, v.map((x) => x.name).join(" | "));
  await p.fill("#catSearch", "zzzz"); check("no match says what to do", (await shown()).length === 0 && /No products match/.test(await p.textContent("#catCount")));
  await p.fill("#catSearch", "");
  const cmp = (a, z) => a.localeCompare(z, "en", { numeric: true });
  for (const [val, dir] of [["az", 1], ["za", -1]]) {
    await p.selectOption("#catSort", val); v = await shown();
    check(`sort ${val}: alphabetical inside every category, all 180 kept`, v.length === 17 && v.flatMap((g) => g.items).length === 180 && v.every((g) => g.items.every((x, i) => !i || dir * cmp(g.items[i - 1].name, x.name) <= 0)));
  }
  await p.selectOption("#catSort", ""); v = await shown();
  check("Catalog order restores the spreadsheet order", v.flatMap((g) => g.items.map((x) => x.id)).join() === rows.map((r) => r.id).join());

  for (const w of [320, 390, 820, 1440]) for (const size of ["0", "2"]) {
    await p.setViewportSize({ width: w, height: 900 }); await p.evaluate((s) => localStorage.setItem("sos_textsize", s), size); await p.reload(); await p.waitForSelector(".cat-item");
    const r = await p.evaluate(() => ({ over: document.documentElement.scrollWidth - innerWidth, clip: [...document.querySelectorAll(".cat-item *")].filter((e) => !e.closest("svg") && !e.classList.contains("sr-only") && e.scrollWidth > e.clientWidth + 1 && getComputedStyle(e).display !== "inline").length, small: [...document.querySelectorAll(".cat-buy, .cat-tools input, .cat-tools select")].filter((e) => e.getBoundingClientRect().height < 44).length }));
    check(`${w} px, text size ${size}: nothing cut off, controls at least 44 px`, r.over <= 0 && !r.clip && !r.small, JSON.stringify(r));
    if (AXE && (w === 390 || w === 1440)) { const a = await b.newContext({ bypassCSP: true, viewport: { width: w, height: 900 } }); const q = await a.newPage(); await q.addInitScript((s) => { localStorage.setItem("sos_textsize", s); if (s === "2") localStorage.setItem("sos_contrast", "1"); }, size); await q.goto(BASE + "index.html#supplies"); await q.waitForSelector(".cat-item"); await q.addScriptTag({ path: AXE }); const x = await q.evaluate(() => axe.run()); check(`${w} px, text size ${size}: no accessibility violations`, !x.violations.length, x.violations.map((y) => y.id + " " + y.nodes[0].target).join("; ")); await a.close(); }
  }
  await p.evaluate(() => navigator.serviceWorker.ready); await p.waitForTimeout(800); await ctx.setOffline(true); await p.reload(); await p.waitForSelector(".cat-item");
  await p.fill("#catSearch", "radio"); check("the page and its search work offline", (await shown()).flatMap((g) => g.items).length === 1); await ctx.setOffline(false);
  const guides = await p.evaluate(() => window.SOS_SECTIONS.filter((s) => s.catalog).map((s) => ({ id: s.id, title: s.title, cats: s.catalog })));
  const wrong = [];
  for (const g of guides) {
    await p.goto(BASE + "index.html#" + g.id); await p.click("a[data-supply-from]"); await p.waitForSelector(".cat-item");
    const got = await p.$$eval(".cat-group", (x) => x.map((y) => y.dataset.cat).sort().join());
    if (got !== [...g.cats].sort().join() || !p.url().endsWith("#supplies/" + g.id)) wrong.push(g.id);
  }
  check("every guide's Product Recommendations link opens that guide's categories", guides.length === 24 && !wrong.length, guides.length + " " + wrong.join());
  await p.fill("#catSearch", "thermometer"); await p.selectOption("#catSort", "az");
  check("search and sorting work on a guide's shorter list", (await shown()).flatMap((g) => g.items).every((i) => /thermometer/i.test(i.name)));
  await p.click("[data-supply-all]"); check("Show all supplies opens all 180", (await p.$$(".cat-item")).length === 180 && p.url().endsWith("#supplies"));
  await p.click("#searchBtn"); await p.fill("#searchInput", "hurricane oil lantern"); await p.click("#searchResults button[data-product-target]");
  check("site search opens the product it found", await p.evaluate(() => /Hurricane Oil Lantern/.test(document.activeElement.textContent) && document.activeElement.matches(".cat-item")));
  check("no page errors", !errors.length, errors.slice(0, 3).join(" | "));
  await b.close();
  for (const r of results) console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || r.detail === undefined ? "" : "  [" + r.detail + "]"));
  const failed = results.filter((r) => !r.ok).length; console.log(`${results.length - failed} passed, ${failed} failed`); process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
