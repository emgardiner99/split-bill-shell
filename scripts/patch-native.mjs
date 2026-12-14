// Adds the permissions the receipt upload needs (camera + photo library).
// Safe to run more than once. Run after `npx cap add ios` / `npx cap add android`.
import { readFileSync, writeFileSync, existsSync } from "node:fs";

function patch(path, marker, insertBefore, text) {
  if (!existsSync(path)) return console.log(`skip: ${path} not found`);
  const src = readFileSync(path, "utf8");
  if (src.includes(marker)) return console.log(`ok: ${path} already patched`);
  const i = src.lastIndexOf(insertBefore);
  if (i === -1) return console.log(`skip: couldn't find ${insertBefore} in ${path}`);
  writeFileSync(path, src.slice(0, i) + text + src.slice(i));
  console.log(`patched: ${path}`);
}

// iOS: without these, tapping "Take Photo" on the upload screen crashes the app.
patch(
  "ios/App/App/Info.plist",
  "NSCameraUsageDescription",
  "</dict>",
  `\t<key>NSCameraUsageDescription</key>
\t<string>Take a photo of your receipt to split it.</string>
\t<key>NSPhotoLibraryUsageDescription</key>
\t<string>Choose a receipt photo to split.</string>
`
);

// Android: lets the file picker offer the camera.
patch(
  "android/app/src/main/AndroidManifest.xml",
  "android.permission.CAMERA",
  "</manifest>",
  `    <uses-permission android:name="android.permission.CAMERA" />
`
);
