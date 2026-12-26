# Rift Courier

**[Play the public browser release](https://rift-courier.boldlodge33.chatgpt.site)** · Version 0.6

An original, zero-dependency arcade hovercraft game. The prototype uses JavaScript and Canvas 2D to project a procedural 3D world; it is not a WebGL engine. No external asset downloads, CDN, account, backend, or paid APIs are required.

## Play locally
Open `dist/index.html` directly, or use any static HTTP server to serve the `dist` directory (for example, `python -m http.server 8000 --directory dist`). Open http://localhost:8000.

- A/D or Left/Right: change lanes
- Space: switch between cyan and violet
- Esc/P: pause
- Touch: on-screen buttons, or swipe to steer
- Compatible gamepad: D-pad/stick, primary face button to shift, Start to pause (device testing still needed)

## Project structure
- dist/index.html — menus and HUD
- dist/style.css — responsive styles
- dist/game.js — procedural scenery, projected geometry, input, collision, progression, local score, and original sound effects
- dist/icon.svg — original app mark

## Android roadmap
To turn this static game into an Android project, use a free Capacitor setup with its webDir set to dist, a unique package ID, and Android Studio. Build and test on real low- and mid-range devices. Prepare app icons, screenshots, accessibility/content checks, a privacy policy and store listing, then generate a signed Android App Bundle. The Android build is not included in this prototype. Google Play publication requires its own developer registration and review requirements.

All visual geometry and game code are original to this prototype; no external licensed art or music is bundled. No ad SDK, analytics or network account is included. Settings and high score are saved locally in browser storage.

## Contract Update (v0.2)
Three sequential contracts: The Outskirts, Chrome District, and Rift Core. Each has a fixed number of mandatory full-width phase locks (3, 4, then 5), active tracking interceptor drones, debris, collectible EMP charge, and an extraction terminal. Locks alternate phase; only a successful phase match recovers the data core. Extract with all cores to unlock the subsequent contract. Missing any core fails extraction. Q/E fires EMP at nearby hazards (40 energy), but EMP cannot breach mandatory locks. Compatible controller's third face button triggers EMP. Contract progress is saved locally.

## Learn & Play Update (v0.3)
The first-run button launches nine hands-on lessons covering movement, both gate colors, crystal collection, avoiding blocks, and power blasts. Practice can be replayed from the menu. Eight finite missions unlock in sequence. Endless run creates new rows of hazards, gates, crystals and drones as the player drives, increasing speed and difficulty over distance. Local scores, mission completion, coins, selected and purchased cosmetics, and tutorial completion persist in browser storage. Coins are earned through play and buy only cosmetic hull styles. No real-money purchases or network dependencies.

Run the game's logic tests with `node tests/contracts.test.cjs`.

## Boss & Daily Update (v0.4)
- Boss battles at missions 4 and 8: dodge the red lane warning, match the guardian's color when it opens, and press Q to blast. The harder guardian attacks two lanes and takes five hits. A separate boss practice mode is available from Missions.
- E activates a shield for up to two seconds (35% energy), protecting against one normal hazard; it cannot replace matching a gate. Q remains the blast (40%). Eleven interactive lessons include shield practice.
- Repair and magnet pickups, new procedural scenery for the bridge, harbor, tunnel, storm and rift, and distinct palettes for all eight environments.
- A deterministic daily course is selected by the device's local calendar date. Reach its distance goal and collect enough keys to earn 35 bonus coins once per day. Daily scores and rewards are local, not synchronized or protected against clock changes.
- Compatible gamepad: primary face button changes color, third face button blasts, second face button shields. Touch buttons provide the same actions. Physical controller and Android compatibility require device testing.

Logic tests cover all eight missions including both bosses, failed gate matches, blasts, shielding in the eleven-step tutorial, endless mode beyond 2,400 m, coins, boss practice, and deterministic daily rewards.

## Mobile controls (v0.5)
Mobile runs prefer landscape: starting a run in portrait pauses the simulation behind a rotate prompt. Rotating back during a run also freezes it until the phone is horizontal again. If fullscreen/orientation locking is unsupported by the browser or in-app webview, the player can rotate manually or choose the portrait fallback. Swipe sideways anywhere on the course to move one lane as soon as the finger crosses a threshold. A swipe changes at most one lane and vertical/cancelled swipes do nothing. Arrow buttons are off by default and can be enabled or hidden directly in gameplay or via Controls from the home and pause screens. The preference is saved on the device. Ability buttons remain visible. Keyboard and gamepad controls are unchanged. Mobile HUD, menus and buttons were adjusted for short landscape viewports. Physical-phone verification is still required.

## Layout fix (v0.5.1)
The top HUD, notice stack and bottom control deck now use shared flow/grid layouts instead of overlapping independently positioned widgets. Keyboard hints wrap in their allotted column; mobile status cards sit above the controls in a separate row. Verified visually with the tutorial at 982×678, 800×360, 740×320 and 360×740, and with boss practice at 740×320.

## World Shop (v0.6)
Select Themes from the main menu. The original Neon Circuit is included; Frost Peaks (60 coins), Sundown Dunes (100), Emerald Ruins (150), Orbital Drift (220), and Abyssal Glow (320) can be unlocked using coins earned from play. Each has a unique procedural sky, scenery, road palette, visual effects and UI accents. Cards show actual rendered world previews. Purchases unlock and select the world on that browser, and users can switch back to owned themes without paying again. The local coin balance, ownership and selection persist across reloads. Mission geometry, gate colors, controls and difficulty are unchanged. No real-money payments or external assets are included.

## Publishing your own copy
See PUBLISHING.md for GitHub and Android/Play Console setup. The included Capacitor configuration is an unbuilt starter; native generation and device validation are still required. Use npm start to run the included zero-dependency local server and npm test to run the regression suite.
