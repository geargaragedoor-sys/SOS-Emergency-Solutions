# SOS Emergency Solutions: Android and iOS app requirements

Status (16 Dec 2026): a Capacitor 9 wrapper exists in `app/` (see `docs/launch/NATIVE-APPS.md`); no store
build has been made or submitted. This lists what the apps must do to stay compatible with the website.

## 1. Keep the website as the single source of content
- Sections live in `js/sections.js` (29 sections, `window.SOS_SECTIONS`), products in `js/products.js`
  (260 products, `hold` on 12 fuel-burning items). Apps should ship these same files, not a copy that drifts.
- Section ids (`home`, `firstbin`, `checklist`, `sos01`–`sos17`, `seniors`, `students`, `apartments`,
  `families`, `skills`, `why`, `contacts`, `medical`, `inventory`, plus `guides`) are permanent:
  they are the website's addresses (`#students`) and must be the apps' deep links too.
- Products with `hold` must show no store links in the apps either, until suitability is verified.

## 2. Recommended approach
Wrap the existing website (no rebuild), for example with Capacitor:
one code base, the same design (navy `#0b2a5b`, red `#c8102e`, white) and the same six featured
categories, including Dorm Preparedness. A full native rewrite is not needed and would double upkeep.

## 3. Saved information
The website stores everything in the browser on the device only; nothing is uploaded.

| Key | Holds | Sensitivity |
|---|---|---|
| `sos_own` | items already owned | low |
| `sos_check` | checklist ticks | low |
| `sos_inv` | home inventory | low |
| `sos_water` | water calculator inputs | low |
| `sos_large`, `sos_textsize`, `sos_contrast` | display settings | none |
| `sos_c` | emergency contacts (names, phone numbers) | **personal** |
| `sos_med` | medications, allergies, conditions, doctor | **health information** |

Requirements:
- Keep these keys and formats so data moves between versions without loss (the website already
  reads old saved data unchanged; tested).
- A one-time import from the website on the same phone is **not possible** (browser and app
  storage are separate), so offer export/import as a file the person controls.

## 4. Medical and contact information: required before the apps ship
The website keeps `sos_c` and `sos_med` in plain browser storage, which is acceptable for a website
but **not** for an app store release. The apps must:
1. Store contacts and medical information encrypted at rest: Android Keystore-backed encryption
   (EncryptedSharedPreferences or equivalent), iOS Keychain / Data Protection
   (`NSFileProtectionComplete`).
2. Offer a device lock (PIN, fingerprint or face) before showing the medical page, with an option
   to show only a "medical ID" summary for first responders.
3. Never send this information to a server, analytics or crash reporting. No third-party tracking.
4. Exclude it from cloud backups unless the person turns that on.
5. Hide its content in the app switcher screenshot.
6. Let the person delete everything in one step ("Erase my information").
7. Publish a privacy policy that says the above (both stores require one), and answer the Google Play
   Data safety form and Apple privacy labels as "health and contact data, stored on device, not collected".
8. Keep the existing wording: the medical form is a personal record, not medical advice.

## 5. Offline
The website works offline after the first visit (service worker, tested). The apps should bundle all
files so they work offline from the first launch, including printing/sharing the checklists and forms
through the phone's share sheet.

## 6. Accessibility (seniors first)
- Follow the phone's text size, and keep the three in-app sizes and high-contrast mode.
- Tap targets at least 44 px (iOS) / 48 dp (Android).
- Screen reader labels as on the website (axe scan: no serious issues).

## 7. Testing required before store release
- Real-device tests: at least one older Android phone, one current Android, one iPhone, one iPad.
  (The website so far has automated browser tests only, no physical-device tests.)
- Upgrade test: install version N, save contacts and medical info, install N+1, confirm nothing is lost.
- Encryption test: confirm medical data is not readable in a device backup or file dump.

## 8. Owner decisions needed later
- Developer accounts: Google Play (one-time fee) and Apple Developer Program (yearly fee), in the business's name.
- App name and store listing text, privacy policy URL, support email.
