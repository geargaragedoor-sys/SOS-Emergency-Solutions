#!/usr/bin/env node
// Tells IndexNow search engines (Bing, Yandex, Seznam, Naver and others) which published pages changed.
// Run by .github/workflows/indexnow.yml after a publish. No secrets: the key is public by design and is
// served as <key>.txt on the site, which is how the search engine confirms the notice comes from this site.
//   node tools/indexnow.mjs --changed-since <git-ref>   pages whose last-changed date differs from <git-ref>
//   node tools/indexnow.mjs --all                       every sitemap page
//   add --dry-run to print the request without sending it
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { waitForPublishedRelease } from "./indexnow-readiness.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const args = process.argv.slice(2);
const dry = args.includes("--dry-run");
const sinceAt = args.indexOf("--changed-since");
const since = sinceAt >= 0 ? args[sinceAt + 1] : null;
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

const identity = JSON.parse(read("tools/site-identity.json"));
const key = identity.indexNowKey;
if (!/^[a-f0-9]{32}$/.test(key || "")) { console.error("indexnow: no valid indexNowKey in tools/site-identity.json"); process.exit(1); }
const urls = [...read("sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const SITE = urls[0];
const fileOf = (u) => { const r = u.slice(SITE.length); return !r ? "index.html" : r.endsWith("/") ? r + "index.html" : r; };

let list = urls;
if (since) {
  const now = JSON.parse(read("tools/page-dates.json"));
  let before = {};
  try { before = JSON.parse(execFileSync("git", ["show", `${since}:tools/page-dates.json`], { cwd: ROOT, encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] })); }
  catch { /* no dates file at that commit: every page counts as changed */ }
  list = urls.filter((u) => !before[fileOf(u)] || before[fileOf(u)].hash !== now[fileOf(u)].hash);
} else if (!args.includes("--all")) { console.error("indexnow: pass --all or --changed-since <git-ref>"); process.exit(1); }

if (!list.length) { console.log("indexnow: no published page changed; nothing to send"); process.exit(0); }
const body = { host: new URL(SITE).host, key, keyLocation: `${SITE}${key}.txt`, urlList: list };
console.log(`indexnow: ${list.length} page(s)\n  ${list.join("\n  ")}`);
if (dry) { console.log(JSON.stringify(body, null, 1)); process.exit(0); }

// Same-day updates can have identical sitemap bytes, and a guide-only change may not touch the
// offline worker. Require the sitemap, the worker, the key and every page in this notice to be
// served exactly as this release built them, so IndexNow is never told before the pages are live.
const pages = list.map((u) => ({ url: u, body: read(fileOf(u)) }));
if (!(await waitForPublishedRelease({ site: SITE, key, sitemap: read("sitemap.xml"), worker: read("sw.js"), pages }))) {
  console.error("indexnow: published sitemap, service worker, verification key or a changed page does not match this release yet");
  process.exit(1);
}
const res = await fetch("https://api.indexnow.org/indexnow", { method: "POST", headers: { "Content-Type": "application/json; charset=utf-8" }, body: JSON.stringify(body) });
console.log(`indexnow: HTTP ${res.status} ${res.statusText}`);
// 200 OK and 202 Accepted both mean the notice was received.
process.exit(res.status === 200 || res.status === 202 ? 0 : 1);
