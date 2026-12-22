# Final testing session: every check that needs a person

This is the one remaining hands-on session for SOS. Everything else is automated and passing (`docs/PROJECT-STATE.md`). Record every result in `FINAL-TEST-SESSION-RESULTS.csv` (one row per case per device), then send the file to Claude.

| | |
| --- | --- |
| **People** | Christopher, plus a second person if convenient (one handles the phones while the other reads the steps) |
| **Devices** | One iPhone (iOS 17 or later) and one Android phone (Android 10 or later), both charged and on the same Wi-Fi as the computer. A Mac is needed for parts 0B, 0C and 3. Without one, do the iPhone website tests and skip the iOS app |
| **Time** | About 2½ hours in total. Parts can be split over two sittings; each part stands alone |
| **Cost** | $0. No store accounts, no publishing, no new paid services |
| **Optional help** | If you connect your computer to this Claude session (Remote Control), Claude can run every computer step in part 0 and the `adb` checks; you only handle the phones |

**Stop and report at once** if any step loses or changes saved information when it should not. Those cases are marked **⛔**. Nothing is published as a result of this session: PR #39 stays unpublished until its results are reviewed and you approve it.

## Part 0. Set up the computer (about 30 minutes, once)

**0A. Website testing: no setup needed.** Use the temporary HTTPS test site. Its link is posted on PR #39, and `docs/PR39-TEST-CHECKLIST.md` (part A) is the simplified website checklist for Christopher and Pat. The local-HTTPS steps below are only a fallback if the test site cannot be started.

