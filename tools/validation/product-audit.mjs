#!/usr/bin/env node
// Product audit: flags every product in a category with a CPSC/FDA recall history, every claim word
// that would need evidence, brand names, and link status. Writes docs/validation/product-audit.csv.
//   node tools/validation/product-audit.mjs
// Retailer links on this site are searches (Amazon, Walmart), not specific models, so a recall check
// has to be done per model before any affiliate or model-specific link is turned on.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const sb = { window: {} }; vm.createContext(sb);
for (const f of ["js/products.js"]) vm.runInContext(fs.readFileSync(path.join(ROOT, f), "utf8"), sb);
const P = sb.window.SOS_PRODUCTS;

// Categories with recall or enforcement history found on 2026-12-13 (sources in PRODUCT-AUDIT.md).
const CATS = [
  ["power bank / lithium battery", /power bank|power station|lithium|rechargeable battery|solar generator/i, "CPSC: many power bank recalls and warnings, several sold on Amazon (Casely 2026, one death; Yiisonger; NEWDERY)."],
  ["space heater", /space heater|electric heater|\bheater\b/i, "CPSC 2026: DREO DR-HSH015 and Vornado SRTH heater recalls."],
  ["generator", /\bgenerator\b/i, "CPSC 2026: Generac portable generator recall 26-407 (fuel leak)."],
  ["fire extinguisher", /extinguisher/i, "CPSC 2017/2018: Kidde plastic-handle extinguishers, 37.8 million units, one death."],
  ["hand sanitizer", /sanitizer/i, "FDA: methanol and subpotent hand sanitizer warnings; FDA points to its recalls database."],
  ["smoke / CO alarm", /smoke alarm|carbon monoxide|CO alarm|\bCO\b/i, "Alarms are life-safety devices; check the CPSC recall database for the exact model."],
  ["fuel-burning equipment", /butane|propane|canned heat|sterno|chafing|stove|fuel|lantern|candle/i, "Links held by design until residential suitability and approved fuel are verified (SOS-17)."],
  ["heated blanket / heating pad", /heated blanket|heating pad|hand warmer|toe warmer|hot-water bottle|hot water bottle/i, "Burn risk for older adults and people with reduced sensation; check recalls per model."],
  ["infant / child product", /infant|baby|toddler|child/i, "Children's products have their own CPSC rules; check recalls per model."],
  ["medication / medical supply", /medic|first aid|bandage|ointment|aspirin|thermometer|oximeter/i, "Medical claims need care (FDA, Apple 1.4.1, Google Play health policy)."],
];
const CLAIMS = /\b(best|guarantee[ds]?|proven|certified|approved|FDA|military[- ]grade|lab[- ]tested|clinically|100%|never fails|life[- ]saving|safest|kills? \d|purif(y|ies|ier)|NOAA|UL|ETL|listed)\b/gi;
const BRANDS = /\b(Sterno|DUDE|Mylar|Kidde|First Alert|Lifestraw|LifeStraw|Sawyer|Jackery|Anker|Goal Zero|EcoFlow|Coleman|Vesta|Ready\.gov|FEMA|Red Cross)\b/g;

const rows = P.map((p) => {
  const text = [p.name, p.what, p.why, p.safety, p.prep].join(" ");
  const cats = CATS.filter(([, re]) => re.test(p.name + " " + p.what)).map(([c]) => c);
  const claims = [...new Set((text.match(CLAIMS) || []).map((s) => s.toLowerCase()))];
  const brands = [...new Set(text.match(BRANDS) || [])];
  const links = p.hold ? "held" : (p.where.length ? "search links live" : "pending");
  const action = [];
  if (cats.length && links === "search links live") action.push("model-level CPSC/FDA recall check before any affiliate or model link");
  if (cats.includes("fuel-burning equipment") && links !== "held") action.push("confirm hold policy applies");
  if (claims.length) action.push("check claim wording: " + claims.join(", "));
  if (brands.length) action.push("brand mention: confirm no implied endorsement; trademark use descriptive only");
  if (!p.safety && cats.length) action.push("no safety note on a recall-category product");
  return { id: p.id, name: p.name, links, categories: cats.join("; "), claims: claims.join("; "), brands: brands.join("; "), safety_note: p.safety ? "yes" : "no", action: action.join(" | ") || "none" };
});

const keys = Object.keys(rows[0]);
fs.writeFileSync(path.join(ROOT, "docs/validation/product-audit.csv"),
  [keys.join(",")].concat(rows.map((r) => keys.map((k) => '"' + String(r[k]).replace(/"/g, '""') + '"').join(","))).join("\n") + "\n");

const sum = {
  products: rows.length,
  held: rows.filter((r) => r.links === "held").length,
  pending: rows.filter((r) => r.links === "pending").length,
  live: rows.filter((r) => r.links === "search links live").length,
  recallCategoryLive: rows.filter((r) => r.categories && r.links === "search links live").length,
  withClaimWords: rows.filter((r) => r.claims).length,
  withBrands: rows.filter((r) => r.brands).length,
  recallCategoryNoSafetyNote: rows.filter((r) => r.categories && r.safety_note === "no").length,
};
const byCat = {};
for (const r of rows) for (const c of r.categories.split("; ").filter(Boolean)) { byCat[c] = byCat[c] || { total: 0, live: 0, ids: [] }; byCat[c].total++; if (r.links === "search links live") byCat[c].live++; byCat[c].ids.push(r.id); }
fs.writeFileSync(path.join(ROOT, "docs/validation/product-audit-summary.json"), JSON.stringify({ generated: "2026-12-13", summary: sum, categories: byCat, categoryNotes: Object.fromEntries(CATS.map(([c, , n]) => [c, n])) }, null, 2) + "\n");
console.log(JSON.stringify(sum));
for (const [c, v] of Object.entries(byCat)) console.log(c, v.total, "live:", v.live);
