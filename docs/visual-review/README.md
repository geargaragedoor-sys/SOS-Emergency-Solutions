# Visual review: approved mockup vs `design/photo-match`

Screenshots for independent review. They are kept in GitHub only. `_config.yml` excludes this folder from the
GitHub Pages build, so it is not published on the website, and the offline cache (`sw.js`) does not list it.

**Start here:** `final-comparison.png`. It shows the approved mockup beside the final desktop build, with Android,
iPhone and iPad below.

**Build shown:** the final-audit commit on `design/photo-match`. The public preview link pinned to that commit is in
the description of draft pull request #4. GitHack shows its own notice page first; choose "Open the page".

**How they were taken:** automated Chromium (Playwright) with device emulation, 13 Dec 2026. These are not photos of
physical devices.

| File | What it shows |
|---|---|
| `final-comparison.png` | One image: approved mockup, final desktop 1366×900, and Android, iPhone and iPad (top of page and card list) |
| `approved-mockup.png` | The approved design, cropped from the owner's screenshot to the design area only |
| `desktop-1366.png` | Final build, desktop 1366×900, first screen |
| `android-pixel7.png`, `android-pixel7-cards.png` | Pixel 7 (412×915): first screen; scrolled to Popular Resources |
| `iphone-13.png`, `iphone-13-cards.png` | iPhone 13 (390×844): first screen; scrolled to Popular Resources |
| `ipad.png`, `ipad-cards.png` | iPad 7th gen portrait (810×1080): first screen; scrolled to Popular Resources |
| `ipad-landscape.png` | iPad 7th gen landscape (1080×810), first screen |
| `round-1/` | The first review round (commit `4ec99b0`), kept for history |

## Final audit corrections (desktop, measured at 1366×900 against the mockup)
| Item | Round 1 | Final | Mockup (approx.) |
|---|---|---|---|
| Logo / header height | 248 px logo, 117 px header | wider logo (mockup proportions), 105 px header | ~101 px |
| Navigation width | items spread to the page edges | 1240 px, centred like the mockup | ~76 px side margins |
| Hero height | 424 px | 380 px | ~379 px |
| Heading | 52 px, 3 lines | 54 px, 3 lines, "Practical Emergency" 492 px wide | ~514 px wide |
| Trust strip | 88 px, one item wrapped | 60 px, one row | ~68 px |
| Card images | 16:9 | 2:1 | ~2:1 |
| Area below the trust strip | pale grey | white | white |
| Text-size buttons on tablets | 26 px wide | 40 px wide on touch screens | n/a |
| Layout shift while the font loads | 0.197 (desktop) | 0 (font-metric fallback, logo size fixed) | n/a |

## Known, deliberate differences from the mockup
- The second hero button reads "See the Five Free Steps" instead of "Watch Quick Overview", because no overview video exists.
- There is no ® after the logo or "Be Prepared, Not Scared", because registration has not been verified.
- "Works Offline" says "After Your First Visit" (what was tested) instead of "Access Your Plan Anytime".
- The hero and card photos are the owner-supplied images, not the mockup's exact pictures, so their composition differs.
- Card text is slightly larger than in the mockup, for older readers, so some card titles wrap to two lines.
- The heading font is Fira Sans (open licence). The mockup's typeface is slightly wider and could not be identified or licensed.
- The three brand lines sit in a navy band below the cards, because the mockup's hero has no room for them.
- On phones and tablets the hero photo sits above the text. The mockup shows desktop only.
- The navigation icons are slightly smaller than in the mockup.
- The storm card photo was supplied at 258×313, so it is slightly soft on high-density screens.

## Automated results for the final build
- 57/57 functional checks passed. They cover saved data, the upgrade from the live version with data kept, menus, search, print, the water calculator, offline use, six device sizes, links, console errors and axe WCAG 2 A/AA.
- The header has no overlap at 24 widths × 3 text sizes.
- The home hero never flashes on other pages, tested at 6× CPU slowdown.
- On desktop, Android, iPhone, iPad portrait and iPad landscape:
  - The hero photo and all six card photos load.
  - Navigation works and the Dorm card opens "Students and Dorm Rooms".
  - There is no horizontal overflow.
  - The smallest text is 13.6 px.
  - Touch targets are at least 40 px on touch devices.
- Lighthouse, with compression as on GitHub Pages, scored 99/100/100/100 on mobile and 99/100/100/100 on desktop, with CLS 0.
