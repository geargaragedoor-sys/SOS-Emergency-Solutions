#!/usr/bin/env node
// Writes professional review packages for the DRAFT recovery guide, one per discipline, from
// tools/drafts/after-disaster.mjs (items with `review`). Re-run after any change to the draft:
//   node tools/drafts/review-packages.mjs          (write)
//   node tools/drafts/review-packages.mjs --check  (fail if a package is out of date; used by draft-guide-test)
// No reviewer is contacted by this script. Contacting reviewers needs Christopher's approval.
import fs from "node:fs";
import path from "node:path";
import { GUIDE, SOURCES } from "./after-disaster.mjs";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const OUT = path.join(ROOT, "docs/recovery/review-packages");

// `also`: safety-critical items that are not flagged "Needs review" but that Christopher asked reviewers to examine
// (2026-12-14: medication exceptions, electrical hazards, FEMA eligibility and shelter guidance).
const inSec = (id, re) => (i) => i.sectionId === id && (!re || re.test(i.text));
const any = (...fs) => (i) => fs.some((f) => f(i));
export const DISCIPLINES = {
  "Fire safety": { file: "fire-safety.md", who: "Fire marshal, fire inspector, public fire and life safety educator, or a licensed electrician with disaster-recovery experience.",
    also: inSec("safe", /gas|power lines|generator/i) },
  "Emergency medicine": { file: "emergency-medicine.md", who: "Board-certified emergency physician, emergency nurse, or paramedic with disaster experience.",
    also: any(inSec("safe", /generator|floodwater/i), inSec("food", /boil|fuel or chemicals/i)) },
  "Pharmacy": { file: "pharmacy.md", who: "Licensed pharmacist (Florida license preferred, because one item summarizes Florida law).",
    also: inSec("medicine", /early refills|prescriptions or records/i) },
  "Mental health": { file: "mental-health.md", who: "Licensed mental health professional or psychiatrist (psychologist, LCSW, LMHC, LPC or MD) with disaster, crisis-counseling or child and adolescent experience.",
    also: (i) => i.sectionId === "weeks" && !i.review },
  "Legal": { file: "legal.md", who: "Attorney licensed in Florida with disaster legal services or immigration experience, or a legal aid organization.",
    also: inSec("money", /FEMA|insurance|repaid/i) },
  "Emergency management": { file: "emergency-management.md", who: "Certified Emergency Manager (CEM) or Florida Professional Emergency Manager (FPEM) working in county or city emergency management.",
    also: any(inSec("shelter"), inSec("safe", /go back|Do not go inside/i), inSec("money", /declaration|Apply online/i)) }
};

const md = (t) => String(t).replace(/\|/g, "\\|");
export function render() {
  const out = {};
  const items = GUIDE.sections.flatMap((s) => s.items.map((i) => ({ ...i, section: s.heading, sectionId: s.id })));
  for (const [label, d] of Object.entries(DISCIPLINES)) {
    const flagged = items.filter((i) => i.review === label);
    const extra = items.filter((i) => i.review !== label && d.also && d.also(i));
    const mine = [...flagged, ...extra];
    const lines = [
      `# Review package: ${label} — "After a Disaster: First Steps" (draft)`,
      "",
      "Generated from `tools/drafts/after-disaster.mjs` by `tools/drafts/review-packages.mjs`. Do not edit by hand.",
      "",
      "**No reviewer has been contacted or engaged yet, and no review has taken place. Nothing here is an approval or endorsement.** Christopher authorized voluntary-review outreach on 2026-12-14; contacts and replies are recorded in `docs/recovery/outreach/OUTREACH-LOG.csv`.",
      "",
      "## Purpose",
      `A voluntary, independent technical check of the guide items below before the draft can be published: ${flagged.length} flagged \"Needs review\" item${flagged.length === 1 ? "" : "s"}, then ${extra.length} related safety-critical item${extra.length === 1 ? "" : "s"} we would also value your view on. Please check the wording against the sources listed. Findings will be recorded as written, including disagreements. An item stays marked \"Needs review\" until a reviewer's decision is recorded. There is no fee, and SOS will not name you or claim your approval unless you say so in writing.`,
      "",
      "## Reviewer qualifications",
      d.who + " The reviewer should disclose any conflict of interest and agree to be named (or not) in the record.",
      "",
      "## What the reviewer receives",
      "- The full draft guide, attached as `draft-guide-after-a-disaster.pdf`. It is not on the live website.",
      "- This package, which lists every source used for each item.",
      "- On request: the research record and release-readiness report (repository files `docs/recovery/AFTER-DISASTER-RESEARCH-2026-12-13.md` and `docs/recovery/RELEASE-READINESS.md`).",
      "",
      "## Items",
      ""
    ];
    mine.forEach((i, n) => {
      if (n === flagged.length) lines.push("## Also please check (safety-critical, not flagged)", "");
      lines.push(`### Item ${n + 1} (section: ${i.section.replace(/^\d+\.\s*/, "")})`, "", `> ${i.text}`, "");
      if (i.region) lines.push(`Region: ${i.region}`, "");
      lines.push("Sources:");
      for (const k of i.src) {
        const s = SOURCES[k];
        lines.push(`- [${s.label}](${s.url}), ${s.by}${s.pageDate ? `, page dated ${s.pageDate}` : ""}. Key phrase: "${s.quote}".${s.note ? ` Note: ${s.note}` : ""}`);
      }
      if ((i.ref || []).length) lines.push(`- SOS validation register: ${i.ref.join(", ")}`);
      lines.push("", "Questions:");
      (i.ask || ["Is this accurate, complete and safe for someone reading it in distress? What would you change?"]).forEach((q, k) => lines.push(`${k + 1}. ${q}`));
      lines.push("", "Decision: ☐ Approve as written ☐ Approve with the changes below ☐ Do not publish", "", "Changes or comments:", "", "");
    });
    lines.push("## Record of review (to be completed by the reviewer)", "", "| Field | Entry |", "|---|---|", "| Name | |", "| Credential and license number (verifiable) | |", "| Date of review | |", "| Conflicts of interest | |", "| May SOS name you as a reviewer? | |", "");
    out[d.file] = lines.join("\n");
  }
  return out;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const check = process.argv.includes("--check");
  const files = render();
  let stale = 0;
  if (!check) fs.mkdirSync(OUT, { recursive: true });
  for (const [f, text] of Object.entries(files)) {
    const p = path.join(OUT, f);
    if (check) { if (!fs.existsSync(p) || fs.readFileSync(p, "utf8") !== text) { console.log("out of date: " + f); stale++; } }
    else { fs.writeFileSync(p, text); console.log("wrote docs/recovery/review-packages/" + f); }
  }
  process.exit(stale ? 1 : 0);
}
