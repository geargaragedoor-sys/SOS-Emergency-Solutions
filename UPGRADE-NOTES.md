# Professional homepage upgrade (branch `design/professional-homepage`)

## Rollback checkpoint
- Last verified live version: `main` at commit `95cc5dd` (served by GitHub Pages from `main`).
- There is **no rollback tag on GitHub**. A tag `pre-redesign-2026-12-13` was planned for that commit, but
  Claude's connection cannot push tags, so it was never created. Use commit `95cc5dd` directly.
- To add the tag yourself (optional): GitHub → Releases → Draft a new release → "Choose a tag", type
  `pre-redesign-2026-12-13` → Target: `main` (commit `95cc5dd`, before this branch is merged) → Publish.
  After the merge, set the target to that commit by its id instead of `main`.

### Undo after release
1. GitHub → Pull requests → Closed → open the merged pull request → "Revert" → merge the revert pull request
   (or locally: `git revert -m 1 <merge-commit>` and push `main`). This brings back exactly the `95cc5dd` files.
2. GitHub Pages republishes in about a minute.
3. Returning visitors' devices switch back automatically: the service worker's cache name changes on each release (bump the number in `sw.js`, currently `sos-content-v4`, if you revert by hand so phones fetch the restored files).

Saved information is never at risk in either direction: both versions read and write the same browser storage keys
(`sos_own`, `sos_check`, `sos_c`, `sos_inv`, `sos_med`, `sos_water`, `sos_large`). The new version only adds
`sos_textsize` and `sos_contrast`, which the old version ignores.

## What changed
- New header, menus, homepage hero, trust strip and six featured categories (Dorm Preparedness separate, marked NEW).
- Styles moved from `index.html` into `css/site.css`; original artwork in `assets/` (SVG, made for this site).
- Search across every section and product; three text sizes; high-contrast mode; mobile menu.
- Service worker caches the new files and fetches fresh copies on install.
- Nothing removed: all 29 sections, 260 products, holds on fuel-burning products, forms, printing and saved data are unchanged.

## Photo update (branch `design/photo-match`)
- Replaced the drawn illustrations with the owner-supplied photographs in `assets/photos/` (see `CREDITS.md`).
- Header, hero, trust strip and resource cards adjusted to the approved mockup; Fira Sans (OFL, in `assets/fonts/`) for type.
- Logo redrawn from the mockup without the registered-trademark symbol.
- Offline cache renamed to `sos-content-v4`; photos and fonts are cached for offline use.
- Rollback: revert the merge of this branch on `main`; the previous published version is `84e1085`.

## Final visual audit (design/photo-match)
- Desktop proportions now follow the approved mockup:
  - header about 105 px, with the logo redrawn to the mockup's wider shape;
  - navigation centred at 1240 px;
  - hero 380 px;
  - trust strip in one 60 px row;
  - 2:1 card photos on a white background.
- Text-size buttons are at least 40 px wide on touch screens.
- A fallback font matched to Fira Sans's measurements, plus corrected logo image sizes, stop the page from jumping while fonts load (CLS 0).
- `_config.yml` excludes `docs/visual-review/` from the GitHub Pages build. The review screenshots stay in GitHub but are not published, and the offline cache never listed them.
