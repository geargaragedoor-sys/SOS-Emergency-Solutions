# Professional homepage upgrade (branch `design/professional-homepage`)

## Rollback checkpoint
- Last verified live version: `main` at commit `95cc5dd` (served by GitHub Pages from `main`).
- Tag `pre-redesign-2026-12-13` marks that commit.

### Undo after release
1. GitHub → repository → Code → `main` → History → open the merge of this branch → "Revert" (or locally: `git revert -m 1 <merge-commit>` and push `main`).
2. GitHub Pages republishes in about a minute.
3. Returning visitors' devices switch back automatically: the service worker's cache name changes on each release (`sos-content-v2` → bump to `v3` in `sw.js` if you revert by hand so phones fetch the restored files).

Saved information is never at risk in either direction: both versions read and write the same browser storage keys
(`sos_own`, `sos_check`, `sos_c`, `sos_inv`, `sos_med`, `sos_water`, `sos_large`). The new version only adds
`sos_textsize` and `sos_contrast`, which the old version ignores.

## What changed
- New header, menus, homepage hero, trust strip and six featured categories (Dorm Preparedness separate, marked NEW).
- Styles moved from `index.html` into `css/site.css`; original artwork in `assets/` (SVG, made for this site).
- Search across every section and product; three text sizes; high-contrast mode; mobile menu.
- Service worker caches the new files and fetches fresh copies on install.
- Nothing removed: all 29 sections, 260 products, holds on fuel-burning products, forms, printing and saved data are unchanged.
