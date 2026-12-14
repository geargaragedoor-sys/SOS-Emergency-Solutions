#!/usr/bin/env node
// SOS Emergency Solutions — build step for search engines, security and privacy.
// No dependencies. Run from the repository root:
//   node tools/build.mjs          write the files
//   node tools/build.mjs --check  fail if any written file is out of date (used by tests)
// It writes: the <head> block of index.html (security policy, canonical, sharing tags, structured data),
// guides/*.html (one crawlable page per guide), privacy.html, sitemap.xml and robots.txt.
// The interactive app (index.html + js/) is not otherwise changed.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
import { FAQ, ABOUT, FAQ_UPDATED } from "./faq.mjs";
import * as DRAFT from "./drafts/after-disaster.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const PRIVACY_UPDATED = "December 13, 2026";
const NOT_GUIDES = new Set(["home", "contacts", "medical", "inventory"]);

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["js/config.js", "js/products.js", "js/sections.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox, { filename: f });
const CONFIG = sandbox.window.SOS_CONFIG;
const SECTIONS = sandbox.window.SOS_SECTIONS;
const PMAP = sandbox.window.SOS_PRODUCT_MAP;
const SITE = CONFIG.siteUrl.replace(/\/?$/, "/");
const IDENTITY = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/site-identity.json"), "utf8"));
const TOKEN = /^[A-Za-z0-9_-]{10,100}$/;
for (const k of ["googleSiteVerification", "bingSiteVerification"]) if (IDENTITY[k] && !TOKEN.test(IDENTITY[k])) throw new Error("tools/site-identity.json: " + k + " is not a verification code");
for (const u of IDENTITY.sameAs || []) if (!/^https:\/\/[^\s"<>]+$/.test(u)) throw new Error("tools/site-identity.json: sameAs must be https URLs");
const analyticsOn = CONFIG.analytics && CONFIG.analytics.provider === "cloudflare" && /^[a-f0-9]{32}$/.test(CONFIG.analytics.cloudflareToken || "");

// JSON-LD inside <script>: escape "<" so text can never close the element.
const jsonLd = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const guides = SECTIONS.filter((s) => !NOT_GUIDES.has(s.id));
const plainTitle = (s) => s.title.replace(/\s*·\s*/g, ": ");
const describe = (s) => {
  const d = [s.purpose, s.lede].filter(Boolean).join(" ");
  return d.length > 158 ? d.slice(0, 155).replace(/\s+\S*$/, "") + "…" : d;
};

let changed = 0;
function write(rel, content) {
  const file = path.join(ROOT, rel);
  const old = fs.existsSync(file) ? fs.readFileSync(file, "utf8") : null;
  if (old === content) return;
  changed++;
  if (CHECK) { console.log("out of date: " + rel); return; }
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content);
  console.log("wrote " + rel);
}

// ---------- index.html head ----------
const indexPath = "index.html";
let index = fs.readFileSync(path.join(ROOT, indexPath), "utf8");
const inline = index.match(/<!-- \/build:head -->\n<script>([\s\S]*?)<\/script>/);
if (!inline) throw new Error("index.html: inline route script must follow the build:head block");
const hash = crypto.createHash("sha256").update(inline[1]).digest("base64");
const csp = (scripts) => [
  "default-src 'self'",
  "script-src " + scripts,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'" + (analyticsOn ? " https://cloudflareinsights.com" : ""),
  "manifest-src 'self'",
  "worker-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'"
].join("; ");
const appCsp = csp("'self' 'sha256-" + hash + "'" + (analyticsOn ? " https://static.cloudflareinsights.com" : ""));
const shareImg = SITE + "assets/photos/hero-share.jpg";
const ORG = Object.assign(
  { "@type": "Organization", "@id": SITE + "#org", name: "SOS Emergency Solutions", url: SITE, logo: SITE + "assets/logo.svg", slogan: ["Be prepared, not scared.", "Prepare Today. Protect Tomorrow."],
    description: "An independent, free emergency preparedness guide founded on a People Before Profit commitment: preparedness should not be a luxury; it should be accessible to everyone. Not affiliated with any government agency." },
  (IDENTITY.sameAs || []).length ? { sameAs: IDENTITY.sameAs } : {}
);
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "SOS Emergency Solutions", description: "Free, practical emergency preparedness for apartments, condos, dorms, seniors and smaller homes.", inLanguage: "en-US", publisher: { "@id": SITE + "#org" } },
    ORG
  ]
};
const head = [
  `<meta http-equiv="Content-Security-Policy" content="${appCsp}">`,
  `<meta name="referrer" content="strict-origin-when-cross-origin">`,
  `<link rel="canonical" href="${SITE}">`,
  `<meta property="og:url" content="${SITE}">`,
  `<meta property="og:site_name" content="SOS Emergency Solutions">`,
  `<meta property="og:image:width" content="1200">`,
  `<meta property="og:image:height" content="630">`,
  `<meta property="og:image:alt" content="Home emergency kit with first aid bag, water, lantern and radio">`,
  `<meta name="twitter:card" content="summary_large_image">`,
  `<meta name="twitter:image" content="${shareImg}">`,
  ...(IDENTITY.googleSiteVerification ? [`<meta name="google-site-verification" content="${IDENTITY.googleSiteVerification}">`] : []),
  ...(IDENTITY.bingSiteVerification ? [`<meta name="msvalidate.01" content="${IDENTITY.bingSiteVerification}">`] : []),
  `<script type="application/ld+json">${jsonLd(ld)}</script>`
].join("\n");
index = index.replace(/(<!-- build:head[^>]*-->\n)[\s\S]*?(<!-- \/build:head -->)/, `$1${head}\n$2`);
index = index.replace(/<meta property="og:image" content="[^"]*">/, `<meta property="og:image" content="${shareImg}">`);
write(indexPath, index);

