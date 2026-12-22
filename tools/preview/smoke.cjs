// End-to-end check of the temporary PR #39 test copy, run by the preview workflow
// against its public HTTPS address before the link is shared.
//   node tools/preview/smoke.cjs https://example.trycloudflare.com
const { chromium, devices } = require("playwright");
const URL = (process.argv[2] || "").replace(/\/$/, "") + "/";
const PASS = "maple river lantern 42";
const results = [];
const check = (name, ok, detail) => results.push({ name, ok: !!ok, detail });
const phone = (n) => { const d = Object.assign({}, devices[n]); delete d.defaultBrowserType; return d; };

(async () => {
  const b = await chromium.launch();
  // Phone 1: open the backup page, check it is secure, the offline cache takes over, and the test copy is marked.
  const c1 = await b.newContext(Object.assign(phone("Pixel 7"), { acceptDownloads: true }));
  const p1 = await c1.newPage();
  await p1.goto(URL + "index.html#backup"); await p1.waitForSelector("#bkSave");
  const env = await p1.evaluate(() => ({ secure: isSecureContext, subtle: !!(window.crypto && crypto.subtle), noindex: !!document.querySelector('meta[name="robots"][content*="noindex"]'), banner: /Test copy of SOS for PR #39/.test(document.body.textContent) }));
  check("the address is HTTPS and encryption is available", env.secure && env.subtle, JSON.stringify(env));
  check("the test copy is marked noindex and shows the test banner", env.noindex && env.banner, JSON.stringify(env));
  await p1.evaluate(() => navigator.serviceWorker.ready); await p1.reload(); await p1.waitForSelector("#bkSave");
  check("the offline cache is active", await p1.evaluate(() => !!navigator.serviceWorker.controller));
  const robots = await (await p1.request.get(URL + "robots.txt")).text();
  check("robots.txt keeps crawlers out", /Disallow: \/\s*$/m.test(robots), robots);
  const internal = await p1.request.get(URL + "tools/qa/run-all.mjs");
  check("internal files are not served", internal.status() === 404, String(internal.status()));
  // Save a backup with typed fictional data.
  await p1.goto(URL + "index.html#contacts"); await p1.waitForSelector("#cname");
  await p1.fill("#cname", "Smoke Test (fictional)"); await p1.fill("#cphone", "555-0199"); await p1.click("#addContact");
  await p1.goto(URL + "index.html#backup"); await p1.waitForSelector("#bkSave");
  await p1.fill("#bkPass", PASS); await p1.fill("#bkPass2", PASS);
  const [dl] = await Promise.all([p1.waitForEvent("download"), p1.click("#bkSave")]);
  check("a backup file downloads", /^sos-backup-/.test(dl.suggestedFilename()), dl.suggestedFilename());
  // Phone 2: restore the ready-made fictional sample from the test-data page.
  const c2 = await b.newContext(Object.assign(phone("iPhone 13"), { acceptDownloads: true }));
  const p2 = await c2.newPage();
  await p2.goto(URL + "test-data/");
  check("the test-data page shows the passphrase", (await p2.textContent("body")).includes(PASS));
  const sample = await (await p2.request.get(URL + "test-data/sos-fictional-test-backup.json")).body();
  await p2.goto(URL + "index.html#backup"); await p2.waitForSelector("#bkFile");
  await p2.setInputFiles("#bkFile", { name: "sos-fictional-test-backup.json", mimeType: "application/json", buffer: sample });
  await p2.fill("#bkOpenPass", PASS);
  p2.once("dialog", (d) => d.accept());
  await p2.click("#bkRestore");
  await p2.waitForFunction(() => /Restored|could not|wrong|damaged/.test(document.getElementById("bkRestoreStatus").textContent), null, { timeout: 60000 });
  await p2.goto(URL + "index.html#contacts"); await p2.waitForSelector("#cname");
  check("the fictional sample restores on a second phone", /Test Ann \(fictional\)/.test(await p2.textContent("#app")));
  await b.close();
  let fail = 0;
  for (const r of results) { console.log((r.ok ? "PASS " : "FAIL ") + r.name + (r.ok || !r.detail ? "" : "  [" + r.detail + "]")); if (!r.ok) fail++; }
  console.log(`\n${results.length - fail} passed, ${fail} failed`);
  process.exit(fail ? 1 : 0);
})().catch((e) => { console.error(e); process.exit(1); });
