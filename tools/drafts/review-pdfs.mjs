#!/usr/bin/env node
// Prints the review packages and the draft guide preview to PDF, as attachments for reviewer emails.
//   PLAYWRIGHT_MODULE=... CHROMIUM_PATH=... node tools/drafts/review-pdfs.mjs
// Output: docs/recovery/outreach/pdf/. Every page carries "DRAFT — not published — not approved".
// Run tools/build.mjs and tools/drafts/review-packages.mjs first.
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const PKG = path.join(ROOT, "docs/recovery/review-packages");
const OUT = path.join(ROOT, "docs/recovery/outreach/pdf");
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_MODULE || "playwright");

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const inline = (s) => esc(s)
  .replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g, '<a href="$2">$1</a> <span class="url">($2)</span>')
  .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
  .replace(/`([^`]+)`/g, "<code>$1</code>");
// Small Markdown subset: headings, paragraphs, block quotes, ordered and unordered lists, tables.
function toHtml(md) {
  const out = []; let list = null; let table = null;
  const close = () => { if (list) { out.push(`</${list}>`); list = null; } if (table) { out.push("</table>"); table = null; } };
  for (const line of md.split("\n")) {
    let m;
    if (/^\|/.test(line)) {
      if (/^\|[-| ]+\|$/.test(line)) continue;
      const cells = line.slice(1, -1).split(/(?<!\\)\|/).map((c) => inline(c.trim().replace(/\\\|/g, "|")));
      if (!table) { close(); out.push("<table>"); table = true; out.push(`<tr>${cells.map((c) => `<th>${c}</th>`).join("")}</tr>`); }
      else out.push(`<tr>${cells.map((c) => `<td>${c}</td>`).join("")}</tr>`);
      continue;
    }
    if (table) { out.push("</table>"); table = null; }
    if ((m = line.match(/^(#{1,3}) (.*)/))) { close(); out.push(`<h${m[1].length}>${inline(m[2])}</h${m[1].length}>`); }
    else if ((m = line.match(/^> (.*)/))) { close(); out.push(`<blockquote>${inline(m[1])}</blockquote>`); }
    else if ((m = line.match(/^- (.*)/))) { if (list !== "ul") { close(); out.push("<ul>"); list = "ul"; } out.push(`<li>${inline(m[1])}</li>`); }
    else if ((m = line.match(/^\d+\. (.*)/))) { if (list !== "ol") { close(); out.push("<ol>"); list = "ol"; } out.push(`<li>${inline(m[1])}</li>`); }
    else if (line.trim() === "") close();
    else { close(); out.push(`<p>${inline(line)}</p>`); }
  }
  close();
  return out.join("\n");
}
const css = `body{font:11pt/1.45 Georgia,serif;color:#16233a;margin:0}h1{font-size:17pt;color:#0b2a5b}h2{font-size:13.5pt;color:#0b2a5b;margin-top:1.4em}
h3{font-size:12pt;margin-top:1.2em}blockquote{margin:.6em 0;padding:.6em .9em;background:#fff7ec;border-left:4px solid #f39c12}
table{border-collapse:collapse;width:100%}td,th{border:1px solid #c9d2e0;padding:4px 6px;text-align:left}code{font-size:9.5pt}.url{font-size:8.5pt;color:#4a5875;word-break:break-all}a{color:#0b2a5b}`;
const footer = `<div style="font:8pt Arial;color:#666;width:100%;text-align:center">DRAFT — not published — not approved · SOS Emergency Solutions · page <span class="pageNumber"></span> of <span class="totalPages"></span></div>`;

fs.mkdirSync(OUT, { recursive: true });
const b = await chromium.launch(process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {});
const p = await b.newPage();
for (const f of fs.readdirSync(PKG).filter((f) => f.endsWith(".md")).sort()) {
  const html = `<!DOCTYPE html><html><head><meta charset="utf-8"><style>${css}</style></head><body>${toHtml(fs.readFileSync(path.join(PKG, f), "utf8"))}</body></html>`;
  await p.setContent(html, { waitUntil: "load" });
  const outFile = path.join(OUT, `review-package-${f.replace(/\.md$/, "")}.pdf`);
  await p.pdf({ path: outFile, format: "Letter", margin: { top: "0.7in", bottom: "0.8in", left: "0.75in", right: "0.75in" }, displayHeaderFooter: true, headerTemplate: "<div></div>", footerTemplate: footer });
  console.log("wrote " + path.relative(ROOT, outFile));
}
// The draft guide itself, as rendered by tools/build.mjs.
await p.goto("file://" + path.join(ROOT, "docs/drafts/after-a-disaster-preview.html"), { waitUntil: "load" });
await p.emulateMedia({ media: "screen" });
const guide = path.join(OUT, "draft-guide-after-a-disaster.pdf");
await p.pdf({ path: guide, format: "Letter", printBackground: true, margin: { top: "0.5in", bottom: "0.8in", left: "0.5in", right: "0.5in" }, displayHeaderFooter: true, headerTemplate: "<div></div>", footerTemplate: footer });
console.log("wrote " + path.relative(ROOT, guide));
await b.close();
