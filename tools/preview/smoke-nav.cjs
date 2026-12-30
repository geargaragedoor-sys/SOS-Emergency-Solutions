// End-to-end check of the review test site over HTTPS, phone emulation.
// Usage: node tools/preview/smoke-nav.cjs <https url>
const { chromium, devices } = require("playwright");
const URL = process.argv[2].replace(/\/$/, "") + "/";
const results = []; const check = (n, ok, d) => results.push([n, !!ok, d || ""]);
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ ...devices["Pixel 7"] }); const p = await ctx.newPage();
  await p.goto(URL + "index.html"); await p.waitForTimeout(800);
  check("page is secure (HTTPS)", await p.evaluate(() => window.isSecureContext));
  check("test banner and noindex present", (await p.textContent("body")).includes("Use fictional information only") && !!(await p.$('meta[name="robots"][content*="noindex"]')));
  check("offline worker registers", await p.evaluate(async () => !!(await Promise.race([navigator.serviceWorker.ready, new Promise((r) => setTimeout(() => r(null), 15000))]))));
  await p.click('#nav [data-s="prepared"]'); await p.waitForTimeout(300);
  check("Be Prepared shows six household cards with photos", await p.evaluate(() => [...document.querySelectorAll(".hh-card img")].filter((i) => i.complete && i.naturalWidth > 0).length) === 6);
  await p.click('#app a[href="#homeowners"]'); await p.waitForTimeout(300);
  check("Homeowners opens with its tips shown directly", (await p.textContent("#app")).includes("Household essentials") && (await p.$$("#app .topic")).length > 0);
  await p.goto(URL + "index.html#seniors"); await p.waitForTimeout(300);
  check("guides show topics and no store links", (await p.$$("#app .topic")).length > 0 && (await p.$$("#app a[href*='amazon.com']")).length === 0);
  check("compact tap-to-call lines for 911 and 211", !!(await p.$('#app .call-lines a[href="tel:911"]')) && !!(await p.$('#app .call-lines a[href="tel:211"]')) && (await p.$$("#app .dial")).length === 0);
  await p.click("#app .cl-link a"); await p.waitForTimeout(400);
  check("checklist line opens that topic on the Master Preparedness Checklist", await p.evaluate(() => location.hash === "#checklist" && document.getElementById("cl-seniors").open));
  check("711 at the top of the master checklist", !!(await p.$('#app .card .call-lines a[href="tel:711"]')));
  await p.check('[data-check="m-seniors-1"]'); await p.reload(); await p.waitForTimeout(500);
  check("a tick survives a refresh", await p.isChecked('[data-check="m-seniors-1"]'));
  check("master checklist has 156 items and household filters", (await p.$$("#app .cl-all [data-check]")).length === 156 && (await p.$$("#app [data-clf]")).length > 10);
  await p.goto(URL + "index.html#products"); await p.waitForSelector(".cat-item");
  check("180 products, 17 categories, 168 store links", (await p.$$(".cat-item")).length === 180 && (await p.$$(".cat-group")).length === 17 && (await p.$$(".cat-buy")).length === 168);
  await p.selectOption("#catFilter", "pets"); check("category filter works", (await p.textContent("#catCount")) === "2 products");
  for (const path of ["docs/PROJECT-STATE.md", "tools/build.mjs", ".git/config"]) {
    const r = await p.request.get(URL + path); check("internal file hidden: " + path, r.status() === 404, String(r.status()));
  }
  await b.close();
  for (const [n, ok, d] of results) console.log((ok ? "PASS " : "FAIL ") + n + (ok ? "" : "  [" + d + "]"));
  console.log(`${results.filter((r) => r[1]).length} passed, ${results.filter((r) => !r[1]).length} failed`);
  process.exit(results.every((r) => r[1]) ? 0 : 1);
})().catch((e) => { console.error(e); process.exit(1); });
