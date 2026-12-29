// Master Preparedness Checklist: saved-tick carry-over, filters, progress, and products beside their topics.
//   BASE=http://127.0.0.1:8077/ node tools/qa/checklist-test.cjs
// Uses fictional data only.
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const results = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, serviceWorkers: "block" });
  const p = await ctx.newPage();
  const errors = []; p.on("pageerror", (e) => errors.push(String(e)));
  const open = async (hash, saved) => {
    await p.goto(BASE + "index.html");
    await p.evaluate((s) => { localStorage.clear(); if (s) for (const k in s) localStorage.setItem(k, JSON.stringify(s[k])); }, saved || null);
    await p.goto(BASE + "index.html#" + hash); await p.reload(); await p.waitForTimeout(400);
  };
  const ticked = (id) => p.$eval(`[data-check="${id}"]`, (e) => e.checked);
  const master = await (async () => { await p.goto(BASE + "index.html"); return p.evaluate(() => window.SOS_MASTER_CHECKLIST); })();
  const item = (id) => { for (const g of master) for (const l of g.lists) for (const s of l.subs) for (const i of s.items) if (i.id === id) return i; };
  const water = item("m-core-home-9");

  // 1. Carry-over: the same requirement carries over; a partial item never completes a merged one.
  await open("checklist", { sos_check: { "s02-1": true } });
  check("a legacy tick for the same requirement carries over (s02-1 -> water item)", water.from.includes("s02-1") && await ticked("m-core-home-9"));
  await open("checklist", { sos_check: { "s02-5": true, "fr-8": true } });
  check("legacy ticks that were only part of it do not mark it done (s02-5, fr-8)", water.partial.includes("s02-5") && !(await ticked("m-core-home-9")));
  check("…and those partial ticks stay saved exactly as they were", await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("sos_check")); return c["s02-5"] === true && c["fr-8"] === true; }));
  await open("checklist", { sos_check: { "ff-4": true } });
  const done = await p.$$eval(".cl-all input:checked", (els) => els.map((e) => e.dataset.check));
  check("one compound legacy item (ff-4: food and water) marks no merged item", done.length === 0, done.join(","));
  await open("checklist", { sos_check: { "s01-1": true, "s01-5": true } });
  const done2 = await p.$$eval(".cl-all input:checked", (els) => els.map((e) => e.dataset.check));
  check("each legacy tick marks at most one merged item", done2.length === 1 && done2[0] === "m-core-home-2", done2.join(","));
  // Unticking a carried-over item sticks after a refresh, and the same-requirement originals follow.
  await p.uncheck('[data-check="m-core-home-2"]'); await p.reload(); await p.waitForTimeout(300);
  check("unticking a carried-over item sticks after a refresh", !(await ticked("m-core-home-2")) && await p.evaluate(() => JSON.parse(localStorage.getItem("sos_check"))["s01-5"] === false));
  check("…and leaves the partial original as saved (s01-1)", await p.evaluate(() => JSON.parse(localStorage.getItem("sos_check"))["s01-1"] === true));

  // 2. Filters: household and needs.
  await open("checklist");
  const total = await p.$$eval(".cl-all [data-check]", (els) => els.length);
  check("no filter: every list shows and progress counts every item", (await p.textContent('[data-cl-count="all"]')).trim() === `0 of ${total} done` && (await p.$$(".cl-sec:not([hidden])")).length === (await p.$$(".cl-sec")).length);
  await p.click('[data-clf="babies"]'); await p.waitForTimeout(150);
  const shown = await p.$$eval(".cl-sec:not([hidden])", (els) => els.map((e) => e.id));
  const n = await p.$$eval(".cl-sec:not([hidden]) [data-check]", (els) => els.length);
  check("Babies & Littles filter: household essentials plus the babies list only", shown.join(",") === "cl-core-home,cl-core-go,cl-babies", shown.join(","));
  check("…progress counts only the items that apply", (await p.textContent('[data-cl-count="all"]')).trim() === `0 of ${n} done` && n < total);
  check("needs filters start collapsed (fewer buttons on screen)", !(await p.$eval(".cl-needs", (d) => d.open)));
  await p.click(".cl-needs > summary");
  await p.click('[data-clf="sos02"]'); await p.waitForTimeout(150);
  check("adding a need (Water) adds its list", (await p.$$eval(".cl-sec:not([hidden])", (els) => els.map((e) => e.id))).includes("cl-sos02"));
  check("filter buttons report their state to screen readers", (await p.getAttribute('[data-clf="babies"]', "aria-pressed")) === "true");
  await p.evaluate(() => { document.getElementById("cl-babies").open = true; });
  await p.locator("#cl-babies [data-check]").first().check();
  const after = (await p.textContent('[data-cl-count="all"]')).trim();
  check("ticking an applicable item updates the filtered progress", /^1 of \d+ done$/.test(after), after);
  await p.reload(); await p.waitForTimeout(300);
  check("the filter choice is remembered on this device", (await p.$$eval(".cl-sec:not([hidden])", (els) => els.map((e) => e.id))).join(",") === "cl-core-home,cl-core-go,cl-babies,cl-sos02");
  await p.click("[data-clf-all]"); await p.waitForTimeout(150);
  check("Show all lists clears the filter", (await p.$$(".cl-sec[hidden]")).length === 0);

  // 3. Information first: one optional link to the separate catalog; trusted sources and warnings stay.
  await open("babies");
  check("Babies & Littles: no inline shopping, one catalog link", (await p.$$("#app .product-card")).length === 0 && (await p.$$("#app a[data-supply-from]")).length === 1);
  check("Trusted Resources for Parents is one collapsed section", (await p.$$("#app details.trusted")).length === 1 && !(await p.$eval("#app details.trusted", (d) => d.open)) && (await p.textContent("#app details.trusted summary")).includes("Trusted Resources for Parents"));
  check("safety warnings stay visible above the topics", (await p.$$eval("#app .warning", (w) => w.filter((x) => x.offsetParent !== null).length)) >= 2);
  await p.click("#app a[data-supply-from]");
  check("Babies & Littles: all eight supplies available separately", (await p.$$("#app .catalog [data-product]")).length === 8);
  const longIntro = await p.evaluate(() => window.SOS_SECTIONS.filter((s) => ((s.lede || "").replace(/^Simple Prepping\. Own Pace\. Safer Home\.\s*/, "").match(/[.!?](\s|$)/g) || []).length > 2).map((s) => s.id));
  check("page introductions are two sentences at most", longIntro.length === 0, longIntro.join(", "));
  const longCallouts = await p.evaluate(() => window.SOS_SECTIONS.flatMap((s) => (s.blocks || []).filter((x) => (x.type === "warn" || x.type === "tip") && (x.text.match(/[.!?](\s|$)/g) || []).length > 2).map(() => s.id)));
  check("callouts are two sentences at most", longCallouts.length === 0, longCallouts.join(", "));
  const repeated = await p.evaluate(() => window.SOS_SECTIONS.filter((s) => { const tips = (s.blocks || []).filter((x) => x.type === "list" || x.type === "fold").flatMap((x) => (x.items || []).map((i) => (typeof i === "string" ? i : i.text))); return new Set(tips).size !== tips.length; }).map((s) => s.id));
  check("no tip is repeated on the same page", repeated.length === 0, repeated.join(", "));
  const notes = await p.evaluate(() => { const used = new Set(window.SOS_SECTIONS.filter((s) => !s.hidden).flatMap((s) => (s.blocks || []).flatMap((x) => x.productIds || []))); return window.SOS_PRODUCTS.filter((x) => used.has(x.id) && /\b(split from|one record|the pack|pack lists|content pack)\b/i.test(x.why)).map((x) => x.id); });
  check("no internal editing notes in the product descriptions people see", notes.length === 0, notes.join(", "));
  await open("supplies");
  await p.$$eval("#app details", (d) => d.forEach((x) => { x.open = true; }));
  const pics = await p.$$eval("#app .prow-photo", async (im) => { for (const i of im) { i.loading = "eager"; await i.decode().catch(() => {}); } return im.map((i) => i.naturalWidth); });
  check("catalog product pictures load", pics.length > 0 && pics.every((w) => w === 160 || w === 320), pics.join());
  const cached = await p.evaluate(async () => { const sw = await (await fetch("sw.js")).text(); return window.SOS_PRODUCTS.filter((x) => x.photo && !sw.includes("./assets/products/" + x.photo)).map((x) => x.photo); });
  check("every product picture is saved for offline use", cached.length === 0, cached.join(", "));
  await open("sos01");
  const pilot = await p.evaluate(() => {
    const root = document.querySelector("#app .pilot");
    const visible = root.innerText.replace(/\s+/g, " ");
    return { generators: visible.includes("Keep fuel-burning"), candles: visible.includes("Use battery lights rather than candles."), packs: visible.includes("Stop using packs that are unusually hot"), closed: !root.querySelector(".pilot-more").open };
  });
  check("Lighting & Power: candle, generator and battery-pack warnings remain visible, detail closed", pilot.closed && pilot.generators && pilot.candles && pilot.packs, JSON.stringify(pilot));
  const guides = await p.evaluate(() => window.SOS_SECTIONS.filter((s) => !s.hidden && !s.kind && !["sos01", "why"].includes(s.id)).map((s) => ({ id: s.id, warns: s.blocks.filter((b) => b.type === "warn").map((b) => b.text) })));
  const badGuides = [];
  for (const g of guides) {
    await open(g.id);
    const why = await p.evaluate((warns) => {
      const root = document.querySelector("#app .pilot.guide"); if (!root) return "old layout";
      const t = root.innerText.replace(/\s+/g, " ");
      if (warns.some((w) => !t.includes(w))) return "warning not visible";
      if (root.querySelector("details[open]")) return "detail open on arrival";
      if (root.querySelector(".product-card")) return "inline product card";
      if ([...root.querySelectorAll(".topic")].some((x) => x.children.length < 2 && x.querySelector(".topic-title"))) return "empty heading";
      return "";
    }, g.warns);
    if (why) badGuides.push(g.id + ": " + why);
  }
  check("guide warnings remain visible and detail closed", guides.length > 20 && !badGuides.length, badGuides.join("; "));
  check("no page errors", errors.length === 0, errors.join(" | "));

  await b.close();
  for (const r of results) console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]"));
  const failed = results.filter((r) => !r.ok).length;
  console.log(`${results.length - failed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
