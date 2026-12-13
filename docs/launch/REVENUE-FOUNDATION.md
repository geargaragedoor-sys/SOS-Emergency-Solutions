# Revenue foundation (built, switched off)

**Rule:** the free core never changes. Every guide, checklist, the water calculator, contacts, the medical form, inventory, printing and offline use stay free, with no ads. Revenue features only add to it. Nothing below is switched on, and nothing costs money until Christopher approves it.

All settings live in **`js/config.js`**. After editing it, run `node tools/build.mjs` and `node tools/qa/run-all.mjs`. The tests cover each switch in both positions.

## 1. Affiliate links — ready, off
- **What it does when on:**
  - Adds the Amazon Associates tag to Amazon search links, and wraps Walmart links in the Impact template.
  - Marks those links `rel="sponsored"` (Google's rule for paid links).
  - Shows the disclosure text next to them (required by the FTC and by Amazon) and in `privacy.html`.
- **Never affected:**
  - Products held for safety review still get no links.
  - Government links stay unchanged.
  - The guide pages for search engines carry no shopping links.
- **To switch on (OWNER):**
  1. Join Amazon Associates (free) and Walmart Creator/Impact (free, by application).
  2. Send me the tracking ID and template.
  3. I set `affiliate.enabled: true`, rebuild, test and submit for approval.
- **Watch:**
  - Amazon closes Associates accounts that have no qualifying sales within the first 180 days. Switch on when there is traffic.
  - Register the website and each app as properties in the Associates account, and confirm that program's current rules for apps.
  - Update the store privacy answers before an app version with affiliate links ships.

## 2. Visitor statistics — ready, off
- **Provider:** Cloudflare Web Analytics. It is free, uses no cookies and keeps no personal data, so no consent banner is needed.
- **Opt-outs:** visitors who send Do Not Track or Global Privacy Control are never counted (tested).
- **When switched on:** the security policy and privacy page update themselves on rebuild.
- **To switch on (OWNER):**
  1. Create a free Cloudflare account and add the site in Web Analytics.
  2. Give me the 32-character site token. It is public by design, not a secret.
- **Alternatives (not set up):** GoatCounter (free for small non-commercial sites) or Plausible (paid). Google Analytics is not recommended: it needs cookies, consent and a heavier privacy disclosure.

## 3. Optional premium features — switch present, nothing locked
- `window.SOS_FEATURE("premium")` returns false. Nothing in the free core calls it.
- **Ideas that fit the brand without gating safety content:**
  - printable designed planner packs (PDF);
  - household sharing or sync between family phones (needs a server, accounts and a new privacy review);
  - reminders to rotate water and food (native local notifications, no server);
  - branded kit lists for a specific building.
- **Store rule:** digital extras sold *inside* the iPhone or Android app must use Apple or Google in-app purchase. Apple and Google take 15% under their small-business programs. Physical products and affiliate links are exempt.

## 4. Institutional licensing — switch present, off
- **Setting:** `institution: { name, contact }` adds a "Provided by …" line, for example the school's housing office and its emergency number. The guide itself is unchanged.
- **Natural buyers:** university housing (the Dorm guide), senior living communities, apartment management companies, employers and HR wellness, churches and community groups.
- **Delivery options:**
  1. A co-branded copy of the site on the buyer's link. Cheapest: one config file per customer.
  2. A custom app build.
  3. Printed kits.
- **Pricing and contract are business decisions (OWNER).** Suggested first step: one pilot, such as a local university or senior community, at no or low cost in exchange for a testimonial.

## 5. Other revenue later (not built)
- **SOS-branded starter kits** (physical, fulfilment needed). This is the largest margin, but brings product liability and insurance questions.
- **Sponsorships from local businesses.** Clearly labelled; never in safety guidance.
