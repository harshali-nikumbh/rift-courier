<div align="center">
  <h1>RIFT / COURIER</h1>
  <p><strong>Drive. Match colors. Escape.</strong></p>
  <p>A neon-lit hovercraft runner built for the browser.</p>
  <a href="https://rift-courier-dist.vercel.app"><img src="https://img.shields.io/badge/PLAY_RIFT_COURIER-64F5E6?style=for-the-badge&amp;labelColor=0B1626" alt="Play Rift Courier"></a>
  <p>
    <img src="https://img.shields.io/badge/release-v0.6.1-14233D?style=flat-square" alt="Release v0.6.1">
    <img src="https://img.shields.io/badge/platform-desktop_%2F_mobile-14233D?style=flat-square" alt="Desktop and mobile browser">
    <img src="https://img.shields.io/badge/JavaScript-ES6%2B-14233D?style=flat-square&amp;logo=javascript&amp;logoColor=64F5E6" alt="JavaScript">
  </p>
  <a href="https://rift-courier-dist.vercel.app"><img src="docs/screenshots/main-menu.webp" alt="Rift Courier main menu, neon city and hovercraft" width="100%"></a>
  <p><sub>Browser game · Free to play · No account or download required</sub></p>
</div>

---

## The game

Rift Courier is a lane-based arcade runner set against a series of futuristic landscapes. The rule is simple: match the color of your hovercraft to the gate ahead. Surviving the route takes more than quick steering, though. You have to manage energy, avoid hazards, and decide when to use your blast or shield.

The project began as a small browser-game prototype and grew into a complete arcade experience with structured missions, an interactive tutorial, an endless run, daily challenges, boss encounters, and a cosmetic unlock system.

## Game modes

| Mode | What to expect |
| :--- | :--- |
| **Missions** | Eight increasingly demanding routes. Collect every required key to unlock the next mission. |
| **Endless** | A continuously generated course built for chasing personal bests. |
| **Daily challenge** | A new seeded course each day, with a bonus for completing its objective. |
| **Practice** | Hands-on lessons for steering, phase switching, energy, hazards, blasts, and shields. |
| **Boss practice** | Learn to dodge attacks, match a guardian's color, and land a blast at the right moment. |

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/screenshots/missions.webp" alt="Mission selection screen showing progression and locked missions" width="100%">
      <br><strong>Mission progression</strong>
      <br><sub>Finish a route with all its keys to unlock the next challenge.</sub>
    </td>
    <td width="50%" valign="top">
      <img src="docs/screenshots/garage.webp" alt="Garage showing five hovercraft skins and coin prices" width="100%">
      <br><strong>The garage</strong>
      <br><sub>Earn coins, unlock ship appearances, and make the craft your own.</sub>
    </td>
  </tr>
</table>

## Choose your world

The game features six environments, each with a distinct visual identity. Additional worlds are unlocked with in-game coins earned through play, not real-money purchases.

<img src="docs/screenshots/world-shop.webp" alt="World shop showing neon city, icy mountains, desert, jungle, space and underwater themes" width="100%">

| World | Unlock |
| :--- | :--- |
| Neon Circuit | Included |
| Frost Peaks | 60 coins |
| Sundown Dunes | 100 coins |
| Emerald Ruins | 150 coins |
| Orbital Drift | 220 coins |
| Abyssal Glow | 320 coins |

Themes and vehicle skins are cosmetic, so the underlying game mechanics stay the same.

## Controls

<table>
  <tr>
    <th align="left">Action</th>
    <th align="left">Keyboard</th>
    <th align="left">Mobile</th>
  </tr>
  <tr><td>Steer</td><td><kbd>A</kbd> / <kbd>D</kbd> or arrow keys</td><td>Swipe left / right</td></tr>
  <tr><td>Change phase</td><td><kbd>Space</kbd></td><td>COLOR</td></tr>
  <tr><td>Power blast</td><td><kbd>Q</kbd></td><td>BLAST</td></tr>
  <tr><td>Shield</td><td><kbd>E</kbd></td><td>SHIELD</td></tr>
  <tr><td>Pause</td><td><kbd>Esc</kbd> or <kbd>P</kbd></td><td>Pause button</td></tr>
</table>

Mobile gameplay is designed for landscape orientation. Optional on-screen steering arrows can be enabled in settings. Start with **Learn to play** if you're new to the game.

## Under the hood

Rift Courier uses a lightweight, framework-free game loop. Pseudo-3D scenery, track geometry, gates and vehicle effects are projected and rendered through the Canvas 2D API. The game keeps its simulation separate from the menu and paused states, while responsive controls support keyboard and touch input.

| Technology | Role |
| :--- | :--- |
| HTML5 & CSS3 | Interface, responsive layouts and game HUD |
| JavaScript | Simulation, collision detection, progression and input |
| Canvas 2D | Procedural scenery, perspective projection and visual effects |
| Web Audio API | Generated game sound effects |
| LocalStorage | Scores, mission progress, coins, skins and settings |
| Node.js | Local development server and gameplay tests |
| Vercel | Static web hosting |

No backend, game engine, paid API or external artwork is required to play. Progress is saved on the current browser and device.

## Run locally

Clone the repository and enter the project folder:

```bash
git clone https://github.com/harshali-nikumbh/rift-courier.git
cd rift-courier
```

Open `dist/index.html` in a browser, or use the provided server with Node.js 22+:

```bash
npm start
```

The automated test suite covers mission completion, phase gates, boss encounters, daily rewards, mobile controls and progression:

```bash
npm test
```

<details>
<summary><strong>Project structure</strong></summary>

```text
rift-courier/
├── dist/
│   ├── index.html
│   ├── style.css
│   ├── game.js
│   └── icon.svg
├── docs/screenshots/
├── scripts/
├── tests/
├── store-assets/
├── capacitor.config.json
├── package.json
└── README.md
```

</details>

## Release notes

**v0.6.1** — Stabilized the menu when returning from a run, corrected header spacing and added regression tests for run transitions.

An Android build is planned; the current release is a browser game.

---

<div align="center">
  <strong>RIFT / COURIER</strong>
  <p>Developed by <a href="https://github.com/harshali-nikumbh">Harshali Sanjay Nikumbh</a></p>
  <p><a href="https://rift-courier-dist.vercel.app">Play the game</a> · <a href="https://github.com/harshali-nikumbh/rift-courier/issues">Report an issue</a></p>
</div>
