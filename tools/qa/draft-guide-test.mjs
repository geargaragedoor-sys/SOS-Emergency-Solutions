#!/usr/bin/env node
// Checks the DRAFT "After a Disaster: First Steps" guide (tools/drafts/after-disaster.mjs). No network.
//   node tools/qa/draft-guide-test.mjs
// Live re-verification of every source (network): node tools/drafts/verify-sources.mjs
import fs from "node:fs";
import path from "node:path";
import { GUIDE, SOURCES, PHONES, PENDING, CHECKED } from "../drafts/after-disaster.mjs";
import { DISCIPLINES, render as renderPackages } from "../drafts/review-packages.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
let failed = 0;
const check = (name, ok, detail = "") => { console.log(`${ok ? "PASS" : "FAIL"} ${name}${!ok && detail ? " — " + detail : ""}`); if (!ok) failed++; };
const items = GUIDE.sections.flatMap((s) => s.items.map((i) => ({ ...i, section: s.heading })));
const all = [GUIDE.lede, GUIDE.urgent, GUIDE.start.intro, ...GUIDE.start.steps.flatMap((st) => [st.q, st.no]), GUIDE.start.after, ...items.map((i) => i.text)].join(" ");

// ---------- sources ----------
const OFFICIAL = /^https:\/\/(www\d?\.)?([a-z0-9-]+\.)*(gov|redcross\.org|988lifeline\.org|211\.org|myfloridacfo\.com|myflfamilies\.com|myfloridalicense\.com|floridadisaster\.org|state\.va\.us)\//;
check("every source is https on an official government, Red Cross, 988 or 211 domain", Object.values(SOURCES).every((s) => OFFICIAL.test(s.url)), Object.values(SOURCES).filter((s) => !OFFICIAL.test(s.url)).map((s) => s.url).join(" "));
check("every source has a label, publisher and a short verification quote", Object.values(SOURCES).every((s) => s.label && s.by && s.quote && s.quote.length <= 120));
check("verification date recorded", /^\d{4}-\d{2}-\d{2}$/.test(CHECKED));
const unknown = items.flatMap((i) => i.src.filter((k) => !SOURCES[k]).map((k) => i.text.slice(0, 40) + " → " + k));
check("every cited source exists", unknown.length === 0, unknown.join(" | "));
const used = new Set(items.flatMap((i) => i.src));
check("every listed source is used", Object.keys(SOURCES).every((k) => used.has(k) || Object.values(PHONES).flat().includes(k)), Object.keys(SOURCES).filter((k) => !used.has(k)).join(", "));

