#!/usr/bin/env node
// Search engine and AI discovery checks on the built files (no browser, no network).
//   node tools/qa/seo-test.mjs
// Covers: robots.txt rules for each search and AI crawler (Google, Bing, OpenAI, Anthropic, Perplexity),
// sitemap and last-changed dates, the IndexNow key, canonical addresses, titles and descriptions, structured data (valid JSON, matches visible text),
// brand name consistency, and that private areas and personal information are never offered to crawlers.
import fs from "node:fs";
import path from "node:path";
import { waitForPublishedRelease } from "../indexnow-readiness.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");
let failed = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "PASS" : "FAIL"} ${name}${!ok && detail ? " — " + detail : ""}`); if (!ok) failed++; };
const BRAND = "SOS Emergency Solutions";

// ---------- robots.txt (RFC 9309 group selection and longest-match rules) ----------
function robotsAllows(txt, ua, urlPath) {
  const groups = []; let cur = null; let lastWasAgent = false;
  for (const raw of txt.split(/\r?\n/)) {
    const line = raw.replace(/#.*/, "").trim(); if (!line) continue;
    const [k, ...rest] = line.split(":"); const key = k.trim().toLowerCase(); const val = rest.join(":").trim();
    if (key === "user-agent") { if (!lastWasAgent) { cur = { agents: [], rules: [] }; groups.push(cur); } cur.agents.push(val.toLowerCase()); lastWasAgent = true; continue; }
    lastWasAgent = false;
    if (cur && (key === "allow" || key === "disallow")) cur.rules.push({ allow: key === "allow", path: val });
  }
  const token = ua.toLowerCase();
  let group = groups.filter((g) => g.agents.includes(token));
  if (!group.length) group = groups.filter((g) => g.agents.includes("*"));
  const rules = group.flatMap((g) => g.rules).filter((r) => r.path);
  const toRe = (p) => new RegExp("^" + p.replace(/[.+?^${}()|[\]\\]/g, "\\$&").replace(/\*/g, ".*").replace(/\\\$$/, "$"));
  let best = null;
  for (const r of rules) if (toRe(r.path).test(urlPath) && (!best || r.path.length > best.path.length || (r.path.length === best.path.length && r.allow))) best = r;
  return best ? best.allow : true;
}
const CRAWLERS = ["Googlebot", "Google-Extended", "Bingbot", "OAI-SearchBot", "GPTBot", "ChatGPT-User", "Claude-SearchBot", "ClaudeBot", "Claude-User", "PerplexityBot", "Perplexity-User"];
const robots = read("robots.txt");
const sitemap = read("sitemap.xml");
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const SITE = urls[0];
const base = new URL(SITE).pathname;
{
  // self-test of the parser so a broken parser cannot pass the real check
  const t = "User-agent: *\nDisallow: /private/\n\nUser-agent: GPTBot\nDisallow: /\n";
  check("robots parser self-test", robotsAllows(t, "Googlebot", "/a") && !robotsAllows(t, "Googlebot", "/private/x") && !robotsAllows(t, "GPTBot", "/a") && robotsAllows(t, "ClaudeBot", "/a"));
}
const blocked = [];
for (const ua of CRAWLERS) for (const u of urls) if (!robotsAllows(robots, ua, new URL(u).pathname)) blocked.push(ua + " " + u);
check(`robots.txt lets ${CRAWLERS.length} search and AI crawlers reach every sitemap page`, blocked.length === 0, blocked.slice(0, 3).join(", "));
check("robots.txt names the sitemap", robots.includes(`Sitemap: ${SITE}sitemap.xml`));
check("robots.txt has no blanket Disallow", !/^\s*Disallow:\s*\/\s*$/im.test(robots));

// ---------- sitemap ----------
check("sitemap: every address is https, on the site, unique, with no query or # fragment", urls.every((u) => u.startsWith(SITE) && u.startsWith("https://") && !/[?#]/.test(u)) && new Set(urls).size === urls.length, urls.length + " URLs");
const privateDirs = ["docs/", "tools/", "app/", "store/", "node_modules/", ".github/"];
check("sitemap never lists internal folders", !urls.some((u) => privateDirs.some((d) => u.startsWith(SITE + d))));
const cfg = read("_config.yml");
check("internal folders are excluded from the published site (_config.yml)", ["docs", "tools", "app", "store"].every((d) => new RegExp(`^\\s*-\\s*"?${d}"?\\s*$`, "m").test(cfg)));

// last-changed dates and IndexNow
const entries = [...sitemap.matchAll(/<url><loc>([^<]+)<\/loc><lastmod>(\d{4}-\d{2}-\d{2})<\/lastmod><\/url>/g)];
const todayUtc = new Date().toISOString().slice(0, 10);
check("sitemap: every page has a last-changed date, none in the future", entries.length === urls.length && entries.every((m) => m[2] >= "2026-01-01" && m[2] <= todayUtc), entries.length + "/" + urls.length);
const identityKey = JSON.parse(read("tools/site-identity.json")).indexNowKey;
check("IndexNow key file is published and holds exactly the key", /^[a-f0-9]{32}$/.test(identityKey || "") && fs.existsSync(path.join(ROOT, identityKey + ".txt")) && read(identityKey + ".txt") === identityKey);
check("IndexNow key file stays out of the offline cache list and the sitemap", !read("sw.js").includes(identityKey) && !sitemap.includes(identityKey));
// A mocked publish tests the same-day release gate without making any external request.
{
  const worker = read("sw.js");
  const fake = (liveWorker, liveKey = identityKey) => async (url) => {
    const f = new URL(url).pathname.split("/").pop();
    return f === "sitemap.xml" ? sitemap : f === "sw.js" ? liveWorker : liveKey;
  };
  const ready = readLive => waitForPublishedRelease({ site: SITE, key: identityKey, sitemap, worker, attempts: 1, retryMs: 0, readLive });
  check("IndexNow waits for same-day deployments; matching sitemap alone is not enough", !(await ready(fake(worker + "\n// stale"))) && !(await ready(fake(worker, "missing"))) && await ready(fake(worker)));
  let workerReads = 0;
  const eventuallyLive = async (url) => {
    const f = new URL(url).pathname.split("/").pop();
    return f === "sw.js" ? (++workerReads === 1 ? worker + "\n// stale" : worker) : fake(worker)(url);
  };
  // Same day, guide-only change, no cache bump: sitemap, worker and key all match the old site,
  // so only the page itself can show whether the new release is live.
  const pageUrl = SITE + "guides/pantry.html"; const pageBody = read("guides/pantry.html");
  const withPage = (livePage) => async (url) => (url.startsWith(pageUrl) ? livePage : fake(worker)(url));
  const readyPages = (readLive) => waitForPublishedRelease({ site: SITE, key: identityKey, sitemap, worker, pages: [{ url: pageUrl, body: pageBody }], attempts: 1, retryMs: 0, readLive });
  check("IndexNow waits until every changed page is live, even when sitemap, worker and key already match", !(await readyPages(withPage(pageBody.replace("</main>", "<p>old</p></main>")))) && !(await readyPages(withPage(""))) && await readyPages(withPage(pageBody)));
  check("IndexNow retries a stale release, then accepts the matching deployment", await waitForPublishedRelease({ site: SITE, key: identityKey, sitemap, worker, attempts: 2, retryMs: 0, readLive: eventuallyLive }) && workerReads === 2);
}

// ---------- every sitemap page ----------
const fileFor = (u) => { let p = u.slice(SITE.length); if (!p || p.endsWith("/")) p += "index.html"; return p; };
const titles = new Map(); const descs = new Map(); const problems = []; const ldProblems = []; let faqPages = 0;
for (const u of urls) {
  const f = fileFor(u);
  if (!fs.existsSync(path.join(ROOT, f))) { problems.push(u + " missing " + f); continue; }
  const html = read(f);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || "";
  const desc = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || "";
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (canon !== u) problems.push(u + " canonical " + canon);
  if (!title.includes(BRAND)) problems.push(u + " title lacks brand");
  if (title.length < 20 || title.length > 80) problems.push(u + " title length " + title.length);
  // The approved v36 site uses its one-sentence page introductions as descriptions, so short ones are expected.
  if (desc.length < 25 || desc.length > 175) problems.push(u + " description length " + desc.length);
  if (/<meta[^>]+name="robots"[^>]+noindex/i.test(html)) problems.push(u + " noindex");
  if (!/<html lang="en">/.test(html)) problems.push(u + " lang");
  if (u !== SITE && (html.match(/<h1[\s>]/g) || []).length !== 1) problems.push(u + " h1 count");
  if (!/<meta property="og:site_name" content="SOS Emergency Solutions">/.test(html)) problems.push(u + " og:site_name");
  titles.set(title, (titles.get(title) || 0) + 1); descs.set(desc, (descs.get(desc) || 0) + 1);
  // structured data
  const blocks = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (!blocks.length) { ldProblems.push(u + " no structured data"); continue; }
  for (const b of blocks) {
    let data; try { data = JSON.parse(b); } catch { ldProblems.push(u + " invalid JSON-LD"); continue; }
    if (data["@context"] !== "https://schema.org" || !Array.isArray(data["@graph"])) { ldProblems.push(u + " bad @context/@graph"); continue; }
    const text = html.replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<[^>]+>/g, " ").replace(/&amp;/g, "&").replace(/&#39;|&apos;/g, "'").replace(/&quot;/g, '"').replace(/\s+/g, " ");
    for (const node of data["@graph"]) {
      for (const ref of ["isPartOf", "publisher", "author"]) if (node[ref] && !String(node[ref]["@id"] || "").startsWith(SITE)) ldProblems.push(u + " " + ref);
      if ((node.url || node["@id"] || "").startsWith && node.url && node.url !== u && node["@type"] !== "WebSite" && node["@type"] !== "Organization") ldProblems.push(u + " node url " + node.url);
      if (node["@type"] === "Article" && !text.includes(node.headline)) ldProblems.push(u + " headline not visible");
      if (node["@type"] === "BreadcrumbList" && node.itemListElement.at(-1).item !== u) ldProblems.push(u + " breadcrumb end");
      if (node["@type"] === "Organization") {
        if (node.name !== BRAND) ldProblems.push(u + " org name");
        for (const s of node.sameAs || []) if (!/^https:\/\//.test(s)) ldProblems.push(u + " sameAs");
      }
      if (node["@type"] === "FAQPage") {
        faqPages++;
        for (const q of node.mainEntity) {
          if (!text.includes(q.name)) ldProblems.push(u + " question not visible: " + q.name);
          if (!text.includes(q.acceptedAnswer.text)) ldProblems.push(u + " answer not visible: " + q.name);
        }
      }
    }
  }
}
check("every sitemap page: own canonical, brand in title, sensible title and description, one h1, indexable, English", problems.length === 0, problems.slice(0, 4).join(" | "));
check("no two pages share a title or description", [...titles.values(), ...descs.values()].every((n) => n === 1));
check("every sitemap page has valid structured data that matches what the page shows", ldProblems.length === 0, ldProblems.slice(0, 4).join(" | "));
void faqPages;

// ---------- brand and identity ----------
const identity = JSON.parse(read("tools/site-identity.json"));
const index = read("index.html");
check("home page names the organization once in structured data, as independent of government", (index.match(/"@type":"Organization"/g) || []).length === 1 && index.includes("Not affiliated with any government agency"));
check("no fabricated profiles: sameAs is empty or https links the owner added", (identity.sameAs || []).every((s) => /^https:\/\//.test(s)));
check("verification tags appear only when a code is configured",
  (!!identity.googleSiteVerification === /google-site-verification/.test(index)) && (!!identity.bingSiteVerification === /msvalidate\.01/.test(index)));
check("no government endorsement wording in structured data or titles", !/official (government|FEMA)|endorsed by|approved by (FEMA|the CDC|Red Cross)/i.test(urls.map((u) => read(fileFor(u)).match(/<head>[\s\S]*<\/head>/)[0]).join(" ")));
check("no registered trademark symbol in titles or structured data", !urls.some((u) => /®/.test(read(fileFor(u)).match(/<head>[\s\S]*<\/head>/)[0])));

// ---------- privacy: personal information is never in an address or a crawlable file ----------
const app = read("js/app.js");
check("personal information is kept in this device's storage only (no network calls in the app)", !/\bfetch\(|XMLHttpRequest|sendBeacon|navigator\.sendBeacon/.test(app));
check("app routes use # addresses, so nothing typed becomes part of a URL", !/history\.(push|replace)State\([^)]*(name|phone|med|note)/i.test(app) && !/[?&](name|phone|dob|med)=/i.test(sitemap));
check("no crawlable page contains form fields for personal or medical details", !urls.filter((u) => u !== SITE).some((u) => /<(input|textarea|form)[\s>]/.test(read(fileFor(u)))));

console.log(failed ? `\n${failed} check(s) failed` : "\nall search and AI discovery checks passed");
process.exit(failed ? 1 : 0);
