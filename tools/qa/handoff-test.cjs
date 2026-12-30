// December 17 review checks (SOS_Claude_Handoff_Welcome_Homepage.md). Automated Chromium checks, not physical devices.
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const results = []; const errors = [];
function check(name, ok, detail) { results.push({ name, ok: !!ok, detail: detail || "" }); }
async function openAll(p) { await p.evaluate(() => document.querySelectorAll("#app details").forEach((d) => { d.open = true; })); }

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  ctx.on("page", (p) => { p.on("pageerror", (e) => errors.push(String(e))); p.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); }); });
  const p = await ctx.newPage();
  await p.addInitScript(() => { window.print = () => { window.__printed = (window.__printed || 0) + 1; }; });

  // Homepage: welcome copy, How It Works, Start My Emergency Plan, five cards in one row on desktop.
  await p.goto(BASE + "#home"); await p.waitForTimeout(300);
  const home = await p.textContent("#app");
  check("homepage: How It Works section", /How It Works/i.test(home));
  check("homepage: Start My Emergency Plan opens First Response Bin", (await p.getAttribute(".hero2 .cta-row a", "href")) === "#firstbin");
  const tiles = await p.$$eval(".hh-card", (cs) => cs.map((c) => [c.textContent.trim(), Math.round(c.getBoundingClientRect().top)]));
  check("homepage: six household cards in one row at 1440 px", tiles.length === 6 && new Set(tiles.map((t) => t[1])).size === 1, JSON.stringify(tiles));
  check("homepage tile still says Babies & Kids", tiles.some((t) => t[0].includes("Babies & Kids")));
  check("homepage photos load", await p.evaluate(() => [...document.querySelectorAll(".hh-card img")].every((i) => i.complete && i.naturalWidth > 0)));

  // Babies & Littles naming.
  await p.goto(BASE + "#babies"); await p.waitForTimeout(300);
  check("guide title says Babies & Littles", (await p.textContent("#app h2")).includes("Babies & Littles"));
  check("menu entry says Babies & Littles", await p.evaluate(() => [...document.querySelectorAll("#menuList button[data-s='babies']")].some((x) => x.textContent.includes("Babies & Littles"))));
  check("checklist line says Babies & Littles", (await p.textContent("#app .cl-link")).includes("Babies & Littles"));
  await p.goto(BASE + "#checklist"); await p.waitForTimeout(200);
  check("master checklist topic says Babies & Littles", (await p.textContent("#cl-babies > summary")).includes("Babies & Littles"));

  // 2-1-1 and local contact options on four guides.
  for (const id of ["sos05", "babies", "seniors", "athomecare"]) {
    await p.goto(BASE + "#" + id); await p.waitForTimeout(200);
    const tel = await p.$$eval('#app a[href="tel:211"]', (as) => as.filter((a) => a.offsetParent !== null).length);
    const local = await p.$$eval('#app a[href*="211.org"]', (as) => as.length);
    check(id + ": visible tap-to-call 2-1-1 and local contact options", tel > 0 && local > 0, "tel " + tel + ", local " + local);
  }

  // Phone and text links are plain numbers (no tracking parameters), on every page.
  {
    const badTel = [];
    const ids = await p.evaluate(() => window.SOS_SECTIONS.filter((s) => !s.hidden).map((s) => s.id));
    for (const id of ids) {
      await p.goto(BASE + "#" + id); await p.waitForTimeout(80); await openAll(p);
      badTel.push(...(await p.$$eval("#app a[href^='tel:'], #app a[href^='sms:']", (as) => as.map((a) => a.getAttribute("href")))).filter((h) => !/^(tel|sms):\+?\d+$/.test(h)).map((h) => id + " " + h));
    }
    await p.goto(BASE + "#help"); await p.waitForTimeout(150);
    const crisis = await p.$$eval("#app a", (as) => as.map((a) => a.getAttribute("href")));
    check("every tel: and sms: link is a plain number; 988 call and text links present", badTel.length === 0 && crisis.includes("tel:988") && crisis.includes("sms:988"), badTel.slice(0, 3).join(" | "));
    const need = ["tel:211", "tel:988", "sms:988", "tel:18002221222", "tel:18006771116", "sms:18006771116"];
    const missing = need.filter((h) => !crisis.includes(h));
    for (const w of [320, 390, 768]) {
      await p.setViewportSize({ width: w, height: 800 }); await p.goto(BASE + "#help"); await p.waitForTimeout(200);
      const wrapped = await p.$$eval("#app .call-lines strong", (ss) => ss.filter((x) => x.getBoundingClientRect().height > parseFloat(getComputedStyle(x).lineHeight) * 1.5 || x.getBoundingClientRect().right > x.closest("a").getBoundingClientRect().right + 1).map((x) => x.textContent));
      if (wrapped.length) missing.push(w + "px wraps " + wrapped.join(","));
    }
    await p.setViewportSize({ width: 1440, height: 900 });
    check("Emergency Help has tap-to-call links for 2-1-1, 988 (call and text), Poison Help and Eldercare Locator; no number splits across lines at 320, 390 or 768 px", missing.length === 0, missing.join(" "));
  }

  // Specialty Preparedness Kits hidden for v1.
  await p.goto(BASE + "#home"); await p.waitForTimeout(200);
  const inNav = await p.$$eval("#nav [data-s='sos16'], #menuList [data-s='sos16'], a[href='#sos16']", (e) => e.length);
  check("Specialty Kits absent from navigation", inNav === 0);
  for (const id of ["resources", "guides", "checklist"]) {
    await p.goto(BASE + "#" + id); await p.waitForTimeout(200); await openAll(p);
    const t = await p.textContent("#app");
    const links = await p.$$eval("#app a[href='#sos16'], #app [data-s='sos16']", (e) => e.length);
    check("Specialty Kits absent from " + id, links === 0 && !/Specialty Preparedness Kits/i.test(t));
  }
  await p.goto(BASE + "#home"); await p.click("#searchBtn"); await p.fill("#searchInput", "specialty"); await p.waitForTimeout(300);
  const hits = await p.$$eval("#searchResults [data-s='sos16'], #searchResults a[href='#sos16']", (e) => e.length).catch(() => 0);
  const sres = await p.textContent("#searchResults").catch(() => "");
  check("Specialty Kits absent from search", hits === 0 && !/Specialty Preparedness Kits/i.test(sres || ""));
  await p.keyboard.press("Escape");
  for (const h of ["sos16", "specialty-kits"]) {
    await p.goto(BASE + "#home"); await p.goto(BASE + "#" + h); await p.waitForTimeout(300);
    check("#" + h + " returns to Home", (await p.evaluate(() => location.hash)) === "#home" && (await p.isVisible(".hero2")));
  }
  check("sos16 content kept in the repository with the hidden flag", require("fs").readFileSync(require("path").join(__dirname, "../../js/sections.js"), "utf8").match(/id: "sos16",[\s\S]{0,400}hidden: true/) !== null);

  // Back and Top, browser back and forward, direct guide links.
  await p.goto(BASE + "#home"); await p.waitForTimeout(200);
  check("Back and Top hidden on Home", await p.isHidden(".page-navigation"));
  await p.click('#app a[href="#apartments"] >> nth=0').catch(async () => { await p.evaluate(() => { location.hash = "apartments"; }); });
  await p.waitForTimeout(250);
  check("Back and Top shown on an interior page", await p.isVisible("#pageBack") && await p.isVisible("#pageTop"));
  await p.evaluate(() => window.scrollTo(0, 2000)); await p.click("#pageTop"); await p.waitForTimeout(200);
  check("Top returns to the top of the page", (await p.evaluate(() => window.scrollY)) < 5);
  await p.click("#pageBack"); await p.waitForTimeout(300);
  check("Back follows in-app history to Home", (await p.evaluate(() => location.hash)) === "#home");
  await p.goForward(); await p.waitForTimeout(300);
  check("browser forward reopens the guide", (await p.evaluate(() => location.hash)) === "#apartments" && (await p.textContent("#app h2")).length > 0);
  await p.goBack(); await p.waitForTimeout(300);
  check("browser back returns Home", (await p.evaluate(() => location.hash)) === "#home");
  const d = await ctx.newPage();
  await d.goto(BASE + "#extreme-heat"); await d.waitForTimeout(300);
  check("direct link opens Extreme Heat & Summer Outages", /Extreme Heat/i.test(await d.textContent("#app h2")));
  await d.click("#pageBack"); await d.waitForTimeout(300);
  check("Back from a directly opened guide goes Home", (await d.evaluate(() => location.hash)) === "#home" || (await d.isVisible(".hero2")));
  await d.close();

  // Saved checkmarks on the Master Preparedness Checklist (final navigation revision: one list for every page).
  await p.goto(BASE + "#checklist"); await p.waitForTimeout(200); await openAll(p);
  const ff = "m-core-home-1"; // the five free steps' first step, merged into the household essentials
  if (!(await p.isChecked(`[data-check="${ff}"]`))) await p.check(`[data-check="${ff}"]`);
  await p.reload(); await p.goto(BASE + "#checklist"); await p.waitForTimeout(200); await openAll(p);
  check("household essentials checkmark saved on the master checklist after a refresh", await p.isChecked(`[data-check="${ff}"]`).catch(() => false));
  const rc = await p.$eval("#cl-skills [data-check]", (e) => e.dataset.check).catch(() => null);
  if (rc) { await p.check(`[data-check="${rc}"]`); await p.reload(); await p.waitForTimeout(200); await openAll(p); }
  check("Practice skills checkmark saved after a refresh", rc && await p.isChecked(`[data-check="${rc}"]`));
  // Duplicates are merged: Warmth s05-6 and Living Independently 55+ s09-10 are one alarm item, shown once.
  await p.check('[data-check="m-core-home-2"]'); await p.reload(); await p.waitForTimeout(200); await openAll(p);
  const dup = await p.evaluate(() => JSON.parse(localStorage.getItem("sos_check") || "{}"));
  check("a duplicated item appears once and its tick is stored under both original ids, after a refresh", (await p.$$('[data-check="m-core-home-2"]')).length === 1 && await p.isChecked('[data-check="m-core-home-2"]') && !!dup["s05-6"] && !!dup["s09-10"]);
  await p.uncheck('[data-check="m-core-home-2"]'); await p.waitForTimeout(100);
  check("…and unticks under both", await p.evaluate(() => { const c = JSON.parse(localStorage.getItem("sos_check") || "{}"); return !c["s05-6"] && !c["s09-10"]; }));
  await p.goto(BASE + "#skills"); await p.waitForTimeout(200);
  check("Practical Skills page shows its checklist line with the saved tick", /[1-9]\d* of \d+ done/.test(await p.textContent("#app .cl-link")));

  // "Print this list" on the master checklist prints only that topic.
  for (const id of ["babies", "seniors", "students", "athomecare", "apartments", "sos05", "sos17", "sos03", "core-home", "core-go"]) {
    await p.goto(BASE + "#checklist"); await p.waitForTimeout(200); await openAll(p);
    const btn = await p.$(`#cl-${id} .print-btn[data-print="checklist"]`);
    let ok = false, detail = "no print button for this topic";
    if (btn) {
      await p.evaluate(() => { window.__printed = 0; });
      await p.emulateMedia({ media: "print" });
      const r = await p.evaluate((id) => {
        const target = document.getElementById("cl-" + id);
        target.classList.add("print-now"); document.documentElement.classList.add("print-only");
        const shown = (el) => getComputedStyle(el).display !== "none";
        const visible = target.getBoundingClientRect().height > 0 && shown(target);
        const others = [...document.querySelectorAll("#panel > *, .cl-all > *")].filter((el) => el !== target && !el.contains(target) && shown(el));
        document.documentElement.classList.remove("print-only"); target.classList.remove("print-now");
        return { visible, others: others.length, items: target.querySelectorAll(".checklist-item").length };
      }, id);
      await p.emulateMedia({ media: "screen" });
      await btn.click(); ok = r.visible && r.others === 0 && r.items > 0 && (await p.evaluate(() => window.__printed)) === 1; detail = JSON.stringify(r);
    }
    check(id + ": \"Print this list\" prints just that checklist", ok, detail);
  }

  // Amazon and official guidance links.
  const linkBad = []; let amazon = 0, official = 0;
  for (const id of ["sos01", "sos02", "sos03", "sos05", "babies", "apartments", "extreme-heat", "help"]) {
    await p.goto(BASE + "#" + id); await p.waitForTimeout(150); await openAll(p);
    const hrefs = await p.$$eval("#app a[href^='http']", (as) => as.map((a) => [a.href, a.target, a.rel]));
    for (const [h, t, r] of hrefs) {
      if (!h.startsWith("https://")) linkBad.push(h);
      if (t !== "_blank" || !/noopener/.test(r)) linkBad.push("target/rel " + h);
      if (/amazon\.com/.test(h)) amazon++;
      if (/\.gov\/|healthychildren\.org|211\.org|redcross\.org/.test(h)) official++;
    }
  }
  check("no store links on the guides; official links are HTTPS and open safely in a new tab", linkBad.length === 0 && amazon === 0 && official > 0, linkBad.slice(0, 3).join(" | ") + " amazon " + amazon + " official " + official);

  // The pantry guide must expose the same verified federal outage guidance online and in print/static form.
  {
    const foodSafety = "https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage";
    const cdc = "https://www.cdc.gov/food-safety/foods/keep-food-safe-after-emergency.html";
    const old = "https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/keeping-food-safe-during";
    for (const [label, url, selector] of [["app", BASE + "#pantry", "#app a"], ["standalone", BASE + "guides/pantry.html", "main a"]]) {
      await p.goto(url);
      if (label === "app") { await p.waitForSelector("#app h2"); await openAll(p); }
      const links = await p.$$eval(selector, (as) => as.map(a => ({ href: a.href, target: a.target, rel: a.rel, text: a.textContent })));
      const safe = (href, name) => links.some(a => a.href === href && a.text.includes(name) && ((a.target === "_blank" && /noopener/.test(a.rel)) || (label === "standalone" && ["", "_self"].includes(a.target))));
      check("Emergency Pantry (" + label + "): verified FoodSafety.gov and CDC guidance, correctly labelled and safely linked", safe(foodSafety, "FoodSafety.gov") && safe(cdc, "CDC") && !links.some(a => a.href === old), JSON.stringify(links.filter(a => [foodSafety, cdc, old].includes(a.href))));
    }
  }

  // WCAG 1.4.12 text spacing at 320 px: household card labels and arrows stay inside their cards.
  {
    const sctx = await b.newContext({ viewport: { width: 320, height: 700 } }); const sp = await sctx.newPage();
    await sp.goto(BASE + "#home"); await sp.waitForTimeout(400);
    await sp.addStyleTag({ content: "*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}" }); await sp.waitForTimeout(200);
    const clipped = await sp.$$eval(".hh-card", (cs) => cs.filter((c) => c.scrollWidth > c.clientWidth + 1).map((c) => c.innerText.replace(/\s+/g, " ")));
    check("text spacing (WCAG 1.4.12) at 320 px: no household card clips its label or arrow", clipped.length === 0, clipped.join(" | "));
    await sctx.close();
  }

  // WCAG 1.4.10 reflow at 320 px: no text or fill-in line is cut off at the right edge in any section.
  // (html/body hide sideways overflow, so page scroll width alone cannot see clipped content.)
  {
    const rctx = await b.newContext({ viewport: { width: 320, height: 700 } }); const rp = await rctx.newPage();
    await rp.goto(BASE + "#home"); await rp.waitForTimeout(400);
    const ids = await rp.evaluate(() => (window.SOS_SECTIONS || []).map((x) => x.id));
    const cut = [];
    for (const id of ids) {
      await rp.goto(BASE + "#" + id); await rp.waitForTimeout(150);
      const out = await rp.evaluate(() => [...document.querySelectorAll("#app *")].filter((e) => {
        if (e.closest(".table-wrap, .sr-only")) return false; const r = e.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && r.right > innerWidth + 0.5;
      }).slice(0, 2).map((e) => e.tagName + "." + e.className + " " + (e.textContent || "").trim().slice(0, 40)));
      if (out.length) cut.push(id + ": " + out.join(", "));
    }
    check("reflow (WCAG 1.4.10) at 320 px: nothing cut off at the right edge in any of " + ids.length + " sections", ids.length > 30 && cut.length === 0, cut.slice(0, 4).join(" | "));
    await rctx.close();
  }

  // Phone: homepage cards stack, Back and Top sit above the bottom navigation.
  const mctx = await b.newContext({ ...devices["Pixel 7"] });
  const m = await mctx.newPage();
  await m.goto(BASE + "#home"); await m.waitForTimeout(300);
  const mt = await m.$$eval(".hh-card", (cs) => cs.map((c) => Math.round(c.getBoundingClientRect().top)));
  check("phone: household cards use the stacked layout", new Set(mt).size > 1, JSON.stringify(mt));
  check("phone: no sideways scroll on Home", await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await m.goto(BASE + "#babies"); await m.waitForTimeout(300);
  const nav = await m.evaluate(() => {
    const pn = document.querySelector(".page-navigation"); const r = pn.getBoundingClientRect();
    // The bottom bar itself (the five links). Back and Top sit above it inside the same fixed strip.
    const bottom = document.querySelector("#nav");
    return { shown: !pn.hidden && r.height > 0, overlap: bottom ? !(r.bottom <= bottom.getBoundingClientRect().top || r.top >= bottom.getBoundingClientRect().bottom) : false };
  });
  check("phone: Back and Top shown and clear of the bottom navigation", nav.shown && !nav.overlap, JSON.stringify(nav));
  check("phone: no sideways scroll on Babies & Littles", await m.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth));
  await mctx.close();

  check("no page errors or console errors", errors.length === 0, errors.slice(0, 3).join(" | "));
  await b.close();
  let fail = 0;
  for (const r of results) { if (!r.ok) fail++; console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