// register references must be Consistent
const csv = fs.readFileSync(path.join(ROOT, "docs/validation/VALIDATION-REGISTER.csv"), "utf8");
const status = new Map();
for (const line of csv.split("\n").slice(1)) { const m = line.match(/^"(VR-\d+)"/); if (m) { const cells = [...line.matchAll(/"((?:[^"]|"")*)"/g)].map((x) => x[1]); status.set(m[1], cells[10]); } }
const badRef = items.flatMap((i) => (i.ref || []).filter((r) => status.get(r) !== "Consistent").map((r) => r + "=" + status.get(r)));
check("register references are all marked Consistent", badRef.length === 0, badRef.join(", "));
check("every item has at least one source or register reference", items.every((i) => i.src.length || (i.ref || []).length));

// ---------- phone numbers ----------
const found = [...all.matchAll(/\(\d{3}\)\s*\d{3}-\d{4}|\b(?:1-)?\d{3}-\d{3}-\d{4}\b|\b\d{5}\b(?=\s*\(|\s|\.|,)|\b911\b|\b988\b|\b211\b/g)].map((m) => m[0]).filter((n) => !/^(32801|6500)$/.test(n));
const unlisted = [...new Set(found)].filter((n) => !PHONES[n]);
check("every phone number and text code in the guide is in the verified list", unlisted.length === 0, unlisted.join(", "));
const wrongSrc = items.flatMap((i) => Object.keys(PHONES).filter((n) => new RegExp(`(^|\\D)${n.replace(/-/g, "\\-")}(\\D|$)`).test(i.text) && n !== "911" && !PHONES[n].some((k) => i.src.includes(k))).map((n) => n + " in " + i.text.slice(0, 30)));
check("each phone number is cited to the source that states it", wrongSrc.length === 0, wrongSrc.join(" | "));

// ---------- safety, honesty, scope ----------
check("911 comes first", /911/.test(GUIDE.urgent) && /911/.test(GUIDE.sections[0].items[0].text));
check("includes free crisis support (Disaster Distress Helpline and 988)", /1-800-985-5990/.test(all) && /\b988\b/.test(all));
check("no promises of aid, approval or amounts", !/\b(guarantee|will receive|will be approved|you qualify|eligible for \$|\$\d)/i.test(all.replace(/\bis not guaranteed\b/g, "")));
check("no fees, sales or paid services suggested", !/\b(buy|purchase|our product|premium|donate to us|affiliate)\b/i.test(all));
check("Florida-only items are labeled", items.filter((i) => i.src.length && i.src.every((k) => /^fl/.test(k))).every((i) => /^Florida:/.test(i.text)));
check("Virginia-only items are labeled", items.filter((i) => i.src.some((k) => /^va/.test(k))).every((i) => /^Virginia:/.test(i.text) && i.region));
check("Florida and Virginia items carry a region note", items.filter((i) => /^(Florida|Virginia):/.test(i.text)).every((i) => i.region));
check("immediate emergencies are separated from longer-term recovery", GUIDE.sections[0].when === "First hours" && GUIDE.sections.at(-1).when === "Weeks and months");
check("pending (unverified) topics are kept out of the guide text", PENDING.every((p) => !all.includes(p.topic)));
check("no claim of affiliation with FEMA, the Red Cross or the government", !/\b(partner(ed)? with|in partnership with|endorsed|official (FEMA|Red Cross))\b/i.test(all));

// ---------- "I don't know where to start" ----------
const ids = new Set(GUIDE.sections.map((s) => s.id));
check("every section has a unique id", ids.size === GUIDE.sections.length && GUIDE.sections.every((s) => /^[a-z]+$/.test(s.id || "")));
check("start path: 4 to 7 questions, each linking to a real section", GUIDE.start.steps.length >= 4 && GUIDE.start.steps.length <= 7 && GUIDE.start.steps.every((st) => ids.has(st.to) && (!st.also || ids.has(st.also))) && ids.has(GUIDE.start.afterTo));
check("start path begins with safety (911)", GUIDE.start.steps[0].to === "safe" && /911/.test(GUIDE.start.steps[0].no));
const startPhones = [...JSON.stringify(GUIDE.start).matchAll(/\b\d{5}\b|\b911\b/g)].map((m) => m[0]);
check("start path uses only verified numbers", startPhones.every((n) => PHONES[n]), startPhones.join(","));

// ---------- readability (plain language for someone in distress) ----------
const sentences = all.split(/(?<=[.!?])\s+/).filter(Boolean);
const words = all.split(/\s+/).filter(Boolean);
const syl = (w) => { w = w.toLowerCase().replace(/[^a-z]/g, ""); if (!w) return 0; if (w.length <= 3) return 1; w = w.replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "").replace(/^y/, ""); const m = w.match(/[aeiouy]{1,2}/g); return m ? m.length : 1; };
const syllables = words.reduce((n, w) => n + syl(w), 0);
const avg = words.length / sentences.length;
const grade = 0.39 * avg + 11.8 * (syllables / words.length) - 15.59;
console.log(`INFO readability: ${sentences.length} sentences, ${avg.toFixed(1)} words per sentence, Flesch-Kincaid grade ${grade.toFixed(1)}`);
check("average sentence length 20 words or fewer", avg <= 20, avg.toFixed(1));
check("reading level at or below grade 8 (Flesch-Kincaid estimate)", grade <= 8, grade.toFixed(1));
const longest = sentences.map((s) => s.split(/\s+/).length).sort((a, b) => b - a)[0];
check("no sentence longer than 40 words", longest <= 40, String(longest));

// ---------- preview is private and current ----------
const prev = fs.readFileSync(path.join(ROOT, "docs/drafts/after-a-disaster-preview.html"), "utf8");
check("preview is marked DRAFT and noindex, with no canonical address", /DRAFT for review/.test(prev) && /noindex/.test(prev) && !/rel="canonical"/.test(prev));
check("preview lives under docs/, which the website does not publish", /^\s*-\s*docs\s*$/m.test(fs.readFileSync(path.join(ROOT, "_config.yml"), "utf8")));
check("draft is not in the sitemap or the app", !/after-a-disaster|after-disaster/.test(fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8") + fs.readFileSync(path.join(ROOT, "js/sections.js"), "utf8")));
check("preview shows the start path with working in-page links", /id="start-h"/.test(prev) && GUIDE.start.steps.every((st) => prev.includes(`href="#${st.to}"`)) && GUIDE.sections.every((s) => prev.includes(`id="${s.id}"`)));
check("preview has no script of its own (works offline once loaded, nothing stored)", !/<script(?![^>]*application\/ld\+json)[^>]*>[^<]+<\/script>/i.test(prev));
check("every review label has a review package discipline", items.filter((i) => i.review).every((i) => DISCIPLINES[i.review] && (i.ask || []).length));
const pk = renderPackages();
const stale = Object.entries(pk).filter(([f, t]) => { const p = path.join(ROOT, "docs/recovery/review-packages", f); return !fs.existsSync(p) || fs.readFileSync(p, "utf8") !== t; }).map(([f]) => f);
check("review packages are up to date with the draft (run node tools/drafts/review-packages.mjs)", stale.length === 0, stale.join(", "));
check("review packages say no reviewer was engaged and nothing is approved", Object.values(pk).every((t) => /No reviewer has been contacted or engaged/.test(t)));
check("every item needing professional review is shown as such in the preview", items.filter((i) => i.review).length === (prev.match(/Needs review:/g) || []).length);

console.log(failed ? `\n${failed} check(s) failed` : `\nall draft guide checks passed (${items.length} items, ${Object.keys(SOURCES).length} sources, ${items.filter((i) => i.review).length} awaiting professional review)`);
process.exit(failed ? 1 : 0);
