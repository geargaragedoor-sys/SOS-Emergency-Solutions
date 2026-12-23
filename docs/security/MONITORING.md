# Production monitoring, 2026-12-13

Branch `ops/monitoring`. Takes effect only when merged into `main`: GitHub runs scheduled workflows from the default branch only.

## What runs
`tools/monitor/live-check.mjs`, from `.github/workflows/monitor.yml` (read-only against the site; free on public repositories).

| When | Checks |
|---|---|
| Hourly (minute 23) | **Uptime:** home page 200 and recognisably SOS; response time; offline-cache file served; live version matches `main` (catches a stuck deploy). **Security:** HTTP→HTTPS redirect; HSTS ≥ 6 months; security policy present and identical to `main` (`default-src 'self'`, `object-src 'none'`, no `unsafe-eval`); no outside scripts in the page; 8 internal files still return 404. **Pages:** every sitemap URL 200; `privacy.html`, `robots.txt`, `manifest.json`; every internal link and file on published pages |
| Mondays (06:41 UTC) | All of the above, plus every outside link. Shopping sites (Amazon, Walmart, Dollar Tree) block automated requests, so one link per shopping site is tried and a refusal there is a warning, not a broken link. Only 404/410 count as broken |
| On demand | Actions tab → live-site-monitor → Run workflow. Tick **test_alert** to prove alerts work: it checks a page that does not exist, opens an issue titled "Live site monitor alert (test)" (GitHub emails watchers), and closes it at once. The live site is not touched |

## Alerts
When a scheduled run finds a critical problem, the job fails and opens **one** issue titled "Live site monitor alert", or comments on it if it is already open, with the full report. GitHub emails new issues to repository watchers, and emails failed scheduled runs to the person who last changed the schedule. Each run keeps `monitor-report.json` and `monitor-report.md` for 30 days.

## Evidence (2026-12-13, run from this environment against production `7e4e944`)
- 17 ok, 0 warnings, 0 failed.
- Negative test: pointed at a non-existent address, 10 checks failed and the exit code was 1.
- Outside links could not be tested from this environment (proxy). The pull request run on GitHub covers them.

## Scheduled runs on `main` (verified 2026-12-13 20:06 UTC)
| Run | Started (UTC) | Commit | Result |
|---|---|---|---|
| [49145825026](https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions/actions/runs/49145825026) | 18:17:14 | `300ac16` | Success. Live check passed; the alert step was skipped as designed |
| [49154460384](https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions/actions/runs/49154460384) | 19:38:14 | `300ac16` | Success |

The workflow was merged at about 16:50 UTC. The first run came about 54 minutes after the first expected slot (17:23), and two schedules ran in roughly three hours. This shows the best-effort timing described below. The failure path was proven separately by the `test_alert` run (issue #14 opened and closed).

## Limits
- GitHub's schedule is best-effort: runs can be delayed during busy periods, so detection can take more than an hour. This is not a paging service. A free outside uptime service could be added later (owner sign-up).
- It checks what the server sends, not how a browser renders it. The browser suites (`tools/qa/`) cover rendering, and can be pointed at the live site with `BASE=`.
