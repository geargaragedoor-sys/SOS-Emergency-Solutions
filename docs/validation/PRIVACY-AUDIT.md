# Personal and medical information audit, 2026-12-13

Checked in the code on `validation/program`: `js/app.js`, `sw.js`, `index.html` (security policy), `js/config.js`, `privacy.html`, `app/` (Capacitor wrapper). This is a code review and automated test, not a penetration test.

## What is stored
| Key (localStorage) | Contents | Sensitivity |
|---|---|---|
| `sos_med` | Name (optional), medications and doses, allergies, conditions, device settings, doctors, pharmacy, insurance details, care contacts | **High: health information** |
| `sos_c` | Emergency contacts: name, phone, note | Personal (third parties' data) |
| `sos_inv` | Home inventory item names | Low to medium |
| `sos_own`, `sos_check` | Owned products and checklist ticks | Low |
| `sos_water` | Household size and days | Low |
| `sos_textsize`, `sos_large`, `sos_contrast` | Display settings | Low (may hint at a disability) |

If storage fails (private mode, full disk), data is kept in memory for the visit only and a notice is shown (`memoryMode`).

## Findings
| Id | Area | Finding | Evidence | Status |
|---|---|---|---|---|
| P-1 | Transmission | None. The app has no `fetch`, XHR, beacon or cookie code. The security policy sets `connect-src 'self'`. With default settings no request leaves the site (launch test "no outside requests"). | `js/app.js`, `index.html` CSP, `tools/qa/launch-test.cjs` | Verified |
| P-2 | Encryption at rest | localStorage is **not encrypted** by the app. Anyone who can open the browser profile or device can read it. The form shows this warning before the fields. | `renderMedical()` warning text | Disclosed; by design |
| P-3 | Deletion | Contacts and inventory items have Remove buttons. The medical form had **no erase control**; one was added on this branch ("Erase this form", with confirmation). There is still no single "delete everything" control; clearing site data in the browser does that. | Test "medical form: cancel keeps it, confirm erases it" passes | Fixed on branch; "delete all" is an open suggestion |
| P-4 | Offline persistence | The service worker caches only the site's own static files, never user data. The app asks for persistent storage (`navigator.storage.persist()`) on first save, so Safari's 7-day eviction is less likely; browsers may decline. | `sw.js`, `askPersistentStorage()` | Verified |
| P-5 | Native backup | The Android wrapper had `android:allowBackup="true"`, so Google backup could copy app storage (including the medical form) to the user's Google account. Changed to `false`, plus `data_extraction_rules.xml` excluding cloud backup and device transfer. On iOS, app data may be included in the user's own iCloud or computer backup; the privacy page now says so. | `app/android/app/src/main/AndroidManifest.xml` | Fixed on branch (Android). iOS: disclosed |
| P-6 | Third parties | None by default. Analytics, affiliate tagging and institution branding are off in `js/config.js`. If analytics is turned on (Cloudflare, cookieless), it respects Do Not Track and Global Privacy Control; it would add a third party and the privacy page must change first. | `js/config.js`, `loadAnalytics()` | Verified (off) |
| P-7 | Hosting | GitHub Pages may log IP addresses; disclosed on the privacy page. | `privacy.html` | Disclosed |
| P-8 | Printing and sharing | Print output and lock-screen medical ID leave the app's control; warnings exist on the contacts page. | `renderContacts()` | Disclosed |
| P-9 | Injection | All user text is escaped before display; an earlier XSS test found no execution. Strict CSP with a hashed inline script. | `escapeHtml()`, launch phase test | Verified |
| P-10 | Shared devices | Data is per browser profile, not per person. No PIN or lock. | — | Open: consider an optional PIN-free "hide medical form" or guidance only; cybersecurity reviewer |
| P-11 | Export / backup for the user | No export. Losing the phone or clearing data loses everything except printed copies. | — | Open: usability vs privacy decision |

## For the privacy-law and cybersecurity reviewers
- Whether health data stored only on the user's device, never received by the publisher, falls under the FTC Health Breach Notification Rule or Washington's My Health My Data Act. See LEGAL-AND-STORE.md L-2 and L-4.
- Whether the iOS backup disclosure is sufficient or the iOS wrapper should exclude its WebView data from backup.
