const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
(async () => { const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {}); let bad = 0;
 for (const r of ["contacts", "students", "medical", "sos02"]) { const ctx = await b.newContext({ viewport: { width: 390, height: 844 } }); const p = await ctx.newPage();
  const c = await ctx.newCDPSession(p); await c.send("Emulation.setCPUThrottlingRate", { rate: 6 });
  await p.addInitScript(() => { window.__seen = 0; new MutationObserver(() => {}).observe(document, { childList: true, subtree: true }); const t = () => { const h = document.querySelector(".hero2.prerender"); if (h && getComputedStyle(h).display !== "none" && h.getBoundingClientRect().height) window.__seen++; if (performance.now() < 4000) requestAnimationFrame(t); }; requestAnimationFrame(t); });
  await p.goto((process.env.BASE || "http://127.0.0.1:8077/") + "index.html#" + r); await p.waitForTimeout(4500); const s = await p.evaluate(() => window.__seen); if (s) bad++; console.log(r, "hero frames visible:", s); await ctx.close(); }
 console.log(bad ? "FLASH" : "no hero flash on other pages"); process.exitCode = bad ? 1 : 0; await b.close(); })();
