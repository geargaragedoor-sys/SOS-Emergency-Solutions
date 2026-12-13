# Controlled release runbook

Nothing here runs without Christopher's explicit approval. The approval to give is in "What to say" below.

## What is waiting
| Order | Pull request | What it changes | Status |
|---|---|---|---|
| 1 | #4 `design/photo-match` → `main` | Photo redesign matching the approved mockup, final audit fixes | Draft, all checks passing; review files in `docs/visual-review/` |
| 2 | Launch PR `launch/prep` → `design/photo-match` (retargeted to `main` after #4) | Sourced claims, security policy, guide pages, privacy page, sitemap, switched-off revenue hooks, app wrapper, store kit | Draft, all checks passing |

Live site today: `main` at `84e1085`.

## What to say
"I approve releasing PR #4 and the launch PR to the live website." Or approve #4 alone, and the launch PR waits.

## Steps after approval (done by Claude)
1. Mark PR #4 ready and merge it (merge commit, so one revert undoes it). Wait for the GitHub Pages build to succeed, which is checked through the API.
2. Verify the live site:
   - the functional suite against the live address (no upgrade step);
   - the device checks on desktop, Android, iPhone and iPad;
   - the live service worker reports `sos-content-v4`;
   - a returning visitor keeps saved data.
3. Retarget the launch PR to `main`, update it, then merge after the checks pass. Wait for the Pages build.
4. Verify again:
   - `tools/qa/launch-test.cjs` and the functional suite against the live site;
   - `privacy.html`, `sitemap.xml` and every guide page return 200;
   - `UPGRADE-NOTES.html` and `docs/` now return 404;
   - the cache reports `sos-content-v5`.
5. Search engines:
   - add the site to Google Search Console (URL-prefix property `https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/`) and submit `sitemap.xml`;
   - do the same in Bing Webmaster Tools (it can import from Google).
   - Verification needs **the owner's Google login**. Paste the HTML-tag code from Search Console; I add it through `tools/build.mjs` and redeploy.

## Rollback
- Revert the merge commit on `main` through a revert pull request. The previous live version is `84e1085`.
- Returning visitors pick up the restored files on their next visit (cache-first with background refresh).
- No user data is affected: it stays on each device and the storage keys are unchanged.
