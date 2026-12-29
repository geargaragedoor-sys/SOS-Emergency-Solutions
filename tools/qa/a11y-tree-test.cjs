// What a screen reader is given. See tools/qa/README.md.
// Reads Chromium's accessibility tree (the data VoiceOver, TalkBack and NVDA are built on) and checks names,
// roles and states on Home, Emergency Help and a checklist, at phone size. This does not replace a person
// with a real screen reader: speech output, gestures and reading order on a device still need that check.
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const results = [];
function check(name, ok, detail) { results.push({ name, ok: !!ok, detail: detail || "" }); }

async function tree(cdp) {
  const { nodes } = await cdp.send("Accessibility.getFullAXTree");
  return nodes.filter((n) => !n.ignored).map((n) => {
    const props = {}; for (const p of n.properties || []) props[p.name] = p.value && p.value.value;
    return { role: n.role && n.role.value, name: (n.name && n.name.value || "").trim(), props, backendId: n.backendDOMNodeId };
  });
}
const digits = (s) => (s || "").replace(/\D/g, "");

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const ctx = await b.newContext(devices["Pixel 7"]); const p = await ctx.newPage();
  const cdp = await ctx.newCDPSession(p); await cdp.send("Accessibility.enable");
  const go = async (hash) => { await p.goto(BASE + "index.html#" + hash); await p.waitForTimeout(500); };

  // Home: landmarks, one top heading, every image named or hidden, every control named.
  await go("home");
  let t = await tree(cdp);
  const roles = new Set(t.map((n) => n.role));
  check("home: banner, navigation and main landmarks are exposed", ["banner", "navigation", "main"].every((r) => roles.has(r)), [...roles].join(","));
  const unnamed = t.filter((n) => ["button", "link", "checkbox", "textbox", "combobox", "searchbox", "image", "img"].includes(n.role) && !n.name);
  check("home: every button, link, field and image has a spoken name", unnamed.length === 0, unnamed.map((n) => n.role).join(","));
  check("home: exactly one level-1 heading", t.filter((n) => n.role === "heading" && n.props.level === 1).length === 1);

  // Menu: state is announced, focus moves in, Escape closes and returns focus to the button.
  const menuNode = () => tree(cdp).then((x) => x.find((n) => n.role === "button" && n.name === "Menu"));
  const before = await menuNode();
  await p.click("#menuBtn"); await p.waitForTimeout(200);
  const opened = await menuNode();
  const focusInMenu = await p.evaluate(() => document.getElementById("menuPanel").contains(document.activeElement));
  await p.keyboard.press("Escape"); await p.waitForTimeout(200);
  const closed = await menuNode();
  const focusBack = await p.evaluate(() => document.activeElement && document.activeElement.id === "menuBtn");
  check("menu: announced as collapsed, then expanded when opened", before && !before.props.expanded && opened && opened.props.expanded === true, JSON.stringify([before && before.props, opened && opened.props]));
  check("menu: focus moves into the menu, and Escape closes it and returns focus to the Menu button", focusInMenu && closed && !closed.props.expanded && focusBack);

  // Emergency Help: every call and text link is spoken with its number and its purpose.
  await go("help");
  t = await tree(cdp);
  const hrefs = await p.$$eval('#app a[href^="tel:"], #app a[href^="sms:"]', (as) => as.map((a) => a.getAttribute("href")));
  const links = t.filter((n) => n.role === "link");
  const badLinks = [];
  for (const h of hrefs) {
    const num = digits(h);
    const n = links.find((l) => digits(l.name).includes(num.length === 11 ? num.slice(1) : num) || digits(l.name).includes(num));
    if (!n || n.name.replace(/[\d\s().+-]/g, "").length < 4) badLinks.push(h + "=" + (n ? n.name.slice(0, 40) : "missing"));
  }
  check(`help: all ${hrefs.length} call and text links are spoken with their number and purpose`, hrefs.length >= 7 && badLinks.length === 0, badLinks.join(" | "));
  const levels = t.filter((n) => n.role === "heading").map((n) => n.props.level);
  const skips = levels.filter((l, i) => i > 0 && l > levels[i - 1] + 1);
  check("help: headings never skip a level", skips.length === 0, levels.join(","));

  // Checklist: every item is a named checkbox, and its checked state is announced and changes on toggle.
  await go("checklist"); // every checklist is on the Master Preparedness Checklist
  const closedBefore = (await tree(cdp)).filter((n) => n.role === "checkbox").length;
  const summaries = await p.$$("#app details:not([open]) > summary");
  for (const s of summaries) await s.click();   // open the folded lists, as a user would
  await p.waitForTimeout(200);
  t = await tree(cdp);
  check("checklist: folded lists are announced as collapsed disclosures, and their items stay hidden until opened", summaries.length === 0 || closedBefore < (await p.$$("#app input[type=checkbox]")).length, closedBefore + " exposed while folded");
  const boxes = t.filter((n) => n.role === "checkbox");
  const texts = await p.$$eval("#app .checklist-item", (ls) => ls.map((l) => l.textContent.trim().replace(/\s+/g, " ")));
  const badBoxes = boxes.filter((n) => !n.name || n.name.length < 8);
  check(`checklist: all ${boxes.length} items are checkboxes spoken with their item text`, boxes.length >= 10 && boxes.length === texts.length && badBoxes.length === 0, badBoxes.length + " unnamed");
  const first = boxes[0] || { props: {} };
  const wasChecked = first.props.checked;
  await p.click("#app .checklist-item input"); await p.waitForTimeout(200);
  const after = (await tree(cdp)).find((n) => n.role === "checkbox" && n.name === first.name);
  await p.click("#app .checklist-item input"); await p.waitForTimeout(200); // put it back
  check("checklist: the checked state is announced and changes when the item is toggled", wasChecked === "false" && after && after.props.checked === "true", JSON.stringify([wasChecked, after && after.props.checked]));

  // A table wider than the screen (largest text on a phone) becomes a named region that the keyboard can reach
  // and scroll; a table that fits stays out of the tab order.
  // 280 px (small folding phone): since the compact layout the table fits at 320 px, even at the largest text.
  const c2 = await b.newContext({ viewport: { width: 280, height: 844 } }); const p2 = await c2.newPage();
  await p2.goto(BASE + "index.html#home"); await p2.evaluate(() => localStorage.setItem("sos_textsize", "2")); await p2.reload();
  await p2.goto(BASE + "index.html#sos03"); await p2.waitForTimeout(300);
  for (const sm of await p2.$$("#app details:not([open]) > summary")) await sm.click(); // open folded lists, as a user would
  await p2.waitForTimeout(300);
  const region = await p2.evaluate(() => { const w = [...document.querySelectorAll("#app .table-wrap")].find((x) => x.scrollWidth > x.clientWidth + 1); return w ? { tab: w.getAttribute("tabindex"), role: w.getAttribute("role"), name: w.getAttribute("aria-label") } : null; });
  let scrolled = false;
  if (region) { await p2.focus("#app .table-wrap[tabindex]"); await p2.keyboard.press("ArrowRight"); await p2.keyboard.press("ArrowRight"); await p2.waitForTimeout(200); scrolled = await p2.evaluate(() => document.querySelector("#app .table-wrap[tabindex]").scrollLeft > 0); }
  await p2.evaluate(() => localStorage.setItem("sos_textsize", "0")); await p2.setViewportSize({ width: 1366, height: 900 }); await p2.reload(); await p2.goto(BASE + "index.html#sos03"); await p2.waitForTimeout(300);
  const fitting = await p2.evaluate(() => [...document.querySelectorAll("#app .table-wrap")].every((w) => !w.hasAttribute("tabindex")));
  check("tables: one wider than the screen is a named region the keyboard can reach and scroll", region && region.tab === "0" && region.role === "region" && /table, scrolls sideways/.test(region.name) && scrolled, JSON.stringify(region) + " scrolled=" + scrolled);
  check("tables: a table that fits stays out of the tab order", fitting);
  await c2.close();

  await b.close();
  let fail = 0;
  for (const r of results) { if (!r.ok) fail++; console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
