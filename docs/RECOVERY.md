# Production recovery points

Each published release gets its own recovery branch and checksum list. Earlier points are kept.

## Current recovery point: v21 (verified 22 Dec 2026)

| Item | Value |
| --- | --- |
| Commit | `e3a7b5c9d849f1d2a91ad03c2d8f279cbaa656e1` (merge of PR #40: unique product-card ids) |
| Named branch | `recovery/production-2026-12-22-v21` |
| Live version | offline cache `sos-content-v21` |
| Verification | all 82 published files fetched from the live site after deployment: 82 identical to this commit (SHA-256). Live monitor 19/19, every-page checks 7/7 on production |
| File list and checksums | `docs/recovery/production-2026-12-22-v21.sha256` |

## Previous recovery point: v20 (verified 22 Dec 2026)

| Item | Value |
| --- | --- |
| Commit | `9d1e183657dc6141398ae6192fb22ea95407c896` (merge of PR #38) |
| Named branch | `recovery/production-2026-12-22-v20` (points at that commit; do not push to it) |
| Live version | offline cache `sos-content-v20` |
| Verification | all 82 published files fetched from the live site and compared by SHA-256: 82 identical, 0 different |
| File list and checksums | `docs/recovery/production-2026-12-22-v20.sha256` |

The commit is permanent in `main`'s history, so it stays a recovery point even if the branch is deleted. This environment cannot create git tags; the owner can add one from GitHub Releases if wanted (`docs/HUMAN-CHECKS.md`, item 10).

## How to restore the website to this point

Preferred, keeps history: revert each merge made after `9d1e183`, newest first, through pull requests:

```
git revert -m 1 <merge-commit>
```

Each revert publishes through GitHub Pages in about a minute. The offline cache name must stay higher than the one live; a revert that lowers it is fine, because the service worker activates any cache name that differs from the installed one and removes only `sos-content-v*` caches (rehearsed by `tools/qa/rollback-test.cjs`).

If many changes must be undone at once: create a branch from `main`, run `git checkout 9d1e183 -- .` (keeping `docs/` and `tools/` if wanted), bump `CACHE` in `sw.js` above the live number, commit, open a pull request and merge it.

## Saved user data

Visitors' checklists, contacts, medical form, inventory and display settings live only in their own browser storage under nine `sos_` keys. No restore touches them: the rollback rehearsal and the upgrade test both confirm all nine keys are unchanged across version changes in either direction.

## Check a restore

```
sha256sum -c docs/recovery/production-2026-12-22-v20.sha256
```

run from a checkout of the restored commit, then compare the live site with the same list (the commands are in the PR that recorded this point).

## 28 Dec 2026 recovery points
- `recovery/production-2026-12-28-v26` (`1e7f026`, navigation and layout revisions): 90 published files, manifest `docs/recovery/production-2026-12-28-v26.sha256`. Current live version.
- `recovery/production-2026-12-28-v25` (`3733966`, PRs #48 to #51): 88 published files, manifest `docs/recovery/production-2026-12-28-v25.sha256`. To roll back, restore the published files from this branch and give `sw.js` a new, higher cache number. The rollback rehearsal (v26 → v25 → v26) passed 8/8 with saved data intact.
