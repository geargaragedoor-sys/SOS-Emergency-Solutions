# Android and iOS distribution: architecture decision

## What exists
The site is a static, offline-capable web app: `index.html`, plain JavaScript (`js/`), CSS, local fonts and photos. It has no server, no accounts and no build step. Saved data stays in the browser's `localStorage`. It is already installable as a web app (manifest and service worker).

## Options considered
| Option | Android | iPhone/iPad | Rebuild? | Verdict |
|---|---|---|---|---|
| **Capacitor wrapper**, with the guide bundled inside the app | Play Store | App Store | None. The same files are copied in. | **Chosen** |
| Trusted Web Activity (Bubblewrap), Android only | Play Store | Not possible | None | Fine for Android but leaves iOS out. Needs the live site online on first launch. |
| PWA only (Add to Home Screen) | Installable, not in the store | Installable, not in the store | None | Keep as the free web route; not a store presence |
| React Native or Flutter rewrite | Yes | Yes | **Full rebuild** | Rejected: cost and risk for no user benefit |

## Why Capacitor
- **One codebase.** `app/scripts/sync-web.mjs` copies the website into `app/www`, and Capacitor packages it. A content fix ships to the website and both apps from the same commit.
- **Offline from the first launch.** Every file is inside the app; nothing loads from the internet. This is also the strongest answer to Apple's "minimum functionality" rule (guideline 4.2). It is a working tool, not a website in a frame.
- **Saved data stays on the device** in the app's own storage, which iOS does not clear after 7 days as Safari can.
- **Room to grow.** Native features can be added later with official plugins, without a rewrite. Examples: share sheet, printing, local reminders to rotate water, home-screen widgets.
- **Cost.** Free and open source (MIT). No paid build service is needed. Android builds on Linux, and iOS needs a Mac with Xcode for the final archive.

## What is set up (`app/`)
- **Capacitor 9.2.0.** App id `com.sosemergencysolutions.app` (owner may change it before the first upload; it cannot change after). Name "SOS Emergency Solutions", navy splash.
- **Native projects.** `app/android` was generated (target and compile SDK 37, min SDK 26 = Android 8.0). `app/ios` uses Swift Package Manager (no CocoaPods).
- **App icons and splash screens.** Generated from the brand shield (`assets/icons/app-icon.svg`) by `tools/make-app-assets.cjs`. This covers Android adaptive and round icons, the iOS 1024 icon, splash screens and the Play feature graphic.
- **Website change.** In `js/app.js`, the service worker is skipped inside the app, so an app update can never be shadowed by an old cached copy.

## Build status
- **Android:**
  - Project generated. A debug build needs the Android SDK.
  - Installing the SDK requires accepting Google's Android SDK License Agreement, which is Christopher's decision; it was not accepted on his behalf.
  - Once accepted, `cd app && npm run android:debug` produces a test APK. Signing a release needs a keystore created and kept by the owner; see `store/SUBMISSION.md`.
- **iOS:** the project is generated. Building and archiving require macOS with Xcode, plus an Apple Developer account for signing. This can't be done from this Linux environment. The steps are in `store/SUBMISSION.md`.

## Device testing still needed (not done; requires real devices)
On at least one physical Android phone and one iPhone, check that:
- the app launches offline;
- ticks, contacts and the medical form are kept after closing and reopening the app;
- printing works;
- shopping and government links open in the system browser;
- text-size and contrast settings work;
- the back gesture and button behave sensibly.
