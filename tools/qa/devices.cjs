const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const out = (process.env.QA_WORK || require("path").join(require("os").tmpdir(), "sos-qa")) + "/devices";
const base = process.argv[2] || (process.env.BASE || "http://127.0.0.1:8077/") + "index.html";
require("fs").mkdirSync(out, { recursive: true });
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const list = [["desktop-1366", { viewport: { width: 1366, height: 900 }, deviceScaleFactor: 2 }], ["android-pixel7", devices["Pixel 7"]], ["iphone-13", devices["iPhone 13"]], ["ipad", devices["iPad (gen 7)"]], ["ipad-landscape", devices["iPad (gen 7) landscape"]]];
  let bad = 0;
  for (const [name, opts] of list) {
    const ctx = await b.newContext(opts); const p = await ctx.newPage(); const errs = [], miss = [];
    p.on("pageerror", e => errs.push(String(e))); p.on("console", m => { if (m.type() === "error") errs.push(m.text()); });
    p.on("response", r => { if (r.status() >= 400) miss.push(r.status() + " " + r.url()); });
    await p.goto(base + "#home", { waitUntil: "networkidle", timeout: 90000 });
    const r = await p.evaluate(async () => {
      const img = document.querySelector(".hero2 .hero-photo"); try { await img.decode(); } catch (e) {}
      const cards = [...document.querySelectorAll(".res-card img")]; await Promise.all(cards.map(i => i.decode().catch(() => 0)));
      const vis = e => { const s = getComputedStyle(e), q = e.getBoundingClientRect(); return s.display !== "none" && s.visibility !== "hidden" && q.width > 0 && q.height > 0; };
      let minFont = 99, minEl = "";
      const w = document.createTreeWalker(document.querySelector("main"), NodeFilter.SHOW_TEXT);
      while (w.nextNode()) { const t = w.currentNode; if (!t.textContent.trim() || !vis(t.parentElement)) continue; const f = parseFloat(getComputedStyle(t.parentElement).fontSize); if (f < minFont) { minFont = f; minEl = t.textContent.trim().slice(0, 30); } }
      const small = [...document.querySelectorAll("header a, header button, nav a, nav button, .hero2 a, .res-card, .menu-toggle")].filter(vis).filter(e => { const q = e.getBoundingClientRect(); return q.height < 40 || q.width < 40; }).map(e => (e.id || e.className || e.tagName) + " " + Math.round(e.getBoundingClientRect().width) + "x" + Math.round(e.getBoundingClientRect().height));
      const h = document.querySelector(".hero2 h2"), hs = getComputedStyle(h);
      return { heroLoaded: img.complete && img.naturalWidth > 0, heroSrc: img.currentSrc.split("/").pop(), cardsLoaded: cards.filter(i => i.complete && i.naturalWidth > 0).length + "/" + cards.length, font: document.fonts.check("700 16px 'Fira Sans'"), h2px: hs.fontSize, minFont, minEl, overflow: document.documentElement.scrollWidth - innerWidth, smallTargets: small };
    });
    // navigation: open Dorm card, and on phones use the menu
    let navOk;
    if (innerWidthOf(opts) <= 900) { await p.click("#menuBtn"); await p.waitForTimeout(200); const open = await p.evaluate(() => getComputedStyle(document.getElementById("navbar")).display !== "none"); await p.click("#menuBtn"); navOk = open; } else { navOk = await p.isVisible("#nav li:nth-child(2) .top"); }
    await p.screenshot({ path: `${out}/${name}.png` });
    await p.click(".res-card:has(img[src*='dorm'])"); await p.waitForTimeout(400);
    const dorm = await p.evaluate(() => (document.querySelector("#panel h1,#panel h2") || {}).textContent);
    const ok = r.heroLoaded && r.cardsLoaded === "6/6" && r.overflow === 0 && navOk && /Dorm/.test(dorm) && !errs.length && !miss.length;
    if (!ok) bad++;
    console.log(name, ok ? "OK" : "PROBLEM", JSON.stringify({ ...r, navOk, dorm, errs, miss }));
    await ctx.close();
  }
  console.log(bad ? bad + " device(s) with problems" : "all devices OK"); process.exitCode = bad ? 1 : 0;
  await b.close();
})();
function innerWidthOf(o) { return (o.viewport || {}).width; }
