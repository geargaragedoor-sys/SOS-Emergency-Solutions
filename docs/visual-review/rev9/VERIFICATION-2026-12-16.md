# Final-phase verification, 16 December 2026

Branch `final-phase`. Nothing published or merged. The design, branding, navigation, the ordinary product search links and the unpublished Contact link (`contactEmail: ""` in `js/config.js`) are unchanged.

How sources were checked: official pages were read through web search results that quote them. Direct page fetches of USDA FSIS, FoodSafety.gov, CPSC, NFPA and USFA failed from this environment, so wording was taken from search results that quote those pages, and each claim below names the page. This is research, not a professional review.

## 1. Category photographs

| Photo | What the file shows | Commercial-use status |
|---|---|---|
| Dorms (`dorms_navy.png`) | C2PA provenance: OpenAI image service, created 15 Dec 2026 | Likely usable. OpenAI's Terms of Use say the user owns output and OpenAI assigns its rights to the user (https://openai.com/policies/row-terms-of-use/). Needs only confirmation that the account that made it is Christopher's or the business's. AI-generated images may not be copyright-protected, so others could copy them. |
| Apartments | No metadata. README says it was derived from a listing | Permission cannot be established. Replace before launch. |
| 55+ | No metadata, 1536×1024 (a common AI-image size) | Origin unknown. Christopher must confirm who made it. |
| At-Home Care | No metadata, cropped to 1536×806 | Origin unknown. Christopher must confirm who made it. |

