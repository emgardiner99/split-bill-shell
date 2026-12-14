# Split Bill — Mobile Shell

A native iOS and Android app for [Split Bill](https://github.com/kev-s0l/CTP-Split-Bill),
the group bill-splitting app built by team Split Bill for CUNY Tech Prep (C12, Fall 2026).

**This is a demo build, not a store app.** It's a thin [Capacitor](https://capacitorjs.com)
shell that opens the live Split Bill website full screen, with its own icon and splash
screen, so it can sit on a phone's home screen like a real app. It's sideloaded onto
our own devices and never published to the App Store or Google Play.

## How it works

- `capacitor.config.json` points `server.url` at the deployed site on Azure. The app
  loads it on every launch, so **anything merged to the main repo shows up in the app
  with no rebuild**.
- There is no app code here. Everything you see (sign-in, scanning, picking,
  finalizing) is the website. `www/index.html` is only a placeholder Capacitor needs.
- GitHub sign-in happens inside the app: `github.com` is in `server.allowNavigation`,
  so the session cookie lands in the app and not in Safari or Chrome.
- Camera and photo permissions are added by `scripts/patch-native.mjs`, so
  "Take Photo" on the upload screen works.

## Install it

### Android: download the APK
1. On your phone, open this repo's **Releases** page and download `app-debug.apk`.
2. Tap it and allow your browser or Files app to **install unknown apps**.
3. If Play Protect warns about an unknown developer, tap **Install anyway**.

### iPhone: build it yourself (needs a Mac with Xcode)
Apple doesn't allow sharing iOS apps outside the App Store without a paid developer
account, so each person builds their own copy with a free Apple ID.

```bash
git clone <this repo> && cd split-bill-shell
npm install
npx cap sync ios
npx cap open ios
```

In Xcode:
1. Select the **App** target → **Signing & Capabilities** → check
   *Automatically manage signing* → set **Team** to your Apple ID.
2. Change **Bundle Identifier** to your own, e.g. `com.yourname.splitbill`
   (no two people can share one).
3. Plug in and unlock your iPhone, choose it at the top, and press **Run** (Cmd+R).
4. On the phone: Settings → General → **VPN & Device Management** → trust your
   developer profile. Turn on **Developer Mode** if iOS asks.

Free Apple ID builds **expire after 7 days**. Plug in and press Run again to renew.
No Mac? Plug your iPhone into a teammate's Mac and have them run it to your phone.

## Developing

Needs **Node 24+** (Capacitor 9 refuses older versions).

| Task | Command |
|---|---|
| Install dependencies | `npm install` |
| Copy config changes into the native projects | `npx cap sync` |
| Open in Xcode / Android Studio | `npm run ios` / `npm run android` |
| Build the Android APK | `cd android && ./gradlew assembleDebug` |
| Install the APK over USB | `adb install -r android/app/build/outputs/apk/debug/app-debug.apk` |
| Publish a new APK to the release | `gh release upload v1 android/app/build/outputs/apk/debug/app-debug.apk --clobber` |

The APK is written to `android/app/build/outputs/apk/debug/app-debug.apk`.

### Icon and splash screen
Source images live in `assets/`: `icon.png` (1024×1024, no transparency) and
`splash.png` / `splash-dark.png` (2732×2732), made from the main repo's
`apps/web/app/logo.svg`. After changing them:

```bash
npx @capacitor/assets generate --iconBackgroundColor '#0f766e' --splashBackgroundColor '#0f766e'
npx cap sync
```

Then rebuild. Delete the app first, since phones cache old icons.

## Troubleshooting

- **App opens to a blank page:** `server.url` is wrong or the site is down. Check
  the site in a browser, fix the URL, `npx cap sync`, rebuild.
- **Xcode: "device was not, or could not be, unlocked":** the app installed fine.
  Unlock the phone and press Run again, or just tap the icon.
- **Android Studio: "incompatible version of the Android Gradle plugin":** update
  Android Studio, or lower the version on line 10 of `android/build.gradle`.
- **`INSTALL_FAILED_UPDATE_INCOMPATIBLE`:** a copy built on another computer is
  installed. Run `adb uninstall com.splitbill.demo`, then install again.
- **Need a clean slate (signed out, no cache):** delete the app and reinstall.
  Receipts are stored on the server, so nothing is lost.

## Team

Split Bill: Kevin Bermejo, Keyshawn Seymour, Eric Gardiner, Sahla Taher, Andrew Jiang.
Mobile shell by Eric Gardiner.
