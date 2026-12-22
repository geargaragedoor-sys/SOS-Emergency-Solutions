// Backup and restore on emulated phones: the "move to a new phone" journey, end to end.
//   BASE=http://127.0.0.1:8077/ [AXE_PATH=.../axe.min.js] node tools/qa/backup-device-test.cjs
// Each pair runs: phone A enters information by tapping, saves an encrypted backup;
// phone B (a new phone with its own data) restores it with no connection; phone B then
// saves a backup of its own, which restores on phone A to the same data.
// Every saved key (nine sos_ keys, including two kept from earlier versions) must match.
// This is Chromium emulating each phone's screen, touch and user agent; real Safari and
// real Android browsers are covered by the person-run check in docs/launch/DEVICE-TEST-BACKUP.md.
const { chromium, devices } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const AXE = (function () {
  try { return fs.readFileSync(process.env.AXE_PATH || require.resolve("axe-core/axe.min.js", { paths: [process.cwd(), __dirname] }), "utf8"); } catch (e) { return null; }
})();
const results = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });
const PASS = "maple river lantern 42";
const KEYS = ["sos_check", "sos_c", "sos_inv", "sos_med", "sos_own", "sos_water", "sos_large", "sos_textsize", "sos_contrast"];
const phone = (name) => { const d = Object.assign({}, devices[name]); delete d.defaultBrowserType; return d; };
const PAIRS = [
  ["iPhone 13", "Pixel 7"],
  ["Pixel 7", "iPhone SE"],
];

const storage = (p) => p.evaluate(() => { const o = {}; const ks = []; for (let i = 0; i < localStorage.length; i++) ks.push(localStorage.key(i)); ks.sort().forEach(k => { o[k] = localStorage.getItem(k); }); return o; });
async function status(p, id) { await p.waitForFunction((i) => { const t = document.getElementById(i).textContent; return t && !/Encrypting|Unlocking/.test(t); }, id, { timeout: 60000 }); return p.textContent("#" + id); }
async function tap(p, sel) { await p.locator(sel).first().scrollIntoViewIfNeeded(); await p.tap(sel); }
async function go(p, hash, sel) { await p.goto(BASE + "index.html#" + hash); await p.waitForSelector(sel, { state: "attached" }); }
// Display buttons can sit in a closed panel on small screens; click() runs the same handler a tap would.
const setDisplay = (p, size, contrast) => p.evaluate(([s, c]) => {
  document.querySelector('.size-btn[data-size="' + s + '"]').click();
  const t = document.querySelector("#contrastBtn, .contrast-toggle");
  if (c && t.getAttribute("aria-pressed") !== "true") t.click();
}, [size, contrast]);

