#!/usr/bin/env node
// Re-checks every source of the DRAFT recovery guide online: the page loads and still contains its
// verification quote. Uses Playwright when PLAYWRIGHT_MODULE is set (some official pages need JavaScript).
//   PLAYWRIGHT_MODULE=... CHROMIUM_PATH=... node tools/drafts/verify-sources.mjs
// Not part of run-all: it needs the network, and official pages change. Run it before any review or release.
// A 403 means the site refuses automated access: check that page by hand in a normal browser.
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { SOURCES } from "./after-disaster.mjs";

const norm = (s) => s.replace(/&nbsp;| /g, " ").replace(/&amp;/g, "&").replace(/&#39;|&rsquo;|’/g, "'").replace(/\s+/g, " ").toLowerCase();
const results = [];
let browser = null;
if (process.env.PLAYWRIGHT_MODULE) {
  const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE);
  browser = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
}
for (const [key, s] of Object.entries(SOURCES)) {
  let status = 0, text = "", error = "";
  try {
    if (/\.pdf$/i.test(s.url)) {
      // PDFs: download and extract text with pdftotext (poppler-utils), if installed.
      const res = await fetch(s.url); status = res.status;
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const tmp = path.join(os.tmpdir(), `verify-${key}.pdf`); fs.writeFileSync(tmp, Buffer.from(await res.arrayBuffer()));
      text = execFileSync("pdftotext", [tmp, "-"], { encoding: "utf8" }); fs.unlinkSync(tmp);
    } else if (browser) {
      const page = await browser.newPage();
      const res = await page.goto(s.url, { waitUntil: "domcontentloaded", timeout: 45000 });
      await page.waitForTimeout(2500);
      status = res ? res.status() : 0;
      text = await page.evaluate(() => document.body.innerText);
      await page.close();
    } else {
      const res = await fetch(s.url, { redirect: "follow" });
      status = res.status; text = await res.text();
    }
  } catch (e) { error = e.message.split("\n")[0]; }
  const ok = status >= 200 && status < 400 && norm(text).includes(norm(s.quote));
  results.push({ key, ok, status, error });
  console.log(`${ok ? "OK  " : "MISS"} ${key} ${status || error} ${s.url}`);
}
if (browser) await browser.close();
const miss = results.filter((r) => !r.ok);
console.log(`\n${results.length - miss.length}/${results.length} sources still contain their quoted text (${new Date().toISOString()})`);
process.exit(miss.length ? 1 : 0);
