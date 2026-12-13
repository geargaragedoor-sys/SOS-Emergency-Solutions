# AI discovery and search audit — December 13, 2026

Scope: SEO (search engines), GEO (generative engines such as ChatGPT, Claude, Perplexity, Copilot and Grok) and AEO (direct answers), for https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ at production checkpoint `300ac16`.
Branch: `seo/ai-discovery` (draft pull request; nothing published, merged or submitted).

No ranking, traffic or AI citation outcome is promised anywhere in this document. Every platform listed says inclusion is not guaranteed.

## 1. Summary

| Area | Before (production 300ac16) | On this branch |
|---|---|---|
| Crawler access | All crawlers allowed (live check: HTTP 200 for Googlebot, bingbot, GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot user agents) | Unchanged, now tested for 11 crawler tokens |
| robots.txt | Present at `/SOS-Emergency-Solutions/robots.txt` but **ignored**: crawlers only read `/robots.txt` at the host root, which returns 404 | Same; needs an owner decision (section 4) |
| Sitemap | 28 URLs, valid; not discoverable through robots.txt | 29 URLs (adds common questions); submit in Search Console / Bing |
| Canonical URLs | Correct on all 28 pages | Correct on all 29 pages, tested |
| Structured data | Home page only (WebSite + Organization) | Every page: Article + BreadcrumbList on guides, CollectionPage, WebPage, FAQPage |
| Direct answers | None | 13 sourced answers + 3 about-us answers on `guides/questions.html` |
| Home description | 203 characters (truncated in results) | 158 characters |
| Brand identity | Consistent name; no `sameAs` | Same name everywhere, tested; `sameAs` only from owner-confirmed profiles |
| Search Console / Bing | Not set up | Verification tags ready; added only when the owner supplies codes |
| Private information | Never sent or crawlable (localStorage only, # routes, internal folders 404) | Unchanged, now tested |
| Visual design | — | Pixel-identical to production on home, app routes, guides and privacy (desktop 1366 and mobile 390); only the guide list gains one link line |

## 2. Crawler accessibility, verified against official documentation

Fetched directly on 2026-12-13 unless stated. "Honors robots.txt" is the vendor's own statement.

| Platform | Token (robots.txt) | Purpose | Honors robots.txt | Official source (date shown) |
|---|---|---|---|---|
| Google | `Googlebot` | Search index, including AI Overviews and AI Mode | Yes, when crawling automatically | [Google common crawlers](https://developers.google.com/crawling/docs/crawlers-fetchers/google-common-crawlers) (updated 2026-12-04) |
| Google | `Google-Extended` | Control token only (no separate crawler) for Gemini training and grounding; does not affect Search inclusion or ranking | Yes | same page |
| Google AI features | — | Page must be indexed and eligible for a snippet; the site must also be included in "Search generative AI features" in Search Console. No special schema needed | — | [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) (updated 2026-12-02) |
| Bing / Copilot | `bingbot` | Bing search, Copilot and grounding API results | Yes; robots.txt controls crawl, NOINDEX controls indexing | [Which crawlers Bing uses](https://www.bing.com/webmasters/help/which-crawlers-does-bing-use-8c184ec0); [Bing Webmaster Guidelines](https://www.bing.com/webmasters/help/webmaster-guidelines-30fba23a) |
| OpenAI | `OAI-SearchBot` | ChatGPT search results | Yes; changes take about 24 hours | [Overview of OpenAI crawlers](https://developers.openai.com/api/docs/bots) |
| OpenAI | `GPTBot` | Model training; independent of search | Yes | same page |
| OpenAI | `ChatGPT-User` | User-initiated visits | "robots.txt rules may not apply" | same page |
| Anthropic | `Claude-SearchBot` | Claude search results | Yes | [Anthropic crawler help article](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler) (dated 2026-11-04) |
| Anthropic | `ClaudeBot` | Model training | Yes | same page |
| Anthropic | `Claude-User` | User-initiated visits | Yes (the article says all Anthropic bots honor robots.txt) | same page |
| Perplexity | `PerplexityBot` | Perplexity search results; not used for training | Yes | [Perplexity crawlers](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) |
| Perplexity | `Perplexity-User` | User-initiated visits | "generally ignores robots.txt rules" | same page |
| xAI / Grok | none published | — | Unknown | xAI's documentation index ([docs.grok.com/llms.txt](https://docs.grok.com/llms.txt), 621 entries, checked 2026-12-13) has no crawler, user-agent or robots.txt page. Third-party lists mention tokens such as `GrokBot` and `xAI-SearchBot`, but xAI has not confirmed them, so this audit does not rely on them. The `User-agent: *` rule covers any crawler that honors robots.txt. |

Bing guideline points that matter here (quoted from the guidelines page):
- "NOARCHIVE prevents content from being used in Copilot responses and grounding results." "NOCACHE limits Copilot to using only the URL, title, and snippet." The site uses neither tag, so this is correct for visibility.
- "Structured data may support clearer grounding but does not guarantee visibility or grounding traffic. Markup must accurately reflect visible content." The new test checks that every FAQ question and answer in the markup is visible on the page.

**Policy decision recorded for the owner:** the site allows search and training crawlers alike, because it is free public-safety information. If the owner prefers to stay in AI search but out of model training, this needs a root robots.txt (section 4) with `GPTBot`, `ClaudeBot` and `Google-Extended` disallowed. The test file already models these rules.

## 3. robots.txt, sitemap, canonicals, structured data, crawlable content

- **robots.txt:** Google's specification says "You must place the robots.txt file in the top-level directory of a site" and "Crawlers don't check for robots.txt files in subdirectories" ([robots.txt specification](https://developers.google.com/search/docs/crawling-indexing/robots/robots_txt), updated 2026-12-04). `https://geargaragedoor-sys.github.io/robots.txt` returns 404. A missing robots.txt means "no restrictions", so crawlers are **not blocked**, but the `Sitemap:` line is never read. The build script already notes this.
- **Sitemap:** valid XML, https only, no query strings or # fragments, no internal folders. With robots.txt ignored, the sitemap reaches Google and Bing only by submitting it (see SEARCH-CONSOLE-SETUP.md).
- **Canonical URLs:** every sitemap page names itself as canonical. Tested in `tools/qa/seo-test.mjs` and `tools/qa/launch-test.cjs`.
- **Structured data:** JSON-LD is built by `tools/build.mjs` from the same data as the visible page, so it cannot drift. It uses one `Organization` (`#org`) and one `WebSite` (`#website`), referenced from every page. JSON-LD is a data block: it does not execute and needs no change to the security policy. The test confirms that static pages still contain no executable scripts.
- **Crawlable content:** 25 guide pages (126–5,307 words each), the guide index, privacy and the new questions page are plain HTML that needs no JavaScript. Google, OpenAI, Anthropic, Perplexity and Bing can read them without running scripts.
- **Home page:** the interactive app adds most of its content with JavaScript (173 words in the raw HTML), and the hero heading is an `h2`, so the raw HTML has no `h1`. Google renders JavaScript; most AI crawlers do not. This is left unchanged to keep the approved design and app behavior. The static guide pages are what AI crawlers are expected to read.
- **FAQ rich results:** Google limits FAQ rich results to well-known government and health sites, so no FAQ rich result is expected. The FAQ markup still gives Bing and AI systems clear question–answer pairs.

## 4. robots.txt location: options for the owner (none taken)

| Option | Effect | Cost | Needs |
|---|---|---|---|
| A. Do nothing; submit the sitemap in Google Search Console and Bing Webmaster Tools | Crawling unchanged (all allowed); sitemap known to Google and Bing | Free | Owner creates the two properties (about 15 minutes) |
| B. Create a user-site repository `geargaragedoor-sys.github.io` holding only a root `robots.txt` | robots.txt takes effect for the whole github.io host | Free | A new public repository and a publication, so owner approval is required. It also affects any future project sites on this account |
| C. Custom domain (already planned in docs/security/HOSTING-AND-DOMAIN.md) | robots.txt, sitemap and brand all sit on the owner's domain; best long-term identity | Domain fee | Domain purchase and DNS approval; redirects from github.io are automatic for Pages |

Recommendation: A now, at no cost. C when the domain is approved, because the build already writes the correct robots.txt for a root domain. B only if the training opt-out in section 2 is wanted before a domain exists.

## 5. Professionally sourced answers (`guides/questions.html`)

- There are 13 safety answers. Each comes from a validation register entry with status exactly **Consistent** (VR-001, 002, 006, 008, 011, 016, 017, 018, 020, 022, 023, 034, 036).
- The build refuses to write the page if:
  - an entry is not Consistent;
  - a cited URL is not already listed for that entry in the register;
  - a key phrase is no longer word for word in the current guides.
- Three tampering tests confirmed the build rejects each of these cases.
- Excluded on purpose:
  - Partially verified, Requires professional review or Not verified entries, for example fire extinguishers (VR-009) and medication supply (VR-029);
  - the unconfirmed "2 hours above 40°F" line from VR-018;
  - the fluid-restriction line from VR-025;
  - the extinguisher sentence that shares VR-008's text.
- Three "About SOS Emergency Solutions" answers repeat the privacy page and site footer: free, independent, no personal data collected, not a government agency, call 911.
- The page carries the existing disclaimer. It claims no professional approval. "Last checked" is the register's verification date.

## 6. Brand identity

- Name: **SOS Emergency Solutions** everywhere: titles, `og:site_name`, JSON-LD Organization and WebSite, logo alt text. Tested.
- No ® symbol, no government affiliation wording, no endorsements. Tested on every page head.
- Organization `description` states independence: "Not affiliated with any government agency."
- `sameAs` is empty. Profiles are added in `tools/site-identity.json` only after the owner confirms they exist and controls them. None are invented.
- Avoid confusing the brand with Gear Garage Door, Inc. Keep the two separate in Search Console (separate properties) and in any profiles.

## 7. Search Console and Bing Webmaster Tools

The steps are in [SEARCH-CONSOLE-SETUP.md](SEARCH-CONSOLE-SETUP.md). The code is ready: entering the verification codes in `tools/site-identity.json` and rebuilding adds the meta tags to the home page only.

## 8. AI visibility testing and competitor monitoring

The protocol is in [AI-VISIBILITY-TESTING.md](AI-VISIBILITY-TESTING.md), with the log template `ai-visibility-log.csv`.

## 9. Private information

| Check | Result | Evidence |
|---|---|---|
| Personal and medical entries leave the device | No: localStorage only; the app makes no network calls | `seo-test.mjs` scans `js/app.js` for fetch, XHR and beacon calls |
| Personal data in URLs | No: routes are `#section`; nothing typed goes into an address | test + manual review |
| Crawlable pages with personal-data forms | None: the forms exist only in the app, behind JavaScript, and save locally | test |
| Internal files on the website | 404 live: docs/, tools/, app/, store/, README.md | live check 2026-12-13 |
| Analytics or tracking | None | privacy page; `config.js` analytics provider is `none` |

**Open privacy risk outside the website:** the GitHub repository is public. Everything in `docs/` on every branch can be read, and indexed, at github.com, including:
- reviewer candidate research and outreach drafts (PR #13);
- planning documents.

These contain only public professional information and institutional contacts, and no personal emails. Even so, the owner may prefer to keep outreach and commercial plans private. On GitHub Free, Pages requires a public repository, so the options are:
- (a) move internal planning documents to a separate private repository (needs approval);
- (b) accept the current exposure;
- (c) a paid plan (not recommended).

No change has been made.

## 10. 30-, 60- and 90-day objectives

These are measurable activities and observations, not ranking promises.

| By | Objective | Measure |
|---|---|---|
| Day 30 | Google Search Console and Bing Webmaster Tools verified; sitemap submitted in both; "Search generative AI features" inclusion confirmed in Search Console | Screenshots of verified properties; sitemap status "Success" |
| Day 30 | Index coverage known | Number of the 29 sitemap URLs that Search Console reports as indexed (baseline, no target) |
| Day 30 | First AI visibility baseline | 20 queries × 5 platforms logged in `ai-visibility-log.csv`; baseline citation count, any number including zero |
| Day 60 | Index coverage at least 25 of 29 URLs in Google, or a documented reason for each excluded URL | Search Console Pages report |
| Day 60 | No structured-data errors | Search Console enhancements and Rich Results Test on 3 sample pages |
| Day 60 | Second AI visibility round; any wrong statement about SOS found and logged with a correction plan | log rows marked `inaccurate` |
| Day 90 | Search Console Performance: impressions and clicks recorded for 3 months; top 10 queries reviewed for content gaps | export saved to docs/launch/ |
| Day 90 | Third AI visibility round, compared with day 30 | change in citation count, reported as-is |
| Day 90 | At least 2 more questions added from Consistent register entries (for example after professional review clears VR-009 or VR-029) | build check passes |

Not used as targets: rankings, traffic numbers or AI citation counts. They depend on the platforms, and no honest guarantee is possible.

## 11. Not done, and why

- No submission to Google, Bing, IndexNow or any directory: owner verification is needed, and no outside publication is authorized.
- No paid SEO tools, backlinks, directory listings or review solicitation.
- No `llms.txt`. It is not an adopted standard, Google says no special file is needed, and on the project URL it could not sit at the host root anyway. Reconsider with a custom domain.
- No home page markup change (h1) without design approval.

## 12. Tests and evidence on this branch

- `node tools/qa/seo-test.mjs`: 20 checks (robots rules for 11 crawlers, sitemap, canonicals, titles and descriptions, one h1, structured data validity and visibility, brand, privacy). Four tampering tests (GPTBot blocked; a changed answer) were caught.
- `tools/qa/run-all.mjs`: full suite, results in the pull request.
- Screenshots: before and after, desktop 1366 and mobile 390, pixel-compared. Identical except the guide list (one new link line) and the new page.
