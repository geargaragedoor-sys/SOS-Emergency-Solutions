# Security register

Started 2026-12-13 on branch `security/hardening` (base `validation/program`). It is permanent: add new rows and close old ones with a date; do not delete rows.

**What this is:** a desk audit by an automated assistant plus automated tests. **What it is not:** a penetration test, a certification or a professional security review. No claim of complete protection is made. The cybersecurity review package (`docs/validation/review-packages/cybersecurity.md`) is how a qualified person should check this work.

Standards used as checklists: [OWASP ASVS 5.0.0](https://owasp.org/www-project-application-security-verification-standard/) (May 2025) for the website, and [OWASP MASVS 2.1.0](https://github.com/OWASP/owasp-masvs/releases) for the Android and iOS apps. Only the parts that apply to a static site with no accounts, server or payments were used. Requirements about authentication, sessions, server APIs and payment do not apply.

Evidence commands:
- `node tools/security/static-checks.mjs` (17 checks);
- `tools/qa/security-test.cjs` (11 browser checks);
- the full suite `node tools/qa/run-all.mjs`.

All passed on 2026-12-13. These are automated tests in Chromium with device emulation, not tests on physical devices or other browsers.

| Id | Area (standard) | Risk | Severity | Mitigation | Verified result (2026-12-13) | Status | Professional review |
|---|---|---|---|---|---|---|---|
| S-01 | Transport (ASVS V12) | Interception, downgrade to HTTP | Medium | GitHub enforces HTTPS and sends HSTS | `http://` returns 301 to HTTPS; HSTS max-age about 1 year (curl). TLS certificate not inspected (proxy) | Mitigated by host | Check TLS externally (SSL Labs) |
| S-02 | Script injection (ASVS V1, V3) | Typed text running as code | High | All user text escaped (`escapeHtml`); no `eval`; strict CSP | 5 payloads in all contacts, inventory, medical and search fields: nothing ran, text shown as text | Mitigated | Cybersecurity |
| S-03 | Content Security Policy (ASVS V3) | Injected or outside scripts | High | Meta CSP: `default-src 'self'`, inline script only by hash, `object-src 'none'`, `base-uri 'self'`, `form-action 'self'`; guide and privacy pages allow no scripts | Static check of all 28 pages; browser test: outside script, inline script, frame and outside fetch blocked with violations reported. A deliberately weakened copy was caught by the static check | Mitigated (branch); **live 84e1085 has no CSP** until PR #5 is released | Cybersecurity |
| S-04 | Clickjacking (ASVS V3) | Site framed by another site | Low | `frame-ancestors` cannot be set in a meta tag; no header control on GitHub Pages | Not mitigated | Accepted until a header-capable host (HOSTING-AND-DOMAIN.md option C) | — |
| S-05 | Missing headers (ASVS V3) | No `nosniff`, no `Permissions-Policy` header | Low | Not settable on GitHub Pages | Confirmed absent (curl) | Accepted; fix with option C | — |
| S-06 | Outside links (ASVS V3) | Reverse tabnabbing, referrer leaks, insecure links | Low | `rel="noopener noreferrer"` on all new-tab links; strict referrer policy; HTTPS-only links | Static check: 0 plain-HTTP links, all new-tab links carry noopener. Link targets were not reachable from this environment, so link rot was not checked | Mitigated | — |
| S-07 | Secrets (ASVS V13) | Credentials in a public repository | High | No keys used by the site; keystores ignored by git | Scan of 139 tracked text files and all 22 commits: no credential patterns, no keystores or env files. GitHub secret scanning is **off** | Mitigated; enable GitHub scanning (owner) | — |
| S-08 | Dependencies (ASVS V15) | Vulnerable packages | Medium | The website has no third-party code. The app wrapper uses Capacitor 9.2.0 | `npm audit`: 0 vulnerabilities (production and dev). Dependabot config and weekly CI audit added on this branch | Mitigated; takes effect when merged | — |
| S-09 | Data at rest (ASVS V14, MASVS-STORAGE-1) | Medical form readable on an unlocked device | Medium | Warning above the form; Erase button; advice against shared computers | Unencrypted by design; see STORAGE-PROTECTION.md | Accepted, owner decision pending | Cybersecurity, privacy law |
| S-10 | Data leaving the device (ASVS V14, MASVS-STORAGE-2, MASVS-PRIVACY) | Personal or medical text sent anywhere | High | No network code; CSP `connect-src 'self'` | Seeded markers in the medical form, contacts and inventory: never found in any request, header, body or link, **even with analytics and affiliate switched on**; no cookies; only documented storage keys | Mitigated | Privacy law |
| S-11 | Offline cache (ASVS V14) | Personal data stored in the service-worker cache | Medium | The worker caches only the site's own files | The cache holds only same-origin files; no saved text found in any cached response | Mitigated | — |
| S-12 | Backups (MASVS-STORAGE-2) | Android backup copying the medical form | Medium | `allowBackup="false"`, `data_extraction_rules.xml` | Static check passes. iOS backups may include app data (disclosed on privacy page) | Mitigated (Android); disclosed (iOS) | Cybersecurity |
| S-13 | Autofill and keyboards (MASVS-STORAGE-2) | Medical text saved by browser autofill | Low | `autocomplete="off"` on all 9 medical fields | Browser test passes. Third-party keyboards on phones are outside the app's control | Mitigated in part | — |
| S-14 | Third-party integrations (ASVS V14) | A future analytics or affiliate script reading saved records | High | Analytics and affiliate are off; analytics never loads in the apps (new guard); affiliate only rewrites search URLs; CSP allows only the analytics host when on | Tests show no record leaves the page with both switched on and the native guard works. **Residual:** any script running in the page could technically read local storage. The analytics script is Cloudflare's and cannot be pinned with SRI | Mitigated for affiliate; **residual risk for in-page analytics**. Recommendation: edge analytics with no page script (HOSTING-AND-DOMAIN.md) | Privacy law |
| S-15 | Android configuration (MASVS-PLATFORM, NETWORK, RESILIENCE) | Cleartext traffic, exported components, debug builds | Medium | Cleartext off with a network security config (added); only the launcher activity exported; FileProvider not exported; only INTERNET permission; release minified; no WebView debugging set | Static check passes. **No Android build or device test**: the SDK licence awaits the owner | Mitigated in config; unbuilt | Cybersecurity |
| S-16 | iOS configuration (MASVS-NETWORK, PLATFORM) | ATS exceptions, unneeded permissions | Medium | No ATS exceptions; no camera, location, contacts or health permissions | Static check passes. Not built (needs a Mac with Xcode). `UIRequiredDeviceCapabilities` still lists `armv7` from the template; check at first build | Mitigated in config; unbuilt | Cybersecurity |
| S-17 | App signing (MASVS-CODE) | Lost or leaked signing keys | High (future) | Keys never in git; backup plan in REPOSITORY-AND-RELEASE.md | No keys exist yet | Open (at first release) | — |
| S-18 | Repository and release (supply chain) | Direct pushes to `main` publish immediately; no required checks | High | Ruleset and settings recommended; CI workflow added | `main` unprotected; no rulesets; secret scanning, push protection, Dependabot updates and private vulnerability reporting all off (GitHub API) | **Open: owner action** | — |
| S-19 | CI workflow supply chain | A compromised third-party action | Low | Workflow is read-only (`contents: read`, no credentials persisted); uses GitHub's own `actions/checkout` and `actions/setup-node` by version tag | Not pinned to commit hashes: their hashes could not be looked up from this environment | Open: pin to commit SHAs (Dependabot keeps them current) | — |
| S-20 | Vulnerability reporting | No way to report a flaw privately | Low | `SECURITY.md` added | Private vulnerability reporting off; no public contact email | Open: owner enables reporting or provides an email | — |
| S-21 | Hosting availability (DDoS) | Site unreachable during an attack | Low | GitHub's CDN; the guide works offline after one visit (service worker) and in the apps | Offline behaviour covered by the functional suite. No owner-side DDoS control | Accepted; option C adds Cloudflare | — |
| S-22 | Domain and data portability | Moving the address loses visitors' saved data | Medium (future) | Choose the permanent address before launch | Storage is per address (browser rule) | Open: owner decision | — |
| S-23 | Account security | Takeover of the GitHub or future store accounts | High | 2FA with passkey or authenticator; recovery codes offline | Cannot be checked from here | Open: owner confirms | — |

## Changes made on this branch
- `js/app.js`: analytics never loads inside the Android or iOS app (S-14).
- Android: `network_security_config.xml` with HTTPS only, plus `usesCleartextTraffic="false"` (S-15).
- New tests: `tools/security/static-checks.mjs` and `tools/qa/security-test.cjs`, added to `run-all.mjs`.
- `.github/workflows/security.yml`: read-only checks on pull requests, on `main`, and weekly.
- `.github/dependabot.yml`: weekly npm (app) and GitHub Actions updates.
- `SECURITY.md`; documents in `docs/security/`.
- Offline cache renamed `sos-content-v7` because `app.js` changed.

## Owner actions
1. Turn on secret scanning, push protection, Dependabot alerts and updates, and private vulnerability reporting (S-07, S-08, S-20).
2. Add a ruleset for `main` that requires a pull request and the `security-checks` jobs (S-18).
3. Confirm 2FA on the GitHub account (S-23).
4. Choose the permanent address, and decide on Cloudflare (S-04, S-05, S-14, S-22). This involves spending and DNS.
5. Decide on the optional app lock (STORAGE-PROTECTION.md).
6. Engage a cybersecurity reviewer for an independent test (S-02, S-03, S-09, S-15, S-16).