// ---------- static pages ----------
const staticCsp = csp("'none'");
function page({ rel, title, description, canonical, body, depth, ld, noindex }) {
  const up = "../".repeat(depth || 0);
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="${staticCsp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0b2a5b">
${noindex ? `<meta name="robots" content="noindex, nofollow">\n` : ""}<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${canonical ? `<link rel="canonical" href="${canonical}">\n` : ""}<meta property="og:type" content="article">
<meta property="og:site_name" content="SOS Emergency Solutions">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${canonical}">\n` : ""}<meta property="og:image" content="${shareImg}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${up}assets/mark.svg" type="image/svg+xml">
<link rel="stylesheet" href="${up}css/site.css">
<link rel="stylesheet" href="${up}css/static.css">
${ld ? `<script type="application/ld+json">${jsonLd({ "@context": "https://schema.org", "@graph": ld })}</script>\n` : ""}</head>
<body class="static-page">
<a class="skip" href="#content">Skip to content</a>
<header class="static-head"><div class="static-bar">
<a href="${up}index.html" class="static-brand"><img src="${up}assets/logo.svg" alt="SOS Emergency Solutions home" width="170" height="61"></a>
<nav aria-label="Site"><a href="${up}index.html">Interactive guide</a><a href="${up}guides/">All guides</a><a href="${up}privacy.html">Privacy</a></nav>
</div></header>
<main id="content" class="static-main">
${body}
</main>
<footer class="static-foot"><p>SOS Emergency Solutions is an independent guide and is not affiliated with any government agency. It is general preparedness information, not medical, legal or professional advice. For an immediate emergency in the United States, call 911.</p>
<p><a href="${up}index.html">Interactive guide</a> · <a href="${up}guides/">All guides</a> · <a href="${up}privacy.html">Privacy</a></p></footer>
</body>
</html>
`;
}

function productHtml(id) {
  const p = PMAP[id];
  if (!p) return "";
  return `<li><strong>${esc(p.name)}</strong>${p.what ? " — " + esc(p.what.replace(/^[^—]*—\s*/, "")) : ""}${p.cost ? ` <span class="cost">${esc(p.cost)}</span>` : ""}${p.hold ? ` <em class="hold">Held pending safety verification.</em>` : ""}${p.safety ? `<br><span class="safety-line">${esc(p.safety)}</span>` : ""}</li>`;
}
function blocksHtml(blocks) {
  return (blocks || []).map((b) => {
    if (b.type === "p") return `<p>${esc(b.text)}</p>`;
    if (b.type === "h") return `<h2>${esc(b.text)}</h2>`;
    if (b.type === "warn") return `<div class="warning">${esc(b.text)}</div>`;
    if (b.type === "tip") return `<div class="tip">${esc(b.text)}</div>`;
    if (b.type === "list") return (b.title ? `<h3>${esc(b.title)}</h3>` : "") + `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    if (b.type === "links") return `<ul>${b.items.map((l) => `<li><a href="${esc(l.url)}" rel="noopener noreferrer">${esc(l.label)}</a></li>`).join("")}</ul>`;
    if (b.type === "calc") return `<p class="tip">The interactive version of this guide includes a drinking-water calculator.</p>`;
    if (b.type === "group") {
      const items = (b.items || []).map((i) => `<li>${esc(i.text)}</li>`).join("");
      const prods = (b.productIds || []).map(productHtml).join("");
      return `<section class="group"><h3>${esc(b.title)}</h3>${b.lead ? `<p>${esc(b.lead)}</p>` : ""}${items ? `<ul>${items}</ul>` : ""}${prods ? `<ul class="products">${prods}</ul>` : ""}</section>`;
    }
    return "";
  }).join("\n");
}

