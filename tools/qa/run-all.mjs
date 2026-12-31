#!/usr/bin/env node
// Runs every automated check against a local copy of the site. See tools/qa/README.md.
//   node tools/qa/run-all.mjs
// Needs Node 18+, Playwright with Chromium (PLAYWRIGHT_MODULE / CHROMIUM_PATH if not installed normally)
// and axe-core (AXE_PATH if not installed normally).
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "application/javascript", ".css": "text/css", ".json": "application/json", ".svg": "image/svg+xml", ".webp": "image/webp", ".jpg": "image/jpeg", ".png": "image/png", ".woff2": "font/woff2", ".xml": "application/xml", ".txt": "text/plain", ".md": "text/plain" };
const server = http.createServer((req, res) => {
  let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.join(ROOT, p);
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end("not found"); }
  res.writeHead(200, { "Content-Type": TYPES[path.extname(file)] || "application/octet-stream", "Cache-Control": "no-cache" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const BASE = `http://127.0.0.1:${server.address().port}/`;
const env = { ...process.env, BASE };
const steps = [
  ["build is up to date", ["tools/build.mjs", "--check"]],
  ["functional suite", ["tools/qa/site-test.cjs"]],
  ["December 17 review checks", ["tools/qa/handoff-test.cjs"]],
  ["retired checklist: saved-data preservation and navigation", ["tools/qa/checklist-test.cjs"]],
  ["legacy products are gone", ["tools/qa/catalog-clean-slate.cjs"]],
  ["Products page matches the spreadsheet", ["tools/qa/catalog-test.cjs"]],
  ["information-first renderer", ["tools/qa/information-first-render-test.cjs"]],
  ["information-first browser", ["tools/qa/information-first-test.cjs"]],
  ["rollback rehearsal (needs UPGRADE_SWAP_DIR, else skipped)", ["tools/qa/rollback-test.cjs"]],
  ["launch readiness", ["tools/qa/launch-test.cjs"]],
  ["search engine and AI discovery", ["tools/qa/seo-test.mjs"]],
  ["safety register quotes the current site wording", ["tools/validation/register-check.mjs"]],
  ["security checks (no browser)", ["tools/security/static-checks.mjs"]],
  ["security regression (browser)", ["tools/qa/security-test.cjs"]],
  ["header overlap", ["tools/qa/overlap.cjs"]],
  ["devices", ["tools/qa/devices.cjs"]],
  ["offline on phones (every section and page)", ["tools/qa/offline-test.cjs"]],
  ["what a screen reader is given (accessibility tree)", ["tools/qa/a11y-tree-test.cjs"]],
  ["accessibility in every display mode (all sections)", ["tools/qa/axe-modes-test.cjs"]],
  ["every page: privacy, accessibility, unique ids, internal links", ["tools/qa/coverage-test.cjs"]],
  ["home hero never flashes on other pages", ["tools/qa/noflash.cjs"]]
];
let failed = 0;
for (const [name, args] of steps) {
  const r = await new Promise((resolve) => {
    // run asynchronously so this process keeps serving files
    import("node:child_process").then(({ spawn }) => {
      const c = spawn(process.execPath, args, { cwd: ROOT, env, stdio: ["ignore", "pipe", "pipe"] });
      let out = "";
      c.stdout.on("data", (d) => (out += d)); c.stderr.on("data", (d) => (out += d));
      c.on("close", (code) => resolve({ code, out }));
    });
  });
  const tail = r.out.trim().split("\n").filter((l) => !/^PASS /.test(l)).slice(-6).join("\n");
  console.log(`${r.code === 0 ? "OK  " : "FAIL"} ${name}\n${tail.replace(/^/gm, "     ")}`);
  if (r.code !== 0) failed++;
}
server.close();
console.log(failed ? `\n${failed} step(s) failed` : "\nall steps passed");
process.exit(failed ? 1 : 0);
void spawnSync;
