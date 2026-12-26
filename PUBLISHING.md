# Publishing Rift Courier

## Browser release
The current live game is https://rift-courier.boldlodge33.chatgpt.site .
Your game source is in dist/. It is original JavaScript + Canvas 2D and needs no web backend or paid API. No game account is required. Coins are virtual and purchases are cosmetic, local-only. High scores, progress, settings and purchases persist in browser/device storage, not an online account.

To play locally, open dist/index.html or run npm start (Node 22+; no npm install needed for the local server). Run npm test to verify gameplay.

## GitHub
1. Extract the ZIP. Open the inner rift-courier directory in VS Code.
2. At https://github.com/new, create a repository named rift-courier. Choose public for a portfolio, or private to restrict access. Leave its initial README, .gitignore and license options unchecked.
3. In the VS Code terminal, run:

    git init
    git add .
    git commit -m "Rift Courier v0.6"
    git branch -M main
    git remote add origin https://github.com/YOUR-USERNAME/rift-courier.git
    git push -u origin main

Replace YOUR-USERNAME with your GitHub handle. Sign in using Git Credential Manager if prompted. Never paste a personal access token, password or signing key into a repository. If the repository already has commits, do not force-push or overwrite them; clone it and copy these files into the clone instead.

## Android preparation
This export includes a Capacitor 8 configuration and npm scripts, NOT a built APK, AAB, or generated native Android directory. The SDK was unavailable in the export environment. Android generation, build and physical-device testing still need to be completed.

1. Install Node.js 22+ and Android Studio (2025.2.1 or later). Install the Android SDK platform and build tools required by the current Google Play target API policy.
2. From the project directory:

    npm install
    npm run android:add
    npm run android:sync
    npm run android:open

   Run android:add only once. On future web changes use android:sync. The included webDir is dist, so the game assets are bundled locally; the Android app will not depend on the public ChatGPT site.
3. The suggested application ID is com.harshalinikumbh.riftcourier. Confirm it before the first Play upload (changing it afterward creates a different app). Check targetSdkVersion against the current Play Console requirement. In the Android manifest, choose landscape orientation if desired, and test immersive/fullscreen, safe-area layout, gameplay, input, audio, saves and rotation on real devices.
4. Replace the default Capacitor launcher icons and splash screen with your game artwork. store-assets/play-icon-512.png is an original mark adapted for the store listing; it is not installed as the native launcher icon.
5. In Android Studio, generate a signed Android App Bundle (AAB) from the release build. Use your own upload keystore and retain backups privately. Never commit signing keys, passwords or build credentials. Complete app signing in Play Console.

## Google Play launch
- Create your personal developer account at https://play.google.com/console and verify identity and device. The one-time account fee is US$25.
- Create the game entry. Use a verified support email, gameplay screenshots, 512 × 512 icon, 1024 × 500 feature graphic, description and content rating. Confirm the appropriate target audience and answer data safety, ads and app access questions truthfully. No real-money billing or ads are implemented in the current game.
- Add a publicly accessible app-specific privacy policy URL, also linked inside the app. Review PRIVACY_POLICY_DRAFT.md, insert real developer/support details, and publish only after verifying the final build. The game stores progress on-device; no custom network APIs or analytics are included in the game code. Hosting and future native SDKs may have their own practices that you must reflect accurately.
- Upload the signed AAB to internal testing, test on Android devices, fix issues, then start closed testing. New personal developer accounts created after November 13, 2023 require at least 12 testers continuously opted in for 14 days before applying for production access.
- Apply for production access and submit the release for Google review. Approval and timing are not guaranteed.

Official references:
- https://support.google.com/googleplay/android-developer/answer/6112435
- https://support.google.com/googleplay/android-developer/answer/14151465
- https://support.google.com/googleplay/android-developer/answer/16561298
- https://support.google.com/googleplay/android-developer/answer/9859455
- https://capacitorjs.com/docs/v8/getting-started
