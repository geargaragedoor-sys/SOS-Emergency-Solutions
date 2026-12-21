// Security regression tests in a real browser (Playwright + Chromium).
// Usage: serve the repository root, then  BASE=http://127.0.0.1:8077/ node tools/qa/security-test.cjs
// PLAYWRIGHT_MODULE / CHROMIUM_PATH as for the other suites. Run by tools/qa/run-all.mjs.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
let pass = 0, fail = 0;
const check = (name, ok, info) => { ok ? pass++ : fail++; console.log((ok ? "PASS " : "FAIL ") + name + (ok || !info ? "" : "  [" + info + "]")); };

// Values a person might type. If any of these ever leaves the page, the test fails.
const SENTINEL = "ZZSENTINEL7731";
const PAYLOADS = [
  `<img src=x onerror="window.__xss=1">${SENTINEL}`,
  `"><svg onload="window.__xss=1">`,
  `</textarea><script>window.__xss=1</script>`,
  `javascript:window.__xss=1`,
  `' onmouseover='window.__xss=1`,
];

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const cfgText = fs.readFileSync(path.join(ROOT, "js/config.js"), "utf8");
  async function open(opts = {}) {
    const ctx = await b.newContext(opts.ctx || {});
    if (opts.config) await ctx.route(/js\/config\.js$/, (r) => r.fulfill({ contentType: "application/javascript", body: cfgText + "\nObject.assign(window.SOS_CONFIG, " + JSON.stringify(opts.config) + ");\n" }));
    // The page under test runs at BASE; any other origin, including another local port, counts as outside.
    // Never contact real outside services from a test: answer them locally and record what was sent.
    const sent = [];
    await ctx.route((url) => !url.toString().startsWith(BASE) && !url.toString().startsWith("data:") && !/127\.0\.0\.1:9\//.test(url.toString()), (r) => {
      const req = r.request();
      sent.push({ url: req.url(), body: req.postData() || "", headers: JSON.stringify(req.headers()) });
      r.fulfill({ status: 204, body: "" });
    });
    const p = await ctx.newPage();
    const st = { errors: [], dialogs: 0, csp: [] };
    await p.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => (window.__csp = window.__csp || []).push(e.violatedDirective + " " + e.blockedURI)));
    if (opts.init) await p.addInitScript(opts.init);
    p.on("pageerror", (e) => st.errors.push(String(e)));
    p.on("dialog", (d) => { st.dialogs++; d.dismiss(); });
    return { ctx, p, st, sent };
  }

  // 1. Script injection through every input: contacts, inventory, medical form, search
  {
    const { ctx, p, st } = await open();
    await p.goto(BASE + "index.html#contacts"); await p.waitForSelector("#cname");
    for (const x of PAYLOADS) { await p.fill("#cname", x); await p.fill("#cphone", x); await p.fill("#cnote", x); await p.click("#addContact"); await p.waitForSelector("#cname"); }
    await p.goto(BASE + "index.html#inventory"); await p.waitForSelector("#inv-item");
    for (const x of PAYLOADS) { await p.fill("#inv-item", x); await p.click("#addInv"); await p.waitForSelector("#inv-item"); }
    await p.goto(BASE + "index.html#medical"); await p.waitForSelector("#meds");
    for (const id of ["medName", "meds", "allergies", "conditions", "devices", "doctors", "pharmacy", "insurance", "medContacts"]) await p.fill("#" + id, PAYLOADS.join(" "));
    await p.click("#saveMed");
    // Search is collapsed by default. Open it as a visitor would; never swallow a failed fill.
    await p.click("#searchBtn");
    await p.waitForSelector("#searchInput", { state: "visible" });
    const searchProblems = [];
    for (const x of PAYLOADS) {
      await p.fill("#searchInput", x, { timeout: 3000 });
      await p.waitForTimeout(80);
      const state = await p.evaluate(() => ({
        value: document.getElementById("searchInput").value,
        text: document.getElementById("searchResults").innerText,
        injected: !!document.querySelector("#searchResults script, #searchResults [onload], #searchResults [onerror], #searchResults [onmouseover], #searchResults a[href^='javascript:']"),
        xss: window.__xss || 0
      }));
      if (state.value !== x || !state.text || state.injected || state.xss || st.dialogs) searchProblems.push(state);
    }
    await p.fill("#searchInput", "water");
    const ordinaryHits = await p.locator("#searchResults button").count();
    check("visible search processes all injection inputs as data and returns ordinary results", searchProblems.length === 0 && ordinaryHits > 0, JSON.stringify({ problems: searchProblems.length, ordinaryHits }));
    await p.keyboard.press("Escape");
    for (const r of ["contacts", "inventory", "medical", "home"]) { await p.goto(BASE + "index.html#" + r); await p.waitForTimeout(150); await p.reload(); await p.waitForTimeout(250); }
    await p.goto(BASE + "index.html#contacts"); await p.waitForTimeout(200);
    await p.hover("#clist").catch(() => {});
    const r = await p.evaluate(() => ({ xss: window.__xss || 0, imgs: document.querySelectorAll("#app img[src='x'], #app svg[onload], #app [onerror], #app [onmouseover]").length, scripts: [...document.querySelectorAll("#app script")].length, jsLinks: [...document.querySelectorAll("a[href^='javascript:']")].length }));
    check("typed text never runs as code (contacts, inventory, medical form, search)", r.xss === 0 && r.imgs === 0 && r.scripts === 0 && r.jsLinks === 0 && st.dialogs === 0, JSON.stringify(r));
    const textShown = await p.textContent("#clist");
    check("typed text is shown as plain text, not dropped", textShown.includes(SENTINEL));
    await ctx.close();
  }

  // 2. The security policy blocks outside and inline scripts and eval
  {
    const { ctx, p, sent } = await open();
    await p.goto(BASE + "index.html#home"); await p.waitForTimeout(300);
    const r = await p.evaluate(async () => {
      const s = document.createElement("script"); s.src = "http://127.0.0.1:9/x.js"; document.head.appendChild(s);
      const i = document.createElement("script"); i.textContent = "window.__inline=1"; document.head.appendChild(i);
      const f = document.createElement("iframe"); f.src = "http://127.0.0.1:9/"; document.body.appendChild(f);
      let fetchBlocked = false; try { await fetch("http://127.0.0.1:9/collect"); } catch (e) { fetchBlocked = true; }
      await new Promise((res) => setTimeout(res, 300));
      return { inline: window.__inline || 0, fetchBlocked, csp: window.__csp || [] };
    });
    const reached = sent.filter((s) => /127\.0\.0\.1:9\//.test(s.url));
    check("security policy blocks outside scripts, inline scripts, frames and outside requests (eval is checked in the policy text by tools/security/static-checks.mjs)", r.inline === 0 && r.fetchBlocked && reached.length === 0 && ["script-src-elem http", "script-src-elem inline", "connect-src", "frame-src"].every((d) => r.csp.some((v) => v.startsWith(d))), JSON.stringify({ ...r, reached: reached.length }));
    await ctx.close();
  }

  // 3. Saved personal and medical text never leaves the device, even with affiliate links and analytics switched on
  {
    const init = (s) => {
      if (localStorage.getItem("__seeded")) return;
      localStorage.setItem("sos_med", JSON.stringify({ meds: "Warfarin " + s, allergies: "Penicillin " + s, insurance: "Member " + s }));
      localStorage.setItem("sos_c", JSON.stringify([{ id: 1, name: "Ann " + s, phone: "555-0100", note: s }]));
      localStorage.setItem("sos_inv", JSON.stringify([{ id: 2, name: "Item " + s }]));
      localStorage.setItem("__seeded", "1");
    };
    const config = { analytics: { provider: "cloudflare", cloudflareToken: "0123456789abcdef0123456789abcdef" }, affiliate: { enabled: true, amazonTag: "sostest-20", walmartTemplate: "https://goto.walmart.com/c/1/2/3?u={url}" } };
    const { ctx, p, sent } = await open({ config, init: "(" + init.toString() + ")(" + JSON.stringify(SENTINEL) + ")" });
    for (const r of ["home", "medical", "contacts", "inventory", "sos01", "sos10", "sos17", "students"]) { await p.goto(BASE + "index.html#" + r); await p.waitForTimeout(250); }
    const hrefs = await p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href));
    await p.goto(BASE + "index.html#sos01"); await p.waitForTimeout(250);
    const allHrefs = hrefs.concat(await p.evaluate(() => [...document.querySelectorAll("a[href]")].map((a) => a.href)));
    const leakReq = sent.filter((s) => (s.url + s.body + s.headers).includes(SENTINEL));
    const leakHref = allHrefs.filter((h) => h.includes(SENTINEL));
    const outside = [...new Set(sent.map((s) => new URL(s.url).hostname))];
    check("with analytics and affiliate switched on, no saved personal or medical text appears in any request or link", leakReq.length === 0 && leakHref.length === 0, JSON.stringify({ leakReq: leakReq.length, leakHref: leakHref.length }));
    check("with analytics on, the only outside host contacted is the analytics script host", outside.every((h) => h === "static.cloudflareinsights.com"), outside.join(", "));
    const cookies = await ctx.cookies();
    check("no cookies are set", cookies.length === 0, cookies.map((c) => c.name).join(","));
    await ctx.close();
  }

  // 4. Inside the Android or iOS app, analytics never loads even if switched on
  {
    const config = { analytics: { provider: "cloudflare", cloudflareToken: "0123456789abcdef0123456789abcdef" } };
    const { ctx, p, sent } = await open({ config, init: "window.Capacitor = { isNativePlatform: function () { return true; } };" });
    for (const r of ["home", "medical", "sos01"]) { await p.goto(BASE + "index.html#" + r); await p.waitForTimeout(250); }
    check("native app: analytics never loads, no outside requests", sent.length === 0, sent.map((s) => s.url).join(", "));
    await ctx.close();
  }

  // 5. Default settings: no outside requests at all, no cookies, storage only under known keys
  {
    const { ctx, p, sent } = await open();
    for (const r of ["home", "contacts", "medical", "inventory", "sos02", "why"]) { await p.goto(BASE + "index.html#" + r); await p.waitForTimeout(200); }
    await p.goto(BASE + "index.html#contacts"); await p.fill("#cname", "A"); await p.fill("#cphone", "1"); await p.click("#addContact");
    const keys = await p.evaluate(() => Object.keys(localStorage));
    const known = ["sos_own", "sos_check", "sos_c", "sos_inv", "sos_med", "sos_water", "sos_large", "sos_textsize", "sos_contrast"];
    check("default settings: no outside requests and no cookies", sent.length === 0 && (await ctx.cookies()).length === 0, sent.map((s) => s.url).slice(0, 3).join(", "));
    check("saved data uses only the documented storage keys", keys.every((k) => known.includes(k)), keys.join(","));
    await ctx.close();
  }

  // 6. The offline cache never stores personal data or outside responses
  {
    const { ctx, p } = await open();
    await p.goto(BASE + "index.html#contacts"); await p.evaluate(async () => { await navigator.serviceWorker.ready; });
    await p.fill("#cname", "Cache " + SENTINEL); await p.fill("#cphone", "1"); await p.click("#addContact"); await p.waitForTimeout(500);
    const r = await p.evaluate(async (s) => {
      const out = { urls: [], leak: false };
      for (const k of await caches.keys()) {
        const c = await caches.open(k);
        for (const req of await c.keys()) { out.urls.push(req.url); const t = await (await c.match(req)).clone().text().catch(() => ""); if (t.includes(s)) out.leak = true; }
      }
      return out;
    }, SENTINEL);
    const foreign = r.urls.filter((u) => !u.startsWith(BASE));
    check("offline cache holds only the site's own files and no personal data", !r.leak && foreign.length === 0 && r.urls.length > 0, JSON.stringify({ leak: r.leak, foreign, n: r.urls.length }));
    await ctx.close();
  }

  // 7. Medical form text is not offered to browser autofill or spellcheck services
  {
    const { ctx, p } = await open();
    await p.goto(BASE + "index.html#medical"); await p.waitForSelector("#meds");
    const r = await p.evaluate(() => [...document.querySelectorAll("#app textarea")].map((t) => t.getAttribute("autocomplete")));
    check("medical form fields have autocomplete off", r.length === 9 && r.every((a) => a === "off"), r.join(","));
    await ctx.close();
  }

  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
