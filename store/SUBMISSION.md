# App store submission kit

Everything below that can be prepared without the owner's accounts is done (see the checklists). Items marked **OWNER** need Christopher: an account, a payment, a legal acceptance or a business decision.

## Accounts and costs (verified Dec 2026)
| Item | Cost | Notes |
|---|---|---|
| Google Play developer account | **$25 one time** | **OWNER.** Personal accounts created after 13 Nov 2023 must run a **closed test with at least 12 testers opted in for 14 days in a row** before production access. **Organization** accounts are exempt but need a free **D-U-N-S number** (can take up to about 28–30 days). Google's developer verification is rolling out (from 30 Sep 2026 in some countries, globally from 2027). |
| Apple Developer Program | **$99 per year** | **OWNER.** Enroll as an organization (needs D-U-N-S and legal entity name) to show the company as seller; individual enrollment shows the person's name. |
| D-U-N-S number | Free | **OWNER.** Request from Dun & Bradstreet for the publishing company. |
| Mac with Xcode | Existing Mac, or a rented cloud Mac | Needed only to archive and upload the iOS build. |

**Decision for Christopher:** which legal entity publishes. Options are Gear Garage Door, Inc. or a separate SOS Emergency Solutions entity or DBA. That decides the D-U-N-S number, the store seller name and the privacy contact.

## Ready now
- [x] App wrapper (`app/`), app id, name, icons, splash screens
- [x] Listing text: `store/listing.md` (character counts checked)
- [x] Screenshots at store sizes: `store/screenshots/`. Play feature graphic: `store/graphics/`.
- [x] Privacy answers: `store/privacy-disclosures.md`. Privacy policy page: `privacy.html`.
- [x] Content rating answers (in the privacy disclosures)
- [x] Automated tests for the web content the apps ship (`tools/qa`)

## Still needed
- [ ] **OWNER:** support and contact email (set `contactEmail` in `js/config.js`, run `node tools/build.mjs`)
- [ ] **OWNER:** approve the listing text, app name, app id and category
- [ ] **OWNER:** approve releasing the website (PR #4 and the launch PR), so the privacy URL is live
- [ ] **OWNER:** accept the Android SDK License Agreement, so the Android build can be made here
- [ ] Qualified review of the guides flagged in `docs/launch/PRELAUNCH-AUDIT.md` (recommended before promotion)
- [ ] Physical-device test on one Android phone and one iPhone (checklist in `docs/launch/NATIVE-APPS.md`)

## Android steps (after the owner items)
1. `cd app && npm ci && npm run android:debug`. This produces the test APK `app/android/app/build/outputs/apk/debug/app-debug.apk`.
2. **OWNER:** create the upload keystore, store it in a password manager, and never commit it. Command: `keytool -genkeypair -v -keystore sos-upload.jks -alias sos -keyalg RSA -keysize 4096 -validity 10000`.
3. `npm run android:release`. This produces `app/android/app/build/outputs/bundle/release/app-release.aab`, signed with the upload key in Android Studio or with Gradle signing config.
4. In Play Console, create the app and complete the Data safety, content rating, target audience and listing sections, using the text in this folder.
5. Upload to **closed testing**. Personal account: 12 testers for 14 days. Then apply for production.
6. Enroll in Play App Signing (default). Raise `versionCode` in `app/android/app/build.gradle` for every upload.

## iOS steps (on a Mac with Xcode)
1. `cd app && npm ci && node scripts/sync-web.mjs && npx cap sync ios && npx cap open ios`
2. In Xcode, set the signing team, check the bundle id `com.sosemergencysolutions.app` and the version and build. Archive, then Distribute to App Store Connect.
3. In App Store Connect: create the app, paste the listing, upload screenshots (6.9 in and iPad 13 in), add the App Privacy answers (Data Not Collected), the age rating and the review notes below. Send to TestFlight, then submit for review.

### Apple review notes (paste into "Notes for reviewer")
SOS Emergency Solutions is a free emergency-preparedness guide that works fully offline. Users keep checklists, emergency contacts, a medical information form, a home inventory and a water calculator. Everything is stored only on the device; there is no account or login. Retailer links open search pages in Safari; fuel-burning products intentionally have no links. Test path: open "Start My Emergency Plan", tick an item, close and reopen the app, then add a contact under Emergency Contacts and print it.

## Updating the apps later
Change the website first and merge it. Then run `npm run sync` in `app/`, raise the version numbers, and build and upload as above. The tests in `tools/qa` cover the shipped content.
