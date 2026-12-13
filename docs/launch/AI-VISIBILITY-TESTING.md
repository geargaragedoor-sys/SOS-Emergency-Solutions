# AI visibility testing and competitor monitoring

A repeatable, free, manual check of whether search engines and AI assistants find, cite and correctly describe SOS Emergency Solutions. It runs on a schedule and records results without judgment, including zero results.

## Rules
- Use a signed-out or private browser window, United States location, default settings. Note the date, platform and mode (for example ChatGPT search on or off).
- Type each query exactly as written. Do not mention SOS Emergency Solutions in discovery queries.
- Record what the answer says, not what we hoped it would say. Screenshot any answer that mentions SOS.
- Never ask the platforms to cite us, and never post content anywhere to influence them.
- Use only free tiers. No paid rank-tracking or "AI visibility" services.
- Do not enter personal information into any platform.

## Platforms (each round)
Google (AI Overview if shown, plus the top 10 results), Bing and Copilot, ChatGPT (search), Claude (web search), Perplexity, Grok.

## Query set (20)

Discovery queries (do not name SOS):
1. how much water should I store for an emergency per person
2. how long does food last in a freezer during a power outage
3. where should I put a portable generator during a power outage
4. what to do if carbon monoxide alarm goes off
5. how to stay warm in an apartment during a winter power outage
6. emergency kit for college dorm room
7. emergency preparedness checklist for seniors living alone
8. apartment emergency preparedness checklist
9. budget emergency kit under $50
10. emergency preparedness for pets evacuation
11. how to prepare for a hurricane in an apartment in Florida
12. is it safe to use a gas oven to heat my home
13. free printable emergency contact form
14. free printable medical information form for emergencies
15. emergency preparedness app that does not collect personal data

Brand queries (check accuracy):
16. SOS Emergency Solutions
17. SOS Emergency Solutions emergency preparedness guide
18. Is SOS Emergency Solutions a government website?
19. Does SOS Emergency Solutions collect personal information?
20. What does SOS Emergency Solutions recommend for emergency water storage?

## What to record (`ai-visibility-log.csv`, one row per query × platform)
| Column | Values |
|---|---|
| date | YYYY-MM-DD |
| round | 1, 2, 3 … |
| platform | google, google-ai-overview, bing-copilot, chatgpt, claude, perplexity, grok |
| query_no | 1–20 |
| sos_cited | yes / no |
| sos_url | cited URL, if any |
| position | rank or citation number, if shown |
| accuracy | correct / inaccurate / not-applicable |
| inaccuracy_note | what was wrong (for example "called it a FEMA site") |
| competitors_cited | semicolon list from the competitor set below |
| notes | free text |

## Competitor and reference set
These are the authoritative sources a good answer should cite. They are benchmarks, not rivals to imitate: Ready.gov / FEMA, CDC, American Red Cross, National Weather Service, USDA FSIS, CPSC, U.S. Fire Administration, NFPA. Commercial or independent guides that appear are also noted, by name only.

For each round, note which of these each platform cites for each query. A gap appears when a query is answered with sources but none of them is a free, apartment, dorm or senior-specific guide. That is where the site's guides can add value.

## Cadence
- Round 1: within 7 days of Search Console verification (baseline).
- Rounds 2–3: day 60 and day 90, then monthly.
- About 2 hours a round (20 queries × 6 platforms). A smaller monthly spot check can use queries 1, 4, 8, 16 and 18 only.

## Acting on results
- **Inaccurate statement about SOS** (for example "government site", "collects data"): check that our pages say the opposite clearly. If they do, record it and recheck next round. Do not contact platforms or post rebuttals without approval.
- **Content gap:** propose new answers only from validation register entries marked Consistent, or after professional review.
- **Never:** paid links, link exchanges, fake reviews, self-written testimonials, or posting on forums to plant citations.

## Reporting
Each round gets a short summary at the top of the CSV's companion note: rounds compared, citation count per platform, inaccuracies found and fixed. The numbers are reported as they are.