async function newPhone(b, name, outside, errors) {
  const ctx = await b.newContext(Object.assign(phone(name), { acceptDownloads: true, reducedMotion: "reduce" }));
  ctx.on("page", p => {
    p.on("pageerror", e => errors.push(name + ": " + e));
    p.on("console", m => { if (m.type() === "error") errors.push(name + ": " + m.text()); });
    p.on("request", r => { const u = r.url(); if (!u.startsWith(BASE) && !u.startsWith("data:") && !u.startsWith("blob:")) outside.push(u); if (r.method() !== "GET") outside.push(r.method() + " " + u); });
  });
  return ctx;
}
async function saveBackup(p) {
  await go(p, "backup", "#bkSave");
  await p.fill("#bkPass", PASS); await p.fill("#bkPass2", PASS);
  const [dl] = await Promise.all([p.waitForEvent("download"), tap(p, "#bkSave")]);
  const msg = await status(p, "bkSaveStatus");
  return { file: fs.readFileSync(await dl.path(), "utf8"), name: dl.suggestedFilename(), msg };
}
async function restoreFile(p, file) {
  await go(p, "backup", "#bkFile");
  await p.setInputFiles("#bkFile", { name: "sos-backup.json", mimeType: "application/json", buffer: Buffer.from(file) });
  await p.fill("#bkOpenPass", PASS);
  let asked = null;
  p.once("dialog", d => { asked = d.message(); d.accept(); });
  await tap(p, "#bkRestore");
  return { s: await status(p, "bkRestoreStatus"), asked };
}
// Layout on the backup page: nothing wider than the screen, controls big enough to tap, every field labelled.
const layout = (p) => p.evaluate(() => {
  const vw = document.documentElement.clientWidth;
  const wide = document.documentElement.scrollWidth > vw + 1;
  const small = [...document.querySelectorAll("#app button, #app input, #app a")].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.width < 24 || r.height < 24) && e.type !== "file"; }).map(e => e.id || e.textContent.trim().slice(0, 20));
  const unlabelled = [...document.querySelectorAll("#app input")].filter(e => !e.labels || !e.labels.length).map(e => e.id);
  return { vw, wide, small, unlabelled };
});

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const outside = []; const errors = [];

  for (const [A, B] of PAIRS) {
    const tag = A + " → " + B;
    // Phone A: enter information by tapping, as a person would.
    const ca = await newPhone(b, A, outside, errors); const pa = await ca.newPage();
    await go(pa, "contacts", "#cname");
    await pa.fill("#cname", "Ann Rivera"); await pa.fill("#cphone", "555-0101"); await tap(pa, "#addContact");
    await pa.fill("#cname", "Dr. Okafor"); await pa.fill("#cphone", "555-0102"); await tap(pa, "#addContact");
    await go(pa, "medical", "#medName");
    await pa.fill("#medName", "Sam Rivera"); await pa.fill("#allergies", "penicillin; latex"); await tap(pa, "#saveMed");
    await go(pa, "inventory", "#inv-item");
    await pa.fill("#inv-item", "Lantern, 2 spare batteries"); await tap(pa, "#addInv");
    await go(pa, "firstbin", '[data-check="fr-3"]');
    await pa.$eval('[data-check="fr-3"]', (e) => { for (let d = e.closest("details"); d; d = d.parentElement.closest("details")) d.open = true; });
    await tap(pa, 'label:has([data-check="fr-3"])');
    // Keys kept from earlier versions of the site must come across untouched.
    await pa.evaluate(() => { localStorage.setItem("sos_own", JSON.stringify({ "LP-04": true })); localStorage.setItem("sos_water", JSON.stringify({ people: 3, days: 14, extra: 1 })); });
    await setDisplay(pa, "2", true);
    const original = await storage(pa);
    check(`${tag}: phone A holds all nine saved keys before the backup`, KEYS.every(k => original[k] !== undefined), KEYS.filter(k => original[k] === undefined).join(","));

    await go(pa, "backup", "#bkSave");
    const la = await layout(pa);
    check(`${tag}: backup page on ${A} in largest text and high contrast fits the screen, controls at least 24 px, every field labelled`, !la.wide && !la.small.length && !la.unlabelled.length, JSON.stringify(la));
    if (AXE) {
      if (!(await pa.evaluate(() => !!window.axe))) await pa.evaluate(AXE);
      const v = await pa.evaluate(async () => (await axe.run(document, { runOnly: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"] })).violations.map(x => x.id));
      check(`${tag}: backup page on ${A} in largest text and high contrast has no WCAG 2.2 A/AA issues (axe)`, v.length === 0, v.join(","));
    }
    const s1 = await saveBackup(pa);
    check(`${tag}: ${A} saves the encrypted file and says where it went`, /^sos-backup-\d{4}-\d{2}-\d{2}\.json$/.test(s1.name) && /was created/.test(s1.msg), s1.msg);
    check(`${tag}: the file contains none of the entered text`, !/Ann Rivera|555-0101|penicillin|Lantern|Okafor/.test(s1.file));

    // Phone B: a new phone that already has something saved, with no connection while restoring.
    const cb = await newPhone(b, B, outside, errors); const pb = await cb.newPage();
    await go(pb, "contacts", "#cname");
    await pb.fill("#cname", "Old entry"); await pb.fill("#cphone", "555-0999"); await tap(pb, "#addContact");
    await go(pb, "backup", "#bkFile");
    await pb.evaluate(() => navigator.serviceWorker && navigator.serviceWorker.ready);
    await pb.reload(); await pb.waitForSelector("#bkFile");
    await pb.evaluate(() => new Promise(r => { if (navigator.serviceWorker.controller) return r(); navigator.serviceWorker.addEventListener("controllerchange", () => r()); setTimeout(r, 5000); }));
    await cb.setOffline(true);
    const lb = await layout(pb);
    check(`${tag}: backup page on ${B} (${lb.vw} px wide) fits the screen, controls at least 24 px, every field labelled`, !lb.wide && !lb.small.length && !lb.unlabelled.length, JSON.stringify(lb));
    const r1 = await restoreFile(pb, s1.file);
    const afterB = await storage(pb);
    const diffB = KEYS.filter(k => afterB[k] !== original[k]);
    check(`${tag}: offline on ${B}, the confirmation names what will be replaced, and all nine keys then match ${A} exactly`, /2 contact\(s\)/.test(r1.asked || "") && /Restored/.test(r1.s) && diffB.length === 0, (r1.s || "") + " | differs: " + diffB.join(","));
    check(`${tag}: ${B} shows the restored information and display settings`, await pb.evaluate(() => document.documentElement.classList.length > 0) && /Ann Rivera/.test(await (async () => { await pb.goto(BASE + "index.html#contacts"); await pb.waitForSelector("#cname"); return pb.textContent("#app"); })()) && !/Old entry/.test(await pb.textContent("#app")));
    await pb.reload(); await pb.waitForSelector("#cname");
    check(`${tag}: restored information is still there after ${B} reloads offline`, /Dr\. Okafor/.test(await pb.textContent("#app")) && JSON.stringify(await storage(pb)) === JSON.stringify(afterB));

    // Round trip: phone B backs up what it now holds; phone A, after clearing everything, restores it.
    await cb.setOffline(false);
    const s2 = await saveBackup(pb);
    await pa.evaluate(() => localStorage.clear());
    const r2 = await restoreFile(pa, s2.file);
    const backA = await storage(pa);
    const diffA = KEYS.filter(k => backA[k] !== original[k]);
    check(`${tag}: round trip back to ${A}: all nine keys identical to the start`, /Restored/.test(r2.s) && diffA.length === 0, r2.s + " | differs: " + diffA.join(","));
    await ca.close(); await cb.close();
  }

  check("nothing is sent anywhere during any phone journey", outside.length === 0, outside.slice(0, 5).join(" | "));
  check("no browser errors on any phone", errors.length === 0, errors.slice(0, 5).join(" | "));
  await b.close();
  let fail = 0;
  for (const r of results) { console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); if (!r.ok) fail++; }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch(e => { console.error(e); process.exit(1); });
