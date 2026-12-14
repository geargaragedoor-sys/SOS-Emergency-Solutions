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

export const DISCIPLINES = {
  "Fire safety": { file: "fire-safety.md", who: "Fire marshal, fire inspector, public fire and life safety educator, or a licensed electrician with disaster-recovery experience." },
  "Emergency medicine": { file: "emergency-medicine.md", who: "Board-certified emergency physician, emergency nurse, or paramedic with disaster experience." },
  "Pharmacy": { file: "pharmacy.md", who: "Licensed pharmacist (Florida license preferred, because one item summarizes Florida law)." },
  "Mental health": { file: "mental-health.md", who: "Licensed mental health professional (psychologist, LCSW, LMHC or LPC) with disaster or crisis-counseling experience." },
  "Legal": { file: "legal.md", who: "Attorney licensed in Florida with disaster legal services or immigration experience, or a legal aid organization." }
};

const md = (t) => String(t).replace(/\|/g, "\\|");
export function render() {
  const out = {};
  const items = GUIDE.sections.flatMap((s) => s.items.map((i) => ({ ...i, section: s.heading })));
  for (const [label, d] of Object.entries(DISCIPLINES)) {
    const mine = items.filter((i) => i.review === label);
    const lines = [
      `# Review package: ${label} — "After a Disaster: First Steps" (draft)`,
      "",
      "Generated from `tools/drafts/after-disaster.mjs` by `tools/drafts/review-packages.mjs`. Do not edit by hand.",
      "",
      "**No reviewer has been contacted or engaged, and no review has taken place. Nothing here is an approval.** Contacting a reviewer is outreach and needs Christopher's approval first.",
      "",
      "## Purpose",
      `An independent, qualified check of the ${mine.length} guide item${mine.length === 1 ? "" : "s"} below before the draft can be published. Findings will be recorded as written, including disagreements. An item stays marked \"Needs review\" until a reviewer's decision is recorded.`,
      "",
      "## Reviewer qualifications",
      d.who + " The reviewer should disclose any conflict of interest and agree to be named (or not) in the record.",
      "",
      "## What the reviewer receives",
      "- The draft preview `docs/drafts/after-a-disaster-preview.html` (branch `content/after-disaster`, not the live site).",
      "- The research record `docs/recovery/AFTER-DISASTER-RESEARCH-2026-12-13.md` and `docs/recovery/RELEASE-READINESS.md`.",
      "- This package.",
      "",
      "## Items",
      ""
    ];
    mine.forEach((i, n) => {
      lines.push(`### Item ${n + 1} (section: ${i.section.replace(/^\d+\.\s*/, "")})`, "", `> ${i.text}`, "");
      if (i.region) lines.push(`Region: ${i.region}`, "");
      lines.push("Sources:");
      for (const k of i.src) {
        const s = SOURCES[k];
        lines.push(`- [${s.label}](${s.url}), ${s.by}${s.pageDate ? `, page dated ${s.pageDate}` : ""}. Key phrase: "${s.quote}".${s.note ? ` Note: ${s.note}` : ""}`);
      }
      if ((i.ref || []).length) lines.push(`- SOS validation register: ${i.ref.join(", ")}`);
      lines.push("", "Questions:");
      (i.ask || []).forEach((q, k) => lines.push(`${k + 1}. ${q}`));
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