// Structured data for the static pages. It only describes what each page visibly shows.
const pageRefs = { isPartOf: { "@id": SITE + "#website" }, publisher: { "@id": SITE + "#org" }, inLanguage: "en-US" };
const articleLd = (url, headline, description) => ({ "@type": "Article", "@id": url + "#article", url, mainEntityOfPage: url, headline, description, image: shareImg, author: { "@id": SITE + "#org" }, ...pageRefs });
const crumbsLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

for (const s of guides) {
  const canonical = `${SITE}guides/${s.id}.html`;
  const checklist = (s.checklist || []).length ? `<h2>Start here</h2><ul class="checks">${s.checklist.map((c) => `<li>${esc(c.text)}</li>`).join("")}</ul>` : "";
  const body = `<p class="crumb"><a href="./">All guides</a></p>
<h1>${esc(plainTitle(s))}</h1>
${s.lede ? `<p class="lede">${esc(s.lede)}</p>` : ""}
${s.purpose ? `<p><strong>Purpose.</strong> ${esc(s.purpose)}</p>` : ""}
${s.buying ? `<p><strong>Buying guidance.</strong> ${esc(s.buying)}</p>` : ""}
<p class="open-app"><a class="btn-red" href="../index.html#${s.id}">Open the interactive version</a> <span>Tick items off, save your plan on this device and use it offline.</span></p>
${checklist}
${blocksHtml(s.blocks)}`;
  const description = describe(s) || "Practical emergency preparedness guide.";
  write(`guides/${s.id}.html`, page({ rel: `guides/${s.id}.html`, title: `${plainTitle(s)} | SOS Emergency Solutions`, description, canonical, body, depth: 1,
    ld: [articleLd(canonical, plainTitle(s), description), crumbsLd([["Home", SITE], ["All guides", `${SITE}guides/`], [plainTitle(s), canonical]])] }));
}
const groups = {};
for (const s of guides) (groups[s.menu || "Guides"] = groups[s.menu || "Guides"] || []).push(s);
write("guides/index.html", page({
  rel: "guides/index.html",
  title: "All emergency preparedness guides | SOS Emergency Solutions",
  description: "Every SOS Emergency Solutions guide: water, food, power, warmth, sanitation, medical, seniors, students, apartments, budget kits and safety.",
  canonical: `${SITE}guides/`,
  depth: 1,
  ld: [{ "@type": "CollectionPage", "@id": `${SITE}guides/#page`, url: `${SITE}guides/`, name: "All emergency preparedness guides", ...pageRefs }, crumbsLd([["Home", SITE], ["All guides", `${SITE}guides/`]])],
  body: `<h1>All guides</h1><p class="lede">Free, practical preparedness for apartments, condos, dorms, seniors and smaller homes.</p>
<p><a href="questions.html">Common emergency preparedness questions</a> — short answers with the public sources behind them.</p>
${Object.entries(groups).map(([g, list]) => `<h2>${esc(g)}</h2><ul class="guide-list">${list.map((s) => `<li><a href="${s.id}.html">${esc(plainTitle(s))}</a>${s.purpose ? ` — ${esc(s.purpose)}` : ""}</li>`).join("")}</ul>`).join("\n")}`
}));

