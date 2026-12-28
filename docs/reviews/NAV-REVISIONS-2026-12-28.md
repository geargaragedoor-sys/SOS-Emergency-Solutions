# Final navigation and layout revisions (28 Dec 2026)

Branch `design/nav-layout-revisions`, cache **v26**. **Not published.** It waits for Christopher's approval.
Recovery point before any change: branch `recovery/production-2026-12-28-v25` (`3733966`). All 88 published files on the live site were confirmed byte-identical to it (SHA-256) before work started.

## What changed

### 1. Direct navigation: Be Prepared → category → products
- **Be Prepared** opens on the six household photo cards, then other situations (Singles & Families, Vehicle, Pets, Go Bag), then Start here and Planning tools. The five-step checklist moved to the master checklist.
- **Category and guide pages** have no "Learn how" box, no "Open checklist" box and no nested "Product options" box. Each page now shows:
  1. its safety warnings;
  2. its tips;
  3. a one-line link to its checklist;
  4. **Recommended supplies**, with product groups shown under plain headings.
- **Product cards** are unchanged: icon (where the card had one), name, estimated cost, one-line benefit, and Amazon / Walmart / Dollar Tree links all visible. Fuel-burning items stay link-held.
- **Short folds** (three points or fewer) are now shown directly as lists. This affects Homeowners, Winter & Ice and Vehicle. Longer reference lists (pantry, battery inventory example, weather alert folds) stay one tap away.
- Product names are now `h4` under the group `h3`, so the heading order stays correct.

### 2. One Master Preparedness Checklist under Guides
- The former Overall Checklist (`#checklist`, same address) is now the **Master Preparedness Checklist**. It is listed at the top of Emergency Guides, in the menu under Emergency Guides, and highlighted under Guides in the bottom bar.
- It holds every checklist on the site: the core sheet (five free steps, at-home, go-bag, write-in lines), then one section per household or topic in four groups (Households; First steps, kits and go bags; Emergency guides; Records, skills and help).
  - Each section shows "x of y done" and keeps its printed sub-groups and write-in lines.
  - Each section has "Print this list" and a link back to its guide.
- **No content lost.** Every one of the 386 items keeps its original id, so ticks saved before this change still show. Eleven items appear under more than one topic; ticking one ticks the others. Tested in both directions, with a refresh in between.
- Every guide page shows one line, for example "Babies & Littles checklist · 0 of 17 done · on the Master Preparedness Checklist". It opens that section of the master list.
- Kit shopping ticks on Food and Budget Kits stay beside their products. They belong to the kits, not to a category checklist.
- The static guide pages (`guides/*.html`) follow the same model. `guides/checklist.html` lists all 386 items, checked by script.
- Specialty Kits stays hidden, as before.

### 3. Compact emergency contacts
- The large navy number boxes are gone everywhere. They are replaced by text lines in navy, each a tap-to-call link at least 44 px high, with only the number underlined:
  - **911** — Emergency assistance
  - **211** — Warming centers & community assistance
  - plus "Find your local 211 online"
- These lines appear at the end of every page. Vehicle and Winter & Ice keep their extra 511 line; Living Independently 55+ and At-Home Care keep their extra 711 line.
- **711** (telephone relay services for people with hearing or speech disabilities) is at the top of the Master Preparedness Checklist, next to 911 and 211.
- Emergency Help keeps its full directory (2-1-1, 511, 711, 988 call and text, Poison Help, Eldercare Locator call and text) in the same compact style. The wording is unchanged.

### 4. Homeowners card
- `SOS_Homeowners.webp` (1536×1024, 3:2) was resized to `assets/photos/cat-homeowners-480.webp` and `-960.webp`. It has the same 3:2 shape as the other cards: not cropped, stretched or altered.
- The card uses the same layout as the other five: light card with navy label and arrow on phones, navy label bar on tablet and desktop.
- A light CSS colour treatment matches the other household photos' measured brightness (card luma 133; the others range 133 to 162). The file itself is untouched.
- Both sizes are in the offline cache.

