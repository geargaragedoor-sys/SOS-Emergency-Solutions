// Encrypted backup and restore (js/backup.js and the "Back up or move" page).
//   BASE=http://127.0.0.1:8077/ node tools/qa/backup-test.cjs
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const fs = require("fs");
const BASE = process.env.BASE || "http://127.0.0.1:8077/";
const AXE = process.env.AXE_PATH;
const results = []; const errors = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });
const SENT = "ZZBACKUP4417";

async function newCtx(b, outside) {
  const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, acceptDownloads: true });
  ctx.on("page", p => {
    p.on("pageerror", e => errors.push(String(e)));
    p.on("console", m => { if (m.type() === "error") errors.push(m.text()); });
    p.on("request", r => { if (!r.url().startsWith(BASE) && !r.url().startsWith("data:") && !r.url().startsWith("blob:")) outside.push(r.url()); if (r.method() !== "GET") outside.push(r.method() + " " + r.url()); });
  });
  return ctx;
}
const storage = (p) => p.evaluate(() => { const o = {}; for (let i = 0; i < localStorage.length; i++) { const k = localStorage.key(i); o[k] = localStorage.getItem(k); } return o; });
async function status(p, id) { await p.waitForFunction((i) => { const t = document.getElementById(i).textContent; return t && !/Encrypting|Unlocking/.test(t); }, id, { timeout: 30000 }); return p.textContent("#" + id); }
async function restore(p, buf, pass, dialog) {
  await p.goto(BASE + "index.html#backup"); await p.waitForSelector("#bkFile");
  await p.setInputFiles("#bkFile", { name: "sos-backup.json", mimeType: "application/json", buffer: Buffer.from(buf) });
  await p.fill("#bkOpenPass", pass);
  let asked = null;
  const onDialog = d => { asked = d.message(); dialog === "accept" ? d.accept() : d.dismiss(); };
  p.once("dialog", onDialog);
  await p.click("#bkRestore");
  const s = await status(p, "bkRestoreStatus");
  p.off("dialog", onDialog);
  return { s, asked };
}