// ---------- common questions ----------
{
  const csv = fs.readFileSync(path.join(ROOT, "docs/validation/VALIDATION-REGISTER.csv"), "utf8");
  const rows = new Map();
  for (const line of csv.split("\n").slice(1)) {
    const cells = [...line.matchAll(/"((?:[^"]|"")*)"|([^,]*)/g)].filter((m, i, a) => m.index === 0 || line[m.index - 1] === ",").map((m) => (m[1] != null ? m[1].replace(/""/g, '"') : m[2]));
    if (cells[0]) rows.set(cells[0], { sources: cells[7] || "", status: cells[10] || "" });
  }
  const siteText = ["js/sections.js", "js/products.js"].map((f) => fs.readFileSync(path.join(ROOT, f), "utf8")).join("\n").replace(/\\u2019|’/g, "'");
  const ids = new Set(guides.map((s) => s.id));
  for (const f of FAQ) {
    const r = rows.get(f.vr);
    if (!r || r.status !== "Consistent") throw new Error(`faq: ${f.vr} must be "Consistent" in the validation register (is ${r ? r.status : "missing"})`);
    for (const [, url] of f.sources) if (!r.sources.split(/\s+/).includes(url)) throw new Error(`faq: ${url} is not a source listed for ${f.vr}`);
    for (const phrase of f.site) if (!siteText.includes(phrase)) throw new Error(`faq: the guides do not say "${phrase}" (${f.vr})`);
    if (!ids.has(f.guide)) throw new Error(`faq: unknown guide ${f.guide}`);
  }
  const url = `${SITE}guides/questions.html`;
  const title = (id) => plainTitle(guides.find((s) => s.id === id));
  const all = FAQ.map((f) => ({ q: f.q, a: f.a })).concat(ABOUT);
  write("guides/questions.html", page({
    rel: "guides/questions.html",
    title: "Common emergency preparedness questions | SOS Emergency Solutions",
    description: "Short answers on emergency water, food in a power outage, generators, carbon monoxide, smoke alarms, space heaters, floods, lightning and pets, with public sources.",
    canonical: url,
    depth: 1,
    ld: [
      { "@type": "FAQPage", "@id": url + "#faq", url, name: "Common emergency preparedness questions", ...pageRefs,
        mainEntity: all.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
      crumbsLd([["Home", SITE], ["All guides", `${SITE}guides/`], ["Common questions", url]])
    ],
    body: `<p class="crumb"><a href="./">All guides</a></p>
<h1>Common emergency preparedness questions</h1>
<p class="lede">Short answers taken from our guides. Each one links the public sources it was checked against and the full guide. Last checked ${FAQ_UPDATED}.</p>
<p>This is general preparedness information, not medical or professional advice. Follow instructions from local officials and emergency services. For an immediate emergency in the United States, call 911.</p>
${FAQ.map((f) => `<section><h2>${esc(f.q)}</h2>
<p>${esc(f.a)}</p>
<p class="sources">Sources: ${f.sources.map(([label, href]) => `<a href="${esc(href)}" rel="noopener noreferrer">${esc(label)}</a>`).join("; ")}. Full guide: <a href="${f.guide}.html">${esc(title(f.guide))}</a>.</p></section>`).join("\n")}
<h2>About SOS Emergency Solutions</h2>
${ABOUT.map((f) => `<h3>${esc(f.q)}</h3>\n<p>${esc(f.a)}</p>`).join("\n")}
<p>More: <a href="../privacy.html">Privacy</a> · <a href="./">All guides</a> · <a href="../index.html">Interactive guide</a></p>`
  }));
}

