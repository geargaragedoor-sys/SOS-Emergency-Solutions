// Accessibility (axe, WCAG 2.0/2.1/2.2 A and AA) on every in-app section, in each display mode a visitor can
// choose: standard, largest text, high contrast, and both together, at phone size. Folded lists are opened first
// so their contents are checked too. See tools/qa/README.md.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const AXE = fs.readFileSync(process.env.AXE_PATH || require.resolve("axe-core/axe.min.js", { paths: [process.cwd(), __dirname] }), "utf8");
const MODES = [["standard", {}], ["largest text", { sos_textsize: "2", sos_large: "true" }], ["high contrast", { sos_contrast: "true" }], ["largest text + high contrast", { sos_textsize: "2", sos_large: "true", sos_contrast: "true" }]];
const results = [];
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  for (const [mode, store] of MODES) {
    const c = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" }); const p = await c.newPage();
    await p.goto(BASE + "index.html#home"); await p.evaluate((s) => { for (const k in s) localStorage.setItem(k, s[k]); }, store); await p.reload(); // the app reads display settings when it starts
    const ids = ["home", ...(await p.evaluate(() => window.SOS_SECTIONS.map((s) => s.id).filter((i) => i !== "home")))];
    const bad = []; let applied = true;
    for (const id of ids) {
      await p.goto(BASE + "index.html#" + id); await p.waitForTimeout(200);
      if (store.sos_contrast && !(await p.evaluate(() => document.documentElement.classList.contains("contrast")))) applied = false;
      if (store.sos_textsize && !(await p.evaluate(() => document.documentElement.classList.contains("largest")))) applied = false;
      await p.evaluate(() => document.querySelectorAll("details").forEach((d) => (d.open = true)));
      // The app re-checks scrollable tables on the next frame after a list opens; let that happen before scanning.
      await p.evaluate(() => new Promise((r) => setTimeout(() => requestAnimationFrame(() => requestAnimationFrame(r)), 0)));
      await p.waitForTimeout(50);
      if (!(await p.evaluate(() => !!window.axe))) await p.evaluate(AXE);
      const v = await p.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"] })).violations.map((x) => `${x.id}(${x.impact}, ${x.nodes.length})`));
      if (v.length) bad.push(id + ": " + v.join(", "));
    }
    results.push({ name: `${mode}: no WCAG A/AA issues on all ${ids.length} sections`, ok: applied && ids.length > 30 && bad.length === 0, detail: (applied ? "" : "mode not applied; ") + bad.slice(0, 4).join(" | ") });
    await c.close();
  }
  await b.close();
  let fail = 0;
  for (const r of results) { if (!r.ok) fail++; console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
