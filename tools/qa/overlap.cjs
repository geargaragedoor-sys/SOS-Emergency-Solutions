const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  let bad = 0;
  for (const w of [320, 340, 360, 375, 390, 393, 412, 430, 480, 560, 600, 640, 701, 720, 768, 820, 900, 1024, 1100, 1101, 1180, 1280, 1366, 1920]) {
    for (const lvl of [0, 1, 2]) {
      const ctx = await b.newContext({ viewport: { width: w, height: 800 }, isMobile: w < 900, hasTouch: w < 900 });
      const p = await ctx.newPage(); await p.goto(BASE + "#home"); await p.evaluate(l => localStorage.setItem("sos_textsize", String(l)), lvl); await p.reload(); await p.waitForTimeout(150);
      const r = await p.evaluate(() => {
        const vis = [...document.querySelectorAll("header.site .topbar *")].filter(e => { const r = e.getBoundingClientRect(); return r.width && r.height && !e.children.length || e.matches("img,button,a,svg"); }).filter(e => !e.closest("svg") || e.matches("svg"));
        const logo = document.querySelector(".brand-logo").getBoundingClientRect();
        const tools = [...document.querySelectorAll(".top-tools > *, #menuBtn")].map(e => e.getBoundingClientRect()).filter(r => r.width);
        const hit = tools.filter(t => t.left < logo.right - 0.5 && t.right > logo.left && t.top < logo.bottom && t.bottom > logo.top);
        const out = tools.filter(t => t.right > innerWidth + 0.5 || t.left < -0.5);
        return { logo: Math.round(logo.width), hit: hit.length, out: out.length, ow: document.documentElement.scrollWidth - innerWidth };
      });
      if (r.hit || r.out || r.ow > 0) { bad++; console.log("FAIL", w, "text", lvl, JSON.stringify(r)); }
      await ctx.close();
    }
  }
  console.log(bad ? bad + " header layouts overlap" : "header: no overlap at 24 widths x 3 text sizes"); process.exitCode = bad ? 1 : 0;
  await b.close();
})();
