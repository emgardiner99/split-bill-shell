# Split Bill — demo shell

A native iOS/Android app that just opens the live Split Bill site full screen.
Demo only, meant for sideloading, not publishing.

## 1. Point it at the live site
In `capacitor.config.json`,  `server.url` links to the deployed Azure URL
(the `ctpsplitbill-web` Container App's URL)

## 2. Set up (once)
Needs Node 24+ (Capacitor 9 refuses older versions; check with `node -v`). iOS needs a Mac with Xcode.
    npm install
    npm run setup        # adds ios/ and android/, adds camera permissions, syncs

On Windows/Linux, iOS can't be added, so run instead:
    npx cap add android && node scripts/patch-native.mjs && npx cap sync

## 3a. iPhone (Xcode)
    npm run ios
- Select the "App" target → Signing & Capabilities → Apple ID
  (a free account works). Change the Bundle Identifier if Xcode complains.
- Plug in the iPhone, pick it as the run target, press Run.
- First time: on the phone, Settings → General → VPN & Device Management →
  trust your developer profile. Turn on Developer Mode if asked.
- Free accounts: the app expires after 7 days. Re-run from Xcode before demo night.

## 3b. Android (APK)
    npm run android
- In Android Studio: Build → Generate App Bundles or APKs → Build APK(s).
- The APK lands in android/app/build/outputs/apk/debug/app-debug.apk.
  Send it to the phone and open it (allow "install unknown apps"),
  or plug in with USB debugging on and press Run.

## After changing the config
    npx cap sync
Site changes need nothing: the app loads the live site every launch.

## Notes
- GitHub sign-in stays inside the app because github.com is in
  `allowNavigation`. Without it, sign-in opens Safari/Chrome and the
  session token never lands  in the app.
- Upload → "Take Photo" uses the phone camera (permissions are added by
  scripts/patch-native.mjs).
