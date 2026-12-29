# Lighting & Power design pilot (29 Dec 2026)

One page only, in draft PR #58. Not merged or published. Awaiting Christopher and Pat's approval before any other page changes.
Side by side with the approved sketches: `lighting-pilot-2026-12-29/side-by-side.jpg`. Layout follows sketch B (topics with their own supplies).

## Differences from the sketch
| Sketch | Pilot | Why |
|---|---|---|
| Plain white header, text links at the bottom | Existing SOS header and bottom navigation | "Maintain approved branding and navigation" |
| Fits one tall screen | About 1.7 times as long | Store buttons are 44 px high for easy tapping (about 24 px in the sketch); descriptions keep the site's text size and wrap to two lines on a phone |
| One safety line (candles) | Also the damaged-battery and generator warnings | "Preserve visible critical safety warnings"; both were visible before |
| "Prices are estimates…" | "Pictures are illustrations. Prices are estimates…" | Pictures must be labelled |
| "211 — Community assistance" | "211 — Warming centers & community assistance" and "Find your local 211 online" | Shared by every page, so left alone |
| Bright orange button outline | Slightly darker orange | Easier to see on white |
| "Keep a rrackup light" (typing error) | "Keep a backup light" | Correct wording is in sketch A |

"More detailed guidance" holds everything else that was on the page: the other supplies (some still with icons), battery tips, full notes on the four supplies, and the flashlight's Dollar Tree link.

## Verified
All 42 app routes compared with the previous commit: only this page differs. Checklist and pilot 39/39, functional 75/75, Dec 17 review 56/56, launch 30/30, axe 4/4, accessibility tree 12/12, coverage 7/7, devices, header overlap, no-flash, offline 8/8, upgrade v26 to v27 with saved data 9/9, rollback 8/8, security 17/17 and 12/12, SEO, safety register, store links 632 = 632. No sideways scrolling at 320, 390, 820 or 1440.
Not done: physical phones, real Safari, VoiceOver, TalkBack.

## Picture source
Both reference sketches, and the four pictures cropped from sketch A, were generated using ChatGPT (confirmed by Christopher, 29 Dec 2026). The page labels them "Pictures are illustrations"; the asset register and `assets/products/CREDITS.md` record the source.

## Refinement (29 Dec, second pass)
The main view is unchanged. "More detailed guidance" now opens to a short list of closed topics, tips first and optional shopping after, instead of one long scroll. Same content, no wording added except the heading "Supply details". Checks rerun.

## Approved and applied to the guide pages (29 Dec)
Christopher approved the pilot. The same layout is now on the other guide pages, in draft PR #58 only.
- Layout only. Tips, warnings, checklist items, saved data, products and store links are the same. Each product keeps its own name, price and first sentence.
- Page warnings, and product cautions about fire, carbon monoxide and drinking water, show without opening anything. Restricted products still have no links.
- Up to three supplies show in each group. Other supplies, further tips and full notes are under "More about…". Dollar Tree links moved into "Supply details", as on the pilot.
- The four ChatGPT illustrations are used wherever those products appear. Products without a picture keep their icon.
- An empty "Next Steps in Your App" heading on the Weather page no longer shows.
- Not changed: home, menus, master checklist, forms, About, Why, Help, policy pages and the printable pages in `guides/`.
- Compared with the previous commit at phone width: no sentence, link, product or caution missing on any page; the only text difference is the price format ("$10–$25" instead of "$10–25 (estimate)", with the estimate note at the bottom).
- On wide screens these pages (the pilot included) now keep to the site's usual 900-pixel column.

Verified after the rollout: every step of the automated suite passes (checklist and layout 41/41, functional 75/75, Dec 17 review 56/56, launch 30/30, axe 4/4 plus 12 pages at 320 px with every section open, accessibility tree 12/12, coverage 7/7, offline 8/8, upgrade 9/9, rollback 8/8, security 17/17 and 12/12, store links 632 = 632). One test changed: the scrolling-table check now runs at 280 px, because the Emergency Food table fits at 320 px in the wider layout.
Not done: physical phones, real Safari, VoiceOver, TalkBack, Pat's content review.
