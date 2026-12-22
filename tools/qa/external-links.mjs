#!/usr/bin/env node
// Checks every outside link the site shows (official guidance, 2-1-1, retailer searches) and reports
// its HTTP status. Network-dependent, so it is run on demand and its result recorded, not run in CI.
//   node tools/qa/external-links.mjs            all outside links
//   node tools/qa/external-links.mjs --no-shop  skip retailer search links
// Some federal sites (cdc.gov, ready.gov, fema.gov, foodsafety.gov, fsis.usda.gov, cpsc.gov) refuse automated
// clients from cloud networks with HTTP 403; those are listed separately as "refused automated check",
// not as broken, and need a person or another network to confirm.
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const noShop = process.argv.includes("--no-shop");
const files = ["js/sections.js", "js/products.js", "js/app.js", "privacy.html", ...fs.readdirSync(path.join(ROOT, "guides")).map((f) => "guides/" + f)];
const urls = new Set();
for (const f of files) for (const m of fs.readFileSync(path.join(ROOT, f), "utf8").matchAll(/https:\/\/[^\s"'<>)\\]+/g)) {
  const u = m[0].replace(/[.,;]+$/, "").replace(/&amp;/g, "&");
  if (/geargaragedoor-sys\.github\.io|schema\.org|w3\.org|static\.cloudflareinsights/.test(u)) continue;
  if (noShop && /amazon\.|walmart\.|target\.com|homedepot|lowes/.test(u)) continue;
  urls.add(u);
}
const BOT_WALL = /(^|\.)(cdc\.gov|ready\.gov|fema\.gov|foodsafety\.gov|fsis\.usda\.gov|cpsc\.gov)$/;
const res = { ok: [], refused: [], broken: [] };
const list = [...urls].sort();
const one = async (u) => {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(u, { redirect: "follow", headers: { "User-Agent": "Mozilla/5.0 (link check)" }, signal: AbortSignal.timeout(20000) });
      const host = new URL(u).hostname;
      if (r.ok) return res.ok.push(u);
      if ((r.status === 403 || r.status === 401 || r.status === 429) && (BOT_WALL.test(host) || /amazon\./.test(host))) return res.refused.push(`${r.status} ${u}`);
      if (attempt) return res.broken.push(`${r.status} ${u}`);
    } catch (e) { if (attempt) return res.broken.push(`error ${u} (${e.cause?.code || e.name})`); }
  }
};
for (let i = 0; i < list.length; i += 6) await Promise.all(list.slice(i, i + 6).map(one));
console.log(`${list.length} outside links: ${res.ok.length} answer OK, ${res.refused.length} refused automated check, ${res.broken.length} broken or unreachable`);
if (res.refused.length) console.log("Refused automated check (confirm by hand):\n  " + res.refused.join("\n  "));
if (res.broken.length) console.log("Broken or unreachable:\n  " + res.broken.join("\n  "));
process.exit(res.broken.length ? 1 : 0);
