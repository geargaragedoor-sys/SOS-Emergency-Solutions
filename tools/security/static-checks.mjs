#!/usr/bin/env node
// Security checks that need no browser. Run: node tools/security/static-checks.mjs
// 1. Secret scan of every tracked file and of the full git history.
// 2. Security policy (CSP) rules on every HTML page.
// 3. Outside links: HTTPS only; new-tab links carry noopener.
// 4. Android and iOS app settings that must stay safe before distribution.
// 5. No signing keys, keystores or environment files tracked.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
let pass = 0, fail = 0;
const check = (name, ok, info) => { ok ? pass++ : fail++; console.log((ok ? "PASS " : "FAIL ") + name + (ok || !info ? "" : "  [" + info + "]")); };
const git = (...a) => execFileSync("git", a, { cwd: ROOT, encoding: "utf8", maxBuffer: 1 << 28 });
const read = (f) => fs.readFileSync(path.join(ROOT, f), "utf8");

// 1. Secrets. Patterns for common credential formats; built from parts so this file does not match itself.
const SECRET = new RegExp([
  "AKIA" + "[0-9A-Z]{16}",
  "gh[pousr]" + "_[A-Za-z0-9]{30,}",
  "github" + "_pat_[A-Za-z0-9_]{30,}",
  "xox[abpr]" + "-[A-Za-z0-9-]{10,}",
  "-----BEGIN [A-Z ]*" + "PRIVATE KEY-----",
  "AIza" + "[0-9A-Za-z_-]{35}",
  "sk_live" + "_[0-9a-zA-Z]{20,}",
  "sk-ant-" + "[A-Za-z0-9_-]{20,}",
  "(?:password|passwd|secret|api[_-]?key|access[_-]?token)\\s*[:=]\\s*[\"'][^\"'\\s]{12,}[\"']",
].join("|"), "i");
const tracked = git("ls-files").trim().split("\n");
const textFiles = tracked.filter((f) => !/\.(png|jpe?g|webp|gif|ico|woff2?|ttf|zip|jar|keystore)$/i.test(f) && fs.existsSync(path.join(ROOT, f)) && fs.statSync(path.join(ROOT, f)).isFile());
const hits = textFiles.filter((f) => SECRET.test(fs.readFileSync(path.join(ROOT, f), "utf8")));
check("no credentials in tracked files (" + textFiles.length + " text files)", hits.length === 0, hits.join(", "));
const history = git("log", "--all", "-p", "--no-color", "--format=commit %H");
const histHits = history.split("\n").filter((l) => /^\+/.test(l) && SECRET.test(l));
check("no credentials anywhere in git history (" + git("rev-list", "--all").trim().split("\n").length + " commits)", histHits.length === 0, histHits.slice(0, 3).join(" | ").slice(0, 200));
const badFiles = git("log", "--all", "--name-only", "--format=").split("\n").filter((f) => /(^|\/)\.env($|\.)|\.(pem|p12|pfx|jks|keystore|mobileprovision)$|google-services\.json|GoogleService-Info\.plist|credentials\.json/i.test(f));
check("no keystores, certificates or environment files ever committed", badFiles.length === 0, [...new Set(badFiles)].join(", "));

// 2. Security policy on every page
const pages = ["index.html", "privacy.html", ...fs.readdirSync(path.join(ROOT, "guides")).filter((f) => f.endsWith(".html")).map((f) => "guides/" + f)];
const bad = [];
for (const f of pages) {
  const html = read(f);
  const m = html.match(/<meta http-equiv="Content-Security-Policy" content="([^"]+)"/);
  if (!m) { bad.push(f + ": no CSP"); continue; }
  const d = Object.fromEntries(m[1].split(";").map((x) => x.trim().split(/\s+/)).filter((x) => x[0]).map((x) => [x[0], x.slice(1)]));
  const script = d["script-src"] || d["default-src"] || [];
  if (!d["default-src"] || d["default-src"].join(" ") !== "'self'") bad.push(f + ": default-src not 'self'");
  if (script.some((s) => /unsafe-eval|unsafe-inline|^\*$|^https?:$|^data:$|^blob:$/.test(s))) bad.push(f + ": unsafe script-src " + script.join(" "));
  if ((d["object-src"] || []).join(" ") !== "'none'") bad.push(f + ": object-src not 'none'");
  if ((d["base-uri"] || []).join(" ") !== "'self'") bad.push(f + ": base-uri not 'self'");
  if (!d["form-action"]) bad.push(f + ": no form-action");
  const foreignScript = script.filter((s) => /^https:/.test(s));
  if (foreignScript.length && !/provider:\s*"cloudflare"/.test(read("js/config.js"))) bad.push(f + ": outside script host while analytics is off: " + foreignScript.join(" "));
  if (!/<meta name="referrer" content="(strict-origin-when-cross-origin|no-referrer|same-origin)">/.test(html)) bad.push(f + ": no strict referrer policy");
  if (f !== "index.html" && script.join(" ") !== "'none'") bad.push(f + ": static page allows scripts");
  const inline = [...html.matchAll(/<script(?![^>]*\bsrc=)[^>]*>/g)].filter((x) => !/application\/ld\+json/.test(x[0]));
  if (f !== "index.html" && inline.length) bad.push(f + ": inline script");
}
check("every page (" + pages.length + ") has a strict security policy and referrer policy", bad.length === 0, bad.slice(0, 4).join("; "));

