// Launch-readiness checks: security policy, generated pages, sitemap, and that affiliate links,
// analytics and institution settings do nothing until switched on in js/config.js.
// Usage: serve the repository root (e.g. `python3 -m http.server 8077`), then
//   BASE=http://127.0.0.1:8077/ node tools/qa/launch-test.cjs
// PLAYWRIGHT_MODULE may point at a Playwright install; CHROMIUM_PATH at a browser binary.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const ROOT = path.resolve(__dirname, "../..");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
let pass = 0, fail = 0;
const check = (name, ok, info) => { ok ? pass++ : fail++; console.log((ok ? "PASS " : "FAIL ") + name + (ok || !info ? "" : "  [" + info + "]")); };

(async () => {
  // 1. Generated files match js/config.js and the guide content
  let buildOk = true;
  try { execFileSync(process.execPath, [path.join(ROOT, "tools/build.mjs"), "--check"], { stdio: "pipe" }); } catch (e) { buildOk = false; }
  check("generated pages, sitemap and security policy are up to date (node tools/build.mjs --check)", buildOk);

  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  async function open(opts, routeConfig) {
    const ctx = await b.newContext(opts || {});
    if (routeConfig) await ctx.route(/js\/config\.js$/, (r) => r.fulfill({ contentType: "application/javascript", body: routeConfig }));
    const p = await ctx.newPage();
    const st = { errors: [], csp: [], foreign: [], missing: [] };
    await p.addInitScript(() => document.addEventListener("securitypolicyviolation", (e) => (window.__csp = window.__csp || []).push(e.violatedDirective + " " + e.blockedURI)));
    p.on("pageerror", (e) => st.errors.push(String(e)));
    p.on("console", (m) => { if (m.type() === "error") st.errors.push(m.text()); });
    p.on("request", (r) => { if (!r.url().startsWith(BASE) && !r.url().startsWith("data:")) st.foreign.push(r.url()); });
    p.on("response", (r) => { if (r.status() >= 400) st.missing.push(r.status() + " " + r.url()); });
    return { ctx, p, st };
  }
  const cfgText = fs.readFileSync(path.join(ROOT, "js/config.js"), "utf8");
  const withCfg = (patch) => cfgText + "\nObject.assign(window.SOS_CONFIG, " + JSON.stringify(patch) + ");\n";

  // 2. Default settings: no outside requests, no affiliate codes, no security-policy violations
  {
    const { ctx, p, st } = await open();
    for (const r of ["home", "sos01", "sos02", "students", "sos04", "contacts", "medical", "why", "sos12"]) { await p.goto(BASE + "index.html#" + r); await p.waitForTimeout(250); }
    await p.goto(BASE + "index.html#sos01"); await p.waitForSelector(".product-card", { state: "attached" });
    const links = await p.$$eval(".product-card .links a", (as) => as.map((a) => [a.href, a.rel]));
    check("default: shopping links carry no affiliate code", links.length > 0 && links.every(([h, r]) => !/[?&]tag=/.test(h) && !/sponsored/.test(r)), links.length + " links");
    check("default: no affiliate disclosure shown", (await p.$$(".aff-note")).length === 0);
    check("default: no requests to any other website (no analytics, fonts or trackers)", st.foreign.length === 0, st.foreign.slice(0, 3).join(" "));
    check("app: no security-policy violations", !(await p.evaluate(() => (window.__csp || []).length)), JSON.stringify(await p.evaluate(() => window.__csp)));
    check("app: no browser errors or missing files", !st.errors.length && !st.missing.length, st.errors.concat(st.missing).slice(0, 3).join(" "));
    check("footer links to all guides and privacy", (await p.$$('footer.site a[href="guides/"], footer.site a[href="privacy.html"]')).length === 2);
    const why = await p.goto(BASE + "index.html#why").then(() => p.waitForTimeout(300)).then(() => p.textContent("#app"));
    check("no unpublished editorial notes on pages", !/before publication|not yet cleared|Source check needed/i.test(why + (await p.goto(BASE + "index.html#sos12").then(() => p.waitForTimeout(300)).then(() => p.textContent("#app")))));
    await ctx.close();
  }

  // 3. Affiliate switched on (test codes only): codes added, rel=sponsored, disclosure shown, held products still have no links
  {
    const { ctx, p } = await open({}, withCfg({ affiliate: { enabled: true, amazonTag: "test-20", walmartTemplate: "https://goto.walmart.com/c/1/2/3?u={url}", disclosure: "TEST DISCLOSURE" } }));
    await p.goto(BASE + "index.html#sos01"); await p.waitForSelector(".product-card", { state: "attached" });
    const links = await p.$$eval(".product-card .links a", (as) => as.map((a) => [a.href, a.rel, a.textContent]));
    const amz = links.filter((l) => /amazon\.com/.test(l[0])), wm = links.filter((l) => /walmart/.test(l[0]));
    check("affiliate on: Amazon links get the tag and rel=sponsored", amz.length > 0 && amz.every((l) => /[?&]tag=test-20/.test(l[0]) && /sponsored/.test(l[1])));
    check("affiliate on: Walmart links use the template", wm.length > 0 && wm.every((l) => l[0].startsWith("https://goto.walmart.com/c/1/2/3?u=https%3A%2F%2Fwww.walmart.com")));
    check("affiliate on: disclosure shown next to links", (await p.$$eval(".aff-note", (n) => n.filter((x) => x.textContent.includes("TEST DISCLOSURE")).length)) > 0);
    // Dec 17 review: held fuel products appear on Lighting (fuel lamps) and Vehicle (road flares).
    const held = [];
    for (const r of ["sos01", "sos12"]) {
      await p.goto(BASE + "index.html#" + r); await p.waitForSelector(".product-card", { state: "attached" });
      held.push(...await p.$$eval('.product-card[data-hold="true"]', (cs) => cs.map((c) => c.querySelectorAll(".links a, a[href*='amazon'], a[href*='walmart']").length)));
    }
    check("affiliate on: products held for safety review still have no links", held.length > 0 && held.every((n) => n === 0), held.length + " held");
    await p.goto(BASE + "index.html#sos02"); await p.waitForTimeout(300);
    const gov = await p.$$eval('a[href*=".gov"]', (as) => as.map((a) => a.href));
    check("affiliate on: government links unchanged", gov.length > 0 && gov.every((h) => !/tag=|goto\.walmart/.test(h)));
    await ctx.close();
  }

  // 4. Analytics: never for Do Not Track / Global Privacy Control; loads only with a valid token
  {
    const cfg = withCfg({ analytics: { provider: "cloudflare", cloudflareToken: "0123456789abcdef0123456789abcdef" } });
    let { ctx, p } = await open({ extraHTTPHeaders: { DNT: "1" } }, cfg);
    await p.addInitScript(() => Object.defineProperty(navigator, "doNotTrack", { get: () => "1" }));
    await p.goto(BASE + "index.html#home"); await p.waitForTimeout(500);
    check("analytics on: visitors with Do Not Track are not counted", (await p.$$('script[src*="cloudflareinsights"]')).length === 0);
    await ctx.close();
    ({ ctx, p } = await open({}, cfg));
    await p.addInitScript(() => Object.defineProperty(navigator, "globalPrivacyControl", { get: () => true }));
    await p.goto(BASE + "index.html#home"); await p.waitForTimeout(500);
    check("analytics on: visitors with Global Privacy Control are not counted", (await p.$$('script[src*="cloudflareinsights"]')).length === 0);
    await ctx.close();
    ({ ctx, p } = await open({}, cfg));
    await ctx.route(/cloudflareinsights/, (r) => r.fulfill({ body: "" }));
    await p.goto(BASE + "index.html#home"); await p.waitForTimeout(500);
    check("analytics on: beacon added for other visitors (cookieless)", (await p.$$('script[src="https://static.cloudflareinsights.com/beacon.min.js"]')).length === 1);
    check("analytics: no cookies set", (await ctx.cookies()).length === 0);
    await ctx.close();
  }

  // 5. Institution line
  {
    const { ctx, p } = await open({}, withCfg({ institution: { name: "Test University Housing", contact: "Call your RA" } }));
    await p.goto(BASE + "index.html#home"); await p.waitForTimeout(400);
    check("institution: 'Provided by' line in footer; guide unchanged", (await p.textContent("footer.site")).includes("Provided by Test University Housing") && (await p.$$(".hh-card")).length === 5);
    await ctx.close();
  }

  // 6. Crawlable guide pages, privacy page, sitemap
  {
    const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
    const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    const site = urls[0];
    check("sitemap lists the home page, guide index, every guide and privacy", urls.length >= 28 && urls.every((u) => u.startsWith(site)), urls.length + " URLs");
    const { ctx, p, st } = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    let bad = [], ldBad = [];
    for (const u of urls) {
      const local = BASE + u.slice(site.length);
      const res = await p.goto(local);
      const info = await p.evaluate(() => ({ h1: (document.querySelector("h1") || {}).textContent || document.title, scripts: [...document.scripts].filter((s) => s.type !== "application/ld+json").length, ld: [...document.querySelectorAll('script[type="application/ld+json"]')].map((s) => { try { const g = JSON.parse(s.textContent)["@graph"] || []; const art = g.find((x) => x["@type"] === "Article"); return { ok: g.length > 0, headline: art ? art.headline : null, url: (g[0] || {}).url || (g[0] || {})["@id"] }; } catch (e) { return { ok: false }; } }), ow: document.documentElement.scrollWidth - innerWidth, canon: (document.querySelector('link[rel=canonical]') || {}).href, csp: (window.__csp || []).length }));
      if (u !== site) { const l = info.ld[0]; const h = info.h1.trim().replace(/\s*·\s*/g, ": "); if (!l || !l.ok || (u.includes("/guides/") && !u.endsWith("/guides/") && l.headline !== h)) ldBad.push(u + " " + JSON.stringify({ ld: info.ld, h1: h })); }
      if (!res.ok() || !info.h1 || info.ow > 0 || info.csp || info.canon !== u || (u !== site && info.scripts)) bad.push(u + " " + JSON.stringify(info));
    }
    check("every sitemap page loads with a heading, its own canonical address, no scripts, no sideways scroll on a phone", bad.length === 0, bad.slice(0, 2).join(" | "));
    check("every guide, index and privacy page has valid structured data; each guide's Article headline matches its heading", ldBad.length === 0, ldBad.slice(0, 3).join(" | "));
    check("guide and privacy pages: no errors or missing files", !st.errors.length && !st.missing.length, st.errors.concat(st.missing).slice(0, 3).join(" "));
    const helpHtml = fs.readFileSync(path.join(ROOT, "guides/help.html"), "utf8");
    const helpMissing = ["tel:911", "tel:211", "tel:988", "sms:988", "tel:18002221222", "tel:18006771116", "sms:18006771116"].filter((h) => !helpHtml.includes(`href="${h}"`));
    check("static Emergency Help page lists every quick number with a call link (and text links for 988 and Eldercare)", helpMissing.length === 0, helpMissing.join(" "));
    check("Poison Help tells people to call 911 instead for collapse, seizure, trouble breathing or someone who can't be awakened (poison.org wording)", /has a seizure, has trouble breathing, or can’t be awakened/.test(helpHtml));
    await p.goto(BASE + "guides/students.html");
    await p.click("a.btn-red"); await p.waitForTimeout(800);
    check("guide page button opens the same guide in the interactive app", /Students and Dorm Rooms/.test(await p.textContent("#app")));
    await p.goto(BASE + "privacy.html");
    const priv = await p.textContent("main");
    check("privacy page states no collection and no tracking", /does not collect your personal information/.test(priv) && /do not use analytics/.test(priv));
    const smallTargets = await p.$$eval(".static-head nav a", (as) => as.filter((a) => a.getBoundingClientRect().height < 40).length);
    check("guide pages: header links at least 40px tall", smallTargets === 0);
    await ctx.close();
  }

  // 7. Medical form can be erased from the device, only after confirmation
  {
    const { ctx, p, st } = await open();
    await p.goto(BASE + "index.html#medical"); await p.waitForSelector("#meds");
    await p.fill("#meds", "TEST medication 5 mg"); await p.click("#saveMed");
    const saved = await p.evaluate(() => (JSON.parse(localStorage.getItem("sos_med") || "{}").meds || ""));
    p.once("dialog", (d) => d.dismiss()); await p.click("#clearMed");
    const keptOnCancel = await p.evaluate(() => (JSON.parse(localStorage.getItem("sos_med") || "{}").meds || ""));
    p.once("dialog", (d) => d.accept()); await p.click("#clearMed");
    const after = await p.evaluate(() => localStorage.getItem("sos_med"));
    const field = await p.inputValue("#meds");
    await p.reload(); await p.waitForSelector("#meds");
    const afterReload = await p.inputValue("#meds");
    check("medical form: cancel keeps it, confirm erases it from the device", saved === "TEST medication 5 mg" && keptOnCancel === saved && after === "{}" && field === "" && afterReload === "" && !st.errors.length, JSON.stringify({ saved, keptOnCancel, after, field, afterReload, e: st.errors }));
    await ctx.close();
  }
  check("robots.txt points to the sitemap", /Sitemap: .*sitemap\.xml/.test(fs.readFileSync(path.join(ROOT, "robots.txt"), "utf8")));
  check("_config.yml keeps internal folders off the website", ["docs", "tools", "app", "store"].every((d) => new RegExp("- " + d + "\\b").test(fs.readFileSync(path.join(ROOT, "_config.yml"), "utf8"))));

  await b.close();
  console.log(`\n${pass} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("CRASH", e); process.exit(2); });
