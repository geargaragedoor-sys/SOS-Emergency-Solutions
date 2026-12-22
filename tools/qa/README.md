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
- `seo-test.mjs` (no browser): robots rules for 11 search and AI crawlers, sitemap addresses and last-changed dates, the IndexNow key file, one canonical per page, title and description lengths (descriptions 90 to 160 characters), no duplicates, valid structured data that matches the visible text, brand consistency, verification tags only when configured, and no personal data in addresses or crawlable pages.
- `axe-modes-test.cjs`: axe (WCAG 2.0, 2.1 and 2.2, A and AA) on every in-app section, with folded lists opened, in each display mode a visitor can choose: standard, largest text, high contrast, and both, at phone size. It first confirms the mode is really applied.
- `a11y-tree-test.cjs`: reads Chromium's accessibility tree, the data screen readers use, at phone size: landmarks, one level-1 heading, a spoken name for every control and image, the menu's collapsed or expanded state and focus return on Escape, every Emergency Help call and text link spoken with its number and purpose, no skipped heading levels, and checklist items spoken as checkboxes whose state changes when toggled, and a table wider than the screen exposed as a named region the keyboard can reach and scroll (a table that fits stays out of the tab order). It does not replace a person with VoiceOver or TalkBack.
- `offline-test.cjs`: on Pixel 7 and iPhone 13 emulation, every in-app section must show the same heading and text offline as online (no length threshold, so short sections pass when they match); every sitemap page must load offline after one online visit; data saved offline must survive a reload. Each offline load is a full page load with the browser's HTTP cache cleared, so only the site's offline storage can answer. `OFFLINE_SELFTEST=1` wipes that storage first; the checks must then fail.
- `security-test.cjs`: script injection in every input, security policy enforcement, no personal or medical text in any request or link (also with analytics and affiliate switched on), no analytics in the apps, no cookies, offline cache contents, medical autofill off.
- `overlap.cjs`: header layout at 24 widths × 3 text sizes.
- `devices.cjs`: desktop, Pixel 7, iPhone 13, iPad portrait and landscape.
- `noflash.cjs`: the home hero never flashes on other pages.

## Upgrade test, standalone (`upgrade-test.cjs`)
`node tools/qa/upgrade-test.cjs <folder with the live commit> <folder with the new build>` seeds all nine saved keys on the live version, updates to the new build and checks: only the new cache remains, the new files are served, every key is unchanged, the saved contact still shows, and offline pages and photos still load. Make the live folder with `git archive <live-sha> | tar -x -C <folder>`.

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
