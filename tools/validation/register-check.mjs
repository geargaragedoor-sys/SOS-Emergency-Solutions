#!/usr/bin/env node
// Fails if any safety-register entry no longer matches the site's current wording, or if the
// committed inventory and register are out of date. Run after any content change:
//   node tools/validation/inventory.mjs && node tools/validation/register.mjs
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const files = ["docs/validation/content-inventory.csv", "docs/validation/VALIDATION-REGISTER.csv", "docs/validation/VALIDATION-REGISTER.md"];
const before = files.map((f) => fs.readFileSync(path.join(ROOT, f), "utf8"));
let ok = true;
try {
  execFileSync("node", ["tools/validation/inventory.mjs"], { cwd: ROOT, stdio: "ignore" });
  execFileSync("node", ["tools/validation/register.mjs"], { cwd: ROOT, stdio: ["ignore", "ignore", "pipe"] });
} catch (e) {
  ok = false;
  console.log("FAIL safety register: " + String(e.stderr || e.message).trim().split("\n").slice(0, 5).join(" | "));
}
const stale = files.filter((f, i) => fs.readFileSync(path.join(ROOT, f), "utf8") !== before[i]);
files.forEach((f, i) => fs.writeFileSync(path.join(ROOT, f), before[i])); // leave the checkout as it was
if (ok && stale.length) { ok = false; console.log("FAIL safety register files are out of date: " + stale.join(", ") + " (run inventory.mjs then register.mjs)"); }
if (ok) console.log("PASS every safety-register entry quotes the current site wording, and the register files are current");
process.exit(ok ? 0 : 1);
