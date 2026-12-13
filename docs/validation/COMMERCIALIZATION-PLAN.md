# Commercialization validation plan, 2026-12-13

The goal is to learn, cheaply and with evidence, whether SOS can sustain itself before money is spent. **No spending, subscriptions, store enrollment or outreach has been done.** Each test below needs Christopher's approval before it starts.

Labels: **[Fact]** verified by a cited source on 2026-12-13. **[Assumption]** to be tested. **[Decision]** owner's call.

## 1. Competitors and substitutes
| Offering | What it does | Price | Notes |
|---|---|---|---|
| FEMA app | NWS alerts for up to 5 locations, shelter search, customizable kit checklist, family plan, reminders; says it shares no data with third parties [Fact] ([FEMA](https://www.fema.gov/about/news-multimedia/mobile-products), [App Store](https://apps.apple.com/us/app/fema/id474807486)) | Free | Government, trusted; generic, not apartment- or dorm-specific |
| American Red Cross Emergency app | NOAA alerts, shelter map, checklists, wildfire tools, preloaded content usable without connectivity, English and Spanish [Fact] ([Red Cross](https://www.redcross.org/get-help/how-to-prepare-for-emergencies/mobile-apps/emergency-app.html)) | Free | Strong brand; separate First Aid app |
| Ready.gov, state sites (e.g., VDEM) | Authoritative guidance and checklists [Fact] | Free | Not an interactive personal plan |
| Prepper blogs and kit sellers | Content funded by affiliate links and kit sales [Assumption, not researched in depth] | Free content; kits paid | Often homeowner- and gear-focused |

**Positioning hypothesis [Assumption]:** SOS differs by being built for apartments, condos, dorms, seniors and small homes, by holding fuel-burning product links for safety, by storing personal plans only on the device, and by large-print printable forms. The free government apps are the real competition; SOS must not charge for safety information they give free.

## 2. Demand evidence
- [Fact] FEMA's 2023 National Household Survey: 48% of adults assembled or updated supplies, up from 33% in 2022 ([FEMA slides, hosted by a Delaware municipality](https://slaughterbeach.delaware.gov/files/2024/01/2023-National-Household-Survey1.pdf)); 51% believed they were prepared (FEMA 2024 National Preparedness Report, as summarized in search results).
- [Fact] University of Michigan National Poll on Healthy Aging: many older adults are not fully prepared ([IHPI](https://ihpi.umich.edu/news-events/news/many-older-adults-arent-fully-prepared-emergency-situations-poll-finds)).
- [Fact] Census 2024 household data (cited on the "why" page) ([Census](https://census.gov/newsroom/press-releases/2024/families-and-living-arrangements.html)).
- [Assumption] Renters, students and older adults living alone want simpler, space-limited guidance. Not yet tested with real users.

## 3. Validation experiments (in order; all need approval)
| # | Test | Method | Success signal | Cost |
|---|---|---|---|---|
| E1 | Do people use it? | After the owner approves publishing, turn on cookieless analytics (already built, off) for 8 weeks, after updating the privacy page | Returning visitors; checklist and form use (counts only) | $0 (Cloudflare Web Analytics free tier [Assumption: reconfirm]) |
| E2 | Is it understandable? | 5 to 8 moderated sessions with renters, a student and older adults; think-aloud | Users complete a 3-day plan without help; no unsafe misreadings | $0 to small gift cards [Decision] |
| E3 | Institutional interest | Short, no-cost conversations with 3 to 5 groups: a university emergency office, a senior center, a property manager, a local emergency management office | Willingness to run a free pilot; named needs | $0 |
| E4 | Pilot | One 60-day free co-branded pilot using the institution option (off today), with content approved by the institution | Distribution to residents; feedback; a letter describing outcomes (not an endorsement unless they agree in writing) | $0 plus owner time |
| E5 | Willingness to pay | Ask pilot institutions about budget lines (resident services, student affairs, emergency management); for consumers, a fake-door "printed large-print kit binder" interest page with no payment taken | Stated budget range; sign-up rate | $0 |
| E6 | Affiliate revenue | Only after PA-1 recall checks and counsel on L-1: enable on a subset of non-hazardous products | Revenue per 1,000 visitors | $0; Amazon Associates and Walmart programs have their own terms [Assumption: reconfirm] |

## 4. Revenue options (hypotheses)
1. **Institutional licensing** (universities, senior housing, property managers): co-branded, content-reviewed version. Most likely to sustain the project [Assumption].
2. **Printed products**: large-print binders and wallet cards [Assumption].
3. **Affiliate links** on non-hazardous products, with disclosure [Assumption; small].
4. **Premium features** (built as a switch, off): must never lock safety guidance. Candidates: multiple household profiles, reminders [Assumption].
Free core resources stay free (owner instruction).

## 5. Operating costs
| Item | Amount | Status |
|---|---|---|
| Hosting (GitHub Pages) | $0 | Current |
| Domain | about $10 to $20 per year | [Assumption: registrar pricing varies] |
| Google Play developer account | $25 one-time | [Assumption: commonly published; reconfirm at enrollment] |
| Apple Developer Program | $99 per year | [Assumption: commonly published; reconfirm at enrollment] |
| Professional reviews (7 packages) | Unknown; may be paid or volunteer | [Decision] |
| Legal counsel | Unknown | [Decision] |
| Liability insurance | Unknown; ask counsel | [Decision] |

## 6. Decision gates
- **Gate A (before any revenue):** emergency-medicine and fire-safety reviews complete; counsel answers L-1, L-2, L-10.
- **Gate B (before app stores):** counsel answers L-6, L-7; Android SDK license accepted by the owner; physical-device testing done.
- **Gate C (before institutional contracts):** pilot results; terms of use; accessibility review.
