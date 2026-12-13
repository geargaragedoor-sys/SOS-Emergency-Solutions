# Remaining launch blockers and owner decisions, 2026-12-13

Single consolidated list. Everything not listed here is done and recorded (see `docs/PROJECT-STATE.md`). Verified today: GitHub checks `static` and `browser` passed on commit `2ef23fe`; the full local suite passed (57 functional, 8 rollback, 27 launch, 17 static security, 11 browser security, overlap, devices, no flash).

## A. Blocks the website release
| # | Blocker | Who | Cost | Reversible |
|---|---|---|---|---|
| A1 | Approval to release PRs #4–#7 as one release, including PR #6's five content and privacy corrections (RELEASE-RUNBOOK.md) | Owner | $0 | Yes: one revert, rehearsed |

Nothing else blocks the website. It can go live on the current address today.

## B. Blocks promotion (should be settled before telling anyone about the site)
| # | Item | Who | Cost |
|---|---|---|---|
| B1 | Choose the permanent address: stay on `github.io`, or `sosemergencysolutions.com` (availability unchecked from here; check at domains.cloudflare.com) | Owner | ~$11/yr for `.com` |
| B2 | If a domain: approve the save-to-file feature and the migration steps (DOMAIN-MIGRATION-PLAN.md) | Owner approves; Claude builds | $0 |
| B3 | Trademark knockout search for "SOS Emergency Solutions" (DOMAIN-AND-TRADEMARK.md section 4) | Owner engages an attorney | Fee unknown |
| B4 | Public contact email for the privacy page and `SECURITY.md` | Owner | $0 |
| B5 | Search Console and Bing verification | Owner's Google login | $0 |

## C. Blocks revenue (Gate A)
| # | Item | Who | Cost |
|---|---|---|---|
| C1 | Emergency-medicine and fire-safety reviews signed (REVIEWER-SOURCING.md) | Owner chooses and engages reviewers | Unknown; ask for fixed quotes |
| C2 | Privacy counsel answers LEGAL-AND-STORE.md L-1, L-2, L-10 | Owner engages counsel | Unknown |

## D. Blocks the app stores (Gate B)
| # | Item | Who | Cost |
|---|---|---|---|
| D1 | Accept the Android SDK License Agreement (cannot be accepted on the owner's behalf) | Owner | $0 |
| D2 | Publishing entity (personal or company) and, for a company, a D-U-N-S number | Owner | $0 |
| D3 | Google Play ($25 once) and Apple Developer ($99/yr) accounts | Owner | $124 first year |
| D4 | A Mac with Xcode, or a rented cloud Mac, for the iOS build | Owner | ~$1–2/hr if rented |
| D5 | Physical-device tests on at least one Android phone and one iPhone | Owner's phones or testers | $0 |
| D6 | Counsel answers L-6, L-7 (store disclosures) | Counsel | Unknown |

## E. Security housekeeping (not blocking)
| # | Item | Who |
|---|---|---|
| E1 | Optionally limit the ruleset bypass to pull requests (S-24) | Owner, in Settings |
| E2 | Keep a monthly backup copy of the repository (S-26) | Owner |
| E3 | Confirm 2FA on GitHub (S-23) | Owner |
| E4 | Decide on the optional app lock (STORAGE-PROTECTION.md) | Owner |
| E5 | Independent security test before institutional contracts | Owner engages |

## The one approval request
**Release now:** release PRs #4–#7 to the live site (A1). It costs nothing and can be undone with one rehearsed revert.

**Then, in your own time:**
- choose the permanent address (B1);
- provide a contact email (B4);
- name which reviewers to approach first, emergency medicine and fire safety recommended (C1).
