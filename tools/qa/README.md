# Automated checks

All checks are automated browser tests (Playwright and Chromium, with device emulation). They do not replace a test on a physical phone.

## Setup (once)
```bash
npm install --no-save playwright axe-core
npx playwright install chromium
```
If Playwright, Chromium or axe are installed elsewhere, set `PLAYWRIGHT_MODULE`, `CHROMIUM_PATH` or `AXE_PATH`. If every browser step fails at launch, `CHROMIUM_PATH` is usually the missing setting.

## Run everything
```bash
node tools/qa/run-all.mjs
```
It serves the repository on a free local port and runs these, in order:
- `node tools/build.mjs --check`: generated pages match the content and config.
- `site-test.cjs`: the functional suite (saved data, menus, search, print, calculator, offline, devices, links, console errors, axe WCAG 2 A/AA).
- `launch-test.cjs`: security policy, no outside requests, affiliate, analytics and institution switches in both positions, guide pages, sitemap, privacy.
- `tools/security/static-checks.mjs`: secret scan of files and full git history, security policy on every page, link safety, Android and iOS app settings, safe defaults.
- `security-test.cjs`: script injection in every input, security policy enforcement, no personal or medical text in any request or link (also with analytics and affiliate switched on), no analytics in the apps, no cookies, offline cache contents, medical autofill off.
- `overlap.cjs`: header layout at 24 widths × 3 text sizes.
- `devices.cjs`: desktop, Pixel 7, iPhone 13, iPad portrait and landscape.
- `noflash.cjs`: the home hero never flashes on other pages.

## Upgrade test (optional, part of site-test)
This checks that a visitor of the currently live version keeps their data after the update.
1. Make a folder, e.g. `/tmp/swap`.
2. Put the live commit in `/tmp/swap/old`: `git worktree add /tmp/swap/old <live-sha>`.
3. Symlink `/tmp/swap/site` to `/tmp/swap/old`.
4. Serve `/tmp/swap` on port 8078: `python3 -m http.server 8078`.
5. Run with `UPGRADE_SWAP_DIR=/tmp/swap BASE=http://127.0.0.1:8077/ node tools/qa/site-test.cjs`, with the branch served on 8077.
6. The same setup runs the rollback rehearsal: `UPGRADE_SWAP_DIR=/tmp/swap node tools/qa/rollback-test.cjs` (8 checks: save on the new release, roll back to the live version, roll forward; data must be unchanged). `run-all.mjs` runs it when `UPGRADE_SWAP_DIR` is set and skips it otherwise.

## Against the live site
Set `BASE=https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/` for `launch-test.cjs`, `devices.cjs` and `site-test.cjs`.

The upgrade and rollback tests compare against the version in `$UPGRADE_SWAP_DIR/old`. Point it at the current production commit (a `git worktree` of `main`), and set `OLD_CACHE` to production's cache name (now `sos-content-v7`).
