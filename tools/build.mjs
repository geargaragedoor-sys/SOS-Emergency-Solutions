#!/usr/bin/env node
// SOS Emergency Solutions — build step for search engines, security and privacy.
// No dependencies. Run from the repository root:
//   node tools/build.mjs          write the files
//   node tools/build.mjs --check  fail if any written file is out of date (used by tests)
// It writes: the <head> block of index.html (security policy, canonical, sharing tags, structured data),
// guides/*.html (one crawlable page per guide), privacy.html, sitemap.xml (with last-changed dates kept in
// tools/page-dates.json), robots.txt and the IndexNow key file named in tools/site-identity.json.
// The interactive app (index.html + js/) is not otherwise changed.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const CHECK = process.argv.includes("--check");
const PRIVACY_UPDATED = "December 30, 2026";
const DIAL = [["911", "Life-threatening emergencies"], ["211", "Community assistance"], ["988", "Mental health crisis (call or text)"]];
const NOT_GUIDES = new Set(["home", "contacts", "medical", "inventory", "prepared", "resources"]);

const sandbox = { window: {} };
vm.createContext(sandbox);
for (const f of ["js/config.js", "js/products.js", "js/catalog.js", "js/sections.js", "js/master-checklist.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sandbox, { filename: f });
const CONFIG = sandbox.window.SOS_CONFIG;
const SECTIONS = sandbox.window.SOS_SECTIONS;
const PMAP = sandbox.window.SOS_PRODUCT_MAP;
const SITE = CONFIG.siteUrl.replace(/\/?$/, "/");
const IDENTITY = JSON.parse(fs.readFileSync(path.join(ROOT, "tools/site-identity.json"), "utf8"));
const TOKEN = /^[A-Za-z0-9_-]{10,100}$/;
for (const k of ["googleSiteVerification", "bingSiteVerification"]) if (IDENTITY[k] && !TOKEN.test(IDENTITY[k])) throw new Error("tools/site-identity.json: " + k + " is not a verification code");
for (const u of IDENTITY.sameAs || []) if (!/^https:\/\/[^\s"<>]+$/.test(u)) throw new Error("tools/site-identity.json: sameAs must be https URLs");
if (IDENTITY.indexNowKey && !/^[a-f0-9]{32}$/.test(IDENTITY.indexNowKey)) throw new Error("tools/site-identity.json: indexNowKey must be 32 lowercase hex characters");
const DESCRIPTIONS = IDENTITY.descriptions || {};
const analyticsOn = CONFIG.analytics && CONFIG.analytics.provider === "cloudflare" && /^[a-f0-9]{32}$/.test(CONFIG.analytics.cloudflareToken || "");

// JSON-LD inside <script>: escape "<" so text can never close the element.
const jsonLd = (o) => JSON.stringify(o).replace(/</g, "\\u003c");
const esc = (s) => String(s == null ? "" : s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const guides = SECTIONS.filter((s) => !NOT_GUIDES.has(s.id));
const plainTitle = (s) => s.title.replace(/\s*·\s*/g, ": ");
const describe = (s) => {
  if (DESCRIPTIONS[s.id]) return DESCRIPTIONS[s.id];
  const d = [s.purpose, s.lede].filter(Boolean).join(" ");
  return d.length > 158 ? d.slice(0, 155).replace(/\s+\S*$/, "") + "…" : d;
};

let changed = 0;
const built = {}; // rel -> content, for the sitemap's last-changed dates
function write(rel, content) {
  built[rel] = content;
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
const ld = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebSite", "@id": SITE + "#website", url: SITE, name: "SOS Emergency Solutions", description: "Free, practical emergency preparedness for apartments, condos, dorms, seniors and smaller homes.", inLanguage: "en-US", publisher: { "@id": SITE + "#org" } },
    Object.assign(
      { "@type": "Organization", "@id": SITE + "#org", name: "SOS Emergency Solutions", url: SITE, logo: SITE + "assets/logo.svg", slogan: "Be prepared, not scared.",
        description: "An independent, free emergency preparedness guide. Not affiliated with any government agency." },
      (IDENTITY.sameAs || []).length ? { sameAs: IDENTITY.sameAs } : {})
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
function page({ rel, title, description, canonical, body, depth, ld }) {
  const up = depth ? "../" : "";
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta http-equiv="Content-Security-Policy" content="${staticCsp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="theme-color" content="#0b2a5b">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<link rel="canonical" href="${canonical}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="SOS Emergency Solutions">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${canonical}">
<meta property="og:image" content="${shareImg}">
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
<footer class="static-foot"><ul class="dial sos-quick-numbers"><li><a href="tel:911"><strong>911</strong><span>Emergency assistance</span></a></li><li><a href="tel:211"><strong>211</strong><span>Community assistance</span></a></li></ul><p><a href="https://www.211.org/">Find local community resources at 211.org</a></p><p>SOS Emergency Solutions is an independent guide and is not affiliated with any government agency. It is general preparedness information, not medical, legal or professional advice. For an immediate emergency in the United States, call 911.</p>
<p><a href="${up}index.html">Interactive guide</a> · <a href="${up}guides/">All guides</a> · <a href="${up}privacy.html">Privacy</a> · <a href="${up}guides/review-standards.html">Content Review &amp; Safety Standards</a> · <a href="${up}guides/contact.html">Contact Us</a></p></footer>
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
    if (b.type === "fold") return `<h3>${esc(b.title)}</h3><ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join("")}</ul>`;
    if (b.type === "table") return `<table><thead><tr>${b.head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead><tbody>${b.rows.map((r) => `<tr>${r.map((c, i) => i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`).join("")}</tr>`).join("")}</tbody></table>`;
    if (b.type === "xref") return `<ul>${b.items.map((x) => `<li><a href="${NOT_GUIDES.has(x[0]) ? "../index.html#" + x[0] : x[0] + ".html"}">${esc(x[1])}</a></li>`).join("")}</ul>`;
    if (b.type === "print") return "";
    if (b.type === "blanks") return (b.title ? `<h2>${esc(b.title)}</h2>` : "") + (b.note ? `<p>${esc(b.note)}</p>` : "") + `<ul class="blanks">${b.rows.map((r) => `<li>${r.map((l) => `${esc(l)} ________________________`).join(" &nbsp; ")}</li>`).join("")}</ul>`;
    if (b.type === "dial") return `<ul class="dial">${(b.items || DIAL).map((d) => `<li><a href="${esc(d[2] || "tel:" + d[0])}"><strong${d[0].length > 6 ? ' class="long"' : ""}>${esc(d[0])}</strong><span>${esc(d[1])}</span></a>${d[3] ? `<a href="${esc(d[3])}">Text ${esc(d[0])}</a>` : ""}</li>`).join("")}</ul>`;
    if (b.type === "directory") return (b.title ? `<h2>${esc(b.title)}</h2>` : "") + `<table><thead><tr><th scope="col">I need help with…</th><th scope="col">Where to go</th></tr></thead><tbody>${b.rows.map((r) => `<tr><th scope="row">${esc(r.need)}</th><td>${r.where.map((w) => typeof w === "string" ? esc(w) : `<a href="${esc(w.url)}" rel="noopener noreferrer">${esc(w.label)}</a>`).join(" • ")}</td></tr>`).join("")}</tbody></table>`;
    if (b.type === "calc") return `<p class="tip">The interactive version of this guide includes a drinking-water calculator.</p>`;
    if (b.type === "group") {
      const items = (b.items || []).map((i) => `<li>${esc(i.text)}</li>`).join("");
      const prods = (b.productIds || []).map(productHtml).join("");
      return `<section class="group"><h3>${esc(b.title)}</h3>${b.lead ? `<p>${esc(b.lead)}</p>` : ""}${items ? `<ul>${items}</ul>` : ""}${prods ? `<ul class="products">${prods}</ul>` : ""}</section>`;
    }
    return "";
  }).join("\n");
}

// Headings must not skip a level: with no h2 before them, block titles become h2.
function fixHeadings(html, hasH2) {
  let seen = hasH2;
  return html.replace(/<(\/?)h([23])>/g, (m, close, n) => {
    if (n === "2") { seen = true; return m; }
    return seen ? m : `<${close}h2>`;
  });
}

// Structured data for the static pages. It only describes what each page visibly shows.
const pageRefs = { isPartOf: { "@id": SITE + "#website" }, publisher: { "@id": SITE + "#org" }, inLanguage: "en-US" };
const articleLd = (url, headline, description) => ({ "@type": "Article", "@id": url + "#article", url, mainEntityOfPage: url, headline, description, image: shareImg, author: { "@id": SITE + "#org" }, ...pageRefs });
const crumbsLd = (items) => ({ "@type": "BreadcrumbList", itemListElement: items.map(([name, item], i) => ({ "@type": "ListItem", position: i + 1, name, item })) });

// The consolidated Master Preparedness Checklist (js/master-checklist.js), as plain lists for the static pages.
const staticName = (s) => s.nav || plainTitle(s);
const MASTER = sandbox.window.SOS_MASTER_CHECKLIST;
const MASTER_LISTS = MASTER.flatMap((g) => g.lists);
const listFor = (id) => MASTER_LISTS.find((l) => l.id === id) || MASTER_LISTS.find((l) => l.pages.includes(id));
const listCount = (l) => l.subs.reduce((n, sub) => n + sub.items.length, 0);
function staticList(l, h) {
  let out = l.subs.map((sub) => (sub.title ? `<${h}>${esc(sub.title)}</${h}>` : "") + `<ul class="checks">${sub.items.map((c) => `<li>${esc(c.text)}</li>`).join("")}</ul>`).join("");
  const from = l.blanksFrom && SECTIONS.find((x) => x.id === l.blanksFrom);
  const bl = from && from.printable && from.printable.blanks;
  if (bl) out += blocksHtml([{ type: "blanks", ...bl, title: "" }]).replace("<ul", `<${h}>${esc(bl.title)}</${h}><ul`);
  return out;
}
function masterStatic() {
  return `<p>Start with the household essentials. Then add the lists for your household and needs. Each item appears once.</p>` +
    MASTER.map((g) => `<h2>${esc(g.title)}</h2>` + g.lists.map((l) => {
      const guide = l.id.startsWith("core-") ? null : guides.find((x) => l.pages.includes(x.id));
      return `<h3 id="${l.id}">${esc(l.title)}</h3>` + staticList(l, "h4") + (guide ? `<p><a href="${guide.id}.html">Open ${esc(staticName(guide))}</a></p>` : "");
    }).join("")).join("");
}

// Pat's product list (js/catalog.js) as plain lists. Links that are on hold or not yet checked are left out here too.
function catalogStatic() {
  return `<p>As an Amazon Associate I earn from qualifying purchases.</p>` + sandbox.window.SOS_CATALOG.map((c) => `<h2>${esc(c.title)}</h2><ul>${c.items.map((i) =>
    `<li>${esc(i.name)} — ${i.status ? (i.status === "hold" ? "link on hold until this fuel-burning product is verified" : "link verification pending") : `<a href="${esc(i.url)}" target="_blank" rel="sponsored noopener noreferrer" aria-label="View on Amazon (paid link): ${esc(i.name)}">View on Amazon (paid link)</a>`}</li>`).join("")}</ul>`).join("");
}

for (const s of guides) {
  const canonical = `${SITE}guides/${s.id}.html`;
  // Final navigation revision: every checklist is on the Master Preparedness Checklist (guides/checklist.html).
  // Other guides link to their part of it, as the app does.
  const cl = listFor(s.id);
  const checklist = s.id === "checklist" ? masterStatic()
    : ((s.printable && (s.printable.before || []).length ? `<h2>${esc(s.printable.title)}</h2>` + blocksHtml(s.printable.before).replace(/<(\/?)h2>/g, "<$1h3>") : "") +
      (cl ? `<p class="open-app"><a href="checklist.html#${cl.id}">${esc(cl.id.startsWith("core-") ? "Household essentials: " + cl.title.toLowerCase() : cl.title + " checklist")}: ${listCount(cl)} items on the Master Preparedness Checklist</a></p>` : ""));
  const body = `<p class="crumb"><a href="./">All guides</a></p>
<h1>${esc(plainTitle(s))}</h1>
${s.lede ? `<p class="lede">${esc(s.lede)}</p>` : ""}
${s.purpose ? `<p><strong>Purpose.</strong> ${esc(s.purpose)}</p>` : ""}
${s.buying ? `<p><strong>Buying guidance.</strong> ${esc(s.buying)}</p>` : ""}
${s.kind === "policy" ? `<p class="open-app"><a class="btn-red" href="../index.html#${s.id}">Open this page in the app</a></p>` : `<p class="open-app"><a class="btn-red" href="../index.html#${s.id}">Open the interactive version</a> <span>Tick items off, save your plan on this device and use it offline.</span></p>`}
${checklist}
${s.kind === "products" ? catalogStatic() : s.id === "checklist" ? "" : fixHeadings(blocksHtml(s.blocks), !!checklist)}
${["sos12","winter-ice"].includes(s.id) ? blocksHtml([{type:"dial",items:[["511","Road & travel information where available"]]}]) : ["seniors","athomecare"].includes(s.id) ? blocksHtml([{type:"dial",items:[["711","Telephone relay services"]]}]) : ""}`;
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
  ld: [{ "@type": "CollectionPage", "@id": `${SITE}guides/#page`, url: `${SITE}guides/`, name: "All emergency preparedness guides", ...pageRefs }, crumbsLd([["Home", SITE], ["All guides", `${SITE}guides/`]])],
  depth: 1,
  body: `<h1>All guides</h1><p class="lede">Free, practical preparedness for apartments, condos, dorms, seniors and smaller homes.</p>
${Object.entries(groups).map(([g, list]) => `<h2>${esc(g)}</h2><ul class="guide-list">${list.map((s) => `<li><a href="${s.id}.html">${esc(plainTitle(s))}</a>${s.purpose ? ` — ${esc(s.purpose)}` : ""}</li>`).join("")}</ul>`).join("\n")}`
}));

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
<p>The guides link to government and other official sources. Our product page links to Amazon. Those websites have their own privacy policies. As an Amazon Associate I earn from qualifying purchases.</p>
<h2>Children</h2>
<p>The guide is for a general audience and does not knowingly collect information from anyone, including children under 13.</p>
<h2>Changes</h2>
<p>If this policy changes, the date above changes with it.</p>
${CONFIG.contactEmail ? `<h2>Contact</h2><p>Questions about privacy: <a href="mailto:${esc(CONFIG.contactEmail)}">${esc(CONFIG.contactEmail)}</a></p>` : ""}`;
write("privacy.html", page({ rel: "privacy.html", title: "Privacy | SOS Emergency Solutions", description: "SOS Emergency Solutions does not collect personal information. What you enter stays on your device.", canonical: `${SITE}privacy.html`, body: privacyBody, depth: 0,
  ld: [{ "@type": "WebPage", "@id": `${SITE}privacy.html#page`, url: `${SITE}privacy.html`, name: "Privacy", ...pageRefs }] }));

// ---------- sitemap and robots ----------
const urls = [SITE, `${SITE}guides/`, ...guides.map((s) => `${SITE}guides/${s.id}.html`), `${SITE}privacy.html`];
// Last-changed date per page: a fingerprint of what the page shows. When the fingerprint changes, the date
// becomes today (UTC). The home page is the app, so its fingerprint covers the files that make up its content.
const fileOf = (u) => { const r = u.slice(SITE.length); return !r ? "index.html" : r.endsWith("/") ? r + "index.html" : r; };
const fingerprint = (u) => {
  const rel = fileOf(u);
  const parts = rel === "index.html" ? ["index.html", "js/sections.js", "js/master-checklist.js", "js/products.js", "js/catalog.js", "js/app.js", "css/site.css"].map((f) => built[f] || fs.readFileSync(path.join(ROOT, f), "utf8")) : [built[rel]];
  return crypto.createHash("sha256").update(parts.join("\u0000")).digest("hex").slice(0, 16);
};
const datesFile = "tools/page-dates.json";
const oldDates = fs.existsSync(path.join(ROOT, datesFile)) ? JSON.parse(fs.readFileSync(path.join(ROOT, datesFile), "utf8")) : {};
const today = new Date().toISOString().slice(0, 10);
const dates = {};
for (const u of urls) { const f = fingerprint(u); const o = oldDates[fileOf(u)]; dates[fileOf(u)] = o && o.hash === f ? o : { hash: f, date: today }; }
write(datesFile, JSON.stringify(dates, null, 1) + "\n");
write("sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${u}</loc><lastmod>${dates[fileOf(u)].date}</lastmod></url>`).join("\n")}\n</urlset>\n`);
// IndexNow: Bing, Yandex, Seznam, Naver and others accept update notices from a site that publishes its key.
// .github/workflows/indexnow.yml sends the notice after each publish (tools/indexnow.mjs).
if (IDENTITY.indexNowKey) write(`${IDENTITY.indexNowKey}.txt`, IDENTITY.indexNowKey);
// Crawlers read robots.txt only at the root of a domain. On the github.io project address this file is
// ignored, so the sitemap must be submitted in Google Search Console; with a custom domain it takes effect.
const BASE = new URL(SITE).pathname;
write("robots.txt", `User-agent: *\nAllow: ${BASE}\n\nSitemap: ${SITE}sitemap.xml\n`);

if (CHECK && changed) { console.error(changed + " built file(s) out of date. Run: node tools/build.mjs"); process.exit(1); }
console.log(CHECK ? "build: all generated files up to date" : `build: done (${guides.length} guide pages)`);
