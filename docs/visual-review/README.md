# Visual review: approved mockup vs `design/photo-match`

Screenshots for independent review. Not used by the website (the offline cache does not include this folder).

**Build shown:** commit `4ec99b0` on `design/photo-match`, opened through the public preview
https://rawcdn.githack.com/geargaragedoor-sys/SOS-Emergency-Solutions/4ec99b04386b3e4a845a757e4f18834b9b12e7df/index.html
(GitHack shows its own notice page first; choose "Open the page").

**How they were taken:** automated Chromium (Playwright) with device emulation, 13 Dec 2026. Not physical devices.

| File | What it shows |
|---|---|
| `approved-mockup.png` | The approved design, cropped from the owner's screenshot to the design area only |
| `compare-desktop-mockup-vs-preview.png` | Mockup (top, scaled to 1366 px wide) above the preview at 1366×900 (bottom) |
| `compare-cards-mockup-vs-preview.png` | "Popular Resources" card row: mockup (top) vs preview (bottom) |
| `desktop-1366.png` | Preview, desktop 1366×900, first screen |
| `android-pixel7.png` | Preview, Pixel 7 (412×915 at 2.625×), first screen |
| `iphone-13.png` | Preview, iPhone 13 (390×844 at 3×), first screen |
| `ipad.png` | Preview, iPad 7th gen (810×1080 at 2×), first screen |

## Known, deliberate differences from the mockup
- Second hero button reads "See the Five Free Steps" instead of "Watch Quick Overview": no overview video exists.
- No ® after the logo or "Be Prepared, Not Scared": registration has not been verified.
- "Works Offline" says "After Your First Visit" (what was tested) instead of "Access Your Plan Anytime".
- Card text is slightly larger than in the mockup for older readers, so some card titles wrap to two lines.
- The three brand lines (Simple Prepping. Own Pace. Safer Home. / Be prepared, not scared. / Maintaining dignity...)
  sit in a navy band below the cards, since the mockup's hero has no room for them.
- On phones and tablets the hero photo sits above the text (the mockup shows desktop only).
- The storm card photo was supplied at 258×313 and is slightly soft on high-density screens.

## Automated results for this build
57/57 functional checks (saved data, upgrade from the live version, menus, search, print, water calculator,
offline, six device sizes, links, console errors, axe WCAG 2 A/AA); no header overlap at 15 widths × 3 text sizes;
Lighthouse with compression as on GitHub Pages: mobile 95/100/100/100, desktop 99/100/100/100.
