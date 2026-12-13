# Production release record, 2026-12-13

Approved by Christopher Gear: controlled release of PRs #4–#7. Executed under `RELEASE-RUNBOOK.md`.

## Commits
| Item | Value |
|---|---|
| Live website | https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ |
| Rollback point (before release) | `84e1085c719164006cc6e955328cfd9207e7b3da`, also recorded on PR #4 |
| #7 → `validation/program` | merge `51c92f5` |
| #6 → `launch/prep` | merge `4debb3e` |
| #5 → `design/photo-match` | merge `b49a6a7` |
| **#4 → `main` (production)** | **merge `7e4e944e36969bf88b7e3f522382384ac3b1a4d5`** |
| Combined release vs tested commit `2ef23fe` | Identical file tree (`54728cf`) |

## Gates
- `static` and `browser` passed on the combined release (`b49a6a7`) **before** the merge into `main`. GitHub reported `mergeable_state: clean`, so the ruleset was satisfied and **no bypass was used**.
- After the merge, the same checks passed again on `main` (`7e4e944`).
- GitHub Pages: "pages build and deployment" completed successfully; the live `sw.js` serves `sos-content-v7`.

## Post-release verification against the live site
Automated browser tests (Chromium with device emulation), not physical devices.

| Check | Result |
|---|---|
| Returning visitor: data saved on the old live version (ticks, owned item, contact, medical form) in a persistent browser profile, then reopened after the release | Upgraded to `sos-content-v7`; all data kept; no page errors. Test data then erased from that test browser |
| Functional suite, including the accessibility (axe) scan and the offline test | 55/55 |
| Launch readiness | 27/27 |
| Browser security regression (injection, security policy, no data leaving the device, analytics guard) | 11/11 |
| Header overlap (24 widths × 3 text sizes) | Pass |
| Device emulation (desktop, Pixel 7, iPhone 13, iPad portrait and landscape) | All OK |
| Home hero never flashes on other pages | Pass |
| All 28 sitemap URLs | 200 |
| `privacy.html`, `sitemap.xml`, `robots.txt`, `manifest.json` | 200 |
| Internal files (`docs/`, `tools/`, `app/`, `store/`, `.github/`, `UPGRADE-NOTES`, `SECURITY.md`, `README`, `package.json`) | All 404 |
| `http://` | 301 to HTTPS; HSTS present |
| Security policy in the live page | Present (`default-src 'self'` …) |
| Third-party analytics or tag scripts in the live page | None |

**Rollback:** not needed. No critical check failed.

## Not changed
No domain purchase or DNS change, no monetization (analytics, affiliate and premium switches remain off), no mobile app release. PR #8 is kept separate and unmerged.

## Follow-ups
- Dependabot opened #9 (`actions/checkout` 4 → 7) and #10 (`actions/setup-node` 4 → 7) against `main`. Not merged; each needs its checks to pass and an owner decision.
- Search Console and Bing verification need the owner's Google login (LAUNCH-BLOCKERS.md B5).
