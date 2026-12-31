#!/usr/bin/env node
// Extracts every user-facing statement (29 sections, 260 products, checklists, First Five, calculator text)
// into docs/validation/content-inventory.csv with a stable ID, location and an automatic risk triage.
// The triage is keyword-based: it decides what must be checked first, it does not verify anything.
// Usage: node tools/validation/inventory.mjs
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import crypto from "node:crypto";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const sb = { window: {} }; vm.createContext(sb);
for (const f of ["js/products.js", "js/catalog.js", "js/sections.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sb);
const { SOS_SECTIONS: S, SOS_PRODUCTS: P, SOS_FIRST_FIVE: F5 } = sb.window;

const TOPICS = [
  ["carbon-monoxide", /carbon monoxide|\bCO\b|exhaust|idl(e|ing)/i, "Critical"],
  ["fuel-burning", /propane|butane|kerosene|sterno|gel fuel|canned heat|charcoal|grill|camp stove|fuel|flame|burner|candle|lighter|matches/i, "Critical"],
  ["fire-prevention", /\bfires?\b|smoke alarm|extinguisher|\bburn(s|ing)?\b|flammable|ignit/i, "Critical"],
  ["electrical", /generator|extension cord|outlet|watt|power station|space heater|electric heater|overload|circuit/i, "Critical"],
  ["batteries", /lithium|battery|batteries|power bank|charg/i, "High"],
  ["water-treatment", /bleach|purif|disinfect(ion)? .*water|boil|tablet.*water|water.*tablet|floodwater|contaminat/i, "Critical"],
  ["medical", /medication|medicine|dose|insulin|oxygen|first aid|wound|pharmac|prescription|allerg|epinephrine|CPR|aspirin|pain reliever|eye|contact lens|denture|hearing aid/i, "Critical"],
  ["food-safety", /refrigerat|freezer|perishable|40°F|spoil|expir|canned|shelf-stable|botulism|taste/i, "High"],
  ["evacuation", /evacuat|go bag|\bshelter|\bexits?\b|evacuation route/i, "High"],
  ["weather", /\b(lightning|thunder\w*|tornado\w*|hurricane\w*|flood\w*|winter storms?|ice storms?|icy|heat waves?|extreme heat|high winds?|windstorms?)\b/i, "High"],
  ["cold-exposure", /hypotherm|frostbite|\bwarmth\b|\bcold\b|blankets?\b/i, "High"],
  ["sanitation", /toilet|\bwaste\b|sanitation|sanitiz|hygiene|\bwipes?\b/i, "High"],
  ["mobility-seniors", /mobility|wheelchair|walker|fall|senior|caregiver|powered medical/i, "High"],
  ["pets", /\b(pets?|dogs?|cats?|veterinar\w*|litter)\b/i, "Medium"],
  ["vehicle", /\b(vehicles?|cars?|driv(e|ing)|roads?|highway)\b/i, "Medium"],
  ["water-quantity", /gallon|drinking water|water per/i, "Medium"],
  ["cost", /\$\d/, "Low"]
];
const RANK = { Critical: 4, High: 3, Medium: 2, Low: 1 };
const rows = [];
const add = (loc, field, text) => {
  if (typeof text !== "string" || !text.trim()) return;
  const tags = TOPICS.filter(([, re]) => re.test(text));
  const risk = tags.length ? tags.map((t) => t[2]).sort((a, b) => RANK[b] - RANK[a])[0] : "Low";
  const id = "C-" + crypto.createHash("sha1").update(loc + "|" + field + "|" + text).digest("hex").slice(0, 8);
  rows.push({ id, loc, field, risk, topics: tags.map((t) => t[0]).join(" "), text: text.replace(/\s+/g, " ").trim() });
};
for (const s of S) {
  for (const k of ["title", "lede", "purpose", "buying"]) add(`section:${s.id}`, k, s[k]);
  (s.checklist || []).forEach((c, i) => add(`section:${s.id}`, `checklist[${i}]`, c.text));
  // Every visible text field of every block, at any depth (fold intros and items, table cells,
  // handwritten-plan rows and notes, link labels). Addresses, ids and style values are not text.
  const SKIP = new Set(["type", "id", "url", "href", "productId", "productIds", "retailer", "icon", "border", "color", "img", "src", "compact", "kind"]);
  const walk = (loc, field, v) => {
    if (typeof v === "string") { if (!/^(https?:|tel:|sms:|mailto:|#)/.test(v)) add(loc, field, v); return; }
    if (Array.isArray(v)) { v.forEach((x, j) => walk(loc, `${field}[${j}]`, x)); return; }
    if (v && typeof v === "object") for (const [k, x] of Object.entries(v)) if (!SKIP.has(k)) walk(loc, `${field}.${k}`, x);
  };
  (s.blocks || []).forEach((b, i) => walk(`section:${s.id}`, `block[${i}]`, b));
  for (const k of Object.keys(s)) if (!["id", "kind", "nav", "menu", "title", "lede", "purpose", "buying", "checklist", "blocks", "routeAliases", "hidden", "printable", "placement", "catalog"].includes(k)) walk(`section:${s.id}`, k, s[k]);
}
for (const p of P) for (const k of ["name", "what", "cost", "costNote", "why", "safety", "prep"]) add(`product:${p.id}${p.hold ? " (held)" : ""}`, k, p[k]);
for (const c of sb.window.SOS_CATALOG) if (c.caution) add(`products:${c.id}`, "caution", c.caution);
(F5 || []).forEach((f, i) => add("first-five", `item[${i}]`, f.text));
// Interface text with instructions (calculator, forms)
const app = fs.readFileSync(path.join(ROOT, "js/app.js"), "utf8");
for (const m of app.matchAll(/<p class=\\?"muted\\?">([^<]{40,})<\/p>|class=\\?"warning\\?">([^<]{40,})</g)) add("interface:js/app.js", "notice", (m[1] || m[2]).replace(/\\"/g, '"'));
const csv = (v) => '"' + String(v).replace(/"/g, '""') + '"';
const out = ["id,location,field,risk_triage,topics,text", ...rows.map((r) => [r.id, r.loc, r.field, r.risk, r.topics, r.text].map(csv).join(","))].join("\n") + "\n";
fs.writeFileSync(path.join(ROOT, "docs/validation/content-inventory.csv"), out);
const by = {}; for (const r of rows) by[r.risk] = (by[r.risk] || 0) + 1;
const t = {}; for (const r of rows) for (const x of r.topics.split(" ").filter(Boolean)) t[x] = (t[x] || 0) + 1;
console.log(`${rows.length} statements from ${S.length} sections, ${P.length} products. Triage:`, JSON.stringify(by));
console.log("topics:", JSON.stringify(t));
