// Rollback rehearsal: a visitor saves data on the new release, the site is rolled
// back to the previous live version, then rolled forward again. Same address throughout.
// Needs UPGRADE_SWAP_DIR (same setup as the upgrade test, see README) and a server on
// 127.0.0.1:8078 serving that directory. Set OLD_CACHE to the old version's cache name.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const path = require("path");
const SWAP = process.env.UPGRADE_SWAP_DIR;
const REPO = path.resolve(__dirname, "../..");
const URL = process.env.OLD_BASE || "http://127.0.0.1:8078/site/";
const OLD_CACHE = process.env.OLD_CACHE || "sos-content-v3";
const NEW_CACHE = (fs.readFileSync(REPO + "/sw.js", "utf8").match(/CACHE\s*=\s*"([^"]+)"/) || [])[1];
const results = []; const errors = []; const bad = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });
const point = (target) => { fs.unlinkSync(SWAP + "/site"); fs.symlinkSync(target, SWAP + "/site"); };
// A deploy gives every file a new date (GitHub Pages does this). A local test server
// answers "not modified" for older files, which would hide a rollback, so stamp them now.
function deploy(target) {
  const now = new Date();
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules" || e.name === "app") continue;
    const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else if (e.isFile()) fs.utimesSync(f, now, now);
  } };
  walk(target); point(target);
}

if (!SWAP) { console.log("SKIP rollback rehearsal (set UPGRADE_SWAP_DIR, see README)"); process.exit(0); }

async function waitCache(p, want, drop) {
  for (let i = 0; i < 40; i++) {
    // Browsers check for a new service worker on later visits; ask for that check now.
    await p.evaluate(async () => { const r = await navigator.serviceWorker.getRegistration(); if (r) await r.update().catch(() => {}); });
    await p.waitForTimeout(300);
    await p.reload();
    const k = await p.evaluate(() => caches.keys());
    if (k.includes(want) && !k.includes(drop)) return k;
    await p.waitForTimeout(500);
  }
  return p.evaluate(() => caches.keys());
}
const snapshot = (p) => p.evaluate(() => {
  const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o;
});

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 } });
  ctx.on("page", p => { p.on("pageerror", e => errors.push(String(e))); p.on("console", m => { if (m.type() === "error") errors.push(m.text()); }); p.on("response", r => { if (r.status() >= 400) bad.push(r.status() + " " + r.url()); }); });
  const p = await ctx.newPage();
  try {
    // 1. New release is live; a visitor saves data.
    point(REPO);
    // The new release keeps every checklist on the Master Preparedness Checklist; the previous version shows fr-3 on First Response Bin.
    await p.goto(URL + "#checklist"); await p.evaluate(async () => { await navigator.serviceWorker.ready; }); await p.reload();
    // The December 17 redesign removed the "already own" UI but existing visitors can still have this key.
    const legacyOwned = JSON.stringify({ "LP-01": true });
    await p.evaluate(value => localStorage.setItem("sos_own", value), legacyOwned);
    // fr-3 is part of the merged spare-batteries item; ticking it also stores fr-3, which the previous version reads.
    // v36 has no checklist on screen but keeps earlier ticks, so store one the way earlier versions did.
    await p.evaluate(() => localStorage.setItem("sos_check", JSON.stringify({ "m-core-home-5": true, "fr-3": true }))); await p.reload();
    await p.goto(URL + "#contacts"); await p.fill("#cname", "TEST Rollback Contact"); await p.fill("#cphone", "555-0199"); await p.click("#addContact");
    await p.goto(URL + "#medical"); await p.fill("#medName", "TEST Rollback Person"); await p.fill("#allergies", "TEST penicillin"); await p.click("#saveMed");
    await p.goto(URL + "#inventory"); await p.fill("#inv-item", "TEST rollback item"); await p.click("#addInv");
    const before = await snapshot(p);
    const required = ["sos_own", "sos_check", "sos_c", "sos_med", "sos_inv"];
    check("new release active and data saved", (await p.evaluate(() => caches.keys())).includes(NEW_CACHE) && required.every(k => typeof before[k] === "string" && before[k].length > 0) && before.sos_own === legacyOwned, Object.keys(before).join(","));

    // 2. Roll back to the previous live version.
    deploy(SWAP + "/old");
    const kOld = await waitCache(p, OLD_CACHE, NEW_CACHE);
    check("rollback: visitors return to the previous version (old offline cache, new one removed)", kOld.includes(OLD_CACHE) && !kOld.includes(NEW_CACHE), kOld.join(","));
    await p.goto(URL + "#checklist");
    const ticks = await p.$eval('[data-check="m-core-home-5"]', (e) => e.checked);
    await p.goto(URL + "#contacts"); const cont = (await p.textContent("#app")).includes("TEST Rollback Contact");
    await p.goto(URL + "#medical"); const med = (await p.inputValue("#medName")) === "TEST Rollback Person" && (await p.inputValue("#allergies")) === "TEST penicillin";
    await p.goto(URL + "#inventory"); const inv = (await p.textContent("#app")).includes("TEST rollback item");
    const owned = (await p.evaluate(() => localStorage.getItem("sos_own"))) === legacyOwned;
    check("rollback: ticks, legacy owned items, contacts, medical form and inventory all readable in the previous version", ticks && owned && cont && med && inv, JSON.stringify({ ticks, owned, cont, med, inv }));
    const afterBack = await snapshot(p);
    check("rollback: stored data unchanged by the previous version", JSON.stringify(afterBack) === JSON.stringify(before));

    // 3. Roll forward again.
    deploy(REPO);
    const kNew = await waitCache(p, NEW_CACHE, OLD_CACHE);
    check("roll forward: visitors return to the new release", kNew.includes(NEW_CACHE) && !kNew.includes(OLD_CACHE), kNew.join(","));
    await p.goto(URL + "#medical");
    const med2 = (await p.inputValue("#medName")) === "TEST Rollback Person";
    const afterFwd = await snapshot(p);
    check("roll forward: all data still present and unchanged", med2 && JSON.stringify(afterFwd) === JSON.stringify(before));
  } finally {
    point(SWAP + "/old");
    await b.close();
  }
  const e = [...new Set(errors)].filter(x => !/net::ERR/.test(x));
  check("no browser errors", e.length === 0, e.slice(0, 5).join(" | "));
  const m = [...new Set(bad)];
  check("no missing files (404s)", m.length === 0, m.slice(0, 5).join(" | "));
  for (const r of results) console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.detail && !r.ok ? "  [" + r.detail + "]" : ""));
  console.log(`\n${results.filter(r => r.ok).length} passed, ${results.filter(r => !r.ok).length} failed`);
  process.exit(results.some(r => !r.ok) ? 1 : 0);
})().catch(e => { console.error("CRASH", e); try { point(SWAP + "/old"); } catch (_) {} process.exit(1); });