// 3. Outside links in source and generated pages
const linkSrc = ["js/app.js", "js/sections.js", "js/products.js", "tools/build.mjs", ...pages].map((f) => [f, read(f)]);
const http = linkSrc.flatMap(([f, t]) => (t.match(/["'(]http:\/\/[^"')\s]+/g) || []).filter((u) => !/http:\/\/(127\.0\.0\.1|localhost|www\.w3\.org|schema\.org|www\.sitemaps\.org\/schemas)/.test(u)).map((u) => f + " " + u));
check("no plain-HTTP links", http.length === 0, http.slice(0, 3).join(", "));
const blank = pages.flatMap((f) => [...read(f).matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)].filter((m) => !/rel="[^"]*noopener/.test(m[0])).map((m) => f + " " + m[0].slice(0, 80)));
const appBlank = (read("js/app.js").match(/target=\\?"_blank\\?"[^;]*/g) || []).filter((s) => !/noopener|retailerRel/.test(s));
check("new-tab links carry noopener (pages and app code)", blank.length === 0 && appBlank.length === 0, [...blank, ...appBlank].slice(0, 3).join(", "));

// 4. Native app settings
const man = read("app/android/app/src/main/AndroidManifest.xml");
check("Android: backup off and data extraction rules set", /android:allowBackup="false"/.test(man) && /android:dataExtractionRules="@xml\/data_extraction_rules"/.test(man));
check("Android: cleartext HTTP off, HTTPS-only network config", /android:usesCleartextTraffic="false"/.test(man) && /cleartextTrafficPermitted="false"/.test(read("app/android/app/src/main/res/xml/network_security_config.xml")) && !/cleartextTrafficPermitted="true"/.test(read("app/android/app/src/main/res/xml/network_security_config.xml")));
check("Android: not debuggable in the manifest", !/android:debuggable="true"/.test(man));
const exported = [...man.matchAll(/<(activity|service|receiver|provider)\b[^>]*android:exported="true"[^>]*>/g)].map((m) => m[0]);
check("Android: only the launcher activity is exported", exported.length === 1 && /MainActivity/.test(exported[0]), exported.length + " exported");
const perms = [...man.matchAll(/uses-permission android:name="([^"]+)"/g)].map((m) => m[1]);
check("Android: no permissions beyond INTERNET", perms.every((p) => p === "android.permission.INTERNET"), perms.join(", "));
check("Android: release build is minified", /release\s*\{[^}]*minifyEnabled true/s.test(read("app/android/app/build.gradle")));
const cap = JSON.parse(read("app/capacitor.config.json"));
check("Capacitor: no mixed content, no remote server URL, no cleartext, no extra navigation", cap.android?.allowMixedContent === false && !cap.server?.url && !cap.server?.cleartext && !cap.server?.allowNavigation && cap.android?.webContentsDebuggingEnabled !== true);
const plist = read("app/ios/App/App/Info.plist");
check("iOS: App Transport Security not weakened", !/NSAllowsArbitraryLoads|NSExceptionAllowsInsecureHTTPLoads|NSAllowsLocalNetworking/.test(plist));
check("iOS: no privacy-sensitive permission requests (camera, location, contacts, photos, health)", !/NS(Camera|Location\w*|Contacts|PhotoLibrary\w*|Health\w*|Microphone)UsageDescription/.test(plist));
const pm = read("app/ios/App/App/PrivacyInfo.xcprivacy");
check("iOS: privacy manifest declares no tracking and no collected data", /<key>NSPrivacyTracking<\/key>\s*<false\/>/.test(pm) && /<key>NSPrivacyCollectedDataTypes<\/key>\s*<array\/>/.test(pm) && !/armv7/.test(plist));
const ign = read("app/.gitignore");
check("app/.gitignore keeps keystores and local build settings out of git", ["*.keystore", "*.jks", "local.properties"].every((x) => ign.includes(x)));

// 5. Third parties cannot be switched on by accident
const cfg = read("js/config.js");
check("defaults: analytics none, affiliate off, premium off, no institution", /provider:\s*"none"/.test(cfg) && /enabled:\s*false/.test(cfg) && /premium:\s*false/.test(cfg) && /institution:\s*null/.test(cfg));

console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
