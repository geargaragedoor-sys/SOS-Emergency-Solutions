# Controlled release runbook

Nothing here runs without Christopher's explicit approval. The approval to give is in "What to say" below.

## What is waiting
| Pull request | Branch → base | What it changes |
|---|---|---|
| #4 | `design/photo-match` → `main` | Photo redesign matching the approved mockup |
| #5 | `launch/prep` → `design/photo-match` | Sourced claims, security policy, guide and privacy pages, sitemap, switched-off revenue hooks, app wrapper, store kit |
| #6 | `validation/program` → `launch/prep` | Validation register, content and privacy corrections, medical-form Erase button |
| #7 | `security/hardening` → `validation/program` | Security tests, CI checks, Dependabot, Android HTTPS-only, rollback rehearsal |

Live site today: `main` at `84e1085`, protected by ruleset 29416991.

## Why the order matters
`main` now requires the checks `static` and `browser`. Only #7 contains the workflow that produces them. PR #4 on its own would wait forever for checks that never arrive. Merging from the top of the chain down avoids that: by the time #4 is merged, it contains the workflow, so the checks run and pass. This was rehearsed in a scratch copy with no conflicts (`docs/security/REPOSITORY-AND-RELEASE.md`).

## What to say
"I approve releasing the SOS update (pull requests #4 to #7) to the live website."

## Steps after approval (done by Claude)
1. Record `84e1085` in PR #4 as the rollback point.
2. Merge #7 into `validation/program`, then #6 into `launch/prep`, then #5 into `design/photo-match`, each as a merge commit. These are not `main`, so the ruleset does not apply.
3. Wait for `static` and `browser` to pass on PR #4. Mark it ready and merge it as a merge commit, so one revert undoes the whole release. Wait for the GitHub Pages build to succeed (checked through the API).
4. Verify the live site:
   - the functional suite, launch checks and browser security tests against the live address;
   - the device checks on desktop, Android, iPhone and iPad (emulated);
   - the live service worker reports `sos-content-v7`;
   - `privacy.html`, `sitemap.xml` and every guide page return 200; `UPGRADE-NOTES.html`, `SECURITY.html` and `docs/` return 404;
   - response headers still show HTTPS and HSTS.
5. Search engines:
   - add the site to Google Search Console (URL-prefix property `https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/`) and submit `sitemap.xml`;
   - do the same in Bing Webmaster Tools (it can import from Google).
   - Verification needs **the owner's Google login**. Paste the HTML-tag code from Search Console; I add it through `tools/build.mjs` and release it through a pull request.

A staged release (only #4 first) is still possible, but #4 would need the admin bypass because it has no security checks yet. The single release is recommended: all four were tested together.

## Rollback (rehearsed 2026-12-13)
- Revert the merge commit on `main` through a revert pull request (`git revert -m 1 <merge-commit>`); in the rehearsal this restored the exact files of `84e1085`. The revert pull request also needs the `static` and `browser` checks. If they fail on the old version, which has no workflow, use the admin bypass: that is what it is for.
- Returning visitors pick up the restored files on their next visit (cache-first with background refresh).
- No user data is affected: it stays on each device and the storage keys are unchanged.
