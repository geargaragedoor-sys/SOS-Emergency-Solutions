# SOS Emergency Solutions: Revision 10 verification report

_16 Dec 2026. Branch `rev10`, started from production `69b66c0` (PR #20, offline cache v11) plus a record doc. Not merged, not published. Production is unchanged._

All testing is **automated** (Playwright/Chromium with device emulation, Lighthouse 12.8.2). Nothing was tested on a physical phone. See section 8.

## 1. Photograph refinements
- `SOS_Brighter.css` appended to `css/site.css` with its exact values. There were no earlier filter rules for those cards, so nothing was replaced. Image files, crops, proportions, labels and links are unchanged. The rules apply at every screen size.
- The comparison image is not stored on or shown by the site.

## 2. Babies & Kids
- **Photo:**
  - The supplied ChatGPT image (1536×1024) is used whole. It already has the cards' 3:2 shape, so there is no crop, and both faces and the teddy bear are kept.
  - Resized to 480×320 (22.8 KB) and 960×640 (62.1 KB) WebP. The original is in `docs/visual-review/rev10/originals/`. Its AI origin is recorded in `docs/ASSET-REGISTER.md` and `assets/photos/CREDITS.md`.
  - It is noticeably darker than the brightened four (card luma 98 against 134–141). It gets a filter in the same style, `saturate(.62) brightness(1.5) contrast(.93)`, which measures 135.
- **Homepage, fifth category:**
  - Wide screens (1320 px and up) show one row of five. At 1101–1319 px all five labels share a two-line height. Laptops and tablets (561–1100 px) show three over two, centred. Phones keep the existing list rows.
  - Category names and homepage headings are unchanged. The card also appears on Be Prepared ("Choose what best fits your needs.") and in the menu.
  - Measured: equal card sizes, a 14 px radius and the same label height in each row at 1440, 1280, 1180, 1024, 844 and 820 px. Phone rows are equal height at 390 px.
- **Guide (`#babies`, and the static page `guides/babies.html`):**
  - All of PDF pages 2–4, worded as supplied: settling in, feeding and clean water, Comfort & Play, keeping children warm, babies under one, toddlers and school-age children, when to get help (911), grandparents and other caregivers.
  - The six safety references follow, plus CDC breast-milk storage for "Follow separate storage guidance".
  - No account is needed. The page opens directly from a link.
- **Printable checklist:**
  - At home: 9 items. Ready to take with you: 5 items. Our backup plan: write-in lines.
  - Ticks are saved on the device like every other checklist; the new item ids are new keys inside the existing `sos_check`.
  - "Print this checklist" prints only the checklist: one Letter page, with ticks shown. "Print the whole guide" prints everything.
  - The write-in lines say plainly that nothing in the box is saved.
- **Products:** no new product cards. Checklist items reuse existing products (room thermometer WM-THERM, refrigerator thermometer EF-19, lantern LP-02, can opener EF-18, first aid kit MD-KIT). Baby supplies are plain text. Owned/inventory status is keyed by product, so each item counts once across guides.

## 3. Directly related updates (PDF page 5)
- **Living Independently 55+:** "Staying warm at home in winter":
  - 68–70°F target; 60–65°F hypothermia risk; leave early;
  - 911 for suspected hypothermia, without waiting for a specific temperature.
  - It is separate from the infant advice.
- **Both thermometers named:** room thermometer and refrigerator thermometer in Apartments & Condos, Dorms, Living Independently 55+, At-Home Care, Singles & Families and Babies & Kids. On-screen and print copies are covered for all six (the functional suite checks every one).
- **Child entries added to:**
  - Emergency Pantry (a new "Babies and children" group);
  - Warmth & Shelter (infant sleep, and a note that adult sleeping and heated items are not for babies under one);
  - Sanitation and Hygiene;
  - Medical and First Aid;
  - Vehicle;
  - Evacuation and Go Bags (with Comfort & Play).
- **Singles & Families:** the line "does not add separate pediatric medical products" now points to Babies & Kids.
- **Not changed:**
  - The broader "Adapt the essentials" builder notes. The existing audience guides already cover those topics, and a rewrite would go beyond "directly related".
  - The hero sentence ("apartments, condos, dorms and adults 55+"), to preserve the approved homepage.

## 4. Source verification

| Claim | Source | How verified |
|---|---|---|
| Ready-to-feed formula is safest; breastfeeding guidance | CDC infant feeding FAQ | Page read (quotes: "ready-to-feed (RTF) infant formula is the safest option during an emergency") |
| Never dilute formula | CDC powdered-formula emergency guidance | Search results quoting CDC ("NEVER dilute formula by adding extra water"); not on the FAQ page itself |
| Baby hypothermia signs; adult signs; urgent care | CDC Recognizing Hypothermia | Page read ("Babies with hypothermia have bright red, cold skin, and very low energy"). CDC says "seek immediate medical attention"; the guide's "call 911" is the PDF's wording of that |
| Breast milk storage | CDC breast milk storage | Page read (4 h room temperature, 4 days fridge, 24 h in a cooler with frozen ice packs) |
| Fridge 40°F, about 4 hours | FoodSafety.gov / USDA | Verified earlier in this release (the pantry rule) |
| Older adults 68–70°F; 60–65°F risk | NIH | The PDF's NIH page **could not be opened** from here; the same figures were confirmed in NIH's own news release (nih.gov, National Institute on Aging) |
| Back to sleep, firm flat surface, fitted sheet only, no weighted sacks, no hats indoors | AAP | The AAP pages **could not be opened** (host blocked here). Confirmed only through news coverage of AAP's 2022 policy and secondary sources |
| No more than one layer more than an adult | AAP | **Not confirmed on an AAP page.** Secondary sources attribute it to AAP |

**Recommendation:** have a pediatric clinician or the owner open the two HealthyChildren.org pages and confirm the infant warmth and sleep wording before publication.

## 5. Earlier QA items
- **Revision 8's "24 sections":** see `docs/visual-review/rev9/SECTION-CHECK.md`.
  - Revision 8's reference copy has 22 topics, and all 22 are present.
  - The earlier "23" counted the table row for pages with no Revision 8 source.
  - No SOS-18 to SOS-24 content exists anywhere in the project files. **Question for the owner** (section 9).
- **Service-worker cache cleanup:**
  - The live v11 worker deletes *every* other cache on `geargaragedoor-sys.github.io`, the address shared by every GitHub Pages site under that account.
  - v12 deletes only caches named `sos-content-v<number>`. Tested: another app's cache survived repeated page loads.
  - **Limit:** during the one-time switch from v11 to v12, the outgoing v11 worker can still delete other caches. That code is already live and can't be changed after the fact.
- **FEMA and DisasterAssistance.gov:** both pages loaded (fema.gov: "FEMA.gov | Federal Emergency Management Agency"; disasterassistance.gov: "Home | disasterassistance.gov").
- **Saved data:** the upgrade test from live v11 to v12 passed 9/9. All nine keys were unchanged, the contact was still shown, and pantry, the apartment photo and Babies & Kids load offline.
- **Unchanged:** Contact hidden (`contactEmail` empty); 12 held fuel products with no links; 7 unpriced products. `js/products.js` and `js/config.js` are byte-identical to production.

## 6. Automated results
- **Functional suite:** 72/72, including 12 new Revision 10 checks.
- **Launch:** 27/27.
- **Static security:** 17/17.
- **Browser security:** 11/11.
- **Header overlap:** 24 widths × 3 text sizes, all pass.
- **Devices:** desktop, Pixel 7, iPhone 13, iPad portrait and landscape, all pass.
- **No-flash check:** passed.
- **Upgrade test:** 9/9.
- **Sweep:** 37 routes × 6 viewports (1440, 820 portrait, 1180 landscape, 390, 844 landscape, 360) = 222 page loads, with 0 horizontal overflow and 0 console errors.
- **Lighthouse:** see section 7.

## 7. Lighthouse
Local gzip server (HTTP/1.1). 64 runs: index, privacy and all 30 guide pages (including the new `guides/babies.html`), each on mobile and desktop.
- **63 of 64 runs:** 100 for performance, accessibility, best practices and SEO.
- **Homepage, mobile:** 96/100/100/100.
- **`guides/babies.html`:** 100/100/100/100 on both mobile and desktop.

Targets (desktop 95+, mobile 90+, the other three 100) are met on every page. The live site can't be measured until publication. On GitHub Pages, the current homepage scored mobile 97–100 and desktop 100.

## 8. Needs physical-device testing
- A real iPhone and Android phone and tablet, portrait and landscape. This includes the five-card homepage and the Babies & Kids page.
- Printing the checklist from Safari and Chrome on paper, and from a phone.
- The installed home-screen app updating from v11 to v12, with saved data kept.
- Airplane-mode use.
- VoiceOver and TalkBack on the new page.

## 9. Questions and decisions for Christopher
1. **The infant warmth and safe-sleep wording.** The two AAP pages could not be opened here. Who should confirm it against those pages?
2. **SOS-18 to SOS-24:** is there an older document with these sections? None exists in the project.
3. **Hero sentence:** leave it as "apartments, condos, dorms and adults 55+", or add families with children? It is unchanged for now, to preserve the approved homepage.
