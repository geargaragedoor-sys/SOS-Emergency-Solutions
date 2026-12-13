# Dependabot pull requests #9 and #10, reviewed 2026-12-13

| PR | Change | CI on the PR | Breaking changes in the release notes | Affects SOS? |
|---|---|---|---|---|
| #9 | `actions/checkout` v4 → v7 in `security.yml` (2 lines) | `static` ✅ `browser` ✅ | v7 refuses to check out fork pull-request code under `pull_request_target` or `workflow_run` unless `allow-unsafe-pr-checkout` is set; persisted credentials move to a file under `$RUNNER_TEMP` ([release v7.0.0](https://github.com/actions/checkout/releases/tag/v7.0.0)) | No: SOS uses `pull_request`, `push`, `schedule` and `workflow_dispatch`, and sets `persist-credentials: false` |
| #10 | `actions/setup-node` v4 → v7 in `security.yml` (2 lines) | `static` ✅ `browser` ✅ | Internals moved to ESM; the dummy `NODE_AUTH_TOKEN` fallback was removed (secondary sources: [setup-node README](https://raw.githubusercontent.com/actions/setup-node/main/README.md), [mirror commit](https://gitea.psi.ch/actions/setup-node/commit/32f57ac043e003bc1b07edcb2b9102bbbf3e92f1)) | No: SOS never sets or uses `NODE_AUTH_TOKEN` |

**Tests:** both PRs ran the full required checks on GitHub, including the complete browser suite, and passed. Each was tested alone; they change different lines, so merging both is not expected to interact. GitHub re-runs the checks on the second PR after the first is merged.

**Recommendation:** merge #9, then #10. Merging into `main` rebuilds the website with identical content, because `.github/` is not published. 
## Merged 2026-12-13 (owner-authorized)
| PR | Merge commit on `main` | Checks on the merged head | Production after merge |
|---|---|---|---|
| #9 | `efec089` | `static` ✅ `browser` ✅; `security-checks` on `main` ✅; Pages deploy ✅ | Live check 17 ok, 0 failed |
| #10 | `3dd829e` (Dependabot rebased it onto #9 first) | `static` ✅ `browser` ✅; `security-checks` on `main` ✅; Pages deploy ✅ | Live check 17 ok, 0 failed |

The monitoring workflow was moved to v7 of both actions before it was merged, so it matches.
