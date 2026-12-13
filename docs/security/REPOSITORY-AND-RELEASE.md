# Repository settings, release safeguards, backup and recovery, 2026-12-13

Read through the GitHub API with the session's access. This session could not change settings (the connection refuses settings writes); Christopher applied them himself on 2026-12-13 and they were read back the same day.

## Measured
| Setting | Value | Risk |
|---|---|---|
| Visibility | Public | Expected for GitHub Pages on a free plan; all history is public, so no secrets may ever be committed (none found: `tools/security/static-checks.mjs`) |
| `main` branch protection | Ruleset 29416991 `Protect main`, active (was: none) | Blocks deletion and force pushes; requires a pull request (0 approvals, since a sole owner cannot approve their own) and the checks `static` and `browser` from GitHub Actions. Admin bypass: *Always* (see register S-24) |
| Secret scanning | Enabled (was: disabled) | — |
| Secret scanning push protection | Enabled (was: disabled) | — |
| Dependabot alerts | On (alerts list answers; the setting itself is not readable from here) | — |
| Dependabot security updates | Enabled (was: disabled) | — |
| Private vulnerability reporting | Enabled (was: disabled) | — |
| Non-provider patterns, validity checks | Disabled | Optional extras; not needed for a site that holds no keys |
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

### Backup check (2026-12-13)
- `git clone --mirror` of the repository passed `git fsck --full`. Its 8 branches matched GitHub's exactly.
- `git bundle create sos.bundle --all` (36 MB) passed `git bundle verify`. A clone made from the bundle had all five release branches at the same commits: `main` 84e1085, #4 98cc132, #5 a39b67f, #6 218a313, #7 d10e0bd.
- That copy lived only in this session's temporary storage. **A backup the owner keeps is still needed.** Monthly, on a computer with git:
  `git clone --mirror https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions.git`
  then copy the folder to an external drive or cloud storage the owner controls. To restore, create an empty repository and run `git push --mirror <new-url>` from that folder.

### Rollback rehearsal (2026-12-13)
1. **Git, in a scratch copy, nothing pushed:** merging #7 into #6's branch, then #6, #5 and #4 in turn, applied with no conflicts. The result matched the `security/hardening` files exactly. One `git revert -m 1` of the final merge restored the exact files of 84e1085.
2. **Browser** (`tools/qa/rollback-test.cjs`, 8/8 passed):
   - a visitor on the new release saves ticks, owned items, a contact, the medical form and an inventory note;
   - the site is rolled back to 84e1085: the old offline cache replaces the new one, everything stays readable, and the stored data is byte-for-byte unchanged;
   - rolling forward again keeps everything as well.
3. **Timing:** a visitor's browser picks up a rollback when it next checks for a new service worker, which browsers do on later visits (at least daily). The test asks for that check immediately. The rehearsal also showed that a server answering "not modified" for older files hides the rollback. GitHub Pages dates every file at each deploy, so a revert deploy is seen as new; this was confirmed with a local server, not on GitHub Pages itself.
4. The upgrade test (84e1085 → new release) also passes.
