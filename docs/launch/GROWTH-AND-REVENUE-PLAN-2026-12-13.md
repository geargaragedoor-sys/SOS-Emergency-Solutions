# Marketing, partnership and revenue plan, with expenses and break-even, 2026-12-13

**Nothing in this plan has started.** Every item that spends money, signs up for a service, publishes, or contacts anyone needs Christopher's approval first.

This plan builds on three existing documents:
- `LAUNCH-STRATEGY.md`: priorities and the seasonal calendar;
- `docs/validation/COMMERCIALIZATION-PLAN.md`: experiments E1–E6 and gates A–C;
- `REVENUE-FOUNDATION.md`: what is already built and switched off.

Labels:
- **[Fact]** has a cited source.
- **[Assumption]** is a planning figure that has not been tested; it is used only to show the shape of the numbers.
- **[Decision]** is the owner's call.

## 1. The plan in one paragraph
Keep the guide free. Earn trust first, through two professional reviews. Grow through free channels: search, seasonal content and partner organizations. Make money mainly from **institutional licences**: co-branded copies for universities, senior housing and property managers. Printed large-print binders are a second product. Affiliate links come last.

The numbers below explain this order. One institutional licence covers a year of basic costs. Affiliate links would need hundreds of thousands of visitors to do the same.

## 2. Who it is for and the message
| Audience | Their problem | Message | Where they are reached |
|---|---|---|---|
| Renters and condo owners | Generic guides assume a house, a garage and a generator | "Emergency plans for small spaces, kept on your own phone" | Search, property managers' welcome packets |
| College students and parents | Move-in checklists ignore emergencies | "Your dorm emergency plan in 10 minutes" | Campus emergency management and housing offices |
| Older adults and caregivers | Small print, medications, powered devices | "Large-print plan and medical card you can print" | Senior centres, senior housing, caregivers |
| Institutions | Must inform residents and students; little staff time | "A ready, private, co-branded resident preparedness guide" | Direct conversations (E3) |

**Proof points to use** (true today and verifiable on the live site):
- free;
- no account;
- personal information stays on the device;
- large print and high contrast;
- printable forms;
- fuel-burning products are not sold through the site.

**Claims not to use:**
- that the guide is reviewed by professionals, until a reviewer signs off;
- any certification;
- any government affiliation;
- "works offline" anywhere except where it has been tested.

## 3. Marketing channels (all $0 in year one)
| # | Channel | Action | Owner time a month [Assumption] | Measure |
|---|---|---|---|---|
| M1 | Search | Search Console and Bing verification, sitemap (owner's login); one guide refreshed per month before its season (calendar in LAUNCH-STRATEGY.md) | 2 h | Indexed pages; queries; clicks |
| M2 | Partner distribution | Institutions share the link or a co-branded copy with residents (section 4) | 4 h | Partners; returning visitors from partner links |
| M3 | Printable handouts | A one-page flyer with a QR code to the site, for senior centres, libraries and property offices. Printed by the partner or at home | 1 h | Visits from the flyer's tagged link (counted at the edge, no tracking) |
| M4 | One social page | One page the owner controls; seasonal posts reusing guide content | 2 h | Followers; link clicks |
| M5 | National Preparedness Month (September) | Use FEMA's public toolkit content as a calendar hook only: no logos, no implied partnership [Fact: NPM is run by FEMA's Ready Campaign, see LAUNCH-STRATEGY.md] | 3 h in Aug–Sep | Visits in September versus August |
| — | Paid ads | Not before Gate A. Then test only with a written cap [Decision] | — | Cost per returning visitor |

Visitor counts use the cookieless statistics already built (switched off; see REVENUE-FOUNDATION.md §2). Switching them on needs approval and a privacy-page update. No third-party tracking will be added.

## 4. Institutional partnership plan
**Pipeline (Virginia first, so the owner can meet people locally).** Contact needs approval; nobody has been contacted.

| Stage | Target | First ask (no cost) | Next step |
|---|---|---|---|
| 1 | One university emergency management office (for example UVA or VCU, where the emergency medicine candidates also work) | A 20-minute conversation about student preparedness needs before fall move-in (E3) | A free co-branded pilot for one residence hall (E4) |
| 2 | Two senior housing communities or senior centres | Do the large-print forms and medical card help residents? | A pilot with printed forms |
| 3 | One or two property management companies | A resident welcome-packet insert with a QR code | A co-branded copy for their buildings |
| 4 | County emergency management office | Feedback; whether it lists community resources | Free listing only; accept a no |

**Pilot terms (template; needs counsel before the first paid contract, Gate C):**
- 60 days, free;
- the institution approves its own contact numbers and wording;
- SOS collects no personal data;
- the result is a written description of outcomes the institution is willing to share, which is not an endorsement.

**Licence offer after a successful pilot [Assumption; prices to be tested in E5]:**
| Tier | What they get | Planning price a year |
|---|---|---|
| Community | Co-branded copy on their link, their contact numbers, annual content refresh | $500 |
| Campus or portfolio | The Community tier, plus building-specific kit lists, printable packet and a move-in date check-in | $1,500 |
| Enterprise | The Campus tier, plus their own app build (needs store accounts) | Quote |

The co-branded copy uses the `institution` switch already built (REVENUE-FOUNDATION.md §4). Delivery cost per extra customer is about one config file and a build. Owner time is not costed in this plan.

