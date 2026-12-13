// Copies the website (repository root) into app/www, the folder Capacitor packages.
// The app therefore ships the same guide, works with no connection from the first launch,
// and never loads code from the internet.
import fs from "node:fs";
import path from "node:path";
const APP = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SITE = path.resolve(APP, "..");
const OUT = path.join(APP, "www");
const COPY = ["index.html", "privacy.html", "manifest.json", "icon.svg", "css", "js", "assets", "guides"];
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });
for (const item of COPY) fs.cpSync(path.join(SITE, item), path.join(OUT, item), { recursive: true });
// Photos credits and font licence travel with the assets folder. Nothing else (docs, tools, tests) is shipped.
let n = 0;
(function count(d) { for (const f of fs.readdirSync(d, { withFileTypes: true })) f.isDirectory() ? count(path.join(d, f.name)) : n++; })(OUT);
console.log(`app/www: ${n} files copied from the website`);
