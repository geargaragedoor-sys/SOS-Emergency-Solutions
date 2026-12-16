# Production maintenance record, 2026-12-13 (owner-authorized)

**Authorization:** Christopher Gear approved merging PR #9, then #10, then #12. Each branch was to be current with `main` and pass every security check, and production was to be verified after each merge. Scheduled monitoring and failure alerts were to be confirmed. Nothing else in production was changed.

| Order | PR | Branch current with `main`? | Checks on the merged head | Merge commit | Production verified after the merge |
|---|---|---|---|---|---|
| 1 | #9 `actions/checkout` v4 → v7 | Yes (0 behind) | `static` ✅ `browser` ✅ | `efec089` | `security-checks` on `main` ✅; Pages deploy ✅; live check 17 ok / 0 failed |
| 2 | #10 `actions/setup-node` v4 → v7 | Yes (Dependabot rebased it onto #9) | `static` ✅ `browser` ✅ | `3dd829e` | `security-checks` ✅; Pages deploy ✅; live check 17 ok / 0 failed |
| 3 | #12 Live-site monitoring | Yes (main merged in as `e292d75`; then moved to v7 actions and given an alert test in `cb730fc`) | `check` (live monitor, with outside links) ✅ `static` ✅ `browser` ✅ | `300ac16` | `security-checks` ✅; Pages deploy ✅; live check 17 ok / 0 failed |

No required check was bypassed. All three were merge commits; the rollback point for each is the commit before it.

**What reached the published site:**
- The website content is unchanged. All three PRs changed only `.github/`, `tools/` and `docs/`, which are not published.
- The live check confirmed that the served offline cache (`sos-content-v7`) and the security policy match `main`.

## Monitoring confirmed on `main`
| Test | Run | Result |
|---|---|---|
| Manual run of the live checks with outside links | [49136728897](https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions/actions/runs/49136728897) | Success |
| Alert test: the monitor pointed at a page that does not exist (`test_alert`) | [49136763389](https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions/actions/runs/49136763389) | The job failed as intended. Issue #14 "Live site monitor alert (test)" opened at 16:52:18 UTC and closed automatically at 16:52:19 UTC. GitHub emails new issues to repository watchers. |
| First scheduled hourly run (minute 23) | **Passed.** [Run 49145825026](https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions/actions/runs/49145825026) started 18:17:14 UTC on `300ac16`; all steps succeeded; alert step correctly skipped. Second run [49154460384](https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions/actions/runs/49154460384) at 19:38:14 UTC also passed. | Checked 20:06 UTC. GitHub delayed the first run by about 54 minutes (merge at about 16:50; first expected slot 17:23) and ran 2 schedules in about 3 hours instead of 3. Expected for best-effort schedules; detection can take longer than an hour. |

**Notifications:** an alert reaches Christopher by email only while he watches the repository, which is GitHub's default for the owner. He can confirm this under Watch → Participating and @mentions or All Activity, and Settings → Notifications → Email. GitHub also emails failed scheduled runs to the person who last changed the schedule.

## Left open
- `actions/upload-artifact@v4` in the monitor still runs on Node 20, and GitHub shows a deprecation warning. Dependabot is expected to propose the update; merge it the same way.
- PR #11 (encrypted backup) remains unpublished, as instructed. See `docs/security/BACKUP-REVIEW-2026-12-13.md` on its branch.