// ---------- draft preview (not published: docs/ is excluded from GitHub Pages) ----------
{
  const G = DRAFT.GUIDE, SRC = DRAFT.SOURCES;
  const used = (sec) => [...new Set(sec.items.flatMap((i) => i.src))];
  // "I don't know where to start": questions in order, each with a plain link to its section (no script, no stored data).
  const plain = (id) => G.sections.find((x) => x.id === id).heading.replace(/^\d+\.\s*/, "");
  const start = (g) => `<section class="start" aria-labelledby="start-h">
<h2 id="start-h">${esc(g.start.heading)}</h2>
<p>${esc(g.start.intro)}</p>
<ol>${g.start.steps.map((st) => `<li><strong>${esc(st.q)}</strong><br>If no: ${esc(st.no)} <a href="#${esc(st.to)}">Go to ${esc(plain(st.to))}</a>${st.also ? ` · <a href="#${esc(st.also)}">Go to ${esc(plain(st.also))}</a>` : ""}</li>`).join("")}</ol>
<p>${esc(g.start.after)} <a href="#${esc(g.start.afterTo)}">Go to ${esc(plain(g.start.afterTo))}</a></p>
</section>`;
  const body = `<div class="warning"><strong>DRAFT for review. Not published.</strong> Built from official sources checked ${esc(DRAFT.CHECKED)}. Items marked "Needs review" must be cleared by a professional reviewer before publication. Research record: docs/recovery/AFTER-DISASTER-RESEARCH-2026-12-13.md (second pass: docs/recovery/RELEASE-READINESS.md)</div>
<h1>${esc(G.title)}</h1>
<p class="lede">${esc(G.lede)}</p>
<div class="warning">${esc(G.urgent)}</div>
${start(G)}
${G.sections.map((sec) => `<h2 id="${esc(sec.id)}">${esc(sec.heading)}</h2>
<p><em>${esc(sec.when)}</em></p>
<ul>${sec.items.map((i) => `<li>${esc(i.text)}${i.see ? ` <a href="../../guides/${i.see}.html">More in our guide</a>.` : ""}${i.region ? ` <em>(${esc(i.region)})</em>` : ""}${i.review ? ` <strong class="hold">Needs review: ${esc(i.review)}.</strong>` : ""}</li>`).join("")}</ul>
<p class="sources">Sources: ${used(sec).map((k) => `<a href="${esc(SRC[k].url)}" rel="noopener noreferrer">${esc(SRC[k].label)}</a>`).join("; ")}${sec.items.some((i) => i.ref) ? `; SOS validation register ${[...new Set(sec.items.flatMap((i) => i.ref || []))].join(", ")}` : ""}.</p>`).join("\n")}
<p>This is general information, not legal, medical, financial or professional advice. Programs and phone numbers can change; check the official source. SOS Emergency Solutions is not affiliated with any government agency or the American Red Cross.</p>`;
  write("docs/drafts/after-a-disaster-preview.html", page({ rel: "docs/drafts/after-a-disaster-preview.html", title: `DRAFT: ${G.title} | SOS Emergency Solutions`, description: G.lede.slice(0, 155), canonical: "", body, depth: 2, noindex: true }));
}

