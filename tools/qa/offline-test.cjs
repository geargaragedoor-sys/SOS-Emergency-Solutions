// Offline check on phones. See tools/qa/README.md.
// For every in-app section, the page shown with no connection must match the page shown online
// (same heading, same text). Short sections pass when they match; there is no length threshold.
// Standalone guide pages are cached on first view (by design), so each is visited once online first.
// Every offline load is a full page load with the browser's HTTP cache cleared.
// OFFLINE_SELFTEST=1 wipes the offline storage before going offline: every check except
// "no page errors" must then fail, which shows the test can detect a broken offline mode.
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const LIVE = "https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/";
const results = [];
function check(name, ok, detail) { results.push({ name, ok: !!ok, detail: detail || "" }); }

// The app reloads itself once when a new service worker takes over; retry a navigation it interrupts.
async function go(p, url, fresh) {
  if (fresh) await p.goto("about:blank"); // a hash change alone would not reload the page
  for (let i = 0; ; i++) {
    try { const r = await p.goto(url, { waitUntil: "load", timeout: 20000 }); await p.waitForTimeout(300); await p.waitForLoadState("load"); return r; }
    catch (e) { if (i >= 2 || !/interrupted|ERR_ABORTED/.test(e.message)) throw e; await p.waitForTimeout(800); }
  }
}
const snap = (p) => p.evaluate(() => {
  const app = document.querySelector("#app");
  const h = app && app.querySelector("h1, h2");
  return { heading: h ? h.textContent.trim() : "", text: app ? app.innerText.trim() : "" };
});

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const sitemap = await (await fetch(BASE + "sitemap.xml")).text();
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].replace(LIVE, BASE));

  for (const [name, dev] of [["Pixel 7", devices["Pixel 7"]], ["iPhone 13", devices["iPhone 13"]]]) {
    const ctx = await b.newContext(dev); const p = await ctx.newPage(); const errs = [];
    p.on("pageerror", (e) => errs.push(e.message));
    await go(p, BASE + "index.html");
    await p.evaluate(() => navigator.serviceWorker.ready);
    await p.waitForTimeout(1500); await go(p, BASE + "index.html");
    await p.waitForFunction(() => !!navigator.serviceWorker.controller);
    const ids = await p.evaluate(() => (window.SOS_SECTIONS || []).map((s) => s.id).filter((id) => id !== "home"));

    // Online: record each section, and visit each standalone page once.
    const online = {};
    for (const id of ids) { await go(p, BASE + "index.html#" + id); online[id] = await snap(p); }
    const titles = {};
    for (const u of pages) { await go(p, u); titles[u] = await p.title(); }

    // Clear the browser's HTTP cache so only the site's own offline storage can answer.
    const cdp = await ctx.newCDPSession(p); await cdp.send("Network.clearBrowserCache");
    if (process.env.OFFLINE_SELFTEST) await p.evaluate(async () => { for (const k of await caches.keys()) await caches.delete(k); });
    await ctx.setOffline(true);
    const bad = [];
    for (const id of ids) {
      try {
        await go(p, BASE + "index.html#" + id, true); const off = await snap(p); const on = online[id];
        if (!on.heading || !on.text || off.heading !== on.heading || off.text !== on.text) bad.push(id);
      } catch (e) { bad.push(id + " (" + e.message.split("\n")[0] + ")"); }
    }
    check(`${name}: all ${ids.length} in-app sections show the same heading and text offline as online`, ids.length > 25 && bad.length === 0, bad.join(", "));

    const badPages = [];
    for (const u of pages) {
      try { const r = await go(p, u, true); if (!r || !r.ok() || (await p.title()) !== titles[u]) badPages.push(u.slice(BASE.length) || "/"); }
      catch (e) { badPages.push((u.slice(BASE.length) || "/") + " (" + e.message.split("\n")[0] + ")"); }
    }
    check(`${name}: all ${pages.length} standalone pages load offline after one online visit`, pages.length > 25 && badPages.length === 0, badPages.join(", "));

    let kept = null;
    try {
      await go(p, BASE + "index.html#contacts", true);
      await p.evaluate(() => localStorage.setItem("sos-offline-probe", "kept"));
      await go(p, BASE + "index.html#contacts", true);
      kept = await p.evaluate(() => { const v = localStorage.getItem("sos-offline-probe"); localStorage.removeItem("sos-offline-probe"); return v; });
    } catch (e) { kept = e.message.split("\n")[0]; }
    check(`${name}: data saved offline survives an offline reload`, kept === "kept", String(kept));
    check(`${name}: no page errors`, errs.length === 0, errs.slice(0, 3).join(" | "));
    await ctx.close();
  }
  await b.close();
  let fail = 0;
  for (const r of results) { if (!r.ok) fail++; console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
