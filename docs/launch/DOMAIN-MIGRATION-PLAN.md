# Cloudflare evaluation and domain migration plan, 2026-12-13

**No DNS change, purchase or Cloudflare account was made.** Builds on `docs/security/HOSTING-AND-DOMAIN.md` (options A–D; option C recommended).

## 1. What Cloudflare's free plan provides (as Cloudflare describes it)
| Protection | Free plan | Source |
|---|---|---|
| DDoS mitigation | Unmetered, for traffic that passes through Cloudflare's proxy | [Cloudflare plans](https://developers.cloudflare.com/plans/), [Cloudflare free plan](https://www.cloudflare.com/personal/) |
| HTTPS certificate at the edge | Universal SSL included | [Cloudflare SSL](https://www.cloudflare.com/lp/pg-all-plans-ssl/) |
| Web application firewall | A free managed ruleset; the full managed rules and custom WAF rules are paid tiers | [Cloudflare plans](https://developers.cloudflare.com/plans/) |
| Security response headers | Transform Rules: 10 on the free plan; "Managed Transforms" add common security headers without counting against that limit, but deliberately leave out `Content-Security-Policy` | [Transform Rules](https://developers.cloudflare.com/rules/transform/), [Managed Transforms](https://developers.cloudflare.com/rules/transform/managed-transforms/), [Cloudflare blog](https://blog.cloudflare.com/transform-http-response-headers/) |
| Visitor statistics | Web Analytics, free, no cookies or local storage; on a proxied site it can be switched on automatically | [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/get-started/), [about](https://developers.cloudflare.com/web-analytics/about/) |
| Registrar | At-cost domain registration (see DOMAIN-AND-TRADEMARK.md) | [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) |

These are the provider's own claims, not measurements. They would be verified after setup with header checks and an outside TLS test (SSL Labs).

**What it would fix from the security register:** S-04 (framing, via `frame-ancestors 'none'` in a header), S-05 (`nosniff`, `Permissions-Policy`), S-21 (owner-side DDoS controls) and S-14 (analytics without a script in the page).

**What it adds:** Cloudflare sees all visitor traffic, so the privacy page must say so before the switch. It is also another account to secure, with 2FA.

**Important caution on analytics:** Cloudflare's automatic Web Analytics setup injects a script into the pages. That is the in-page script risk in S-14. Keep the site's own analytics switch off, and use only the request statistics Cloudflare collects at the edge, unless the owner decides otherwise.

## 2. The saved-information problem
- Each visitor's checklist, contacts, medical form and inventory are stored in their own browser under the site's address (origin). Browsers keep a separate store per origin, and a different domain cannot read another's ([MDN Web Storage](https://developer.mozilla.org/DOM/Storage), [MDN same-origin policy](https://developer.mozilla.org/en-US/docs/Web/Security/Same-origin_policy?lang=en)).
- So `https://sosemergencysolutions.com/` would start with **empty storage** for everyone, even though the files are identical.
- Once a custom domain is set, GitHub Pages redirects the old `github.io` address to it. GitHub's help page describes this redirect for project sites ([GitHub Help](https://help.github.com/en/articles/custom-domain-redirects-for-github-pages-sites)); community reports say it cannot be switched off ([GitHub discussion](https://github.com/orgs/community/discussions/138850)). After the switch, visitors cannot get back to the old address to see their data.
- Data in the Android and iOS apps is stored inside the app, not under the web address, so the apps are not affected.

## 3. Recommended plan
**Principle:** switch the address *before* the site is promoted, while almost no one has saved data. After that, add a way to carry data across.

| Step | What | Who | Reversible? |
|---|---|---|---|
| 0 | Decide the domain (DOMAIN-AND-TRADEMARK.md) and the attorney knockout search | Owner | — |
| 1 | Release PRs #4–#7 on the current address (RELEASE-RUNBOOK.md); do **not** promote yet | Owner approves; Claude runs | Yes (revert) |
| 2 | Build "Save my information to a file" and "Load from a file" on the Settings page: one JSON file of the existing storage keys, read back unchanged; never uploaded; same Erase rules. Tests added: round trip, bad-file rejection, nothing sent over the network | Claude, after approval (new feature, small) | Yes |
| 3 | Release step 2 and show a notice for 30 days on the old address: "SOS is moving to sosemergencysolutions.com. Save your information to a file or print it now." | Owner approves | Yes |
| 4 | Buy the domain at Cloudflare; turn on 2FA, registrar lock and DNSSEC | Owner (payment, login) | Domain: no refund |
| 5 | In Cloudflare DNS, add GitHub's Pages records **with the proxy off** (grey cloud). In GitHub, set the custom domain (adds a `CNAME` file through a pull request), verify the domain, wait for the certificate, then turn on Enforce HTTPS. GitHub needs to see the records directly to issue the certificate ([GitHub docs](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https), [Cloudflare community](https://community.cloudflare.com/t/github-pages-require-disabling-cfs-http-proxy/147401)) | Owner logins; Claude prepares the PR and checks | Yes (remove the domain) |
| 6 | `tools/build.mjs` regenerates canonical links, sitemap, robots and structured data for the new address; full test suite on the new address | Claude | Yes |
| 7 | Turn the proxy on, set SSL mode to **Full (strict)**, and add one Transform Rule with these headers: CSP (the site's policy plus `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy: camera=(), microphone=(), geolocation=()`. Then verify with `curl` and SSL Labs. To check later: whether GitHub's certificate renews with the proxy on | Owner login; Claude writes the exact rule and verifies | Yes (proxy off) |
| 8 | Update the privacy page (Cloudflare as a processor) and the store listings; resubmit the sitemap in Search Console under the new domain | Claude prepares; owner approves | Yes |
| 9 | Users who saved a file load it on the new address. People who never visited the old address are unaffected | Visitors | — |

**Rollback during the move:** remove the custom domain in GitHub. The site returns to the `github.io` address, where the data saved there is still on each visitor's device.

**Cost:** about $11 a year for a `.com`. Cloudflare's free plan costs nothing. The export feature is development time only.

## 4. Decision needed
The owner chooses the domain and approves steps 2–3 (export feature and notice) and 4–8 (purchase and DNS). Until then, nothing changes.
