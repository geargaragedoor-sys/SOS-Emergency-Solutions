# Physical device test package: encrypted backup and restore

> **Run this test from `docs/FINAL-TEST-SESSION.md`, part 3** (on `main`). That version has the current test data and a local HTTPS server, so iPhone Safari can test this unpublished branch, and it records results in one sheet. The material below is background; where the two differ, the session document is current. **PR #39 is published only after these results are reviewed.**

**Status of the person-run test: not run.** All backup testing so far is automated, in Chromium on Linux. The Android and iOS file and share plugins are **simulated**. This package is for a person testing on real phones. A result is valid only when it is recorded in `DEVICE-TEST-BACKUP-RESULTS.csv` with the device, OS version, build, date and tester.

**Build under test:** branch `feature/encrypted-backup-v21` (PR #39, cache v22; it replaces PR #11). It is **unpublished**: do not merge it, deploy it or send it to a store in order to test it. The website version can be tested on a phone only after publication, or from a computer on the same network serving the branch.

## Automated phone emulation (done 22 Dec 2026)
`tools/qa/backup-device-test.cjs` is part of `run-all`: **22/22 passed**. It runs the full "move to a new phone" journey with each phone's screen size, touch input and user agent, in Chromium:
- iPhone 13 → Pixel 7, and Pixel 7 → iPhone SE (320 px wide);
- phone A enters contacts, the medical form, inventory and a checklist tick by tapping, has the two keys kept from earlier versions, and uses largest text and high contrast;
- the backup page fits the screen, every control is at least 24 px, every field is labelled, and axe finds no WCAG 2.2 A/AA issue;
- the encrypted file contains none of the entered text;
- phone B, which already has its own entry, restores **offline**; the confirmation names what will be replaced, and all nine saved keys then match phone A exactly, also after an offline reload;
- phone B backs up again and phone A, cleared, restores it: all nine keys identical to the start;
- nothing is sent anywhere, and there are no browser errors.

When one older key's restore is broken on purpose, the test fails 4 checks, so it does catch data loss. Also passed against live v21: upgrade with saved data 9/9, rollback 8/8, backup 43/43.

**What emulation cannot show, so a person must check it:** real Safari (WebKit) and the iPhone Files app, Android's download and file picker, the app versions' share sheet and private storage, and very slow or low-memory phones (600,000 key-derivation rounds take longer there). Sections 2 onward cover these.

## 1. What is needed (owner)
| Need | Why | Cost |
|---|---|---|
| At least one Android phone: Android 10 or later, ideally one low-end and one recent | Android app and Chrome tests | Devices already owned [Assumption] |
| At least one iPhone: iOS 17 or later | iOS app and Safari tests | Devices already owned [Assumption] |
| Android SDK licence accepted **by the owner** | Needed for `npm run android:debug`. This was blocked earlier because only the owner may accept it | $0 |
| A Mac with Xcode, and a free Apple ID signed in to Xcode | Installing a development build on your own iPhone. A paid Apple Developer membership is **not** needed for this | $0 |
| A computer serving the branch on the local network | The website (browser) tests | $0 |

No store accounts, no publishing and no spending are involved.

## 2. Builds
**Website on the phone (no app build needed).** On a computer on the same Wi-Fi network, run:

```bash
git checkout feature/encrypted-backup
```

```bash
python3 -m http.server 8080
```

Then open `http://<computer-ip>:8080/` on the phone.

The phone browser treats this address as insecure. Encryption (Web Crypto) only works on HTTPS or `localhost`, so on this address the page should say *"This browser cannot create encrypted files here."* That message is test **W-00**: it confirms that the feature fails safely.

For the other website tests, use one of:
- an HTTPS tunnel or preview the owner already uses;
- Chrome remote debugging port-forwarding (Android): open `chrome://inspect` → Port forwarding → `8080 → localhost:8080`. The phone then loads `http://localhost:8080/`, which counts as secure.

Do **not** publish to the live site in order to test.

**Android app (debug APK):** after the owner has accepted the SDK licence, run:

```bash
cd app && npm ci && npm run android:debug
```

Then install `app/android/app/build/outputs/apk/debug/app-debug.apk` with `adb install -r`. You can also open `app/android` in Android Studio and press Run.

**iOS app (development build):**

```bash
cd app && npm ci && npx cap sync ios && npx cap open ios
```

In Xcode:
1. Add `App/PrivacyInfo.xcprivacy` to the App target (File → Add Files, tick "App").
2. Choose your Apple ID team under Signing.
3. Select your iPhone and press Run.
4. On the phone, trust the developer under Settings → General → VPN & Device Management.

## 3. Test data (use the same on every device)
| Item | Value |
|---|---|
| Contacts | "Test Ann", 555-0101, note "Neighbor"; "Zoë Müller", 555-0102 (accented name) |
| Medical form | Allergies "penicillin TEST"; Medications "metformin 500 mg TEST" |
| Inventory note | "Lantern TEST" |
| Checklist | tick 3 items in "First 72 hours"; mark 2 products as owned |
| Water calculator | 3 people, 5 days, 2 extra gallons |
| Display | Text size: Larger; High contrast: on |
| Passphrase A | `correct horse battery` |
| Passphrase B (accented) | `café crème brûlée` |

**Before each restore test,** screenshot the Contacts, Medical and Inventory pages ("before"). Pass means the pages are identical, or exactly as described below.

## 4. Test cases
IDs: **W** = website in the phone browser, **A** = Android app, **I** = iOS app. Run each case on every platform it lists.

| ID | Platforms | Steps | Expected result |
|---|---|---|---|
| W-00 | W | Open the backup page over plain `http://<ip>` | A clear message that encrypted files cannot be made here. No crash; nothing changes |
| T-01 | W A I | Open Planning Tools → "Back up or move my information" | The page shows the correct counts (2 contacts, 1 inventory note, medical form filled in) |
| T-02 | W A I | Save with passphrase A. **Time it** from tap to message | Done in under 10 s. Record the seconds: 600,000 key-derivation rounds may be slow on low-end phones |
| T-03 | W | After T-02 | The file downloads (Android: Downloads; iPhone Safari: the Files prompt). The message names the file |
| T-04 | A I | After T-02 | The share sheet opens. Choose "Save to Files" or Google Drive. The message says to choose where to keep it |
| T-05 | A I | Open the saved file in a text viewer | Only scrambled `data`; no names, phone numbers or medical text |
| T-06 | A I | Cancel the share sheet | "Saving was cancelled. No backup file was kept." Passphrase fields are cleared |
| T-07 | A | With `adb shell run-as <appId> ls cache` (debug build): (a) right after T-04, (b) after closing and reopening the app, (c) after T-06 | (a) The copy is still there, so the receiving app can read it. (b) and (c): no `sos-backup-*.json` left |
| T-07b | A I | After T-04, open the file in the app you shared it to (Gmail draft attachment, Drive, Files) | The file opens and is not empty. Checks review finding N5: Android can report sharing done before the other app has read the file |
| T-08 | W A I | Restore with a **wrong** passphrase | "The passphrase is wrong…" Pages identical to "before" |
| T-09 | W A I | Restore, then **Cancel** at the confirmation | "Restore cancelled." Pages identical to "before" |
| T-10 | W A I | On a second device or a cleared app, add one contact "Existing Person", then restore with passphrase A and confirm | All test data appears exactly; "Existing Person" is gone (as confirmed); text size and contrast match |
| T-11 | W A I | **Cross-platform:** restore an iPhone-made file on Android, and an Android-made file on iPhone and on the website | Same as T-10 |
| T-12 | W A I | Save with passphrase B (accented) on one platform; restore on the other | Succeeds. This checks passphrase normalisation |
| T-13 | W A I | Airplane mode **after** the app or site has been opened once: save, then restore | Both work offline. Website: the offline cache is in use. Apps: everything is built in |
| T-14 | W A I | Restore a file edited in a text editor (change one character in `data`) | "…the file was changed or damaged. Nothing on this device was changed." Pages identical |
| T-15 | W A I | Choose a photo or PDF instead of a backup | "This is not an SOS backup file." Nothing changes |
| T-16 | W A I | Force-close the app or tab during "Unlocking…", then reopen | Old data intact (pages identical to "before"). Restore writes only after the confirmation |
| T-17 | W A I | VoiceOver (iOS) or TalkBack (Android): complete T-02 and T-10 by screen reader only | Every field and button is announced; status messages are read out |
| T-18 | W A I | Largest system font, plus app text size "Largest" | No overlapping or cut-off text on the backup page |
| T-19 | W | iPhone Safari **Private** tab, then Chrome Incognito | Save works. Restore says the information is kept for this visit only if the browser does not keep data. No crash |
| T-22 | W | Open the site in two tabs. Restore in tab 1, then tick a checklist item in tab 2 and reopen Contacts in tab 1 | Tab 2 shows the restored contacts. The restored data is still there; the older copy in tab 2 did not come back |
| T-20 | W | Android Chrome with storage nearly full (fill the phone, or use Site settings → clear and limit) | Restore either succeeds or says "could not save … Nothing on this device was changed." Never a mix |
| T-21 | A I | Update path: install the **production** app build (main), add test data, then install this build over it | Test data still present after the update |

## 5. Record results
Fill in one row per case per device in `DEVICE-TEST-BACKUP-RESULTS.csv`. Status is `pass`, `fail` or `blocked`. Notes should cover the reason for anything other than a pass, the time for T-02, and the screenshot file names.

**Stop testing and report** if any case changes or loses existing data when it should not (T-08, T-09, T-14, T-15, T-16, T-20). Those are release blockers.

## 6. What this package does not cover
- App store review, store listings and release signing. These are not authorized and not needed for these tests.
- Professional penetration testing.
