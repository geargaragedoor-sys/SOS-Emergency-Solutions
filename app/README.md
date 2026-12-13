# SOS Emergency Solutions — Android and iOS apps

This folder only packages the website (repository root) as native apps with Capacitor 9. Do not edit files in `www/`, because they are copied from the site.

- Rationale: `docs/launch/NATIVE-APPS.md`
- Store steps, accounts and costs: `store/SUBMISSION.md`
- Node 24+ is required by the Capacitor CLI.

```bash
npm ci
npm run sync            # copy the website into www/ and update android/ and ios/
npm run android:debug   # needs the Android SDK (ANDROID_HOME)
npx cap open ios        # on a Mac with Xcode
```
