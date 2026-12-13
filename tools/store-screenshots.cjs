// App store screenshots at the exact sizes the stores accept. Serve the site first (see tools/qa/README.md):
//   BASE=http://127.0.0.1:8077/ node tools/store-screenshots.cjs
// Sample entries use clearly fictional TEST data.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const path = require("path");
const fs = require("fs");
const R = path.resolve(__dirname, "..");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const SETS = [
  ["android-phone", { width: 360, height: 640, deviceScaleFactor: 3, isMobile: true, hasTouch: true }],   // 1080 x 1920
  ["iphone-6.9in", { width: 440, height: 956, deviceScaleFactor: 3, isMobile: true, hasTouch: true }],   // 1320 x 2868
  ["iphone-6.5in", { width: 414, height: 896, deviceScaleFactor: 3, isMobile: true, hasTouch: true }],   // 1242 x 2688
  ["ipad-13in", { width: 1032, height: 1376, deviceScaleFactor: 2, isMobile: true, hasTouch: true }]     // 2064 x 2752
];
const SHOTS = [
  ["1-home", "home", null],
  ["2-first-response-bin", "firstbin", async (p) => { await p.check('[data-check="fr-1"]', { timeout: 3000 }).catch(() => {}); await p.check('[data-check="fr-2"]', { timeout: 3000 }).catch(() => {}); }],
  ["3-water-calculator", "sos02", async (p) => { await p.fill("#wPeople", "2"); await p.fill("#wDays", "7"); await p.dispatchEvent("#wDays", "input"); await p.evaluate(() => document.getElementById("waterCalc").scrollIntoView({ block: "center" })); }],
  ["4-dorm", "students", null],
  ["5-emergency-contacts", "contacts", async (p) => { await p.fill("#cname", "TEST Sample Neighbor"); await p.fill("#cphone", "555-0100"); await p.fill("#cnote", "Has a spare key"); await p.click("#addContact"); }],
  ["6-budget-kits", "sos15", null]
];
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  for (const [set, vp] of SETS) {
    const dir = path.join(R, "store/screenshots", set);
    fs.mkdirSync(dir, { recursive: true });
    const ctx = await b.newContext({ viewport: { width: vp.width, height: vp.height }, deviceScaleFactor: vp.deviceScaleFactor, isMobile: vp.isMobile, hasTouch: vp.hasTouch });
    const p = await ctx.newPage();
    for (const [name, route, act] of SHOTS) {
      await p.goto(BASE + "index.html#" + route, { waitUntil: "load" });
      await p.evaluate(async () => { await document.fonts.ready; await Promise.all([...document.images].filter((i) => i.loading !== "lazy" && i.getClientRects().length).map((i) => Promise.race([i.decode().catch(() => 0), new Promise((r) => setTimeout(r, 3000))]))); });
      if (act) { await act(p); await p.waitForTimeout(300); }
      await p.screenshot({ path: path.join(dir, name + ".png") });
    }
    await ctx.close();
  }
  await b.close();
  console.log("store screenshots written");
})();
