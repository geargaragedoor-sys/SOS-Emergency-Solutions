# Google Search Console and Bing Webmaster Tools: owner setup

Free. About 15–20 minutes. Only the owner can do the sign-in steps. Claude prepares the code change.
Keep these properties separate from Gear Garage Door's properties.

## What is already prepared
- `tools/site-identity.json` has empty fields `googleSiteVerification` and `bingSiteVerification`. When a code is entered and `node tools/build.mjs` is run, the matching meta tag is added to the home page only. The build rejects anything that is not a plain verification code.
- `sitemap.xml` lists every public page (29 on the `seo/ai-discovery` branch).

## Google Search Console
1. Go to https://search.google.com/search-console and sign in with the account that should own SOS Emergency Solutions.
2. Add property → choose **URL prefix** (not Domain; a github.io address cannot use Domain verification) → enter `https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/` exactly.
3. Choose **HTML tag** verification. Copy only the code inside `content="…"` and send it to Claude. The code is public by design: it is visible in the page, so it is not a secret.
4. Claude puts it in `tools/site-identity.json`, rebuilds, tests and opens a pull request. Publishing the tag is a production change and needs your approval. After it is live, click **Verify**.
5. Sitemaps → submit `sitemap.xml`.
6. Settings: confirm the site is included in **Search generative AI features**. Google lists this as required for AI Overviews and AI Mode eligibility.
7. Optional: add a second owner for continuity.

## Bing Webmaster Tools (also feeds Copilot)
1. Go to https://www.bing.com/webmasters and sign in.
2. Easiest: **Import from Google Search Console** after Google is verified. This needs no code and also imports the sitemap.
3. Alternative: add the site manually, choose the **meta tag** option, send Claude the `msvalidate.01` code, then publish (approval needed) and verify.
4. Confirm the sitemap is listed under Sitemaps.

## IndexNow (optional, later)
Bing recommends IndexNow to report changed URLs quickly. It needs a key file on the site and a request to Bing for each change, which is a new outside call. Set it up only after approval, and only once a custom domain decision is made.

## After setup (first month)
- Pages report: note how many of the 29 URLs are indexed and why any are not.
- Performance: export queries monthly to `docs/launch/` (aggregated query data only; it contains no visitor identities).
- Enhancements: check for structured-data errors.