// ---------- privacy ----------
const aff = CONFIG.affiliate || {};
const privacyBody = `<h1>Privacy</h1>
<p class="lede">Last updated ${PRIVACY_UPDATED}.</p>
<h2>The short version</h2>
<p>SOS Emergency Solutions does not ask you to sign up, does not use cookies and does not collect your personal information. What you type stays on your device.</p>
<h2>Information you enter</h2>
<p>Checklist ticks, emergency contacts, the medical information form, your inventory, the water calculator and your display settings are saved only in your browser's storage on your own device (or inside the app on your phone or tablet). They are not sent to SOS Emergency Solutions or anyone else, and we cannot see them.</p>
<ul><li>Anyone who can open your device and browser can read them. Avoid shared computers for medical details.</li>
<li>Clearing your browser data, or uninstalling the app, deletes them. Print a copy if you need one. The medical form also has an Erase button.</li>
<li>The Android app turns off Google backup and device-to-device transfer for this information. On iPhone and iPad, your own iCloud or computer backup may include it if you have backups turned on.</li>
<li>Printing or sharing a page is your choice and goes where you send it.</li></ul>
<h2>Visitor statistics</h2>
${analyticsOn
  ? `<p>We count visits with Cloudflare Web Analytics, which does not use cookies or collect personal information and reports only totals, such as page views and country. Visitors whose browser sends Do Not Track or Global Privacy Control are not counted.</p>`
  : `<p>We do not use analytics, advertising or tracking tools.</p>`}
<h2>Hosting</h2>
<p>The website is delivered by GitHub Pages (GitHub, Inc.). Like any web host, GitHub may record technical information such as IP addresses to keep the service secure. See the <a href="https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" rel="noopener noreferrer">GitHub privacy statement</a>.</p>
<h2>Links to other websites</h2>
<p>Shopping links open retailer search pages, and some guides link to government sources. Those websites have their own privacy policies.${aff.enabled ? " " + esc(aff.disclosure) : " We do not earn commission from these links."}</p>
<h2>Children</h2>
<p>The guide is for a general audience and does not knowingly collect information from anyone, including children under 13.</p>
<h2>Changes</h2>
<p>If this policy changes, the date above changes with it.</p>
${CONFIG.contactEmail ? `<h2>Contact</h2><p>Questions about privacy: <a href="mailto:${esc(CONFIG.contactEmail)}">${esc(CONFIG.contactEmail)}</a></p>` : ""}`;
write("privacy.html", page({ rel: "privacy.html", title: "Privacy | SOS Emergency Solutions", description: "SOS Emergency Solutions does not collect personal information. What you enter stays on your device.", canonical: `${SITE}privacy.html`, body: privacyBody, depth: 0,
  ld: [{ "@type": "WebPage", "@id": `${SITE}privacy.html#page`, url: `${SITE}privacy.html`, name: "Privacy", ...pageRefs }] }));

// ---------- sitemap and robots ----------
const urls = [SITE, `${SITE}guides/`, ...guides.map((s) => `${SITE}guides/${s.id}.html`), `${SITE}guides/questions.html`, `${SITE}privacy.html`];
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n")}\n</urlset>\n`);
// Crawlers read robots.txt only at the root of a domain. On the github.io project address this file is
// ignored, so the sitemap must be submitted in Google Search Console; with a custom domain it takes effect.
const BASE = new URL(SITE).pathname;
write("robots.txt", `User-agent: *\nAllow: ${BASE}\n\nSitemap: ${SITE}sitemap.xml\n`);

if (CHECK && changed) { console.error(changed + " built file(s) out of date. Run: node tools/build.mjs"); process.exit(1); }
console.log(CHECK ? "build: all generated files up to date" : `build: done (${guides.length} guide pages)`);
