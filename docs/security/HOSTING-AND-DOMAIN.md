# Hosting, HTTPS, security headers, Cloudflare and custom domain, 2026-12-13

**No DNS change, purchase or Cloudflare account was made.** This is the evaluation for an owner decision.

## Measured today (live site, `curl` on 2026-12-13)
| Item | Result |
|---|---|
| `http://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/` | 301 redirect to HTTPS (verified) |
| `Strict-Transport-Security` | `max-age=31556952` (about one year), sent by GitHub. No `includeSubDomains` or `preload`. The `github.io` domain is controlled by GitHub |
| `Content-Security-Policy` header | Not sent. GitHub Pages cannot set custom headers ([community discussion](https://Www.GitHub.com/orgs/community/discussions/54257)). The policy is delivered by a `<meta>` tag instead; on the live version (84e1085) there is none yet. It arrives with PR #5 |
| `X-Frame-Options` / `frame-ancestors` | Not sent. `frame-ancestors` does not work in a `<meta>` policy, so the site can be framed by another site (clickjacking). Risk is low: no logins, payments or one-click destructive actions; Erase asks for confirmation |
| `X-Content-Type-Options: nosniff` | Not sent |
| `Referrer-Policy` | Not sent as a header; set by `<meta>` to `strict-origin-when-cross-origin` on all pages (branch) |
| `Access-Control-Allow-Origin: *` | Sent by GitHub. Harmless here: public static files only |
| DDoS protection | GitHub Pages is served through a CDN (Fastly headers observed). No owner-controlled rate limiting |
| TLS certificate details | Not inspected; this environment reaches the internet through an inspecting proxy, so the certificate seen here is not the public one. Check with an outside tool such as SSL Labs |

## Options
| Option | Gains | Costs and risks |
|---|---|---|
| A. Stay on `github.io` (today) | Free; HTTPS and HSTS handled by GitHub | No custom headers; address tied to the GitHub account name; moving later breaks bookmarks and installed web apps (they are tied to the address) |
| B. Custom domain on GitHub Pages | Own brand; free HTTPS certificate from GitHub; independent of the account name | Domain cost (about $10 to $20 a year, an assumption); DNS change; still no custom headers; domain must be verified in GitHub to prevent takeover |
| C. Custom domain proxied by Cloudflare (free plan) in front of GitHub Pages | Security headers (CSP with `frame-ancestors`, nosniff, HSTS preload) via Cloudflare rules; Cloudflare states unmetered DDoS mitigation on all plans for proxied sites ([Cloudflare](https://cloudflare.com/web-analytics)); request analytics at the edge with **no script in the page** | DNS moves to Cloudflare; Cloudflare then sees all visitor traffic (privacy page must say so); configuration mistakes can take the site down; another account to secure (2FA) |
| D. Cloudflare Pages hosting | `_headers` file for headers in the repository ([Cloudflare docs](https://developers.cloudflare.com/pages/configuration/headers/index.md)) | Migration away from GitHub Pages; new deploy process to test |

## Recommendation
1. Before choosing an address for the app stores and institutional pilots, pick the permanent address. Moving later loses visitors' saved data: each browser stores data per address, so a new domain starts with empty storage. If a move happens, the old site must show a notice to print or re-enter data. A data export feature could be built first.
2. Preferred path when the owner is ready to spend about $10 to $20 a year: **Option C**. Register the domain under the owner's control with 2FA, verify it in GitHub, proxy it through Cloudflare's free plan, and add these headers: `Content-Security-Policy` (same policy plus `frame-ancestors 'none'`), `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy` (camera, microphone, geolocation off) and HSTS.
3. Analytics: if wanted, use Cloudflare's edge analytics on the proxied domain rather than the in-page script. An in-page script can technically read local storage (see SECURITY-REGISTER.md S-14).

## Owner actions (not done)
Buy the domain, move DNS, create the Cloudflare account, verify the domain in GitHub. Each needs your approval and your own login.
