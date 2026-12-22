// Every page, not a sample: the 36 in-app sections and every standalone page in the sitemap.
//   BASE=http://127.0.0.1:8077/ AXE_PATH=.../axe.min.js node tools/qa/coverage-test.cjs
// Privacy: no request leaves the site and no cookie is set, on any page, with default settings.
// Accessibility: axe WCAG 2.2 A/AA on every standalone page (the in-app sections are covered by
// axe-modes-test), no duplicate ids, every image has a text alternative (or is marked decorative).
// Reliability: every internal link and every offline-cache file answers 200.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const path = require("path");
const ROOT = path.resolve(__dirname, "../..");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const AXE = (function () {
  try { return fs.readFileSync(process.env.AXE_PATH || require.resolve("axe-core/axe.min.js", { paths: [process.cwd(), __dirname] }), "utf8"); } catch (e) { return null; }
})();
const results = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
  const outside = []; const errors = [];
  ctx.on("page", (p) => {
    p.on("pageerror", (e) => errors.push(String(e)));
    p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  });
  ctx.on("request", (r) => { const u = r.url(); if (!u.startsWith(BASE) && !/^(data|blob|about):/.test(u)) outside.push(u); });
  const p = await ctx.newPage();

  const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
  const SITE = (sitemap.match(/<loc>([^<]+)<\/loc>/) || [])[1];
  const pages = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].slice(SITE.length)).filter((x) => x && x !== "index.html");
  const links = new Set(); const dupIds = []; const noAlt = []; const axeBad = [];

  const audit = async (label) => {
    const r = await p.evaluate(() => {
      const ids = {}; document.querySelectorAll("[id]").forEach((e) => { ids[e.id] = (ids[e.id] || 0) + 1; });
      return {
        dup: Object.keys(ids).filter((k) => ids[k] > 1),
        noAlt: [...document.querySelectorAll("img")].filter((i) => !i.hasAttribute("alt") && i.getAttribute("role") !== "presentation" && i.getAttribute("aria-hidden") !== "true").map((i) => i.getAttribute("src")),
        links: [...document.querySelectorAll("a[href]")].map((a) => a.href).filter((h) => h.startsWith(location.origin)).map((h) => h.split("#")[0]),
      };
    });
    r.dup.forEach((d) => dupIds.push(label + ": #" + d)); r.noAlt.forEach((s) => noAlt.push(label + ": " + s)); r.links.forEach((l) => links.add(l));
  };

  // Standalone pages: privacy, accessibility, structure, links
  for (const pg of pages) {
    await p.goto(BASE + pg, { waitUntil: "load" });
    await audit(pg);
    if (AXE) {
      if (!(await p.evaluate(() => !!window.axe))) await p.evaluate(AXE);
      const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] })).violations.map((x) => `${x.id}(${x.nodes.length})`));
      if (v.length) axeBad.push(pg + ": " + v.join(", "));
    }
  }
  // In-app sections
  await p.goto(BASE + "index.html#home"); await p.waitForTimeout(300);
  const ids = await p.evaluate(() => (window.SOS_SECTIONS || []).map((s) => s.id));
  for (const id of ids) {
    await p.goto(BASE + "index.html#" + id); await p.waitForTimeout(120);
    await p.evaluate(() => document.querySelectorAll("#app details").forEach((d) => (d.open = true)));
    await audit("#" + id);
  }

  check(`privacy: no request leaves the site on any of ${pages.length} standalone pages and ${ids.length} sections`, pages.length >= 30 && ids.length >= 30 && outside.length === 0, [...new Set(outside)].slice(0, 4).join(" | "));
  check("privacy: no cookies set anywhere", (await ctx.cookies()).length === 0, (await ctx.cookies()).map((c) => c.name).join(","));
  if (AXE) check(`accessibility: no WCAG 2.2 A/AA issues on any of ${pages.length} standalone pages (axe)`, axeBad.length === 0, axeBad.slice(0, 4).join(" | "));
  else check("accessibility: axe not available (set AXE_PATH)", false);
  check("structure: no duplicate ids on any page or section", dupIds.length === 0, dupIds.slice(0, 6).join(", "));
  check("accessibility: every image has a text alternative or is marked decorative", noAlt.length === 0, noAlt.slice(0, 4).join(", "));

  // Internal links and offline-cache files
  const sw = fs.readFileSync(path.join(ROOT, "sw.js"), "utf8");
  const cached = [...sw.matchAll(/"\.\/([^"]*)"/g)].map((m) => BASE + m[1]);
  const broken = [];
  for (const u of new Set([...links, ...cached])) {
    const res = await p.request.get(u).catch(() => null);
    if (!res || res.status() !== 200) broken.push(u.replace(BASE, "") + " " + (res ? res.status() : "error"));
  }
  check(`reliability: every internal link (${links.size}) and offline-cache file (${cached.length}) answers 200`, broken.length === 0, broken.slice(0, 6).join(", "));
  check("no page errors or console errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await b.close();

  let fail = 0;
  for (const r of results) { if (!r.ok) fail++; console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error("CRASH", e); process.exit(1); });