### 5. Phones and tablets
- **Household rows on phones:** photo column 42% instead of 46%, balanced wrapping and no mid-word breaks. "Living Independently 55+" now sits on two lines ("Living / Independently 55+") at 360 and 390 px, instead of three.
- **Desktop household labels:** one line each, so all six labels are the same height.
- **Bottom bar on phones:** each label is sized to its words with equal space between all five. This fixes the tight Resources / About Us pair, and "Be Prepared" no longer wraps. Tablets keep five equal columns.
- **Padding on phones and tablets:** less padding in cards and page headers, slightly smaller page-title text, and tighter product cards. Body text size is unchanged.

### Not changed
- Logo, colours, fonts, header, hero, homepage copy and footer.
- Photographs and product selections.
- Every affiliate and retailer link: 578 on both live and branch, none lost.
- Safety and medical wording. **No new medical or fire-safety guidance.**
- Security policy (the CSP hash is unchanged, because the inline script is unchanged).
- Saved-data keys, offline cache behaviour, and PRs #39 and #43.

## Verified results (28 Dec 2026)

| Check | Result |
|---|---|
| Full suite `run-all` (build, functional, review, launch, SEO, safety register, security ×2, overlap, devices, offline, screen-reader tree, axe in every display mode, every-page checks, no-flash) | all steps pass |
| Functional, including the live upgrade step from v25 | 76/76 |
| Upgrade test v25 → v26 with saved data | 9/9 (all nine saved-data keys unchanged; offline after update) |
| Rollback rehearsal v26 → v25 → v26 | 8/8 (ticks saved in v26 readable in v25) |
| December 17 review checks | 55/55 |
| Screen-reader tree | 12/12 |
| Devices (Android Pixel 7, iPhone 13, iPad portrait and landscape, desktop 1366, emulated in Chromium) | all OK, 6/6 photos load, no overflow |
| Sideways scroll, all 41 pages, 320 / 360 / 820 px, standard and largest text | none |
| Retailer links (Amazon, Walmart, Dollar Tree), every page, live vs branch | 578 = 578, 0 lost; product cards per page identical |
| Phone links | tel: 911, 211, 511, 711, 988, 1-800-222-1222, 1-800-677-1116; sms: 988, 1-800-677-1116. None lost, all plain numbers |
| Broken images / 404s | 0 / 0 |
| Lighthouse mobile, same local server: Home | branch 87 = v25 87 (identical LCP); accessibility, best practices, SEO 100 |
| Lighthouse mobile, same local server: Living Independently 55+ | branch 100 = v25 100; accessibility 100 |
| Lighthouse mobile: Master checklist static page | 100 / 100 / 100 / 100 |

The live site scores 100 for performance because GitHub Pages compresses files. The local test server does not, so the local numbers are lower for both versions alike.

### Test updates
These tests checked ticks or print buttons on guide pages, which have moved. Each keeps its original purpose and now looks on the master checklist:
- old and new ticks;
- 17 Babies & Littles items and their write-in lines;
- print-only-this-list;
- upgrade and rollback ticks.

Added: a duplicate-item tick and untick check, a checklist-line progress check, and a real print-media check. Two tests were measuring the wrong thing and now measure the intended one:
- the phone Back/Top overlap check now compares against the bottom bar itself;
- the wide-table check now runs at 320 px, because at 390 px the Food table now fits.

The devices check now expects six photo cards.

## Screenshots
Before (live v25) and after, in `docs/reviews/nav-revisions-2026-12-28/`:
- phone Be Prepared, Homeowners, Living Independently 55+, Lighting, Master checklist, Help numbers;
- Android 360 Homeowners;
- iPad home;
- desktop home and Living Independently 55+.

## Outstanding, for Christopher (and Pat)
1. **Longer category pages.** Nothing is hidden behind a click any more, so pages with many products are longer. On a phone, Living Independently 55+ goes from 2,295 to 8,715 px and Lighting from 1,833 to 10,340 px. No content was removed. If that is too much scrolling, one option is to show the first few products in each group with a "Show all" button. That decision is yours.
2. **Homeowners and At-Home Care have no product list** in the current content. Their pages show tips and links to the relevant guides. Choosing products for them is a content decision for Pat. Nothing was invented.
3. Real-device checks (Safari on iPhone and iPad, TalkBack, VoiceOver) remain on the person-run list. Only Chromium emulation is possible here.
4. **Cache numbers:** this release uses v26. If it publishes first, PR #39 and PR #43 need v27 and v28 (whichever publishes later takes the higher number), and each is re-checked against the then-live version.
5. Pat's final content review and physical phone verification remain outstanding, as before.