## 5. Expenses
| Item | Amount | Type | Status |
|---|---|---|---|
| Hosting (GitHub Pages) | $0 | — | Current [Fact] |
| CI and monitoring (GitHub Actions on a public repository) | $0 | — | Current; the hourly monitor uses the free minutes of public repositories [Assumption: GitHub's public-repo minutes stay free] |
| `.com` domain at cost | about $11.17 a year | Fixed | [Fact: Verisign registry fee $10.97 from Nov 1, 2026 ([Verisign](https://investor.verisign.com/static-files/70816e03-5478-45cd-83c6-76eaba8a1b4a)), plus the $0.20 ICANN fee; see DOMAIN-AND-TRADEMARK.md on launch/final-prep] Not bought. |
| Apple Developer Program | $99 a year | Fixed | [Fact] ([Apple](https://developer.apple.com/programs/whats-included/)); a fee waiver exists only for nonprofits, schools and government |
| Google Play registration | $25 once | One-time | [Fact, from consistent secondary sources] ([AppRadar](https://appradar.com/blog/google-play-apple-app-store-fees)) |
| App store commission on digital sales | 15% | Variable | [Assumption: small-business rate; reconfirm at enrolment] |
| Professional reviews (medicine, fire) | $0 to $1,000 | One-time | [Assumption] Volunteer or fee [Decision D1 in OUTREACH-DRAFTS] |
| Legal counsel (terms, privacy, affiliate, contracts) | $1,500 planning figure | One-time | [Assumption: not quoted] |
| Liability insurance | $1,000 a year planning figure | Fixed | [Assumption: not quoted; ask counsel and a broker] |
| Printed binder | $15 a unit (printing and postage) | Variable | [Assumption: get a print quote] |

## 6. Revenue per unit
| Stream | Planning figure | Basis |
|---|---|---|
| Institutional licence | $1,000 a year on average (a mix of $500 and $1,500 tiers) | [Assumption] |
| Printed binder | sells at $25, costs $15, so **$10** contribution | [Assumption] |
| In-app premium extra | $2.99 less 15% = **$2.54** | [Assumption] Never locks safety content |
| Affiliate | **$4.80 per 1,000 visitors**: 5% click a product link × 8% of those buy × $40 order × 3% commission | 3% is Amazon's US rate for home improvement and tools [Fact, reconfirm] ([Amazon](https://affiliate-program.amazon.com/help/node/topic/GRXPHT8U84RAYDXZ)); the other three are [Assumptions] |

## 7. Break-even
| Scenario | Annual cost | Licences needed | **or** binders | **or** premium sales | **or** visitors (affiliate only) |
|---|---|---|---|---|---|
| A. Website only, own domain | $11.17 | 1 | 2 | 5 | 2,300 |
| B. Website and both app stores, year 1 | $135.17 | 1 | 14 | 54 | 28,200 |
| B'. Same, year 2 onward | $110.17 | 1 | 12 | 44 | 23,000 |
| C. Ready to sell, year 1 (B plus $1,000 reviews, $1,500 counsel, $1,000 insurance) | $3,635.17 | 4 | 364 | 1,432 | 757,000 |
| C'. Ready to sell, year 2 (B' plus insurance, $500 counsel upkeep) | $1,610.17 | 2 | 162 | 634 | 335,000 |

Counts are rounded up, because a fraction of a licence or binder cannot be sold.

**What the numbers show:**
- Scenarios A and B are cheap enough to fund from one small licence or a few binder sales.
- Scenario C is the real threshold. It needs about **4 institutional licences** in year one, and 2 a year after that.
- Affiliate links alone do not reach break-even at realistic early traffic. They stay a small extra, as already planned.
- These are planning numbers. Experiment E5 (asking pilot institutions about budgets) replaces the licence price with evidence.

**Sensitivity check for Scenario C:**
| Price per licence | Licences needed |
|---|---|
| $500 | 8 |
| $1,000 | 4 |
| $1,500 | 3 |

## 8. Recommended order and spending gates
| Step | When | Spend | Gate |
|---|---|---|---|
| 1. Send reviewer requests (drafts ready) | Now, on approval | $0 (volunteer) or a capped fee [Decision] | — |
| 2. Search Console, sitemap, seasonal content | Now | $0 | Owner login |
| 3. First university and senior housing conversations | January–March, before fall planning | $0 | Approval of each contact |
| 4. Buy the domain, then move before promotion | When the domain decision is made | $11.17 a year | Owner decision |
| 5. Counsel review of terms, privacy and pilot template | Before the first paid contract | about $1,500 (quote first) | Gate C |
| 6. First paid licence | After a pilot | — (income) | Gates A and C |
| 7. App stores | After the first licence, or when a partner asks for an app | $124 in year 1 | Gate B |
| 8. Affiliate links on non-hazardous products | When traffic exceeds about 20,000 visitors a month | $0 | Counsel on L-1; recall checks |

**Rule of thumb [Decision proposed]:** do not commit to a fixed annual cost until signed revenue covers it. Under that rule, insurance and counsel come after the first pilot shows interest, but before the first paid contract.

## 9. What to measure monthly
| Measure | Target at 6 months [Assumption; confirm with owner] |
|---|---|
| Professional reviews signed | 2 (medicine, fire) |
| Institutional conversations held | 5 |
| Pilots running or done | 1 |
| Search clicks per month (Search Console) | 500 |
| Returning visitors (edge statistics, once approved) | Trending up |
| Spend to date | ≤ $11.17, plus any approved review fee |
| Live-site monitor | No open alerts |
