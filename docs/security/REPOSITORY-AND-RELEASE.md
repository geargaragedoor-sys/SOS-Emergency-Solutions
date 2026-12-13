# Repository settings, release safeguards, backup and recovery, 2026-12-13

Read through the GitHub API with the session's access. **No setting was changed.**

## Measured
| Setting | Value | Risk |
|---|---|---|
| Visibility | Public | Expected for GitHub Pages on a free plan; all history is public, so no secrets may ever be committed (none found: `tools/security/static-checks.mjs`) |
| `main` branch protection | **None** (`Branch not protected`) | A push or force-push to `main` publishes to the live site immediately and can erase history |
| Repository rulesets | None | Same |
| Secret scanning | Disabled | Leaked keys would not be flagged |
| Secret scanning push protection | Disabled | Same, at push time |
| Dependabot security updates | Disabled | Vulnerable dependencies would not get automatic fix proposals |
| Private vulnerability reporting | Disabled | Researchers have no private way to report a flaw |
| Tags | None | No fixed marker for "the last good release" (tag pushes are refused from this environment) |
| Workflows | Only GitHub's own Pages deployment | No automated checks before publishing. This branch adds `.github/workflows/security.yml` and `.github/dependabot.yml`; they take effect when merged |
| Pages settings, deploy keys, webhooks, collaborators | Not readable from this environment (403) | Check in Settings |

## Recommended settings (owner applies in Settings; each is reversible)
1. **Settings → Code security:** turn on Secret scanning, Push protection, Dependabot alerts, Dependabot security updates, and Private vulnerability reporting. All are free for public repositories (an assumption; GitHub shows the price on the page if not).
2. **Settings → Rules → Rulesets → New branch ruleset for `main`:**
   - require a pull request before merging;
   - require the status checks `static` and `browser` from `security-checks` to pass;
   - block force pushes;
   - restrict deletions;
   - optionally require linear history.
   As the only maintainer, allow yourself to bypass in emergencies, so a fix is never blocked.
3. **Account:** confirm two-factor authentication is on for the GitHub account that owns the repository. Use a passkey or authenticator app, not SMS.
4. **Actions:** set "Workflow permissions" to read-only (the new workflow already asks only for read access).

## Release safeguards (process)
1. Every change goes through a pull request; `security-checks` must pass.
2. Before merging, open the pinned preview (`rawcdn.githack.com/.../<commit>/index.html`) on a phone and a computer.
3. After merging, confirm the live site shows the new version and the offline cache name in `sw.js`, as listed in `docs/launch/RELEASE-RUNBOOK.md`.
4. Record the previous live commit (now `84e1085`) in the pull request before merging, as the rollback point.

## Backup and recovery
| What | Where it lives | Backup | Recovery |
|---|---|---|---|
| Source code and history | GitHub | Every clone is a full copy. Recommended: a monthly `git clone --mirror` to storage the owner controls (an external drive or a second account) | Push the mirror to a new repository; re-enable Pages |
| The live site | GitHub Pages, built from `main` | Same as source | **Rollback:** create a pull request that reverts the bad merge (`git revert -m 1 <merge-commit>`), or point Pages at the last good commit. The service worker picks up the reverted files on the next visit because the cache name changes |
| Visitors' saved data | Each visitor's own device only | None by design; the guide tells people to print | Cannot be recovered by SOS. A site address change or cleared browser data loses it |
| App signing keys (future) | Not created yet | Must be backed up offline in two places. **A lost Android upload key or Apple certificate blocks updates** | Google Play App Signing allows upload-key reset; keep the key out of git (`.gitignore` already excludes keystores) |
| Store and domain accounts (future) | Owner | 2FA plus recovery codes stored offline | Account recovery through each provider |

### Recovery drill (verified on this branch's ancestry)
The upgrade test (`tools/qa/site-test.cjs`, with `UPGRADE_SWAP_DIR`) serves the live version 84e1085, saves data, swaps in the new version and checks that the data survives. It passes. The reverse (rolling back to 84e1085 after a release) was not tested as a separate drill. It uses the same storage keys, which is why the keys must never be renamed.
