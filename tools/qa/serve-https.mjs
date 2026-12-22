// Serve this checkout over HTTPS on the local network, so a phone can test an unpublished
// branch with Web Crypto and the offline cache (both need HTTPS or localhost).
//   node tools/qa/serve-https.mjs <cert.pem> <key.pem> [port]
// Make the certificate with mkcert (free): see docs/FINAL-TEST-SESSION.md, part 0.
// Read-only: serves files from the repository folder and nothing else.
import https from "node:https";
import fs from "node:fs";
import path from "node:path";
import os from "node:os";
import { fileURLToPath } from "node:url";

const [certFile, keyFile, portArg] = process.argv.slice(2);
if (!certFile || !keyFile) { console.error("usage: node tools/qa/serve-https.mjs <cert.pem> <key.pem> [port]"); process.exit(1); }
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "..");
const PORT = Number(portArg || 8443);
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".mjs": "text/javascript; charset=utf-8", ".css": "text/css; charset=utf-8", ".json": "application/json", ".webmanifest": "application/manifest+json", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".ico": "image/x-icon", ".woff2": "font/woff2", ".txt": "text/plain; charset=utf-8", ".xml": "application/xml" };

const server = https.createServer({ cert: fs.readFileSync(certFile), key: fs.readFileSync(keyFile) }, (req, res) => {
  let rel;
  try { rel = decodeURIComponent(new URL(req.url, "https://x").pathname); } catch (e) { res.writeHead(400).end(); return; }
  if (rel.endsWith("/")) rel += "index.html";
  const file = path.join(ROOT, path.normalize(rel));
  const top = path.relative(ROOT, file).split(path.sep)[0];
  if (!file.startsWith(ROOT + path.sep) || top.startsWith(".") || top === "node_modules" || req.method !== "GET" && req.method !== "HEAD") { res.writeHead(404).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404, { "content-type": "text/plain" }).end("not found"); return; }
    res.writeHead(200, { "content-type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "cache-control": "no-cache" });
    res.end(req.method === "HEAD" ? undefined : data);
  });
});
server.listen(PORT, "0.0.0.0", () => {
  const ips = Object.values(os.networkInterfaces()).flat().filter(i => i && i.family === "IPv4" && !i.internal).map(i => i.address);
  console.log(`Serving ${ROOT} over HTTPS. On the phone open:`);
  for (const ip of ips) console.log(`  https://${ip}:${PORT}/`);
  console.log("Press Ctrl+C to stop.");
});