Replacement candidates for the apartment photo, all under the Unsplash License, which permits commercial use without permission or credit (https://unsplash.com/license). None has been swapped in; the approved design stays as is until Christopher picks one.

- Apartment building with glowing windows at night: https://unsplash.com/photos/apartment-building-with-glowing-windows-at-night-OhovbRFdM0w
- An apartment building with snow on the ground: https://unsplash.com/photos/an-apartment-building-with-snow-on-the-ground-7LlLvK4yyoM
- A red brick building covered in snow: https://unsplash.com/photos/a-red-brick-building-is-covered-in-snow-dD-gNbYRoOQ
- Snow falling on a city street at night: https://unsplash.com/photos/snow-falling-on-a-city-street-at-night-UgiiLFskUCw

A second option that keeps the approved look exactly: regenerate the apartment scene in the same tool and account as the dorm image, from a written prompt rather than from a listing photo.

## 2. Pantry food safety (changed)

| Claim on the site | Source | Result |
|---|---|---|
| Unopened refrigerator keeps food cold about 4 hours | FSIS Keeping Food Safe During an Emergency; FoodSafety.gov; FDA | Confirmed |
| Full freezer about 48 hours, half-full about 24 hours | same | Confirmed |
| Refrigerator 40°F or below, freezer 0°F or below, appliance thermometers | FSIS; FDA | Confirmed, now stated |
| Discard refrigerated perishables "above 40°F for more than 2 hours" | FoodSafety.gov chart: "above 40°F for 2 hours or more (1 hour above 90°F)"; FoodSafety.gov and FSIS: "After 4 hours without power, discard refrigerated perishable food"; FDA: "above 40°F for 4 hours or more" | Agencies differ. The site now gives both FoodSafety.gov rules: discard after 4 hours without power, or once above 40°F for 2 hours or more (1 hour above 90°F). |
| Refreeze if ice crystals remain or food is at 40°F or below | FSIS; FoodSafety.gov; FDA | Confirmed, now stated |
| Never taste food to test it | FSIS ("never taste food to determine its safety"); FoodSafety.gov ("can't rely on appearance or odor") | Confirmed; appearance-and-odor line added |
| Coolers with ice if the outage is longer than 4 hours | FSIS; FDA | Added |
| Damaged cans | FSIS Shelf-Stable Food Safety: discard cans that are dented (deep dents), leaking, bulging or heavily rusted | Wording updated |

Pages: https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/keeping-food-safe-during, https://www.foodsafety.gov/food-safety-charts/food-safety-during-power-outage, https://www.fda.gov/food/buy-store-serve-safe-food/food-and-water-safety-during-power-outages-and-floods, https://www.fsis.usda.gov/food-safety/safe-food-handling-and-preparation/food-safety-basics/shelf-stable-food. The FSIS and FDA links were added to the pantry page. The same 2-hour sentence in Emergency Food and the cooler card was updated to match.

## 3. At-Home Care (changed)

Checked against Ready.gov (disability, older adults, caregivers) and the CDC power-outage page.

- Power plans for powered equipment are now made "with the doctor and the equipment supplier" (Ready.gov), not the supplier alone.
- Check-ins: the unsupported "second contact if there is no answer" fallback was replaced with Ready.gov's wording: the support network checks in regularly, and the household decides in advance who checks in person.
- "Do not change prescribed settings" became "Change treatment only on the clinician's advice."
- "Fuel heater" wording became Ready.gov/CDC's: never use a gas range, oven or portable camp stove to heat the home. Added working CO alarms with battery backup (CDC).
- "Incontinence" supplies became "personal-care" supplies (the sources name supplies generally).
- Added (Ready.gov): style and serial numbers of medical devices; medical alert ID; backup oxygen; extra wheelchair batteries and a backup manual wheelchair; more than one dialysis or treatment facility; voluntary local registries; a spare key with a trusted backup.
- Added (CDC): if the power is out for a day or more, throw away medicine that should be refrigerated unless the label says otherwise; if a life depends on it, use it until a new supply is available. Ask a pharmacist. Link: https://www.cdc.gov/natural-disasters/response/what-to-do-protect-yourself-during-a-power-outage.html
- Kept: "Do not rely on elevators during a fire," which matches the Living Independently 55+ and Apartments pages.

The FDA insulin and medical-device outage pages moved (old URLs return 404) and ASPR emPOWER refused automated access; they are not linked.

## 4. Pricing for the 50 unpriced products

43 now carry a researched price range, labeled "(estimate)", with the basis in the card's cost note. Prices come from retailer listings returned by web search on 16 Dec 2026; they are snapshots and change often. No product links were added or changed: products whose links were "pending" stay without links, and the approved ordinary search links are untouched. Brand names appear only as the price basis in this document and in the cost notes, not as endorsements.

| Product | Range shown | Basis | Listing |
|---|---|---|---|
| WM-HAND | $7–15 | HotHands 10-pair hand warmers, Walmart listings $7.48–13.00 (single pair about $1) | https://www.walmart.com/ip/17808715 |
| WM-TOE | $14–17 | HotHands toe warmers 10 pair, Walmart $13.99–16.79 | https://www.walmart.com/ip/123912858 ; https://www.walmart.com/ip/157101354 |
| EC-COOLER | $21–30 | Coleman Chiller 16-qt hard cooler: Walmart $22.99, Kroger $24.99 | https://www.walmart.com/ip/seort/270756161 ; https://www.kroger.com/p/coleman-chiller-16-qt-portable-cooler/0007650117108 |
| EC-ICE | $7–16 | Reusable ice packs, 4-pack, Walmart listings $6.99–15.99 | https://www.walmart.com/ip/18248117024 |
| WM-HCLOTH | $40–150 | Battery heated vest with battery, Walmart $39.99 (Smarkey) to $149.99 (ORORO); some listings exclude battery | https://www.walmart.com/ip/497689546 ; https://www.walmart.com/ip/5386946818 |
| WM-HBLANK | $15–40 | Rechargeable/USB heated throw, Walmart $15.40–35.99; larger or with power bank about $105 | Walmart search snapshots |
| WP-SWEEP | $10–17 | Frost King door sweeps, Home Depot $9.93 (A59/36H) to $16.64 (A82/36H) | https://homedepot.com/p/Frost-King-1-5-8-in-x-36-in-Aluminum-Door-Sweep-A59-36H/100051906 |
| WM-DRAFT | $6–22 | Under-door draft stoppers, Walmart: generic about $6, Duck $12.48, Gorilla Grip $21.99 | https://www.walmart.com/ip/38471095 |
| WP-RUG | $50–72 | Mainstays 5x7 indoor rugs, Walmart $49.96–72.22 | https://www.walmart.com/ip/24059171 |
| WP-RPAD | about $23 | Mainstays 5x7 non-slip felt rug pad, Walmart $22.98 | Walmart search snapshot |
| WP-CLOTH | $2–6 | Plastic rectangle tablecloth 54x108 in, Walmart $3.23–5.60 (Dollar Tree price not found online) | https://www.walmart.com/ip/423173481 |
| WP-ROD | $4–10 | Mainstays tension rods, Walmart: 28–48 in spring rod $3.54; 48–84 in 1-in rod $9.94 | https://www.walmart.com/ip/Mainstays-48-84-Adjustable-Tension-Curtain-Rod-Black/689963352 |
| WP-BLACK | $10–17 per pair | Mainstays blackout panel pairs, Walmart $9.97 (30x63) to $16.97 (37x84) | https://www.walmart.com/ip/Mainstays-2-Piece-Solid-Black-Rod-Pocket-Blackout-Curtain-Set-30-x-63/7962171198 |
| WP-HOOK | $3–10 | Command medium utility hooks: 2-hook pack $3.28; 8-hook pack from $9.28 (Walmart) | https://www.walmart.com/ip/5190998242 ; https://www.walmart.com/ip/22700298 |
| WP-CLIP | $5–9 | Mainstays 1-in curtain clip rings, 7 pack, Walmart $5.00–8.57 | https://www.walmart.com/ip/21553691 |
| SH-PELLET | $7–8 per 40 lb bag | Tractor Supply pine pellet stall bedding 40 lb, $7.99 (item 2181006) | https://www.tractorsupply.com/tsc/product/tractor-supply-pine-pellet-stall-bedding-40-lb-2181006 |
| SH-PINE | about $6 per bag | Tractor Supply premium pine shavings (flake 8 cu ft / fine 5.5 cu ft) $5.99 | https://www.tractorsupply.com/tsc/catalog/shavings |
| SH-CLINER | $10–19 | TidyCare 12 liners+12 pads $9.90 (Walmart); SevaCare 50-pack $18.99 sale (Target) | https://www.walmart.com/ip/128495804 |
| SH-POWDER | $9–17 | Waste gelling powder: Pohot 12-piece $9.41 (Walmart); Reliance Bio-Gel 12 oz $16.95 (REI) | https://www.rei.com/product/189628/reliance-bio-gel-waste-gelation-powder-12-oz |
| SH-DISINF | $5–8 | 19 oz disinfectant spray: Great Value $4.77, Lysol $7.97 (Walmart) | https://www.walmart.com/ip/14711871 |
| SH-BIN | $6–7 | Home Depot 5-gal Homer bucket $3.50–3.98 plus lid $1.98 | https://www.homedepot.com/p/The-Home-Depot-5-Gallon-Orange-Homer-Bucket-05GLHD2/100087613 |
| SH-IPAD | $4–15 | Equate incontinence pads, Walmart: 34 ct $4.27; 72 ct maximum $14.97 | https://www.walmart.com/ip/seort/202745137 |
| SH-IUND | $21–30 | Depend Fresh Protection: 28 ct $20.59; 36 ct XL $29.42 (Walmart) | https://www.walmart.com/ip/24360305 |
| SH-GWIPE | $5–10 | Fragrance-free adult washcloths: FitRight 100 ct $4.99; Prevail 48 ct $9.89; Equate heavyweight 8 ct about $5.62 (Walmart) | https://www.walmart.com/ip/349570447 ; https://www.walmart.com/ip/300905568 |
| SH-BARRIER | $2–9 | Zinc oxide barrier: Parent's Choice 4 oz $1.98, Desitin 4 oz $6.98, Equate 16 oz $8.94 (Walmart) | Walmart search snapshot |
| SN-RAISE | $31–56 | Drive Medical raised seat 4-in with lock $31.76; padded arms $31.49; PreserveTech 5-in $55.99 (Walmart) | https://www.walmart.com/ip/17351489 |
| SN-FRAME | $25–60 | Drive Medical toilet safety rail RTL12079 $24.97–32.29; frame 12001 $59.97 (Walmart) | https://www.walmart.com/ip/16515130 |
| MD-BP | $37–69 | Omron upper-arm monitors, Walmart: 3 Series $36.82; 5 Series $54.99; 7 Series $68.99 | https://www.walmart.com/ip/9782556231 |
| MD-GLU | $14–20 meter; strips about $9 per 50 | ReliOn Classic meter bundle $14.00, Platinum kit $19.98; ReliOn Prime/Premier strips 50 ct $9.00 (Walmart) | https://www.walmart.com/ip/20752265 ; https://www.walmart.com/ip/137329010 |
| MD-OX | $13–40 | Fingertip pulse oximeters, Walmart: generic $12.99–14.95; Equate $39.76 | https://www.walmart.com/ip/985475712 |
| MD-CARRIER | $10–16 | Insulin/medication travel cooler with ice packs, Walmart: SUNMON $9.99; others from $15.99 | https://www.walmart.com/ip/223111485 |
| VH-SHADE | $11–15 | Auto Drive accordion sunshade 63x28.5 in, Walmart $10.66–14.84 | https://www.walmart.com/ip/15358518279 |
| VH-CTOWEL | $10–17 | Frogg Toggs Chilly Pad, Walmart $9.88–16.99 | https://www.walmart.com/ip/20469760 |
| VH-URINE | $6–14 | Disposable 700 ml urine bags, Walmart: 4-pack $6.27; 20-pack $12.49–13.99 | https://www.walmart.com/ip/15922302445 |
| VH-ALINER | $4–15 | Disposable incontinence pads/liners, Walmart Equate: 34 ct $4.27 to 72 ct $14.97 | https://www.walmart.com/ip/seort/202745137 |
| VH-CUTTER | $5–11 | Combined seat-belt cutter/window breaker: generic $4.32; resqme single $10.95 (Walmart) | https://www.walmart.com/ip/170537869 |
| VH-WINDOW | $5–11 | Same combined tool as VH-CUTTER: generic $4.32; resqme single $10.95 (Walmart) | https://www.walmart.com/ip/170537869 |
| SF-FAN | $10–25 | O2COOL battery fans, Walmart: 5-in $9.97; 10-in $24.44–34.27 | https://www.walmart.com/ip/24017579 |
| PT-WBAG | $10–13 per 300 | Earth Rated 300 ct, Walmart $9.97–12.98 | https://www.walmart.com/ip/seort/13085519756 |
| PT-PAD | $11–20 per 50 | Vibrant Life 22x22 50 ct $11.47; Petfamily 50 ct $19.99 (Walmart) | https://www.walmart.com/ip/44856981 |
| PT-BOX | $5–9 | Van Ness litter pan, Walmart: large $4.86; small $8.20; framed $8.28 | https://www.walmart.com/ip/10315195 |
| PT-SCOOP | about $7 | Van Ness plastic litter scoop, Walmart $6.82 | Walmart search snapshot |
| PT-CLEAN | $12–19 | Nature's Miracle 32 oz enzymatic stain and odor remover, Walmart $11.99–18.85 | https://www.walmart.com/ip/981142280 |

Still pending (7), on purpose:

- WM-BED (bed-compatible shelter): no product type both safe and clearly defined; needs a content decision.
- WP-SHADE (solar window shades): the pack groups it with blackout curtains and the product type is unclear (film, reflective shade or cellular shade).
- SH-SAW (untreated sawdust): no retail listing found.
- SN-ALERT (medical alert device): usually a subscription with monthly fees; a one-time price would mislead.
- MD-CLENS, MD-RXGLASS: prescription items; no price or link by design.
- VH-12KET (12-volt kettle): held with the vehicle-power safety review (draws high current from the outlet).

## 5. Fire, ventilation, carbon monoxide and fuel storage

Result: no cooking-fuel or fuel-lighting link is enabled. All 12 held products stay held (LP-17, LP-18, EC-STERNO, EC-WICK, EC-STAND, EC-FONDUE, EC-BUTANE, EC-BUTFUEL, EC-ALC, EC-ALCFUEL, EC-VESTA, VH-FLARE).

| Product type | Authoritative guidance found | Decision |
|---|---|---|
| Butane stove and canisters | CDC: "Never use a portable gas camp stove indoors." Ready.gov: camp stoves outdoors only, at least 20 feet from windows. | Held. The site may describe outdoor use only. |
| Alcohol stove and fuel | CDC: never use a portable camping stove inside a home, tent or camper. | Held. |
| Liquid-fuel lamps, lamp oil | Ready.gov: use battery lights rather than candles or gas lanterns. CPSC lamp-oil aspiration hazard pages could not be read. | Held. |
| Canned heat (Sterno, wick fuel, stand) and fondue fuel | No government source found that approves household emergency cooking with chafing fuel. Sterno's safety card says use in well-ventilated areas; university fire marshals restrict it (for example, UC Berkeley requires approval; UW Tacoma bans it in sleeping areas). | Held pending a fire-safety professional's review. |
| InstaFire Vesta | CDC: "Do not use portable flameless chemical heaters indoors." Manufacturer claims could not be verified (site not reachable). | Held. |
| Road flares | Roadside signaling only; no indoor or cooking use. | Held. |

Not verified from this environment: CPSC recall searches (butane stoves and canisters, gel fuel, lamp oil), NFPA and USFA pages, and manufacturer manuals. These hosts failed to load for the fetch tool. Enabling any link above should wait for those checks and for the fire-safety reviewer identified earlier.

## 6. Open items needing Christopher

1. Confirm who generated the dorm, 55+ and At-Home Care photos (and that the dorm image came from his or the business's account).
2. Choose a replacement for the apartment photo (one of the candidates above, or a newly generated image).
3. Decide the Contact link destination (unchanged and unpublished meanwhile).

## Update: apartment photograph replaced (16 Dec 2026)

The owner supplied a replacement Apartments & Condos photograph with written authorization from the photographer (recorded in `docs/ASSET-REGISTER.md`, without personal details). The replacement is installed at 480 and 960 pixels wide (28.7 KB and 87.8 KB, the smallest of the four category images); the listing-derived original and the layout references that reproduced it are removed; the offline cache is `sos-content-v10`. The photo is shown whole and cropped only by the card frame, as with the At-Home Care image.

Automated browser check (Chromium, not a physical device) at 1440 px (1× and 2×), 820 px tablet, 390 px phone (3×) and 360 px: all four category images load, the browser picks the 480 or 960 file by screen density, and the new image fills its card at the same size as the other three. Open item 2 in section 6 is closed.
