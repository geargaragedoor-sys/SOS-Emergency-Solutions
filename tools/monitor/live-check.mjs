#!/usr/bin/env node
// Production monitoring for the live site: uptime, security settings and broken links.
//   node tools/monitor/live-check.mjs            uptime + security + internal pages
//   node tools/monitor/live-check.mjs --links    also checks outside links (slower)
// Needs Node 18+ (built-in fetch). Exit code 1 if anything critical fails.
// Writes a Markdown report to $GITHUB_STEP_SUMMARY when run in GitHub Actions, and
// monitor-report.json in the current folder.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const SITE = (process.env.SITE_URL || "https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/").replace(/\/?$/, "/");
const WITH_LINKS = process.argv.includes("--links");
const UA = "SOS-Emergency-Solutions-site-monitor (GitHub Actions)";
const results = [];
const add = (group, name, status, detail = "") => results.push({ group, name, status, detail }); // status: ok | warn | fail

async function get(url, opts = {}) {
  const t0 = Date.now();
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fetch(url, { redirect: opts.redirect || "follow", headers: { "user-agent": UA, ...(opts.headers || {}) }, method: opts.method || "GET", signal: AbortSignal.timeout(20000) });
      const body = opts.method === "HEAD" || opts.redirect === "manual" ? "" : await r.text();
      // GitHub Pages occasionally answers one request with a brief 5xx (issue #22). Retry before reporting it.
      if (r.status >= 500 && attempt < 3) { await new Promise((res) => setTimeout(res, 3000 * attempt)); continue; }
      return { status: r.status, headers: r.headers, body, ms: Date.now() - t0, url: r.url, attempts: attempt };
    } catch (e) {
      if (attempt === 3) return { status: 0, error: String(e.cause?.code || e.message || e), ms: Date.now() - t0, headers: new Headers(), body: "" };
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

// 1. Uptime
const home = await get(SITE);
add("uptime", "home page answers 200", home.status === 200 ? "ok" : "fail", `HTTP ${home.status || home.error}, ${home.ms} ms`);
add("uptime", "home page is the SOS guide", /SOS Emergency Solutions/.test(home.body) && /js\/app\.js/.test(home.body) ? "ok" : "fail");
add("uptime", "response time under 5 seconds", home.ms < 5000 ? "ok" : "warn", `${home.ms} ms`);
const liveSw = await get(SITE + "sw.js");
const liveCache = (liveSw.body.match(/CACHE\s*=\s*"([^"]+)"/) || [])[1];
const repoCache = (fs.readFileSync(path.join(ROOT, "sw.js"), "utf8").match(/CACHE\s*=\s*"([^"]+)"/) || [])[1];
add("uptime", "offline cache file is served", liveSw.status === 200 && liveCache ? "ok" : "fail", liveCache || `HTTP ${liveSw.status}`);
// A publish normally goes live within minutes. If the repository changed more than 45 minutes ago and the site
// still serves the older offline cache or sitemap, the GitHub Pages deploy is stuck: that is an alert.
const liveMap = (await get(SITE + "sitemap.xml?fresh=" + Date.now())).body;
const repoMap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
let commitAge = 0;
try { commitAge = Date.now() / 1000 - Number(execFileSync("git", ["log", "-1", "--format=%ct"], { cwd: ROOT, encoding: "utf8" }).trim()); } catch { commitAge = 0; }
const sameVersion = liveCache === repoCache && liveMap === repoMap;
// Only the scheduled and manual runs check main; a pull request is expected to differ from the live site.
const checksMain = ["schedule", "workflow_dispatch"].includes(process.env.GITHUB_EVENT_NAME || "");
add("uptime", "live site serves the latest published version (deploy not stuck)", sameVersion ? "ok" : checksMain && commitAge > 45 * 60 ? "fail" : "warn",
  sameVersion ? liveCache : `live ${liveCache}, repository ${repoCache}${liveMap === repoMap ? "" : "; sitemap differs"}; repository changed ${Math.round(commitAge / 60)} min ago`);

// 2. Security settings
const plain = await get(SITE.replace(/^https:/, "http:"), { redirect: "manual" });
add("security", "plain HTTP redirects to HTTPS", [301, 308].includes(plain.status) && /^https:/.test(plain.headers.get("location") || "") ? "ok" : "fail", `${plain.status} ${plain.headers.get("location") || ""}`);
const hsts = home.headers.get("strict-transport-security") || "";
const maxAge = Number((hsts.match(/max-age=(\d+)/) || [])[1] || 0);
add("security", "HSTS sent for at least 6 months", maxAge >= 15552000 ? "ok" : "fail", hsts || "missing");
const csp = (home.body.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || "";
const repoCsp = (fs.readFileSync(path.join(ROOT, "index.html"), "utf8").match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/) || [])[1] || "";
add("security", "security policy present with default-src 'self' and object-src 'none'", /default-src 'self'/.test(csp) && /object-src 'none'/.test(csp) && !/'unsafe-eval'/.test(csp) ? "ok" : "fail", csp.slice(0, 80));
add("security", "security policy matches the repository", csp === repoCsp ? "ok" : "warn", csp === repoCsp ? "" : "live policy differs from main");
const scripts = [...home.body.matchAll(/<script[^>]*\bsrc="([^"]+)"/g)].map((m) => m[1]);
const foreign = scripts.filter((s) => /^(https?:)?\/\//.test(s) && !s.startsWith(SITE));
add("security", "no outside scripts in the page", foreign.length === 0 ? "ok" : "fail", foreign.join(", "));
const priv = ["docs/PROJECT-STATE.md", "docs/security/SECURITY-REGISTER.md", "tools/build.mjs", "app/package.json", "store/listing.md", "SECURITY.md", "UPGRADE-NOTES.md", ".github/workflows/security.yml"];
const leaked = [];
for (const p of priv) { const r = await get(SITE + p, { method: "HEAD" }); if (r.status !== 404) leaked.push(`${p} (${r.status})`); }
add("security", "internal files are not published", leaked.length === 0 ? "ok" : "fail", leaked.join(", "));

// 3. Pages and internal links
const sitemap = await get(SITE + "sitemap.xml");
const urls = [...sitemap.body.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
add("pages", "sitemap lists pages", urls.length >= 20 ? "ok" : "fail", `${urls.length} URLs`);
const pageBodies = {}; const badPages = [];
for (const u of urls) { const r = await get(u); pageBodies[u] = r.body; if (r.status !== 200) badPages.push(`${u} (${r.status || r.error})`); }
add("pages", "every sitemap page answers 200", badPages.length === 0 ? "ok" : "fail", badPages.join(", "));
for (const p of ["privacy.html", "robots.txt", "manifest.json"]) { const r = await get(SITE + p, { method: "HEAD" }); add("pages", p + " answers 200", r.status === 200 ? "ok" : "fail", `HTTP ${r.status}`); }
const internal = new Set(); const external = new Set();
for (const [u, body] of Object.entries(pageBodies)) {
  for (const m of body.matchAll(/<(?:a|link|img|script)\b[^>]*\b(?:href|src)="([^"#]+)/g)) {
    const raw = m[1]; if (/^(mailto|tel|sms|data):/.test(raw)) continue;
    const abs = new URL(raw, u).href;
    (abs.startsWith(SITE) ? internal : external).add(abs);
  }
}
const brokenInternal = [];
for (const u of internal) { const r = await get(u, { method: "HEAD" }); if (r.status !== 200) brokenInternal.push(`${u} (${r.status || r.error})`); }
add("links", `internal links and files on published pages (${internal.size})`, brokenInternal.length === 0 ? "ok" : "fail", brokenInternal.join(", "));

// Emergency numbers: the published Emergency Help page must keep every quick-number call/text link,
// each a plain number, and Poison Help's "call 911 instead" line.
{
  const help = pageBodies[SITE + "guides/help.html"] || "";
  const hrefs = [...help.matchAll(/href="((?:tel|sms):[^"]*)"/g)].map((m) => m[1]);
  const need = ["tel:911", "tel:211", "tel:988", "sms:988", "tel:18002221222", "tel:18006771116", "sms:18006771116"];
  const missing = need.filter((h) => !hrefs.includes(h));
  const notPlain = hrefs.filter((h) => !/^(tel|sms):\+?\d+$/.test(h));
  const poison911 = /has trouble breathing, or can(?:’|'|&#39;|&rsquo;)t be awakened/.test(help);
  add("emergency", "Emergency Help lists 911, 2-1-1, 988, Poison Help and Eldercare as plain call/text links", help && !missing.length && !notPlain.length ? "ok" : "fail", [missing.length ? "missing " + missing.join(" ") : "", notPlain.length ? "not plain " + notPlain.join(" ") : "", help ? "" : "page not loaded"].filter(Boolean).join("; "));
  add("emergency", "Poison Help says when to call 911 instead (collapse, seizure, trouble breathing, can't be awakened)", poison911 ? "ok" : "fail", poison911 ? "" : "wording not found");
}

// 4. Outside links (weekly). Shopping links are search pages that block automated requests,
// so only one per retailer is tried and failures there are warnings, not broken links.
if (WITH_LINKS) {
  const retail = /(amazon|walmart|dollartree)\.com/;
  const seenRetail = new Set(); const broken = []; const warned = [];
  for (const u of external) {
    const host = new URL(u).host;
    if (retail.test(host)) { if (seenRetail.has(host)) continue; seenRetail.add(host); }
    let r = await get(u, { method: "HEAD" });
    if ([403, 405, 429, 0].includes(r.status) || r.status >= 500) r = await get(u);
    if (r.status === 404 || r.status === 410) broken.push(`${u} (${r.status})`);
    else if (r.status !== 200) warned.push(`${u} (${r.status || r.error})`);
  }
  add("links", `outside links (${external.size}, one per shopping site)`, broken.length ? "fail" : warned.length ? "warn" : "ok", [...broken, ...warned].join(", "));
}

// Report
const icon = { ok: "✅", warn: "⚠️", fail: "❌" };
const failed = results.filter((r) => r.status === "fail");
const md = [`## SOS live-site monitor: ${failed.length ? "**PROBLEM FOUND**" : "all critical checks passed"}`, "", `Site: ${SITE}  `, `Checked: ${new Date().toISOString()}`, "", "| | Group | Check | Detail |", "|---|---|---|---|",
  ...results.map((r) => `| ${icon[r.status]} | ${r.group} | ${r.name} | ${String(r.detail).replace(/\|/g, "\\|").slice(0, 300)} |`)].join("\n");
console.log(results.map((r) => `${r.status.toUpperCase().padEnd(4)} [${r.group}] ${r.name}${r.detail ? "  — " + r.detail : ""}`).join("\n"));
console.log(`\n${results.filter((r) => r.status === "ok").length} ok, ${results.filter((r) => r.status === "warn").length} warnings, ${failed.length} failed`);
if (process.env.GITHUB_STEP_SUMMARY) fs.appendFileSync(process.env.GITHUB_STEP_SUMMARY, md + "\n");
fs.writeFileSync("monitor-report.json", JSON.stringify({ site: SITE, checked: new Date().toISOString(), results }, null, 1));
fs.writeFileSync("monitor-report.md", md + "\n");
process.exit(failed.length ? 1 : 0);
