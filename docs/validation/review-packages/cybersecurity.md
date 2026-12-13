# Review package: Cybersecurity

Prepared 2026-12-13 for SOS Emergency Solutions. **No reviewer has been engaged and no review has taken place.** Nothing in this package is an approval.

## Purpose
An independent, qualified review of the items below before the guide is offered commercially. The reviewer's findings will be recorded in the validation register as written, including disagreements.

## Reviewer qualifications
Application security professional (e.g., OSCP, GWAPT, CSSLP) with web and mobile experience. The reviewer should disclose any conflict of interest (for example, ties to product makers or retailers).

## Where to find a reviewer
See `REVIEWER-SOURCING.md` for where to find qualified people, how to verify the credential, and a request template.

## Scope
- Pages: index.html, js/app.js, sw.js, js/config.js, app/ (Capacitor), PRIVACY-AUDIT.md
- Version to review: commit `2ef23fe` (branch `security/hardening`, which contains all earlier work). The reviewer receives a pinned preview link of that commit, not the live site.

## Register items for this review (0)
None in the register; see the questions and materials below.

Full text, sources and notes: `docs/validation/VALIDATION-REGISTER.md`. Every other statement on the pages in scope is in `docs/validation/content-inventory.csv` (filter by location).

## Questions
1. Review the Content Security Policy, service worker and escaping for injection risks.
2. Is unencrypted on-device storage acceptable for the medical form given the warning shown? Would optional encryption add real protection or false assurance?
3. Review the Android backup exclusion and recommend iOS settings.
4. Review the analytics hook (off by default) for any leakage if turned on.
5. Review the proposed Cloudflare headers and migration steps (`docs/launch/DOMAIN-MIGRATION-PLAN.md`), and the open register items S-04, S-05, S-14, S-24.
6. Run your own tests; do not rely on our automated results.

## Materials
- `docs/security/SECURITY-REGISTER.md` and the other files in `docs/security/` (security hardening phase)
- `docs/validation/VALIDATION-REGISTER.md`, `FINDINGS.md`, `content-inventory.csv`
- The relevant audit file (`PRODUCT-AUDIT.md`, `PRIVACY-AUDIT.md` or `LEGAL-AND-STORE.md`)
- Preview link and printed copies of the pages in scope

## Sign-off (blank until a qualified reviewer completes it)

| Field | Entry |
|---|---|
| Reviewer name | |
| Credential and licence number | |
| Organization | |
| Conflicts of interest | |
| Date of review | |
| Version reviewed (commit) | |
| Items accepted as written | |
| Items requiring change (with required wording) | |
| Items outside reviewer's expertise | |
| May SOS name the reviewer publicly? (yes / no) | |
| Signature | |

SOS will not describe this review as an endorsement or certification unless the reviewer agrees in writing to the exact words.
