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
  - The hero sentence at first; Christopher then supplied new wording (section 10).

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
  - No SOS-18 to SOS-24 content exists anywhere in the project files. This is recorded as a historical numbering discrepancy (section 10); no content was invented.
- **Service-worker cache cleanup:**
  - See section 10 for the exact behaviour of each version and the v11 limitation.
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
All three earlier questions were answered on 16 Dec 2026; see section 10. Nothing is open except publication.

## 10. Final changes after review (16 Dec 2026)

Christopher accepted the Revision 10 technical results and asked for the following. Everything else was preserved.

### AAP source verification (recorded)
- ChatGPT independently retrieved the American Academy of Pediatrics guidance and confirmed: infant warmth, clothing layers, unweighted sleep sacks, overheating precautions and safe-sleep recommendations. Christopher reported this on 16 Dec 2026.
- Sources: [Keeping kids warm when the power goes out](https://www.healthychildren.org/English/tips-tools/ask-the-pediatrician/Pages/warm-when-the-power-goes-out.aspx), [Preventing SIDS](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/Preventing-SIDS.aspx), [A Parent's Guide to Safe Sleep](https://www.healthychildren.org/English/ages-stages/baby/sleep/Pages/A-Parents-Guide-to-Safe-Sleep.aspx).
- **Provenance:** this verification was done by ChatGPT, not in this environment. HealthyChildren.org still cannot be reached from here, so Claude has not read these pages itself. The third page is now also linked on Babies & Kids.

### Comfort items kept out of infant sleep spaces
- **Babies & Kids, Comfort & Play:** a new notice says that for babies under one, stuffed animals, comfort blankets and toys are for awake, supervised time only, and never go in the crib, bassinet or play yard.
- **Babies & Kids, safe-sleep paragraph:** now says to keep the sleep space free of soft objects and loose bedding: no pillows, blankets, bumpers, stuffed animals or toys.
- **Checklist, Go Bags list and Vehicle list:** the stuffed animal / blanket item now reads "(for babies, awake time only)". The checklist item keeps its id, so saved ticks are kept.
- **Warmth & Shelter, infant note:** adds "Keep the sleep space free of soft objects and loose bedding."

### Homepage audience banner
- Now reads: "Practical emergency preparedness for apartments, condos, dorms, families with children, adults 55+ and caregivers."
- Changed in the first-paint HTML and in `js/app.js`. The page title, headings and meta descriptions are unchanged.
- Checked at 1440, 1024, 820, 390, 360 and 844 (landscape): the text and button stay inside the banner, with no horizontal scrolling.

### Revision 8 topics and the numbering discrepancy
- All 22 documented Revision 8 topics are preserved (`docs/visual-review/rev9/SECTION-CHECK.md`).
- Revision 8 refers to "24 sections" and to codes SOS-01 to SOS-24, but no content for SOS-18 to SOS-24 exists in Revision 8, in the earlier project files or on the site. The highest code ever used is SOS-17.
- This is recorded as a historical numbering discrepancy. No content was invented for the missing numbers.

### Service-worker cache protection
Cache Storage is shared by everything served from `https://geargaragedoor-sys.github.io`, including any other GitHub Pages project site under that account. Saved information (localStorage), SOS's or anyone else's, is not Cache Storage and is not affected by any version below.

| Version | What it deletes | When |
|---|---|---|
| v1–v10 | Every cache on the origin except its own | Once, when that version activated |
| v11 (live since PR #20) | Every cache on the origin except `sos-content-v11` | When it activated, and again on each SOS page load it controls |
| v12 (this branch) | Only caches named `sos-content-v<number>` other than its own | When it activates, and on page loads |

- **Confirmed:** in a fresh browser on v12, a cache named `other-app-cache-v1` survived page loads of Home, Babies & Kids and Pantry with reloads (upgrade test step 9).
- **v11 limitation:**
  - While a visitor's browser is still controlled by v11, every SOS page load deletes other caches on the origin. This is already the case today for visitors of the live site.
  - On the visit that installs v12, v11 still answers requests until v12 activates and takes control. In testing, v11 deleted the test cache during that window.
  - From then on, v12 controls the site and other caches are left alone. Each visitor moves to v12 on their first visit after publication.
  - The limitation cannot be removed retroactively, because v11 is already installed in visitors' browsers.
  - Whether any other site on this origin actually uses Cache Storage was not determined.

### Regression results (final commit)
- **Functional suite:** 75/75, including 3 new checks (comfort items vs infant sleep, three AAP references, new banner).
- **Launch:** 27/27.
- **Static security:** 17/17.
- **Browser security:** 11/11.
- **Header overlap, devices, no-flash:** all pass.
- **Upgrade test from live v11:** 9/9.
- **Build check:** generated pages are current.
- **Lighthouse (local server):**
  - Homepage: mobile 97/100/100/100, desktop 100/100/100/100.
  - `guides/babies.html`, `guides/sos05.html` and `guides/sos14.html`: 100/100/100/100 on mobile and desktop.