**0A (fallback). Local HTTPS for the unpublished backup feature (all computers).** Phones allow encryption only on HTTPS, so the branch is served over HTTPS with a certificate the phones trust.
1. Install Node.js 24 and [mkcert](https://github.com/FiloSottile/mkcert) (Mac: `brew install mkcert`).
2. Get the branch:
   ```bash
   git clone https://github.com/geargaragedoor-sys/SOS-Emergency-Solutions.git sos-test
   ```
   ```bash
   cd sos-test && git checkout feature/encrypted-backup-v21
   ```
3. Make a certificate for the computer's Wi-Fi address (find it in Wi-Fi settings, for example `192.168.1.20`):
   ```bash
   mkcert -install && mkcert 192.168.1.20
   ```
4. Start the server. It prints the address to open on the phones:
   ```bash
   node tools/qa/serve-https.mjs 192.168.1.20.pem 192.168.1.20-key.pem
   ```
5. Trust the certificate on each phone. Run `mkcert -CAROOT` to find `rootCA.pem`, then send it to the phone (AirDrop or email):
   - **iPhone:** open the file and install the profile (Settings → Profile Downloaded). Then turn it on in Settings → General → About → Certificate Trust Settings.
   - **Android:** Settings → Security → Encryption & credentials → Install a certificate → CA certificate.
6. Check: open `https://192.168.1.20:8443/#backup` on each phone. The page loads without a warning.
7. **After the session**, remove the certificate from both phones (iPhone: Settings → General → VPN & Device Management; Android: Settings → Security → Trusted credentials → User) and run `mkcert -uninstall` on the computer.

*Android alternative without a certificate:* connect the phone by USB, open `chrome://inspect` → Port forwarding → `8080 → localhost:8080` in desktop Chrome, run `python3 -m http.server 8080` in `sos-test`, and open `http://localhost:8080/` on the phone.

**0B. Android app (debug build).** Install Android Studio and accept the SDK licence yourself (only the owner may accept it). Then run:
```bash
cd app && npm ci && npm run android:debug
```
Install the result with `adb install -r app/android/app/build/outputs/apk/debug/app-debug.apk`, or press Run in Android Studio with `app/android` open.

**0C. iOS app (development build, Mac only; a free Apple ID is enough).**
```bash
cd app && npm ci && npx cap sync ios && npx cap open ios
```
In Xcode:
1. Add `App/PrivacyInfo.xcprivacy` to the App target (File → Add Files, tick "App").
2. Choose your Apple ID team under Signing.
3. Select the iPhone and press Run.
4. On the phone, trust the developer in Settings → General → VPN & Device Management.

## Part 1. The live website on real phones (10 minutes per phone)

Use the **published** site: https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/

| ID | Steps | Pass when |
| --- | --- | --- |
| L-1 | Open `#help`. Tap **2-1-1** and **1-800-222-1222** | The dialler opens with the number filled in. Do not place the call |
| L-2 | Tap **Text 988** | Messages opens addressed to 988. Do not send |
| L-3 | Open any checklist, tick two items, close the browser completely and reopen | The ticks are still there |
| L-4 | Airplane mode on, reload, open Emergency Help and the Water guide | Both load |
| L-5 | Add to Home Screen and open from the icon | Opens without the browser bar |
| L-6 | Phone text size at its largest; open Home, Emergency Help and Medical Needs | No text cut off or overlapping; nothing needs sideways scrolling except tables |

## Part 2. Screen reader on the live website (15 minutes; VoiceOver on iPhone or TalkBack on Android)

| ID | Steps | Pass when |
| --- | --- | --- |
| R-1 | On Home, swipe from the top | The first heading read is "SOS Emergency Solutions"; the home cards follow in a sensible order |
| R-2 | On Emergency Help, swipe through the number cards | Each is read as a link with its number and purpose |
| R-3 | On a checklist, swipe to an item, double-tap | The item is read with its checked state, and double-tap changes it |
| R-4 | Open the menu, then close it | Focus returns to the Menu button |

## Part 3. Backup and restore: PR #39, unpublished (about 75 minutes)

**Platforms:** **W** = website on the temporary test site (or the part 0A fallback) in the phone browser (Safari on iPhone, Chrome on Android), **A** = Android app (0B), **I** = iOS app (0C). Run each case on every platform listed.

**Test data** (enter the same on every first device):

| Item | Value |
| --- | --- |
| Contacts | "Test Ann", 555-0101, note "Neighbor"; "Zoë Müller", 555-0102 (accented name) |
| Medical form | Allergies "penicillin TEST"; Medications "metformin 500 mg TEST" |
| Inventory note | "Lantern TEST" |
| Checklist | Tick 3 items in any checklist |
| Display | Text size Larger; High contrast on |
| Passphrase A | `correct horse battery` |
| Passphrase B (accented) | `café crème brûlée` |

Before each restore case, screenshot Contacts, Medical and Inventory ("before").

| ID | Platforms | Steps | Pass when |
| --- | --- | --- | --- |
| B-00 | W | Optional, fallback setup only: open the backup page over plain `http://<computer-ip>:8080/` (run `python3 -m http.server 8080` alongside) | A clear message says encrypted files cannot be made here; nothing changes |
| B-01 | W A I | Planning tools → "Back up or move my information" | Shows 2 contacts, 1 inventory note, medical form filled in |
| B-02 | W A I | Save with passphrase A. **Time it** from tap to message | Done in under 10 seconds. Record the seconds |
| B-03 | W | After B-02 | iPhone: the download or Files prompt appears; Android: the file is in Downloads. The message names the file |
| B-04 | A I | After B-02 | The share sheet opens; choose Files or Drive. The message says to choose where to keep it |
| B-05 | W A I | Open the saved file in a text viewer | Only scrambled `data`; no names, numbers or medical text |
| B-06 | A I | Save again and cancel the share sheet | "Saving was cancelled. No backup file was kept." Passphrase fields cleared |
| B-07 | A | Optional (Claude can run it if connected): `adb shell run-as <appId> ls cache` after B-04, after reopening the app, and after B-06 | The copy exists right after sharing; none is left after reopening or cancelling |
| B-08 ⛔ | W A I | Restore with a **wrong** passphrase | "The passphrase is wrong…"; pages identical to "before" |
| B-09 ⛔ | W A I | Restore, then **Cancel** at the confirmation | "Restore cancelled."; pages identical to "before" |
| B-10 | W A I | On the second phone (or a cleared app) add a contact "Existing Person", then restore with passphrase A and confirm | All test data appears exactly; "Existing Person" is gone, as the confirmation said; text size and contrast match |
| B-11 | W A I | **Across platforms:** restore an iPhone-made file on Android, and an Android-made file on the iPhone | Same as B-10 |
| B-12 | W A I | Save with passphrase B on one platform, restore on the other | Succeeds |
| B-13 | W A I | Airplane mode **after** opening once: save, then restore | Both work offline |
| B-14 ⛔ | W A I | Restore a file with one character of `data` changed in a text editor | "…changed or damaged. Nothing on this device was changed."; pages identical |
| B-15 ⛔ | W A I | Choose a photo or PDF instead of a backup | "This is not an SOS backup file."; nothing changes |
| B-16 ⛔ | W A I | Force-close the app or tab during "Unlocking…", then reopen | Pages identical to "before" |
| B-17 | W A I | Screen reader only: save (B-02) and restore (B-10) | Every field and button is announced; status messages are read out |
| B-18 | W A I | Largest phone text plus SOS text size "Largest" | Nothing overlaps or is cut off on the backup page |
| B-19 | W | Safari Private tab and Chrome Incognito | Saving works; restoring says if the browser keeps data for this visit only; no crash |
| B-20 ⛔ | W | Android Chrome with storage nearly full | Restore succeeds, or says it could not save and nothing changed; never a mix |
| B-21 | W | Two tabs: restore in tab 1, tick an item in tab 2, reopen Contacts in tab 1 | The restored contacts stay; tab 2's older copy does not come back |
| B-22 | A I | Install the current production app build (from `main`), add test data, then install this build over it | Test data still there after the update |

## Part 4. Search Console and Bing (computer, about 20 minutes)

1. In Google Search Console, add a URL-prefix property for https://geargaragedoor-sys.github.io/SOS-Emergency-Solutions/ and choose the **HTML tag** method. Copy only the code inside `content="..."`.
2. In Bing Webmaster Tools, choose **Import from Google Search Console**, or use the **HTML meta tag** method and copy its code.
3. Send both codes to Claude. Claude adds them (`tools/site-identity.json`) in one small publish. Then click **Verify** in each tool and submit `sitemap.xml`.

## After the session

Send `FINAL-TEST-SESSION-RESULTS.csv` and any screenshots to Claude. Claude records the results, releases the score points they support (real phones 1.0, screen reader 1.0, Search Console and Bing 0.5), and reports whether PR #39 is ready for your publish decision.

## Not part of the session: decisions and reviews

- **Pat:** review the PR #43 wording (quoted in the PR, with phone screenshots).
- **Professional review (required before PR #43 is published):** send `docs/validation/PROFESSIONAL-REVIEW-2026-12-22.md` (PR #43 version) to an emergency-medicine clinician or paramedic, a fire-safety professional and a public-health professional. Each signs off their own section.
- **Branch protection** for `main` (2 minutes): Settings → Branches → require the `static` and `browser` checks, block force pushes.
- **Optional:** tag the recovery point from GitHub Releases (`docs/RECOVERY.md`).
- **Custom domain:** your decision (`docs/security/HOSTING-AND-DOMAIN.md`).