(async () => {
  const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
  const outside = [];

  // Device A: save some information.
  let ctx = await newCtx(b, outside); let p = await ctx.newPage();
  await p.goto(BASE + "index.html#firstbin"); await p.check('[data-check="fr-3"]'); await p.check('[data-own="LP-04"]');
  await p.goto(BASE + "index.html#contacts"); await p.fill("#cname", "Ann " + SENT); await p.fill("#cphone", "555-0101"); await p.click("#addContact");
  await p.goto(BASE + "index.html#medical"); await p.fill("#medName", "Med " + SENT); await p.fill("#allergies", "penicillin " + SENT); await p.click("#saveMed");
  await p.goto(BASE + "index.html#inventory"); await p.fill("#inv-item", "Lantern " + SENT); await p.click("#addInv");
  await p.click('.size-btn[data-size="1"]').catch(() => {});
  const original = await storage(p);

  // The page is reachable from the menu and from the medical form.
  await p.goto(BASE + "index.html#medical"); await p.click('a[href="#backup"]'); await p.waitForSelector("#bkSave");
  const summary = await p.textContent("#app");
  check("backup page opens from the medical form and shows what is saved", /1 contact(?!s)/.test(summary) && /Medical form: 2 fields filled in/.test(summary) && /1 inventory note(?!s)/.test(summary), summary.slice(0, 200));
  const inMenu = await p.evaluate(() => !!document.querySelector('#nav button[data-s="backup"]'));
  check("backup page is in the Planning Tools menu", inMenu);

  await p.fill("#bkPass", "short"); await p.fill("#bkPass2", "short"); await p.click("#bkSave");
  check("a passphrase shorter than 8 characters is refused", /at least 8/.test(await p.textContent("#bkSaveStatus")));
  await p.fill("#bkPass", "correct horse battery"); await p.fill("#bkPass2", "correct horse batterx"); await p.click("#bkSave");
  check("mismatched passphrases are refused and nothing is saved", /do not match/.test(await p.textContent("#bkSaveStatus")));

  await p.fill("#bkPass", "correct horse battery"); await p.fill("#bkPass2", "correct horse battery");
  const [dl] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), p.click("#bkSave")]);
  const file = fs.readFileSync(await dl.path(), "utf8");
  const saveMsg = await status(p, "bkSaveStatus");
  const meta = JSON.parse(file);
  check("save: a file is downloaded and the page says where it went", /^sos-backup-\d{4}-\d{2}-\d{2}\.json$/.test(dl.suggestedFilename()) && /was created/.test(saveMsg), saveMsg);
  check("save: AES-GCM with PBKDF2-SHA-256, 600,000 iterations, random salt and IV", meta.format === "sos-backup" && meta.cipher.name === "AES-GCM" && meta.kdf.name === "PBKDF2" && meta.kdf.hash === "SHA-256" && meta.kdf.iterations === 600000 && meta.kdf.salt.length === 24 && meta.cipher.iv.length === 16);
  check("save: none of the saved text appears in the file", !file.includes(SENT) && !file.includes("555-0101") && !file.includes("penicillin"));
  check("save: passphrase fields are cleared afterwards", (await p.inputValue("#bkPass")) === "" && (await p.inputValue("#bkPass2")) === "");
  const [dl2] = await Promise.all([p.waitForEvent("download"), (async () => { await p.fill("#bkPass", "correct horse battery"); await p.fill("#bkPass2", "correct horse battery"); await p.click("#bkSave"); })()]);
  const file2 = fs.readFileSync(await dl2.path(), "utf8");
  check("save: two backups of the same data differ (fresh salt and IV)", JSON.parse(file2).data !== meta.data && JSON.parse(file2).kdf.salt !== meta.kdf.salt);
  if (AXE) {
    await p.evaluate(fs.readFileSync(AXE, "utf8")); // evaluate is not subject to the page's security policy
    const v = await p.evaluate(async () => (await window.axe.run(document, { runOnly: ["wcag2a", "wcag2aa"] })).violations.map(x => x.id + ":" + x.nodes.length));
    check("backup page: no automated accessibility violations (axe, WCAG 2 A/AA)", v.length === 0, v.join(", "));
  }
  await ctx.close();

  // Device B: a new browser with nothing saved.
  ctx = await newCtx(b, outside); p = await ctx.newPage();
  await p.goto(BASE + "index.html#contacts"); await p.fill("#cname", "Existing person"); await p.fill("#cphone", "555-0999"); await p.click("#addContact");
  const before = await storage(p);
  let r = await restore(p, file, "wrong passphrase here", "accept");
  check("restore: a wrong passphrase is refused and nothing changes", /passphrase is wrong/.test(r.s) && r.asked === null && JSON.stringify(await storage(p)) === JSON.stringify(before), r.s);
  const tampered = JSON.parse(file); tampered.data = (tampered.data[0] === "A" ? "B" : "A") + tampered.data.slice(1);
  r = await restore(p, JSON.stringify(tampered), "correct horse battery", "accept");
  check("restore: a changed file is refused and nothing changes", /changed or damaged/.test(r.s) && JSON.stringify(await storage(p)) === JSON.stringify(before), r.s);
  const raised = JSON.parse(file); raised.kdf.iterations = 100000;
  r = await restore(p, JSON.stringify(raised), "correct horse battery", "accept");
  check("restore: editing the file's settings makes it unreadable, and nothing changes", /changed or damaged/.test(r.s) && JSON.stringify(await storage(p)) === JSON.stringify(before), r.s);
  const huge = JSON.parse(file); huge.kdf.iterations = 999999999;
  r = await restore(p, JSON.stringify(huge), "correct horse battery", "accept");
  check("restore: a file demanding extreme work is refused at once", /does not accept/.test(r.s), r.s);
  r = await restore(p, '{"hello":"world"}', "correct horse battery", "accept");
  check("restore: a file that is not an SOS backup is refused", /not an SOS backup/.test(r.s), r.s);
  r = await restore(p, "<html><script>window.__x=1</script>", "correct horse battery", "accept");
  check("restore: a non-JSON file is refused", /not an SOS backup/.test(r.s) && !(await p.evaluate(() => window.__x)), r.s);
  const newer = JSON.parse(file); newer.version = 2;
  r = await restore(p, JSON.stringify(newer), "correct horse battery", "accept");
  check("restore: a backup from a newer version gives a clear message", /newer version/.test(r.s), r.s);
  r = await restore(p, file, "correct horse battery", "dismiss");
  check("restore: confirmation shows what the file holds; cancelling changes nothing", /1 contact\(s\), 1 inventory note\(s\), medical form filled in/.test(r.asked || "") && /cancelled/.test(r.s) && JSON.stringify(await storage(p)) === JSON.stringify(before), r.asked);
  r = await restore(p, file, "correct horse battery", "accept");
  const after = await storage(p);
  const same = ["sos_c", "sos_med", "sos_inv", "sos_check", "sos_own"].every(k => after[k] === original[k]);
  check("restore: contacts, medical form, inventory, ticks and owned items match the original device exactly", same && /Restored/.test(r.s) && /now saved on this device/.test(r.s), r.s);
  check("restore: the existing data on the new device was replaced, as confirmed", !after.sos_c.includes("Existing person"));
  check("restore: display settings come across too", after.sos_textsize === original.sos_textsize && await p.evaluate(() => document.documentElement.classList.contains("large")));
  await p.goto(BASE + "index.html#medical");
  check("restore: the medical form shows the restored text", (await p.inputValue("#allergies")) === "penicillin " + SENT);

  // A crafted backup with unknown keys and hostile text: only known keys, text never runs.
  const crafted = await p.evaluate(async () => window.SOS_BACKUP.encrypt({
    sos_c: JSON.stringify([{ id: 1, name: '<img src=x onerror="window.__pwn=1">', phone: "1" }]),
    evil_key: JSON.stringify({ a: 1 }), sos_med: JSON.stringify(["wrong type"]), sos_contrast: "not json"
  }, "another good phrase"));
  const keysBefore = Object.keys(await storage(p)).sort().join(",");
  r = await restore(p, crafted, "another good phrase", "accept");
  await p.goto(BASE + "index.html#contacts"); await p.waitForTimeout(300);
  const keysAfter = Object.keys(await storage(p)).sort().join(",");
  check("restore: unknown keys and wrong types are dropped; hostile text is shown as text and never runs",
    keysAfter === keysBefore && !(await p.evaluate(() => window.__pwn)) && (await p.textContent("#clist")).includes("<img") && !keysAfter.includes("evil"), keysAfter);

  // Offline: the page and encryption work with no connection once the site has been visited.
  await p.goto(BASE + "index.html"); await p.evaluate(async () => { await navigator.serviceWorker.ready; }); await p.reload();
  await ctx.setOffline(true);
  await p.goto(BASE + "index.html#backup"); await p.waitForSelector("#bkPass");
  await p.fill("#bkPass", "offline phrase ok"); await p.fill("#bkPass2", "offline phrase ok");
  const [dl3] = await Promise.all([p.waitForEvent("download", { timeout: 30000 }), p.click("#bkSave")]);
  check("offline: a backup can be saved with no connection", /^sos-backup-/.test(dl3.suggestedFilename()));
  await ctx.setOffline(false);
  await ctx.close();

  // Inside the Android or iOS app (simulated plugins): the file goes to the app cache and the share sheet opens.
  ctx = await newCtx(b, outside);
  await ctx.addInitScript(() => {
    window.Capacitor = { Plugins: {
      Filesystem: { writeFile: async (o) => { window.__fs = o; return { uri: "file:///cache/" + o.path }; } },
      Share: { share: async (o) => { window.__share = o; return {}; } }
    } };
  });
  p = await ctx.newPage();
  await p.goto(BASE + "index.html#contacts"); await p.fill("#cname", "App " + SENT); await p.fill("#cphone", "555-0102"); await p.click("#addContact");
  await p.goto(BASE + "index.html#backup"); await p.fill("#bkPass", "app phrase works"); await p.fill("#bkPass2", "app phrase works"); await p.click("#bkSave");
  const appMsg = await status(p, "bkSaveStatus");
  const fsCall = await p.evaluate(() => window.__fs); const shareCall = await p.evaluate(() => window.__share);
  check("app: the encrypted file is written to the app's private cache and the share sheet opens", fsCall && fsCall.directory === "CACHE" && /^sos-backup-/.test(fsCall.path) && !fsCall.data.includes(SENT) && shareCall && shareCall.url === "file:///cache/" + fsCall.path && /Choose where to keep/.test(appMsg), appMsg);
  await ctx.close();
  ctx = await newCtx(b, outside);
  await ctx.addInitScript(() => { window.Capacitor = { Plugins: {} }; });
  p = await ctx.newPage(); await p.goto(BASE + "index.html#backup"); await p.fill("#bkPass", "app phrase works"); await p.fill("#bkPass2", "app phrase works"); await p.click("#bkSave");
  check("app without the file plugins: a clear message instead of a silent failure", /not available in this version of the app/.test(await status(p, "bkSaveStatus")));
  await ctx.close();

  const ext = [...new Set(outside)];
  check("nothing is sent anywhere: no outside requests and no uploads during backup or restore", ext.length === 0, ext.slice(0, 5).join(" | "));
  const errs = [...new Set(errors)].filter(e => !/net::ERR_INTERNET_DISCONNECTED/.test(e));
  check("no browser errors", errs.length === 0, errs.slice(0, 5).join(" | "));
  await b.close();
  for (const x of results) console.log((x.ok ? "PASS " : "FAIL ") + x.name + (x.detail && !x.ok ? "  [" + x.detail + "]" : ""));
  console.log(`\n${results.filter(x => x.ok).length} passed, ${results.filter(x => !x.ok).length} failed`);
  process.exit(results.some(x => !x.ok) ? 1 : 0);
})().catch(e => { console.error("CRASH", e); process.exit(1); });
