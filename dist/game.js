"use strict";
(() => {
  const $ = (s) => document.getElementById(s),
    C = $("world");
  let ctx = C.getContext("2d", { alpha: false });
  const CYAN = "#64f5e6",
    VIOLET = "#cb8aff",
    GOLD = "#ffde91",
    LANES = [-3.1, 0, 3.1];
  const SHIP_Z = 8.2,
    ROAD = 4.85,
    FAR = 156,
    SECTOR_LEN = 400;
  const contracts = [
    {
      name: "First flight",
      subtitle: "Learn the gates",
      length: 420,
      locks: [76, 182, 307],
      drones: [128, 264],
      speed: 21,
    },
    {
      name: "City chase",
      subtitle: "Watch for drones",
      length: 540,
      locks: [82, 192, 310, 432],
      drones: [145, 255, 378, 487],
      speed: 25,
    },
    {
      name: "Purple district",
      subtitle: "Dodge the color mines",
      length: 660,
      locks: [82, 194, 310, 430, 551],
      drones: [139, 249, 369, 493, 610],
      speed: 28,
    },
    {
      name: "Sky bridge",
      subtitle: "Cross the bridge · Boss fight",
      length: 755,
      locks: [73, 173, 279, 383, 499, 617, 704],
      drones: [126, 228, 329, 439, 558, 660],
      speed: 29,
    },
    {
      name: "Neon harbor",
      subtitle: "Save energy for the drones",
      length: 825,
      locks: [70, 167, 269, 373, 483, 588, 689, 781],
      drones: [116, 213, 322, 422, 542, 638, 735],
      speed: 30,
    },
    {
      name: "Storm road",
      subtitle: "Switch colors quickly",
      length: 890,
      locks: [65, 155, 247, 339, 432, 527, 622, 715, 813],
      drones: [107, 201, 287, 388, 480, 574, 668, 762, 858],
      speed: 31,
    },
    {
      name: "Night tunnel",
      subtitle: "More hazards at high speed",
      length: 960,
      locks: [64, 150, 236, 322, 408, 504, 595, 687, 779, 872],
      drones: [106, 191, 277, 363, 456, 550, 641, 734, 825, 922],
      speed: 32,
    },
    {
      name: "Final escape",
      subtitle: "Face the final boss",
      length: 1080,
      locks: [70, 155, 245, 335, 425, 515, 605, 695, 785, 875, 965, 1040],
      drones: [112, 200, 289, 379, 469, 559, 649, 739, 829, 919, 1005],
      speed: 33,
    },
  ];
  const skins = [
    {
      name: "Silver",
      cost: 0,
      colors: ["#3b5b76", "#536b91", "#9cb7d5", "#466780", "#6f87a9"],
    },
    {
      name: "Sunfire",
      cost: 25,
      colors: ["#a64d26", "#c86b34", "#ffcc83", "#b85a19", "#ec9551"],
    },
    {
      name: "Jade",
      cost: 65,
      colors: ["#20644b", "#358267", "#a4e1a4", "#26745b", "#61ba91"],
    },
    {
      name: "Starlight",
      cost: 110,
      colors: ["#624694", "#8666b7", "#e6bfff", "#7655ae", "#b094e5"],
    },
    {
      name: "Crimson",
      cost: 180,
      colors: ["#812e4b", "#ab405e", "#ffa9b8", "#922c51", "#db6f86"],
    },
  ];
  const themes = [
    {
      id: "classic",
      name: "Neon Circuit",
      description: "The original changing city, bridges and neon rifts.",
      cost: 0,
      accent: "#64f5e6",
    },
    {
      id: "frost",
      name: "Frost Peaks",
      description: "Frozen mountains, icy crystals and aurora skies.",
      cost: 60,
      accent: "#b1dcff",
      sky: ["#071c36", "#173c62", "#5c8aaa", "#17374d", "#081e32"],
      road: ["#19354b", "#31546c", "#203e59", "#5e9dbb", "#c7e0f0"],
    },
    {
      id: "desert",
      name: "Sundown Dunes",
      description: "Golden dunes and towering sandstone formations.",
      cost: 100,
      accent: "#ffce8a",
      sky: ["#272139", "#855450", "#e4a46e", "#774b42", "#31263b"],
      road: ["#392e39", "#655044", "#503747", "#a27a63", "#f1c6a3"],
    },
    {
      id: "jungle",
      name: "Emerald Ruins",
      description: "Ancient stone temples, giant trees and glowing leaves.",
      cost: 150,
      accent: "#a6e5a1",
      sky: ["#092e32", "#174c48", "#8ab99b", "#1b4945", "#0a282d"],
      road: ["#213a39", "#38584a", "#26433d", "#739482", "#c4dbc2"],
    },
    {
      id: "space",
      name: "Orbital Drift",
      description: "A ringed planet, asteroid fields and deep space.",
      cost: 220,
      accent: "#d6b6ff",
      sky: ["#07091e", "#1c1540", "#513d70", "#211d3c", "#080d25"],
      road: ["#20233e", "#454165", "#322d54", "#8674bd", "#c3b5de"],
    },
    {
      id: "ocean",
      name: "Abyssal Glow",
      description: "An underwater route past coral and bioluminescent life.",
      cost: 320,
      accent: "#8af1eb",
      sky: ["#092e4c", "#12546b", "#337f8b", "#124650", "#062635"],
      road: ["#193442", "#2b626b", "#234653", "#57909f", "#bbe2e0"],
    },
  ];
  let themeIndex = 0,
    ownedThemes = [0];
  function selectedTheme() {
    return themes[themeIndex] || themes[0];
  }
  function applyTheme() {
    $("game").setAttribute("data-theme", selectedTheme().id);
    $("themes").setAttribute(
      "aria-label",
      "Themes. Current: " + selectedTheme().name,
    );
  }
  function saveThemes() {
    try {
      localStorage.setItem("rift-courier-theme", String(themeIndex));
      localStorage.setItem(
        "rift-courier-owned-themes",
        JSON.stringify(ownedThemes),
      );
    } catch {}
  }
  function chooseTheme(i) {
    if (!Number.isInteger(i) || !themes[i]) return false;
    if (!ownedThemes.includes(i)) {
      if (coins < themes[i].cost) return false;
      coins -= themes[i].cost;
      ownedThemes.push(i);
    }
    themeIndex = i;
    saveThemes();
    saveProgress();
    applyTheme();
    displayContract();
    return true;
  }
  const lessons = [
    ["Move left", "Swipe left on the screen, or press A / Left on a keyboard."],
    ["Move right", "Swipe right to return to the middle, or press D / Right."],
    [
      "Turn purple",
      "Press Space, or tap COLOR, to change your ship from blue to purple.",
    ],
    [
      "Pass the purple gate",
      "Stay purple until you reach the gate. The matching color gives you a key.",
    ],
    ["Turn blue", "Press Space or COLOR once again. Your ship should be blue."],
    [
      "Pass the blue gate",
      "Stay blue to pass through the matching gate and earn another key.",
    ],
    [
      "Collect energy",
      "Move to the lane with the yellow crystal. It fills your blast energy.",
    ],
    [
      "Dodge the red block",
      "A red block is in your lane. Move left or right before you reach it.",
    ],
    [
      "Blast the drone",
      "Press Q or tap BLAST to destroy the red drone. Blasts use energy.",
    ],
    [
      "Turn on your shield",
      "Press E or tap SHIELD. It protects you for a short time.",
    ],
    [
      "Let the shield protect you",
      "Stay in this lane. Your shield will stop the red block from taking a life.",
    ],
  ];
  const rand = (n) => {
    let v = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return v - Math.floor(v);
  };
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  let W = 0,
    H = 0,
    DPR = 1,
    F = 0,
    CX = 0,
    HY = 0,
    camX = 0,
    dist = 0,
    viewDist = 0,
    viewTime = 0,
    last = performance.now();
  let state = "menu",
    lane = 1,
    playerX = 0,
    phase = 0,
    speed = 23,
    health = 3,
    score = 0,
    combo = 0,
    collected = 0,
    objects = [],
    nextSpawn = 0,
    shake = 0,
    hitUntil = 0,
    toastUntil = 0,
    sector = 0,
    particles = [];
  let best = 0,
    soundOn = true,
    audio = null,
    touchStart = null,
    padPrev = {},
    chosen = 0,
    unlocked = 0,
    cores = 0,
    energy = 65,
    empUntil = 0,
    shiftUntil = 0,
    neutralized = 0,
    completed = [];
  let mode = "mission",
    trained = false,
    lessonIndex = 0,
    lessonMoving = false,
    lessonLane = 2,
    coins = 0,
    skin = 0,
    ownedSkins = [0],
    endlessBest = 0,
    endlessScore = 0,
    endlessSeed = 0,
    endlessRow = 0,
    earned = 0;
  let shieldUntil = 0,
    magnetUntil = 0,
    boss = null,
    bossFlashUntil = 0,
    dailyDay = "",
    dailyGoal = 900,
    dailyKeys = 4,
    dailyRewardDay = "",
    dailyBestDay = "",
    dailyBestScore = 0;
  let showArrows = false,
    portraitAllowed = false,
    orientationBlocked = false,
    controlsReturn = "menu";
  const mobileDevice = () =>
    !!(
      window.matchMedia?.("(pointer: coarse)").matches ||
      ((navigator.maxTouchPoints || 0) > 0 && Math.min(W, H) < 700)
    );
  const blocked = () => orientationBlocked;
  function syncOrientation() {
    const shouldBlock =
      state === "running" && mobileDevice() && H > W && !portraitAllowed;
    orientationBlocked = shouldBlock;
    $("rotateNotice").classList.toggle("hidden", !shouldBlock);
    if (shouldBlock) touchStart = null;
  }
  function applyArrows() {
    $("arrowControls").classList.toggle("hidden", !showArrows);
    $("arrowToggle").setAttribute("aria-pressed", String(showArrows));
    $("arrowToggle").textContent = showArrows ? "Hide arrows" : "Show arrows";
    $("swipeHint").classList.toggle("hidden", showArrows);
  }
  function setArrows(value) {
    showArrows = !!value;
    try {
      localStorage.setItem("rift-courier-arrows", showArrows ? "on" : "off");
    } catch {}
    applyArrows();
  }
  function toggleArrows() {
    setArrows(!showArrows);
  }
  const procedural = () => mode === "daily" || mode === "endless";
  function todayKey() {
    let d = new Date();
    return (
      d.getFullYear() +
      "-" +
      String(d.getMonth() + 1).padStart(2, "0") +
      "-" +
      String(d.getDate()).padStart(2, "0")
    );
  }
  function dailyConfig(day = todayKey()) {
    let seed = Number(day.replaceAll("-", "")) || 20260101;
    return { day, seed, goal: 900 + (seed % 3) * 100, keys: 4 + (seed % 2) };
  }

  try {
    best = Number(localStorage.getItem("rift-courier-best") || 0) || 0;
    soundOn = localStorage.getItem("rift-courier-sound") !== "off";
    unlocked = clamp(
      Number(localStorage.getItem("rift-courier-unlocked") || 0),
      0,
      contracts.length - 1,
    );
    completed = JSON.parse(
      localStorage.getItem("rift-courier-completed") || "[]",
    );
    if (!Array.isArray(completed)) completed = [];
    trained = localStorage.getItem("rift-courier-trained") === "yes";
    coins = Math.max(
      0,
      Number(localStorage.getItem("rift-courier-coins") || 0) || 0,
    );
    skin = clamp(
      Number(localStorage.getItem("rift-courier-skin") || 0) || 0,
      0,
      skins.length - 1,
    );
    ownedSkins = JSON.parse(
      localStorage.getItem("rift-courier-skins") || "[0]",
    );
    if (!Array.isArray(ownedSkins)) ownedSkins = [0];
    if (!ownedSkins.includes(skin)) skin = 0;
    endlessBest =
      Number(localStorage.getItem("rift-courier-endless-best") || 0) || 0;
    endlessScore =
      Number(localStorage.getItem("rift-courier-endless-score") || 0) || 0;
    dailyRewardDay = localStorage.getItem("rift-daily-reward") || "";
    dailyBestDay = localStorage.getItem("rift-daily-best-day") || "";
    dailyBestScore =
      Number(localStorage.getItem("rift-daily-best-score") || 0) || 0;
  } catch {}
  function saveProgress() {
    try {
      localStorage.setItem("rift-courier-best", String(best));
      localStorage.setItem("rift-courier-unlocked", String(unlocked));
      localStorage.setItem("rift-courier-completed", JSON.stringify(completed));
      localStorage.setItem("rift-courier-trained", trained ? "yes" : "no");
      localStorage.setItem("rift-courier-coins", String(coins));
      localStorage.setItem("rift-courier-skin", String(skin));
      localStorage.setItem("rift-courier-skins", JSON.stringify(ownedSkins));
      localStorage.setItem("rift-courier-endless-best", String(endlessBest));
      localStorage.setItem("rift-courier-endless-score", String(endlessScore));
      localStorage.setItem("rift-daily-reward", dailyRewardDay);
      localStorage.setItem("rift-daily-best-day", dailyBestDay);
      localStorage.setItem("rift-daily-best-score", String(dailyBestScore));
    } catch {}
  }
  if (completed.length)
    unlocked = Math.max(
      unlocked,
      Math.min(
        contracts.length - 1,
        Math.max(...completed.filter(Number.isInteger), -1) + 1,
      ),
    );
  try {
    showArrows = localStorage.getItem("rift-courier-arrows") === "on";
  } catch {}
  applyArrows();
  try {
    let raw = JSON.parse(
      localStorage.getItem("rift-courier-owned-themes") || "[0]",
    );
    if (Array.isArray(raw))
      ownedThemes = [
        ...new Set([0, ...raw.filter((i) => Number.isInteger(i) && themes[i])]),
      ];
    let saved = Number(localStorage.getItem("rift-courier-theme") || 0);
    if (ownedThemes.includes(saved)) themeIndex = saved;
  } catch {}
  applyTheme();
  chosen = unlocked;
  function displayContract() {
    let c = contracts[chosen];
    $("start").innerHTML =
      '<span class="play-symbol">▶</span> ' +
      (trained ? "Play mission" : "Learn to play");
    $("contractMenu").innerHTML =
      "<span>Mission " +
      (chosen + 1) +
      " of " +
      contracts.length +
      " · " +
      c.name +
      "</span><span>" +
      completed.length +
      " completed</span>";
    $("coinMenu").textContent = coins;
    $("bestMenu").textContent = best.toLocaleString();
  }
  displayContract();
  function resize() {
    W = C.clientWidth;
    H = C.clientHeight;
    DPR = Math.min(devicePixelRatio || 1, 1.8);
    C.width = Math.max(1, Math.round(W * DPR));
    C.height = Math.max(1, Math.round(H * DPR));
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    F = Math.min(H * 0.93, W * 1.14);
    HY = H * 0.405;
    syncOrientation();
  }
  window.addEventListener("resize", resize);
  window.addEventListener("orientationchange", resize);
  resize();
  function rgba(hex, a) {
    const n = parseInt(hex.slice(1), 16);
    return (
      "rgba(" +
      ((n >> 16) & 255) +
      "," +
      ((n >> 8) & 255) +
      "," +
      (n & 255) +
      "," +
      clamp(a, 0, 1) +
      ")"
    );
  }
  function phaseColor(p = phase) {
    return p ? VIOLET : CYAN;
  }
  function P(x, y, z) {
    z = Math.max(z, 0.7);
    let s = F / z;
    return [CX + (x - camX) * s, HY + (3.7 - y) * s, s];
  }
  function polyVertex(v, fill, stroke = null, width = 1) {
    ctx.beginPath();
    v.forEach((p, i) => (i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }
  function poly3(v, fill, stroke = null, width = 1) {
    polyVertex(
      v.map((p) => P(...p)),
      fill,
      stroke,
      width,
    );
  }
  function line3(points, color, width = 1, glow = 0) {
    ctx.beginPath();
    points.forEach((p, i) => {
      let q = P(...p);
      i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    if (glow) {
      ctx.shadowColor = color;
      ctx.shadowBlur = glow;
    }
    ctx.stroke();
    ctx.shadowBlur = 0;
  }
  function glow(x, y, r, color, alpha = 0.35) {
    if (r <= 0) return;
    let g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, rgba(color, alpha));
    g.addColorStop(1, rgba(color, 0));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function circle(x, y, r, fill) {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  function rect(x, y, w, h, color) {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, w, h);
  }
  function box(x, y, z, w, h, d, top, side, front, outline = null) {
    let a = x - w / 2,
      b = x + w / 2,
      c = z - d / 2,
      e = z + d / 2,
      t = y + h;
    if (c < 0.8) return;
    poly3(
      [
        [a, y, e],
        [b, y, e],
        [b, t, e],
        [a, t, e],
      ],
      side,
    );
    if (x > camX)
      poly3(
        [
          [a, y, c],
          [a, y, e],
          [a, t, e],
          [a, t, c],
        ],
        side,
        outline,
      );
    else
      poly3(
        [
          [b, y, c],
          [b, y, e],
          [b, t, e],
          [b, t, c],
        ],
        side,
        outline,
      );
    poly3(
      [
        [a, t, c],
        [b, t, c],
        [b, t, e],
        [a, t, e],
      ],
      top,
      outline,
    );
    poly3(
      [
        [a, y, c],
        [b, y, c],
        [b, t, c],
        [a, t, c],
      ],
      front,
      outline,
    );
  }
  function envIndex() {
    return mode === "arena"
      ? 3
      : procedural()
        ? Math.floor(dist / 500) % 8
        : chosen;
  }
  // Each extra theme has a unique procedural sky, terrain and roadside structures.
  // Gameplay objects and their blue/purple/yellow/red colors are drawn afterward.
  function drawThemeSky(t) {
    const th = selectedTheme(),
      g = ctx.createLinearGradient(0, 0, 0, H);
    [0, 0.31, 0.49, 0.75, 1].forEach((v, i) => g.addColorStop(v, th.sky[i]));
    rect(0, 0, W, H, g);
    const x = CX + W * 0.13,
      y = HY - H * 0.18,
      r = Math.min(W, H) * 0.135;
    function ridges(colors, mountain = true) {
      colors.forEach((col, j) => {
        let base = HY + H * (0.035 + j * 0.048);
        ctx.beginPath();
        ctx.moveTo(0, H);
        ctx.lineTo(0, base);
        for (let i = 0; i <= 24; i++) {
          let a = (i / 24) * W,
            peak = mountain
              ? rand(i + j * 37 + 54) * H * (0.1 + j * 0.02)
              : Math.sin(i * 0.57 + j * 2) * H * 0.045 +
                rand(i + j * 63) * H * 0.024;
          ctx.lineTo(a, base - peak);
        }
        ctx.lineTo(W, H);
        ctx.closePath();
        ctx.fillStyle = col;
        ctx.fill();
      });
    }
    if (th.id === "frost") {
      glow(x, y, r * 2, "#b3def5", 0.4);
      circle(x, y, r * 0.7, "#e0f6ff");
      circle(x + r * 0.18, y - r * 0.1, r * 0.66, "#234564");
      for (let j = 0; j < 3; j++) {
        ctx.beginPath();
        ctx.moveTo(-W * 0.1, H * (0.05 + j * 0.04));
        ctx.bezierCurveTo(
          W * 0.31,
          H * (0.25 + j * 0.025),
          W * 0.52,
          -H * 0.1 + j * H * 0.08,
          W * 1.08,
          H * (0.12 + j * 0.03),
        );
        ctx.lineTo(W * 1.08, H * (0.16 + j * 0.04));
        ctx.bezierCurveTo(
          W * 0.52,
          H * 0.02 + j * H * 0.08,
          W * 0.32,
          H * 0.31,
          W * -0.1,
          H * (0.12 + j * 0.04),
        );
        ctx.closePath();
        let a = ctx.createLinearGradient(0, 0, W, H * 0.3);
        a.addColorStop(0, "#83f5d000");
        a.addColorStop(0.44, j === 1 ? "#9a8dff58" : "#70f5bd4a");
        a.addColorStop(1, "#4bb9eb12");
        ctx.fillStyle = a;
        ctx.fill();
      }
      ridges(["#6289a8", "#416883", "#294d67"]);
      for (let i = 0; i < 50; i++)
        circle(
          rand(i + 56) * W,
          rand(i + 149) * HY,
          0.7 + rand(i) * 0.8,
          "#dff4ffb0",
        );
    } else if (th.id === "desert") {
      glow(x, y, r * 3, "#ffb866", 0.3);
      circle(x, y, r, "#ffce8d");
      circle(x, y, r * 0.8, "#ffe6b3");
      ridges(["#a87561", "#875245", "#623e3d", "#453134"], false);
      for (let i = 0; i < 6; i++) {
        let a = (i * 0.21 + 0.03) * W,
          b = HY - H * (0.035 + rand(i + 4) * 0.09),
          ww = W * (0.075 + rand(i + 123) * 0.1);
        polyVertex(
          [
            [a - ww, b + H * 0.12],
            [a - ww * 0.65, b],
            [a + ww * 0.5, b - H * 0.016],
            [a + ww * 0.85, b + H * 0.12],
          ],
          i % 2 ? "#734e49" : "#875c50",
        );
      }
    } else if (th.id === "jungle") {
      glow(x, y, r * 4, "#d9f1a9", 0.34);
      circle(x, y, r * 0.7, "#e8f2b4");
      ridges(["#407969", "#245c50", "#1c4640"], false);
      for (let j = 0; j < 7; j++) {
        let baseX = (j * 0.18 - 0.08) * W;
        polyVertex(
          [
            [baseX + W * 0.06, 0],
            [baseX + W * 0.115, 0],
            [baseX - W * 0.11, H],
            [baseX - W * 0.27, H],
          ],
          "rgba(218,245,166,.035)",
        );
      }
      for (let i = 0; i < 27; i++) {
        let a = (i * W) / 26,
          h = H * (0.04 + rand(i + 31) * 0.1);
        rect(a, HY - h, Math.max(2, W * 0.004), h, "#143f38");
        circle(
          a,
          HY - h,
          Math.max(5, W * (0.011 + rand(i + 1) * 0.018)),
          "#245647",
        );
      }
    } else if (th.id === "space") {
      for (let i = 0; i < 175; i++) {
        let a = rand(i + 521) * W,
          b = rand(i + 11) * H;
        circle(
          a,
          b,
          rand(i + 76) > 0.96 ? 1.7 : 0.65,
          rgba("#d5dfff", 0.22 + rand(i + 14) * 0.68),
        );
      }
      let px = CX + W * 0.13,
        py = HY - H * 0.11,
        pr = Math.min(W, H) * 0.2;
      glow(px, py, pr * 2.7, "#9272e6", 0.32);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.8, pr * 0.41, 0, Math.PI, Math.PI * 2);
      ctx.lineWidth = Math.max(4, pr * 0.16);
      ctx.strokeStyle = "#b18cc5a5";
      ctx.stroke();
      ctx.restore();
      let pg = ctx.createRadialGradient(
        px - pr * 0.34,
        py - pr * 0.38,
        1,
        px,
        py,
        pr,
      );
      pg.addColorStop(0, "#edd3e8");
      pg.addColorStop(0.56, "#9d7aba");
      pg.addColorStop(1, "#393661");
      circle(px, py, pr, pg);
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(-0.28);
      ctx.beginPath();
      ctx.ellipse(0, 0, pr * 1.8, pr * 0.41, 0, 0, Math.PI);
      ctx.lineWidth = Math.max(4, pr * 0.16);
      ctx.strokeStyle = "#cfb3e0cc";
      ctx.stroke();
      ctx.restore();
      glow(W * 0.12, H * 0.16, Math.min(W, H) * 0.24, "#615bd0", 0.18);
    } else if (th.id === "ocean") {
      for (let j = 0; j < 11; j++) {
        let xx = (j * W) / 10;
        polyVertex(
          [
            [xx - 24, 0],
            [xx + 24, 0],
            [xx + W * 0.1, H],
            [xx - W * 0.17, H],
          ],
          "rgba(157,239,242,.055)",
        );
      }
      ridges(["#246b76", "#1c5765", "#174653"], false);
      for (let i = 0; i < 22; i++) {
        let a = rand(i + 59) * W,
          b = rand(i + 97) * HY,
          rr = 2 + rand(i + 249) * 7;
        ctx.strokeStyle = "#b5f5ff3d";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(a, b, rr, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }
  function peak(x, y, z, w, h, d, base, light, cap = null) {
    if (z - d / 2 < 1.7) return;
    const a = [x - w / 2, y, z - d / 2],
      b = [x + w / 2, y, z - d / 2],
      c = [x + w / 2, y, z + d / 2],
      d0 = [x - w / 2, y, z + d / 2],
      top = [x + w * 0.13, y + h, z + d * 0.12];
    poly3([a, b, top], base);
    poly3([b, c, top], light);
    poly3([c, d0, top], base);
    poly3([d0, a, top], light);
    if (cap) {
      let q = (v) => v.map((n, i) => top[i] + (n - top[i]) * 0.33);
      poly3([q(a), q(b), top], cap);
      poly3([q(b), q(c), top], "#b2d0e0");
      poly3([q(d0), q(a), top], cap);
    }
  }
  function drawThemeEnvironment() {
    const th = selectedTheme(),
      spacing = 18,
      off = viewDist % spacing,
      base = Math.floor(viewDist / spacing),
      ground = {
        frost: "#28495d",
        desert: "#5c4039",
        jungle: "#1a4035",
        ocean: "#154654",
      }[th.id];
    if (ground) {
      for (let side of [-1, 1])
        poly3(
          [
            [side * (ROAD + 0.48), -0.65, 2.4],
            [side * 68, -0.65, 2.4],
            [side * 68, -0.65, FAR],
            [side * (ROAD + 0.48), -0.65, FAR],
          ],
          ground,
        );
    }
    for (let k = 9; k >= 0; k--) {
      let z = k * spacing + 8 - off;
      if (z < 4 || z > FAR + 4) continue;
      let n = base + k;
      for (let side of [-1, 1]) {
        let x = side * (8.2 + rand(n * 3 + side * 11 + 2) * 5),
          v = rand(n * 21 + side + 34),
          sx = side * (6.4 + rand(n + 101) * 1.5);
        if (th.id === "frost") {
          peak(
            x,
            -0.8,
            z,
            5 + v * 7,
            6.5 + v * 9,
            7,
            "#466c87",
            "#739bb6",
            "#e0f4ff",
          );
          if (z > 4) {
            let a = 2.5 + v * 2.4;
            box(
              sx,
              -0.7,
              z,
              0.25,
              a * 0.85,
              0.28,
              "#9ac1dc",
              "#376175",
              "#416c87",
            );
            for (let j = 0; j < 3; j++)
              peak(
                sx,
                j * a * 0.2,
                z,
                1.9 - j * 0.45,
                a * 0.73,
                1.8 - j * 0.3,
                "#285463",
                "#467b82",
                "#e3f6ff",
              );
          }
        } else if (th.id === "desert") {
          let h = 2.8 + v * 5.6;
          for (let j = 0; j < 3; j++)
            box(
              x,
              -0.65 + j * h * 0.33,
              z,
              (5.6 - j * 1.2) * (1 + v * 0.3),
              h * 0.36,
              5.4 - j * 1.1,
              ["#b88c6d", "#d4a07a", "#e4b987"][j],
              ["#805244", "#a16e54", "#b68567"][j],
              ["#9b674f", "#b88566", "#cd9c79"][j],
            );
          if (n % 3 === 0)
            box(
              sx,
              -0.6,
              z,
              0.7,
              2.2 + v * 0.8,
              0.8,
              "#e4c09a",
              "#8f6650",
              "#b18160",
            );
        } else if (th.id === "jungle") {
          let h = 4 + v * 5.1,
            trunk = 0.6 + v * 0.35;
          box(x, -0.65, z, trunk, h, trunk, "#766c52", "#3b4a35", "#514b36");
          for (let j = 0; j < 5; j++) {
            let ang = j * 1.26,
              xx = x + Math.cos(ang) * 1.85,
              zz = z + Math.sin(ang) * 1.65;
            peak(
              xx,
              h - 1.6,
              zz,
              3 + v * 1.5,
              1.9 + v,
              3.2,
              "#2d7651",
              "#6aa86b",
            );
          }
          if (n % 3 === 0) {
            for (let j = 0; j < 3; j++)
              box(
                sx,
                -0.65 + j * 0.76,
                z,
                2.2 - j * 0.55,
                0.77,
                2.1 - j * 0.48,
                "#87977a",
                "#496859",
                "#637861",
                "#8dcf913d",
              );
            line3(
              [
                [sx, 1.8, z],
                [sx, 2.5, z],
              ],
              "#b5daa5",
              1.4,
              5,
            );
          }
        } else if (th.id === "space") {
          let y = -1.6 + v * 6,
            w = 2.6 + v * 3;
          peak(x, y, z, w, 2.3 + v, 3, "#665c87", "#8c80ad");
          peak(x, y - 0.7, z, w * 0.95, 1.5, 2.5, "#514967", "#716285");
          if (n % 3 === 0) {
            box(sx, 2.8, z, 1.1, 0.85, 1.1, "#a4a8c4", "#535f8a", "#7c779d");
            for (let j of [-1, 1]) {
              box(
                sx + j * 1.48,
                2.95,
                z,
                1.6,
                0.12,
                1.2,
                "#6a9bd3",
                "#345786",
                "#496d9e",
                "#a1bded55",
              );
              line3(
                [
                  [sx + j * 0.7, 3.1, z],
                  [sx + j * 2.2, 3.1, z],
                ],
                "#c4bbf4",
                1.2,
                5,
              );
            }
          }
        } else if (th.id === "ocean") {
          box(x, -0.7, z, 3.8, 0.55, 3, "#397b79", "#2c656a", "#24505b");
          let c = ["#7ba6a1", "#c889a5", "#b4aa8b"][Math.abs(n + side) % 3],
            h = 1.25 + v * 2.7;
          for (let j = -2; j <= 2; j++) {
            let xx = x + j * 0.42,
              y = h * (0.74 + rand(n + j * 13) * 0.42);
            line3(
              [
                [xx, -0.2, z],
                [xx, y * 0.5, z],
                [xx + j * 0.27, y, z],
              ],
              c,
              Math.max(1, 28 / z),
              6,
            );
            let q = P(xx + j * 0.27, y, z);
            circle(q[0], q[1], Math.max(1, q[2] * 0.11), c);
          }
          if (n % 2 === 0) {
            let q = P(sx, 1.4 + v, z);
            glow(q[0], q[1], q[2] * 1.9, "#70ebcd", 0.32);
            circle(q[0], q[1], Math.max(1.5, q[2] * 0.21), "#b2e7c7");
          }
        }
      }
    }
  }
  function themeWeather() {
    let id = selectedTheme().id;
    if (id === "space") return;
    let amt = id === "desert" ? 18 : 34,
      colour =
        id === "frost"
          ? "#e8f9ff"
          : id === "desert"
            ? "#ffca9d"
            : id === "jungle"
              ? "#c7eaa1"
              : "#b4ebf4";
    for (let i = 0; i < amt; i++) {
      let x = (rand(i + 77) * W + viewTime * (id === "desert" ? 65 : 9)) % W,
        y =
          (rand(i + 234) * H +
            viewTime * (id === "ocean" ? -28 : id === "frost" ? 25 : 12)) %
          H;
      if (y < 0) y += H;
      if (Math.abs(x - CX) < W * 0.17 && y > HY) continue;
      let r = 0.8 + rand(i + 600) * 1.8;
      if (id === "ocean") {
        ctx.beginPath();
        ctx.arc(x, y, r + 1, 0, Math.PI * 2);
        ctx.strokeStyle = rgba(colour, 0.28);
        ctx.lineWidth = 1;
        ctx.stroke();
      } else circle(x, y, r, rgba(colour, 0.22 + rand(i + 51) * 0.35));
    }
  }
  function drawSky(t) {
    if (themeIndex !== 0) {
      drawThemeSky(t);
      return;
    }
    let g = ctx.createLinearGradient(0, 0, 0, H);
    const theme = [
      ["#070d23", "#251940", "#563a60", "#132b42", "#071323"],
      ["#061b26", "#123e49", "#476576", "#183d4b", "#071323"],
      ["#1c091f", "#3b173d", "#733651", "#2e1b45", "#100c20"],
      ["#091d35", "#23405f", "#b58391", "#2d485f", "#101f38"],
      ["#031c2a", "#0e455b", "#438da0", "#183a46", "#031628"],
      ["#090e20", "#252e49", "#4a5674", "#222c43", "#080e20"],
      ["#04090f", "#0c1a29", "#223544", "#121e30", "#03070e"],
      ["#130720", "#39124c", "#a43d6b", "#39224d", "#08091e"],
    ][envIndex()];
    [0, 0.34, 0.54, 0.72, 1].forEach((v, i) => g.addColorStop(v, theme[i]));
    rect(0, 0, W, H, g);
    const e = envIndex(),
      sunX = CX + W * 0.1,
      sunY = HY - H * 0.13,
      r = Math.min(W, H) * (e === 5 ? 0.09 : 0.165);
    glow(sunX, sunY, r * 2.6, "#b38dff", 0.34);
    glow(sunX, sunY, r * 1.8, "#f490cc", 0.18);
    ctx.save();
    ctx.beginPath();
    ctx.arc(sunX, sunY, r, 0, Math.PI * 2);
    ctx.clip();
    let sg = ctx.createLinearGradient(0, sunY - r, 0, sunY + r);
    sg.addColorStop(0, "#f9d3b3");
    sg.addColorStop(0.57, "#f2a5cd");
    sg.addColorStop(1, "#945fac");
    rect(sunX - r, sunY - r, r * 2, r * 2, sg);
    for (let i = 1; i < 10; i++) {
      let y = sunY - r + i * r * 0.25;
      rect(sunX - r, y, r * 2, Math.max(1.5, i * 0.7), "#251b42");
    }
    ctx.restore();
    for (let i = 0; i < 100; i++) {
      let x = rand(i + 4) * W,
        y = rand(i + 104) * HY * 0.86;
      let a = 0.15 + rand(i + 504) * 0.6;
      circle(
        x,
        y,
        rand(i + 224) > 0.94 ? 1.5 : 0.75,
        "rgba(207,224,255," + a + ")",
      );
    }
    // Faint rift arcs and far serrated mountains.
    ctx.strokeStyle = "#d5a4ed22";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(sunX, sunY, r * 1.45, r * 0.63, -0.34, 0, Math.PI * 2);
    ctx.stroke();
    for (let layer = 0; layer < 3; layer++) {
      let y = HY + H * (0.025 + layer * 0.026);
      ctx.beginPath();
      ctx.moveTo(0, H);
      ctx.lineTo(0, y);
      for (let i = 0; i <= 29; i++) {
        let x = (i / 29) * W,
          peak = rand(i + layer * 47 + 9) * H * (0.1 + layer * 0.025);
        ctx.lineTo(x, y - peak);
      }
      ctx.lineTo(W, H);
      ctx.closePath();
      ctx.fillStyle = ["#302846", "#24263c", "#17253b"][layer];
      ctx.fill();
    }
    // Distant city silhouette.
    const bw = Math.max(11, W / 65);
    for (let i = 0; i < Math.ceil(W / bw) + 1; i++) {
      let h = 18 + rand(i + 304) * H * 0.1,
        x = i * bw,
        bottom = HY + H * 0.025;
      rect(x, bottom - h, bw * 0.79, h, "#142238");
      if (i % 4 === 0) {
        rect(x + bw * 0.33, bottom - h - 12, 1, 12, "#697a98");
        circle(x + bw * 0.33, bottom - h - 12, 1.2, "#e3aedf");
      }
      for (let n = 0; n < 3; n++)
        if (rand(i * 10 + n) > 0.58)
          rect(x + 3, bottom - h + 7 + n * 7, 2, 3, "#6d96c35e");
    }
  }
  function drawRoad(t) {
    const near = 2.0,
      paint = selectedTheme().road || [
        "#112034",
        "#1b4053",
        "#23374c",
        "#4a779d",
        "#95b3d3",
      ];
    poly3(
      [
        [-ROAD, 0, near],
        [ROAD, 0, near],
        [ROAD, 0, FAR],
        [-ROAD, 0, FAR],
      ],
      paint[0],
    );
    poly3(
      [
        [-ROAD - 0.4, -0.17, near],
        [-ROAD, 0, near],
        [-ROAD, 0, FAR],
        [-ROAD - 0.4, -0.17, FAR],
      ],
      paint[1],
    );
    poly3(
      [
        [ROAD, 0, near],
        [ROAD + 0.4, -0.17, near],
        [ROAD + 0.4, -0.17, FAR],
        [ROAD, 0, FAR],
      ],
      paint[2],
    );
    let lines = [];
    const gap = 9,
      offset = viewDist % gap;
    for (let k = 0; k < 22; k++) {
      let z = k * gap - offset;
      if (z > near && z < FAR) lines.push(z);
    }
    for (let i = lines.length - 1; i >= 0; i--) {
      let z = lines[i];
      line3(
        [
          [-ROAD, 0.005, z],
          [ROAD, 0.005, z],
        ],
        rgba(paint[3], 0.2 + 12 / z),
        Math.max(0.5, 22 / z),
      );
      if (z + 3 < FAR) {
        for (let x of [-1.55, 1.55])
          poly3(
            [
              [x - 0.035, 0.012, z],
              [x + 0.035, 0.012, z],
              [x + 0.035, 0.012, z + 3.5],
              [x - 0.035, 0.012, z + 3.5],
            ],
            rgba(paint[4], 0.28 + 8 / z),
          );
      }
      // Road deck panels and luminous segments.
      for (let s of [-1, 1]) {
        const x = s * (ROAD - 0.25);
        poly3(
          [
            [x - 0.11, 0.02, z],
            [x + 0.11, 0.02, z],
            [x + 0.11, 0.02, z + 3],
            [x - 0.11, 0.02, z + 3],
          ],
          rgba(s < 0 ? CYAN : VIOLET, 0.6),
        );
      }
    }
    for (let s of [-1, 1]) {
      line3(
        [
          [s * ROAD, 0.08, near],
          [s * ROAD, 0.08, FAR],
        ],
        s === -1 ? CYAN : VIOLET,
        1.7,
        10,
      );
      line3(
        [
          [s * (ROAD + 0.42), 0.46, near],
          [s * (ROAD + 0.42), 0.46, FAR],
        ],
        rgba(s === -1 ? CYAN : VIOLET, 0.54),
        1.2,
        5,
      );
    }
    // Thin side rail posts.
    for (let i = lines.length - 1; i >= 0; i--) {
      let z = lines[i];
      for (let s of [-1, 1]) {
        let x = s * (ROAD + 0.42);
        line3(
          [
            [x, 0, z],
            [x, 0.46, z],
          ],
          "#415d73",
          Math.max(1, 18 / z),
        );
        circle(
          ...P(x, 0.46, z).slice(0, 2),
          Math.max(0.8, 12 / z),
          rgba(s < 0 ? CYAN : VIOLET, 0.8),
        );
      }
    }
    // Long luminous streaks out in the void.
    for (let j = 0; j < 23; j++) {
      let side = j % 2 ? 1 : -1,
        x = side * (6 + rand(j + 83) * 13),
        z = 3 + ((j * 17 + FAR - ((viewDist * 0.71) % FAR)) % FAR);
      line3(
        [
          [x, -1.1, z],
          [x, -1.1, z + 5 + rand(j) * 12],
        ],
        rgba(j % 2 ? VIOLET : CYAN, 0.22),
        1,
        3,
      );
    }
  }
  function drawCity() {
    const spacing = 13,
      base = Math.floor(viewDist / spacing),
      off = viewDist % spacing;
    for (let k = 13; k >= 0; k--) {
      const z = k * spacing + 5 - off;
      if (z < 2.6 || z > FAR + 15) continue;
      const idx = base + k;
      for (let s of [-1, 1]) {
        let z2 = z + rand(idx * 3 + s) * 3,
          n = idx * 2 + (s > 0 ? 1 : 0),
          x = s * (8 + rand(n + 54) * 3.9),
          w = 2.5 + rand(n + 111) * 3.8,
          h = 2.4 + rand(n + 312) * 13,
          d = 3 + rand(n + 904) * 4;
        let baseY = -2.6;
        if (z2 - d / 2 < 1.8) continue;
        let fade = 1 - z2 / (FAR + 30),
          rim = rgba(s < 0 ? "#4acfd9" : "#a878e7", 0.16 + fade * 0.22);
        box(x, baseY, z2, w, h, d, "#2e405d", "#162740", "#101c35", rim);
        // Slender neon accents on front face of each tower.
        const frontZ = z2 - d / 2 - 0.02;
        for (let win = 0; win < 5; win++) {
          let yy = baseY + 0.85 + ((h - 0.9) * win) / 5;
          for (let col = 0; col < 3; col++)
            if (rand(n * 37 + win * 4 + col) > 0.3) {
              let wx = x + w * ((col + 1) / 4 - 0.5),
                cw = w * 0.085;
              poly3(
                [
                  [wx - cw, yy, frontZ],
                  [wx + cw, yy, frontZ],
                  [wx + cw, yy + 0.16, frontZ],
                  [wx - cw, yy + 0.16, frontZ],
                ],
                rgba(
                  win % 2 === 0 ? "#769bd5" : s < 0 ? CYAN : VIOLET,
                  0.17 + fade * 0.38,
                ),
              );
            }
        }
        if (n % 3 === 0) {
          let y = baseY + h;
          line3(
            [
              [x, y, z2],
              [x, y + 1.2, z2],
            ],
            "#6c99a6",
            Math.max(0.6, 10 / z2),
          );
          const a = P(x, y + 1.2, z2);
          glow(a[0], a[1], Math.max(2, 65 / z2), s < 0 ? CYAN : VIOLET, 0.6);
          circle(a[0], a[1], Math.max(1, 12 / z2), s < 0 ? CYAN : VIOLET);
        }
      }
      if (idx % 4 === 2 && z > 6) {
        for (let s of [-1, 1])
          box(
            s * 5.4,
            -0.5,
            z,
            0.6,
            5.5,
            0.8,
            "#435b6b",
            "#172740",
            "#263650",
            rgba(s < 0 ? CYAN : VIOLET, 0.6),
          );
        line3(
          [
            [-5.4, 5, z],
            [5.4, 5, z],
          ],
          "#527b8e",
          Math.max(1, 32 / z),
        );
        line3(
          [
            [-4.9, 4.75, z],
            [4.9, 4.75, z],
          ],
          rgba(CYAN, 0.55),
          Math.max(1, 10 / z),
          7,
        );
      }
    }
  }
  function drawBridge() {
    const spacing = 22,
      off = viewDist % spacing,
      base = Math.floor(viewDist / spacing);
    for (let k = 8; k >= 0; k--) {
      let z = k * spacing + 7 - off;
      if (z < 3 || z > FAR) continue;
      for (const side of [-1, 1]) {
        let x = side * 6.9;
        box(
          x,
          -6,
          z,
          0.6,
          12.4,
          1.1,
          "#526e8b",
          "#203650",
          "#355575",
          "#7fd9ec70",
        );
        line3(
          [
            [x, 6.1, z],
            [side * ROAD, 0.12, Math.max(2, z - spacing * 0.44)],
          ],
          "#78c9dd80",
          1.3,
        );
        line3(
          [
            [x, 6.1, z],
            [side * ROAD, 0.12, z + spacing * 0.44],
          ],
          "#78c9dd80",
          1.3,
        );
      }
      if ((base + k) % 2 === 0)
        line3(
          [
            [-6.9, 6.1, z],
            [6.9, 6.1, z],
          ],
          "#94d8eb88",
          2,
          5,
        );
    }
    for (let side of [-1, 1]) {
      line3(
        [
          [side * 6.9, 6, 2],
          [side * 6.9, 6, FAR],
        ],
        "#93def590",
        2,
        8,
      );
    }
  }
  function drawHarbor() {
    poly3(
      [
        [-46, -1.45, 2.3],
        [46, -1.45, 2.3],
        [46, -1.45, FAR],
        [-46, -1.45, FAR],
      ],
      "#082c3d",
    );
    for (let i = 0; i < 25; i++) {
      let z = 3 + ((((i * 17 - viewDist * 0.45) % FAR) + FAR) % FAR);
      for (let side of [-1, 1])
        line3(
          [
            [side * 5.5, -1.4, z],
            [side * (9 + rand(i) * 13), -1.4, z + 1],
          ],
          rgba("#63d3e4", 0.12 + rand(i + 34) * 0.22),
          1,
        );
    }
    let off = viewDist % 18,
      base = Math.floor(viewDist / 18);
    for (let k = 9; k >= 0; k--) {
      let z = k * 18 + 8 - off;
      if (z < 5 || z > FAR) continue;
      for (let side of [-1, 1]) {
        let x = side * (10 + rand(k + base) * 2);
        box(
          x,
          -1.3,
          z,
          5,
          1.2,
          7,
          "#2e596a",
          "#1b344c",
          "#265063",
          "#68c7dd40",
        );
        box(
          x,
          -0.05,
          z,
          4,
          1.7,
          5.5,
          side < 0 ? "#c1714d" : "#476caa",
          "#233849",
          side < 0 ? "#82523f" : "#34496f",
          "#6ca5b755",
        );
        if ((k + base) % 3 === 0) {
          box(
            side * 12,
            -1,
            z,
            0.6,
            8,
            0.7,
            "#809ca9",
            "#294456",
            "#396477",
            "#70d3df80",
          );
          line3(
            [
              [side * 12, 7, z],
              [side * 6.7, 7, z],
            ],
            "#65d2dc",
            2,
            6,
          );
          line3(
            [
              [side * 6.7, 7, z],
              [side * 6.7, 2.7, z],
            ],
            "#90adbf88",
            1.2,
          );
        }
      }
    }
  }
  function drawTunnel() {
    const off = viewDist % 11;
    poly3(
      [
        [-12, -1, 2.3],
        [-5.4, -1, 2.3],
        [-5.4, -1, FAR],
        [-12, -1, FAR],
      ],
      "#0d202f",
    );
    poly3(
      [
        [5.4, -1, 2.3],
        [12, -1, 2.3],
        [12, -1, FAR],
        [5.4, -1, FAR],
      ],
      "#0d202f",
    );
    for (let k = 15; k >= 0; k--) {
      let z = k * 11 + 5 - off;
      if (z < 2.6 || z > FAR + 20) continue;
      const arch = [];
      for (let j = 0; j <= 12; j++) {
        let a = (j / 12) * Math.PI;
        arch.push([Math.cos(a) * 6.4, Math.sin(a) * 6.3, z]);
      }
      line3(arch, "#182838", Math.max(2, 170 / z));
      line3(
        arch,
        k % 2 ? rgba(CYAN, 0.68) : rgba(VIOLET, 0.67),
        Math.max(1, 28 / z),
        9,
      );
      if (k % 2 === 0)
        for (const side of [-1, 1])
          box(
            side * 6.5,
            -0.02,
            z,
            0.38,
            2.4,
            0.45,
            "#293d54",
            "#14283b",
            "#28465a",
            rgba(CYAN, 0.46),
          );
    }
  }
  function drawRift() {
    const off = viewDist % 15,
      base = Math.floor(viewDist / 15);
    for (let k = 11; k >= 0; k--) {
      let z = k * 15 + 6 - off;
      if (z < 3 || z > FAR) continue;
      for (let side of [-1, 1]) {
        const x = side * (8 + rand(base + k + 89) * 7),
          y = -1 + rand(base + k + 19) * 7,
          sz = 1.1 + rand(base + k + 9) * 2.4;
        diamond(
          x,
          y,
          z,
          sz,
          side < 0 ? "#745ea2" : "#c678ac",
          viewTime * 0.23 + k,
        );
        let p = P(x, y, z);
        glow(p[0], p[1], p[2] * 2, side < 0 ? VIOLET : CYAN, 0.17);
      }
    }
    for (let k = 0; k < 6; k++) {
      let x = (k % 2 ? 1 : -1) * (6 + rand(k + 9) * 13),
        z = 25 + ((k * 23 + FAR - (viewDist % FAR)) % FAR);
      line3(
        [
          [x, 6, z],
          [x - 1, 3, z],
          [x + 0.5, 1, z],
          [x - 2, -2, z],
        ],
        rgba("#dd9cff", 0.7),
        1.6,
        11,
      );
    }
  }
  function drawEnvironment() {
    if (themeIndex !== 0) {
      drawThemeEnvironment();
      return;
    }
    let e = envIndex();
    if (e === 3) drawBridge();
    else if (e === 4) drawHarbor();
    else if (e === 6) drawTunnel();
    else if (e === 7) drawRift();
    else drawCity();
  }
  function weather() {
    if (themeIndex !== 0) {
      themeWeather();
      return;
    }
    if (envIndex() !== 5) return;
    ctx.strokeStyle = "#bdcffa55";
    ctx.lineWidth = 1;
    for (let k = 0; k < 75; k++) {
      let x = (rand(k + 311) * W + viewTime * 170) % W,
        y = (rand(k + 511) * H + viewTime * 310) % H;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 10, y + 29);
      ctx.stroke();
    }
    if (Math.sin(viewTime * 0.74) > 0.997) {
      rect(0, 0, W, H, "#adcfff18");
    }
  }
  function diamond(x, y, z, size, color, spin) {
    const rot = spin,
      points = [];
    for (let i = 0; i < 4; i++) {
      let a = rot + (i * Math.PI) / 2;
      points.push([
        x + Math.cos(a) * size * 0.62,
        y,
        z + Math.sin(a) * size * 0.62,
      ]);
    }
    const top = [x, y + size, z],
      bt = [x, y - size, z],
      faces = [];
    for (let i = 0; i < 4; i++) {
      const j = (i + 1) % 4;
      faces.push([top, points[i], points[j]], [bt, points[j], points[i]]);
    }
    faces.sort(
      (a, b) =>
        b.reduce((s, p) => s + p[2], 0) - a.reduce((s, p) => s + p[2], 0),
    );
    const pos = P(x, y, z);
    glow(pos[0], pos[1], size * pos[2] * 2.9, color, 0.32);
    faces.forEach((f, i) =>
      poly3(
        f,
        rgba(i % 3 === 0 ? "#fff5d8" : color, 0.72 + i * 0.025),
        rgba("#fff8d9", 0.6),
        0.6,
      ),
    );
  }
  function drawGate(o, z) {
    const x = LANES[o.lane],
      col = phaseColor(o.phase),
      w = 1.35,
      h = 2.65;
    let a = P(x, 1.2, z);
    glow(a[0], a[1], a[2] * 2.8, col, 0.23);
    poly3(
      [
        [x - w, 0.06, z],
        [x + w, 0.06, z],
        [x + w, h, z],
        [x - w, h, z],
      ],
      rgba(col, 0.14),
    );
    for (let i = 0; i < 6; i++)
      line3(
        [
          [x - w, (i * h) / 6 + 0.1, z - 0.02],
          [x + w, (i * h) / 6 + 0.1, z - 0.02],
        ],
        rgba(col, 0.24),
        Math.max(0.75, 8 / z),
      );
    for (let s of [-1, 1]) {
      box(
        x + s * w,
        0.02,
        z,
        0.18,
        h,
        0.38,
        "#c7d8ed",
        "#27334d",
        "#34445b",
        rgba(col, 0.7),
      );
      line3(
        [
          [x + s * (w - 0.1), 0.15, z - 0.25],
          [x + s * (w - 0.1), h - 0.05, z - 0.25],
        ],
        col,
        Math.max(1, 20 / z),
        12,
      );
    }
    box(
      x,
      h,
      z,
      w * 2 + 0.18,
      0.16,
      0.38,
      "#a5bed3",
      "#28394d",
      "#445876",
      col,
    );
    line3(
      [
        [x - w, h - 0.08, z - 0.24],
        [x + w, h - 0.08, z - 0.24],
      ],
      col,
      Math.max(1, 20 / z),
      10,
    );
    let p = P(x, h + 0.42, z);
    ctx.textAlign = "center";
    ctx.font = "900 " + clamp((13 * F) / z / 32, 8, 21) + "px Arial";
    ctx.fillStyle = col;
    ctx.fillText(o.phase ? "PURPLE" : "BLUE", p[0], p[1]);
  }
  function drawWall(o, z) {
    const col = o.type === "extract" ? "#a2ffe0" : phaseColor(o.phase),
      w = ROAD - 0.16,
      h = 3.5;
    const a = P(0, 1.7, z);
    glow(a[0], a[1], a[2] * 5, col, 0.3);
    const fill = o.type === "extract" ? 0.1 : 0.27;
    poly3(
      [
        [-w, 0.04, z],
        [w, 0.04, z],
        [w, h, z],
        [-w, h, z],
      ],
      rgba(col, fill),
    );
    for (let i = 0; i < 12; i++) {
      const yy = (i / 12) * h;
      line3(
        [
          [-w, yy, z - 0.04],
          [w, yy, z - 0.04],
        ],
        rgba(col, 0.27 + 0.09 * Math.sin(viewTime * 4 + i)),
        Math.max(0.8, 12 / z),
      );
    }
    for (let x = -w; x <= w; x += 0.62)
      line3(
        [
          [x, 0, z - 0.045],
          [Math.min(w, x + 1.15), h, z - 0.045],
        ],
        rgba(col, 0.24),
        Math.max(0.7, 10 / z),
      );
    for (let x of [-w, w]) {
      box(
        x,
        0.02,
        z,
        0.34,
        h + 0.15,
        0.55,
        "#d8e6ef",
        "#354158",
        "#33495c",
        col,
      );
      line3(
        [
          [x, 0.12, z - 0.3],
          [x, h, z - 0.3],
        ],
        col,
        Math.max(1.5, 26 / z),
        11,
      );
    }
    box(
      0,
      h,
      z,
      w * 2 + 0.3,
      0.24,
      0.6,
      "#bed2df",
      "#38455d",
      "#62768c",
      rgba(col, 0.9),
    );
    line3(
      [
        [-w, h - 0.04, z - 0.32],
        [w, h - 0.04, z - 0.32],
      ],
      col,
      Math.max(1, 25 / z),
      14,
    );
    let p = P(0, h + 0.43, z);
    ctx.textAlign = "center";
    ctx.font = "900 " + clamp(p[2] * 0.69, 10, 32) + "px Arial";
    ctx.fillStyle = col;
    ctx.shadowColor = "#000";
    ctx.shadowBlur = 7;
    ctx.fillText(
      o.type === "extract"
        ? "FINISH LINE"
        : (o.phase ? "PURPLE" : "BLUE") + " GATE",
      p[0],
      p[1],
    );
    ctx.shadowBlur = 0;
    if (o.type === "wall") {
      const c = P(0, h * 0.62, z - 0.15);
      circle(c[0], c[1], Math.max(5, c[2] * 0.42), rgba("#0a1221", 0.78));
      diamond(0, h * 0.62, z - 0.25, 0.42, col, viewTime * 2);
    }
  }
  function objectX(o, z) {
    if (o.type === "drone" && !o.locked)
      return Math.sin(viewTime * 2 + o.seed) * 2.8;
    return LANES[o.lane];
  }
  function drawDrone(o, z) {
    const x = objectX(o, z),
      y = 1.18 + Math.sin(viewTime * 6 + o.seed) * 0.11,
      red = "#ff7292";
    let p = P(x, y, z);
    glow(p[0], p[1], p[2] * 2.4, red, o.locked ? 0.48 : 0.28);
    if (o.locked) {
      poly3(
        [
          [x - 0.67, 0.018, SHIP_Z - 1],
          [x + 0.67, 0.018, SHIP_Z - 1],
          [x + 0.67, 0.018, z],
          [x - 0.67, 0.018, z],
        ],
        rgba(red, 0.15),
      );
      line3(
        [
          [x, 0.035, SHIP_Z],
          [x, 0.035, z],
        ],
        rgba(red, 0.7),
        Math.max(1, p[2] * 0.035),
        6,
      );
    }
    box(x, y - 0.32, z, 1.25, 0.62, 0.7, "#9ba7c2", "#35394e", "#4e3851", red);
    for (let a of [-1, 1]) {
      box(
        x + a * 0.95,
        y - 0.11,
        z,
        0.5,
        0.25,
        0.48,
        "#6d819b",
        "#292f46",
        "#4c4157",
        red,
      );
      line3(
        [
          [x + a * 0.62, y, z],
          [x + a * 1.05, y, z],
        ],
        red,
        2,
        8,
      );
    }
    const eye = P(x, y, z - 0.38);
    glow(eye[0], eye[1], p[2] * 0.45, red, 0.8);
    circle(eye[0], eye[1], Math.max(2, p[2] * 0.13), red);
    let q = P(x, y + 0.77, z);
    ctx.textAlign = "center";
    ctx.font = "900 " + clamp(p[2] * 0.43, 9, 19) + "px Arial";
    ctx.fillStyle = red;
    ctx.fillText(o.locked ? "WATCH OUT!" : "DRONE", q[0], q[1]);
  }
  function drawObstacle(o, z) {
    if (o.type === "wall" || o.type === "extract") {
      drawWall(o, z);
      return;
    }
    if (o.type === "drone") {
      drawDrone(o, z);
      return;
    }
    const x = LANES[o.lane];
    if (o.type === "repair" || o.type === "magnet") {
      let col = o.type === "repair" ? "#9bffbc" : "#abefd9",
        q = P(x, 0.8, z);
      glow(q[0], q[1], q[2] * 1.95, col, 0.49);
      diamond(x, 0.8, z, 0.55, col, viewTime * 1.7);
      ctx.textAlign = "center";
      ctx.fillStyle = "#effff9";
      ctx.font = "900 " + clamp(q[2] * 0.55, 9, 27) + "px Arial";
      ctx.fillText(o.type === "repair" ? "+" : "U", q[0], q[1] + q[2] * 0.17);
      let l = P(x, 1.65, z);
      ctx.font = "800 " + clamp(q[2] * 0.38, 9, 19) + "px Arial";
      ctx.fillText(o.type === "repair" ? "LIFE" : "MAGNET", l[0], l[1]);
      return;
    }
    if (o.type === "crystal") {
      diamond(
        x,
        0.86 + Math.sin(viewTime * 4 + o.at) * 0.12,
        z,
        0.49,
        GOLD,
        viewTime * 2 + o.at,
      );
      return;
    }
    if (o.type === "mine") {
      let col = phaseColor(o.phase);
      let q = P(x, 0.85, z);
      glow(q[0], q[1], q[2] * 1.9, col, 0.45);
      diamond(x, 0.85, z, 0.76, col, viewTime * 3);
      line3(
        [
          [x - 1, 0.04, z],
          [x + 1, 0.04, z],
        ],
        col,
        Math.max(1, q[2] * 0.06),
        11,
      );
      return;
    }
    if (o.type === "gate") {
      drawGate(o, z);
      return;
    }
    const y = 0.02;
    box(x, y, z, 1.98, 1.25, 1.6, "#b76d91", "#461d3a", "#59233e", "#fc7c9d");
    box(
      x,
      y + 1.25,
      z,
      1.58,
      0.14,
      1.3,
      "#ff7a9b",
      "#763957",
      "#bd5279",
      "#fdb2c0",
    );
    for (let i = 0; i < 3; i++) {
      let xx = x - 0.52 + i * 0.52;
      poly3(
        [
          [xx - 0.16, 0.26, z - 0.82],
          [xx + 0.08, 0.26, z - 0.82],
          [xx + 0.29, 0.88, z - 0.82],
          [xx + 0.05, 0.88, z - 0.82],
        ],
        "#f97a98",
      );
    }
    let q = P(x, 0.95, z - 0.85);
    glow(q[0], q[1], q[2] * 0.7, "#ff658f", 0.28);
  }
  function drawShip(x, z, t, p, menu = false) {
    let y = 0.4 + Math.sin(t * 3.6) * 0.08;
    let q = P(x, 0, z),
      col = phaseColor(p),
      s = q[2];
    glow(q[0], q[1], s * 2.5, col, 0.28);
    ctx.save();
    ctx.translate(q[0], q[1] + s * 0.11);
    ctx.scale(1, 0.25);
    circle(0, 0, s * 1.4, rgba(col, 0.22));
    ctx.restore();
    // Three-dimensional wedge with faceted alloy shell, side fins and illuminated cockpit.
    const V = (a, b, c) => [x + a, y + b, z + c];
    const outline = rgba(col, 0.82),
      paint = skins[skin].colors;
    const nose = V(0, 0.26, 1.65),
      backL = V(-0.68, 0.12, -1.02),
      backR = V(0.68, 0.12, -1.02),
      ridgeL = V(-0.39, 0.64, -0.18),
      ridgeR = V(0.39, 0.64, -0.18),
      mid = V(0, 0.78, 0.2);
    poly3([nose, V(-1.35, 0.1, -0.65), backL, ridgeL], paint[0], outline);
    poly3([nose, V(1.35, 0.1, -0.65), backR, ridgeR], paint[1], outline);
    poly3([nose, ridgeL, mid, ridgeR], paint[2], outline);
    poly3([ridgeL, backL, V(0, 0.24, -1.25), mid], paint[3], outline);
    poly3([mid, V(0, 0.24, -1.25), backR, ridgeR], paint[4], outline);
    poly3(
      [
        V(-0.43, 0.2, -1.02),
        V(0.43, 0.2, -1.02),
        V(0.3, 0.48, -0.7),
        V(-0.3, 0.48, -0.7),
      ],
      "#14233d",
      outline,
    );
    poly3(
      [
        V(0, 0.72, 0.25),
        V(-0.24, 0.63, -0.17),
        V(-0.18, 0.46, -0.65),
        V(0.18, 0.46, -0.65),
        V(0.24, 0.63, -0.17),
      ],
      "#182e49",
      col,
      1.2,
    );
    line3([V(0, 0.731, 0.27), V(0, 0.505, -0.59)], rgba(col, 0.82), 1.3, 8);
    for (let sign of [-1, 1]) {
      poly3(
        [
          V(sign * 0.46, 0.15, 0.08),
          V(sign * 1.23, 0.13, -0.58),
          V(sign * 1.02, 0.38, -0.92),
          V(sign * 0.56, 0.29, -0.91),
        ],
        "#243a56",
        outline,
      );
      line3(
        [V(sign * 0.58, 0.27, -0.93), V(sign * 1.06, 0.39, -0.94)],
        col,
        Math.max(1, s * 0.038),
        16,
      );
      let engine = P(x + sign * 0.72, y + 0.23, z - 1.04);
      glow(engine[0], engine[1], s * 0.86, col, 0.6);
      line3(
        [
          V(sign * 0.72, 0.23, -1.09),
          V(sign * 0.72, 0.11, -2.5 - Math.sin(t * 21 + sign) * 0.27),
        ],
        rgba(col, 0.67),
        Math.max(1, s * 0.056),
        10,
      );
    }
    let frontLine = P(x, y + 0.28, z + 1.65);
    glow(frontLine[0], frontLine[1], s * 0.25, col, 0.65);
  }
  function drawBoss() {
    if (!boss) return;
    const open = bossOpen(),
      z = 23 + Math.sin(viewTime * 2) * 1.1,
      y = 2.55 + Math.cos(viewTime * 2.6) * 0.16,
      col = phaseColor(boss.color);
    if (!boss.fired || viewTime < bossFlashUntil) {
      for (let l of boss.danger) {
        let x = LANES[l],
          flash = viewTime < bossFlashUntil,
          red = flash ? "#fff0bf" : "#ff5a80";
        poly3(
          [
            [x - 1.42, 0.03, 2.6],
            [x + 1.42, 0.03, 2.6],
            [x + 1.42, 0.03, z],
            [x - 1.42, 0.03, z],
          ],
          rgba(red, flash ? 0.56 : 0.21 + 0.07 * Math.sin(viewTime * 10)),
          rgba(red, 0.7),
          1.7,
        );
        line3(
          [
            [x, 0.04, 2.6],
            [x, 0.04, z],
          ],
          red,
          flash ? 4 : 1.5,
          flash ? 19 : 4,
        );
      }
    }
    let center = P(0, y, z);
    glow(
      center[0],
      center[1],
      center[2] * 5,
      open ? col : "#ff6c9b",
      open ? 0.56 : 0.27,
    );
    const V = (x, h, d) => [x, y + h, z + d];
    poly3(
      [
        V(-4, 0, -0.4),
        V(-2.6, 0.9, 1.3),
        V(0, 1.35, 1.7),
        V(2.6, 0.9, 1.3),
        V(4, 0, -0.4),
        V(2, -0.65, -1.4),
        V(0, -0.9, -1.7),
        V(-2, -0.65, -1.4),
      ],
      "#4c355a",
      "#e477b5",
      2,
    );
    poly3(
      [
        V(-3.7, 0, -0.4),
        V(-1.5, 0.16, -0.8),
        V(0, 1.28, 1.4),
        V(-2.5, 0.9, 1.3),
      ],
      "#aa749d",
      "#ffafd7",
      1,
    );
    poly3(
      [V(3.7, 0, -0.4), V(1.5, 0.16, -0.8), V(0, 1.28, 1.4), V(2.5, 0.9, 1.3)],
      "#745c98",
      "#b6aaff",
      1,
    );
    box(
      0,
      y - 0.55,
      z - 0.55,
      2.7,
      1.1,
      0.87,
      "#72799f",
      "#292f50",
      "#33293f",
      open ? col : "#ff86a2",
    );
    for (let side of [-1, 1]) {
      box(
        side * 3.1,
        y - 0.22,
        z - 0.55,
        0.9,
        0.65,
        1.2,
        "#747c9e",
        "#30334f",
        "#54364f",
        "#ed759f",
      );
      let p = P(side * 3.1, y + 0.08, z - 1.18);
      glow(p[0], p[1], p[2] * 0.8, "#ff7798", 0.66);
      circle(p[0], p[1], p[2] * 0.13, "#ffb0b8");
    }
    let eye = P(0, y, z - 1.03);
    glow(eye[0], eye[1], eye[2] * 1.7, col, open ? 0.85 : 0.33);
    circle(eye[0], eye[1], eye[2] * 0.39, open ? col : "#ff7299");
    circle(eye[0], eye[1], eye[2] * 0.15, "#f8ffff");
    if (!open) {
      const p = P(0, y, z);
      ctx.beginPath();
      ctx.ellipse(p[0], p[1], p[2] * 4.3, p[2] * 1.65, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#ff8fbe99";
      ctx.lineWidth = 2;
      ctx.shadowColor = "#ff81ad";
      ctx.shadowBlur = 9;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    const label = P(0, y + 1.75, z);
    ctx.textAlign = "center";
    ctx.font = "900 " + clamp(label[2] * 0.53, 11, 24) + "px Arial";
    ctx.fillStyle = open ? col : "#ffb2c2";
    ctx.fillText(
      open
        ? (boss.color ? "PURPLE" : "BLUE") + " · BLAST!"
        : boss.hit
          ? "HIT!"
          : "DANGER",
      label[0],
      label[1],
    );
  }
  function drawPlayerPowers() {
    if (viewTime < shieldUntil) {
      const p = P(playerX, 0.55, SHIP_Z);
      glow(p[0], p[1], p[2] * 2.1, CYAN, 0.31);
      ctx.beginPath();
      ctx.ellipse(p[0], p[1], p[2] * 1.65, p[2] * 0.94, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#a6f7ffdd";
      ctx.lineWidth = 2.5;
      ctx.shadowColor = CYAN;
      ctx.shadowBlur = 16;
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    if (viewTime < magnetUntil) {
      let p = P(playerX, 0, SHIP_Z);
      ctx.beginPath();
      ctx.ellipse(p[0], p[1], p[2] * 1.7, p[2] * 0.46, 0, 0, Math.PI * 2);
      ctx.strokeStyle = "#a8ffcfaa";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  }
  function render() {
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    const menu =
      state === "menu" ||
      state === "help" ||
      state === "contracts" ||
      state === "garage" ||
      state === "dailyMenu" ||
      state === "themes" ||
      (state === "controls" && controlsReturn === "menu");
    let targetCX = menu ? (W > 650 ? W * 0.7 : W * 0.62) : W * 0.5;
    CX =
      targetCX +
      (state === "running" && !blocked() ? Math.sin(viewTime * 57) * shake : 0);
    camX = menu ? 0 : playerX * 0.14;
    drawSky(viewTime);
    drawEnvironment();
    drawRoad(viewTime);
    const list = menu
      ? [
          { type: "crystal", lane: 0, at: viewDist + 32 },
          { type: "wall", phase: 0, at: viewDist + 44 },
          { type: "wall", phase: 1, at: viewDist + 78 },
          { type: "block", lane: 0, at: viewDist + 60 },
        ]
      : objects;
    list
      .slice()
      .sort((a, b) => b.at - a.at)
      .forEach((o) => {
        const z = o.at - viewDist;
        if (!o.done && z > 2.5 && z < FAR) drawObstacle(o, z);
      });
    if (!menu) drawBoss();
    if (menu) drawShip(0.65, 7.7, viewTime, 0, true);
    else if (
      state !== "running" ||
      blocked() ||
      viewTime > hitUntil ||
      Math.floor(viewTime * 12) % 2 === 0
    )
      drawShip(playerX, SHIP_Z, viewTime, phase);
    if (!menu) drawPlayerPowers();
    if (empUntil > viewTime && !menu) {
      let frac = 1 - (empUntil - viewTime) / 0.48;
      for (let i = 0; i < 2; i++) {
        let ring = [];
        let radius = 1 + frac * 5 + i * 0.35;
        for (let k = 0; k <= 32; k++) {
          let a = (k / 32) * Math.PI * 2;
          ring.push([
            playerX + Math.cos(a) * radius,
            0.35,
            SHIP_Z + Math.sin(a) * radius + frac * 12,
          ]);
        }
        line3(ring, rgba(GOLD, (1 - frac) * 0.88), 3 - i, 15);
      }
    }
    for (const pt of particles) {
      const p = P(pt.x, pt.y, pt.z);
      circle(
        p[0],
        p[1],
        clamp(p[2] * 0.037, 1, 5),
        rgba(pt.color, pt.life * 1.5),
      );
    }
    weather();
    if (state === "running" && speed > 32) {
      ctx.strokeStyle = "#b4d9ef42";
      for (let i = 0; i < 14; i++) {
        let x = (rand(i + 211) - 0.5) * W * 0.94 + W * 0.5,
          y = HY + (rand(i + 75) * 0.55 + 0.1) * H;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + (x - W * 0.5) * 0.09, y + 24);
        ctx.stroke();
      }
    }
  }
  // Original, dependency-free arcade sound design. All sounds are synthesized locally.
  // Web Audio is unlocked only by an actual player gesture (including mobile browsers).
  let musicOn = true,
    effectsOn = true,
    audioMix = null,
    noiseBuffer = null,
    audioPending = false;
  let musicScene = "off",
    musicStep = 0,
    musicNext = 0,
    engineVoices = null,
    engineUpdate = 0;
  const musicVoices = new Set();
  try {
    musicOn = localStorage.getItem("rift-courier-music") !== "off";
    effectsOn = localStorage.getItem("rift-courier-effects") !== "off";
  } catch {}
  function ramp(param, value, seconds = 0.035) {
    if (!audio) return;
    param.cancelScheduledValues(audio.currentTime);
    param.setTargetAtTime(value, audio.currentTime, seconds);
  }
  function unlockAudio() {
    if (!soundOn || document.hidden) return;
    try {
      if (!audio) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        audio = new Audio();
        const master = audio.createGain(),
          music = audio.createGain(),
          fx = audio.createGain(),
          engine = audio.createGain(),
          limit = audio.createDynamicsCompressor();
        master.gain.value = 0.75;
        music.gain.value = musicOn ? 0.53 : 0;
        fx.gain.value = effectsOn ? 0.85 : 0;
        engine.gain.value = 0;
        limit.threshold.value = -15;
        limit.knee.value = 16;
        limit.ratio.value = 5;
        limit.attack.value = 0.003;
        limit.release.value = 0.16;
        music.connect(master);
        fx.connect(master);
        engine.connect(master);
        master.connect(limit);
        limit.connect(audio.destination);
        audioMix = { master, music, fx, engine };
        noiseBuffer = audio.createBuffer(
          1,
          Math.ceil(audio.sampleRate * 0.7),
          audio.sampleRate,
        );
        const data = noiseBuffer.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
      }
      if (audio.state !== "running" && !audioPending) {
        audioPending = true;
        audio
          .resume()
          .catch(() => {})
          .finally(() => {
            audioPending = false;
          });
      }
    } catch {
      /* Audio is optional; a browser audio failure must never interrupt play. */
    }
  }
  function tone(
    bus,
    type,
    from,
    to,
    duration,
    volume,
    at = audio.currentTime,
    attack = 0.008,
    cutoff = 0,
  ) {
    if (!bus || !audio) return;
    const o = audio.createOscillator(),
      g = audio.createGain();
    o.type = type;
    o.frequency.setValueAtTime(Math.max(20, from), at);
    if (from !== to)
      o.frequency.exponentialRampToValueAtTime(
        Math.max(20, to),
        at + duration * 0.76,
      );
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(
      Math.max(0.0002, volume),
      at + Math.min(attack, duration * 0.45),
    );
    g.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    if (cutoff) {
      const f = audio.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = cutoff;
      o.connect(f);
      f.connect(g);
    } else o.connect(g);
    g.connect(bus);
    o.start(at);
    o.stop(at + duration + 0.01);
    if (bus === audioMix.music) {
      musicVoices.add(o);
      o.onended = () => musicVoices.delete(o);
    }
  }
  function hiss(
    bus,
    duration,
    volume,
    frequency = 1100,
    at = audio.currentTime,
    band = "bandpass",
  ) {
    if (!noiseBuffer || !bus) return;
    const src = audio.createBufferSource(),
      f = audio.createBiquadFilter(),
      g = audio.createGain();
    src.buffer = noiseBuffer;
    f.type = band;
    f.frequency.value = frequency;
    f.Q.value = 0.8;
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(volume, at + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, at + duration);
    src.connect(f);
    f.connect(g);
    g.connect(bus);
    src.start(at);
    src.stop(at + duration + 0.012);
    if (bus === audioMix.music) {
      musicVoices.add(src);
      src.onended = () => musicVoices.delete(src);
    }
  }
  function beep(kind) {
    if (!soundOn || !effectsOn || document.hidden) return;
    if (!audioMix) unlockAudio();
    if (!audioMix) return;
    try {
      // Short, distinctive cues; their gain envelopes leave room for the music and other cues.
      const t = audio.currentTime + 0.008,
        b = audioMix.fx;
      const n = (type, f, to, d, v, offset = 0, cut = 0) =>
        tone(b, type, f, to, d, v, t + offset, 0.008, cut);
      const h = (d, v, f, offset = 0, band = "bandpass") =>
        hiss(b, d, v, f, t + offset, band);
      const ch = (notes, spacing = 0.075, vol = 0.07) =>
        notes.forEach((f, i) => n("triangle", f, f, 0.23, vol, i * spacing));
      switch (kind) {
        case "ui":
          n("sine", 620, 810, 0.075, 0.055);
          break;
        case "move":
          h(0.13, 0.052, 1600);
          n("sine", 165, 115, 0.11, 0.035);
          break;
        case "shiftBlue":
          n("triangle", 410, 790, 0.19, 0.11);
          n("sine", 680, 990, 0.21, 0.055, 0.04);
          break;
        case "shiftPurple":
          n("triangle", 790, 395, 0.19, 0.11);
          n("sine", 980, 625, 0.21, 0.055, 0.04);
          break;
        case "collect":
          ch([880, 1174.7], 0.045, 0.092);
          break;
        case "gate":
          ch([587.33, 739.99, 987.77], 0.065, 0.1);
          h(0.17, 0.045, 2650, 0.04);
          break;
        case "warning":
          n("square", 490, 465, 0.11, 0.048, 0, 1500);
          n("square", 490, 465, 0.13, 0.048, 0.15, 1500);
          break;
        case "drone":
          n("triangle", 255, 520, 0.18, 0.12);
          n("triangle", 255, 520, 0.17, 0.092, 0.22);
          break;
        case "hit":
          h(0.31, 0.13, 450, 0, "lowpass");
          n("sawtooth", 155, 45, 0.31, 0.15, 0, 650);
          break;
        case "emp":
          n("sawtooth", 720, 65, 0.4, 0.14, 0, 2500);
          h(0.38, 0.105, 1200);
          n("sine", 75, 37, 0.28, 0.12, 0.07);
          break;
        case "clear":
          h(0.19, 0.09, 780);
          ch([659.25, 880], 0.05, 0.065);
          break;
        case "shield":
          n("sine", 170, 620, 0.38, 0.095);
          n("triangle", 250, 790, 0.29, 0.072, 0.045);
          break;
        case "shieldHit":
          n("triangle", 390, 160, 0.22, 0.08);
          h(0.2, 0.085, 2300);
          n("sine", 740, 510, 0.24, 0.06, 0.03);
          break;
        case "repair":
          ch([523.25, 659.25, 783.99, 1046.5], 0.065, 0.075);
          break;
        case "magnet":
          n("sine", 260, 780, 0.3, 0.085);
          n("sine", 790, 270, 0.32, 0.075, 0.15);
          break;
        case "bossStart":
          n("sawtooth", 82, 41, 0.58, 0.11, 0, 550);
          ch([196, 233.08, 277.18], 0.14, 0.08);
          break;
        case "bossAttack":
          h(0.48, 0.12, 680, 0, "lowpass");
          n("sawtooth", 180, 48, 0.42, 0.11, 0, 1400);
          break;
        case "bossHit":
          n("triangle", 310, 126, 0.25, 0.095);
          h(0.25, 0.08, 900);
          ch([392, 587.33], 0.065, 0.075);
          break;
        case "start":
          ch([293.66, 440, 587.33, 880], 0.07, 0.09);
          break;
        case "win":
          ch([392, 523.25, 659.25, 783.99, 1046.5], 0.095, 0.09);
          n("triangle", 261.63, 261.63, 0.78, 0.08, 0.28);
          break;
        case "fail":
          ch([349.23, 293.66, 220, 146.83], 0.14, 0.085);
          n("sine", 110, 65, 0.65, 0.085, 0.2);
          break;
        case "unlock":
          ch([523.25, 783.99, 1046.5, 1318.5], 0.075, 0.07);
          break;
        case "error":
          n("triangle", 196, 142, 0.12, 0.055);
          break;
        default:
          n("sine", 450, 600, 0.13, 0.06);
      }
    } catch {}
  }
  const hz = (m) => 440 * Math.pow(2, (m - 69) / 12);
  const chords = [
    [50, 53, 57, 60],
    [46, 50, 53, 57],
    [53, 57, 60, 64],
    [48, 52, 55, 58],
  ];
  function resetMusic() {
    if (audio)
      for (const voice of musicVoices) {
        try {
          voice.stop(audio.currentTime + 0.015);
        } catch {}
      }
    musicVoices.clear();
    musicScene = "off";
    musicStep = 0;
    musicNext = 0;
  }
  function syncAudioMix() {
    if (!audioMix) return;
    ramp(audioMix.master.gain, soundOn && !document.hidden ? 0.75 : 0);
    ramp(audioMix.music.gain, soundOn && musicOn ? 0.53 : 0);
    ramp(audioMix.fx.gain, soundOn && effectsOn ? 0.85 : 0);
  }
  function audioScene() {
    if (!soundOn || document.hidden) return "off";
    if (state === "running" && !blocked())
      return boss ? "boss" : mode === "training" ? "practice" : "run";
    if (
      ["menu", "help", "contracts", "garage", "dailyMenu", "themes"].includes(
        state,
      ) ||
      (state === "controls" && controlsReturn === "menu")
    )
      return "menu";
    return "off";
  }
  function musicTick() {
    if (!audioMix) return;
    try {
      const scene = audioScene(),
        audible = musicOn ? scene : "off",
        now = audio.currentTime;
      if (audio.state !== "running") {
        if (engineVoices) ramp(audioMix.engine.gain, 0);
        return;
      }
      if (musicScene !== audible) {
        resetMusic();
        musicScene = audible;
        musicNext = now + 0.055;
      }
      if (audible !== "off") {
        const fast = audible === "run" || audible === "boss",
          battle = audible === "boss",
          tempo = battle ? 148 : fast ? 128 : audible === "practice" ? 100 : 92,
          step = 60 / tempo / 4,
          b = audioMix.music;
        if (musicNext < now - 0.1) musicNext = now + 0.03;
        // Sixteenth-note pulse, original four-bar harmony and distinct boss ostinato.
        while (musicNext < now + 0.1) {
          const i = musicStep % 16,
            bar = Math.floor(musicStep / 16) % 4,
            t = musicNext;
          const c = battle
              ? [
                  [45, 48, 52, 55],
                  [41, 45, 48, 52],
                  [43, 46, 50, 53],
                  [40, 43, 47, 50],
                ][bar]
              : chords[bar],
            root = c[0] - 12;
          if (i === 0) {
            c.slice(0, 3).forEach((m) =>
              tone(b, "triangle", hz(m), hz(m), step * 14, 0.023, t, 0.12, 950),
            );
          }
          if (fast) {
            if (i % 4 === 0 || (battle && i === 10)) {
              tone(b, "sine", 110, 44, 0.17, 0.19, t, 0.005);
              tone(
                b,
                "triangle",
                hz(root),
                hz(root),
                step * 2.6,
                0.09,
                t,
                0.012,
                700,
              );
            }
            if (i === 4 || i === 12) {
              hiss(b, 0.11, 0.07, 1550, t);
              tone(b, "triangle", 154, 87, 0.09, 0.035, t);
            }
            if (i % 2 === 0)
              hiss(b, 0.042, i % 4 === 2 ? 0.048 : 0.025, 7600, t, "highpass");
            if ([2, 6, 9, 14].includes(i)) {
              const m = c[[0, 2, 1, 3][[2, 6, 9, 14].indexOf(i)]] + 12;
              tone(
                b,
                "triangle",
                hz(m),
                hz(m),
                step * 1.75,
                0.05,
                t,
                0.012,
                2300,
              );
            }
          } else {
            if (i === 0 || i === 8)
              tone(b, "sine", hz(root), hz(root), step * 7, 0.075, t, 0.035);
            if (i % 2 === 0) {
              const order = [0, 2, 1, 3, 2, 0, 3, 1],
                m = c[order[i / 2]] + 12;
              tone(
                b,
                "triangle",
                hz(m),
                hz(m),
                step * 1.95,
                0.042,
                t,
                0.025,
                1800,
              );
            }
            if (i === 4 || i === 12) hiss(b, 0.055, 0.026, 4100, t, "highpass");
          }
          musicStep++;
          musicNext += step;
        }
      }
      const flying = effectsOn && ["run", "practice", "boss"].includes(scene);
      if (flying && !engineVoices) {
        const low = audio.createOscillator(),
          high = audio.createOscillator(),
          filter = audio.createBiquadFilter(),
          blend = audio.createGain();
        low.type = "triangle";
        high.type = "sine";
        low.frequency.value = 65;
        high.frequency.value = 129;
        filter.type = "lowpass";
        filter.frequency.value = 420;
        blend.gain.value = 0.3;
        low.connect(filter);
        high.connect(blend);
        blend.connect(filter);
        filter.connect(audioMix.engine);
        low.start();
        high.start();
        engineVoices = { low, high };
      }
      if (engineVoices && now >= engineUpdate) {
        if (flying) {
          let f = scene === "boss" ? 57 : 47 + speed * 1.08;
          ramp(engineVoices.low.frequency, f, 0.09);
          ramp(engineVoices.high.frequency, f * 2.03, 0.09);
        }
        ramp(audioMix.engine.gain, flying ? 0.047 : 0, 0.065);
        engineUpdate = now + 0.12;
      }
    } catch {}
  }
  function toggleAudioSetting(key) {
    if (key === "music") {
      musicOn = !musicOn;
      try {
        localStorage.setItem("rift-courier-music", musicOn ? "on" : "off");
      } catch {}
      resetMusic();
    } else {
      effectsOn = !effectsOn;
      try {
        localStorage.setItem("rift-courier-effects", effectsOn ? "on" : "off");
      } catch {}
    }
    syncAudioMix();
    if (effectsOn) beep("ui");
    musicTick();
  }
  // Capturing keyboard, mouse and touch input also solves mobile autoplay restrictions.
  document.addEventListener("pointerdown", unlockAudio, true);
  document.addEventListener("touchend", unlockAudio, true);
  document.addEventListener("keydown", unlockAudio, true);
  document.addEventListener(
    "click",
    (e) => {
      unlockAudio();
      const b = e.target?.closest?.("button");
      if (
        b &&
        !b.disabled &&
        ![
          "sound",
          "left",
          "right",
          "shift",
          "pulse",
          "shield",
          "start",
          "startBoss",
          "startDaily",
          "retry",
          "nextContract",
          "musicToggle",
          "effectsToggle",
          "endless",
          "restart",
          "playMission",
          "tryEndless",
          "help",
        ].includes(b.id) &&
        !b.dataset?.contract &&
        !b.dataset?.skin &&
        !b.dataset?.themeIndex
      )
        beep("ui");
    },
    true,
  );
  function toast(msg, danger = false) {
    $("toast").textContent = msg;
    $("toast").className = "visible" + (danger ? " danger" : "");
    toastUntil = viewTime + 1.5;
  }
  function updateHud() {
    let c = contracts[chosen];
    $("score").textContent = String(Math.floor(score)).padStart(6, "0");
    $("distance").textContent = Math.floor(dist);
    $("sector").textContent =
      mode === "training" || mode === "arena"
        ? "—"
        : procedural()
          ? String(Math.floor(dist / 500) + 1)
          : String(chosen + 1).padStart(2, "0");
    let name =
      mode === "training"
        ? "Practice"
        : mode === "endless"
          ? "Endless run"
          : mode === "daily"
            ? "Daily challenge"
            : mode === "arena"
              ? "Boss practice"
              : c.name;
    $("sectorName").textContent = name;
    $("progress").style.width =
      (mode === "training"
        ? (lessonIndex / lessons.length) * 100
        : mode === "endless"
          ? (dist % 500) / 5
          : mode === "daily"
            ? clamp((dist / dailyGoal) * 100, 0, 100)
            : mode === "arena"
              ? boss
                ? ((boss.max - boss.hp) / boss.max) * 100
                : 0
              : clamp((dist / c.length) * 100, 0, 100)) + "%";
    $("objective").textContent =
      mode === "training"
        ? "Learn one step at a time"
        : mode === "endless"
          ? "Keys " + cores + "  •  Best " + endlessBest + " m"
          : mode === "daily"
            ? "Keys " +
              cores +
              " / " +
              dailyKeys +
              "  •  " +
              Math.max(0, Math.ceil(dailyGoal - dist)) +
              " m to finish"
            : boss
              ? "Dodge · Match · Blast"
              : mode === "arena"
                ? "Dodge · Match · Blast"
                : "Keys " +
                  cores +
                  " / " +
                  c.locks.length +
                  "  •  " +
                  Math.max(0, Math.ceil(c.length - dist)) +
                  " m to finish";
    $("combo").textContent = combo >= 2 ? combo + "× streak" : "";
    $("phaseLabel").textContent = phase ? "PURPLE" : "BLUE";
    $("phaseStatus").classList.toggle("violet", !!phase);
    $("shift").style.color = phaseColor();
    $("energyBar").style.width = energy + "%";
    $("energyLabel").textContent = Math.floor(energy) + "%";
    $("pulseReady").textContent = energy >= 40 ? "READY" : "CHARGING";
    $("powerStatus").classList.toggle("empty", energy < 35);
    $("pulse").disabled = energy < 40;
    let active = viewTime < shieldUntil;
    $("shieldLabel").textContent = active
      ? "ON · " + Math.max(0, shieldUntil - viewTime).toFixed(1) + "s"
      : energy >= 35
        ? mobileDevice()
          ? "READY"
          : "E · READY"
        : "LOW ENERGY";
    $("shieldStatus").classList.toggle("active", active);
    $("shield").disabled = energy < 35 || active;
    $("boostStatus").classList.toggle("hidden", viewTime >= magnetUntil);
    $("boostStatus").textContent =
      "MAGNET ON · " + Math.ceil(Math.max(0, magnetUntil - viewTime)) + "s";
    Array.from($("health").children).forEach((e, i) =>
      e.classList.toggle("lost", i >= health),
    );
    $("bossHUD").classList.toggle("hidden", !boss);
    $("hud").classList.toggle("boss-mode", !!boss);
    if (boss) {
      $("bossName").textContent = boss.name;
      $("bossHP").textContent = boss.hp + " / " + boss.max + " hits left";
      $("bossBar").style.width = (boss.hp / boss.max) * 100 + "%";
      const open = bossOpen();
      $("bossHUD").classList.toggle("open", open);
      $("bossHint").textContent = open
        ? "Match " + (boss.color ? "purple" : "blue") + " and press BLAST now!"
        : boss.hit
          ? "Good hit! Get ready for the next attack."
          : boss.fired
            ? "Watch for the next attack."
            : "Move out of the red lane" +
              (boss.danger.length > 1 ? "s" : "") +
              "!";
      $("threat").classList.add("hidden");
      return;
    }
    let imminent = objects.find(
      (o) =>
        !o.done &&
        o.type === "wall" &&
        o.at - dist - SHIP_Z < 52 &&
        o.at - dist - SHIP_Z > 0,
    );
    let drone = objects.find(
      (o) => !o.done && o.type === "drone" && o.locked && o.at - dist > SHIP_Z,
    );
    const t = $("threat");
    if (imminent) {
      t.classList.remove("hidden");
      t.textContent =
        (phase === imminent.phase ? "Stay " : "Change to ") +
        (imminent.phase ? "purple" : "blue") +
        " before the gate!";
      t.style.color = phaseColor(imminent.phase);
      t.style.borderColor = phaseColor(imminent.phase);
    } else if (drone) {
      t.classList.remove("hidden");
      t.textContent = "Drone ahead! Move or blast.";
      t.style.color = "#ff8a9e";
      t.style.borderColor = "#ff8a9e";
    } else t.classList.add("hidden");
  }
  function makeCourse() {
    const c = contracts[chosen];
    objects = [
      ...c.locks.map((at, i) => ({
        type: "wall",
        phase: 1 - (i % 2),
        at: at + SHIP_Z,
      })),
      ...c.drones.map((at, i) => ({
        type: "drone",
        lane: i % 3,
        seed: i * 8.3,
        at: at + SHIP_Z,
        locked: false,
      })),
      { type: "extract", at: c.length + SHIP_Z },
    ];
    const fixed = [...c.locks, ...c.drones, c.length];
    let i = 0;
    for (let d = 34; d < c.length - 24; d += chosen === 0 ? 27 : 24) {
      if (fixed.some((f) => Math.abs(f - d) < 13)) continue;
      let at = d + SHIP_Z,
        r = rand(i + chosen * 41 + 33),
        safe = Math.floor(rand(i + chosen * 10 + 80) * 3),
        other = (safe + 1 + Math.floor(rand(i + 831) * 2)) % 3;
      objects.push({ type: "crystal", lane: safe, at });
      if (i > 2 && i % 8 === 3)
        objects.push({ type: "repair", lane: safe, at: at + 4 });
      if (i > 3 && i % 10 === 6)
        objects.push({ type: "magnet", lane: safe, at: at + 4 });
      if (r < 0.45 || chosen === 0) {
        objects.push({ type: "block", lane: other, at });
        if (i % 4 === 2)
          objects.push({ type: "block", lane: 3 - safe - other, at });
      } else if (r < 0.8) {
        objects.push({
          type: "mine",
          phase: Math.floor(rand(i + 111) * 2),
          lane: other,
          at,
        });
        if (chosen >= 2)
          objects.push({ type: "block", lane: 3 - safe - other, at });
      } else {
        objects.push({ type: "block", lane: other, at });
        objects.push({
          type: "mine",
          phase: i % 2,
          lane: 3 - safe - other,
          at,
        });
      }
      i++;
    }
    objects.sort((a, b) => a.at - b.at);
  }
  function fillEndless() {
    while (nextSpawn < dist + FAR - 10) {
      let i = endlessRow++,
        at = nextSpawn;
      const safe = Math.floor(rand(endlessSeed + i * 31) * 3),
        other = (safe + 1 + Math.floor(rand(endlessSeed + i * 7 + 19) * 2)) % 3;
      if (i % 5 === 1)
        objects.push({ type: "wall", phase: 1 - (Math.floor(i / 5) % 2), at });
      else if (i % 5 === 3)
        objects.push({
          type: "drone",
          lane: safe,
          seed: rand(endlessSeed + i) * 11,
          locked: false,
          at,
        });
      else {
        objects.push({ type: "crystal", lane: safe, at });
        if (i % 10 === 4)
          objects.push({ type: "repair", lane: safe, at: at + 4 });
        if (i % 12 === 7)
          objects.push({ type: "magnet", lane: safe, at: at + 4 });
        objects.push(
          rand(endlessSeed + i * 13) > 0.63
            ? { type: "mine", phase: i % 2, lane: other, at }
            : { type: "block", lane: other, at },
        );
        if (i > 3 && rand(endlessSeed + i * 19) > 0.35)
          objects.push({ type: "block", lane: 3 - safe - other, at });
      }
      nextSpawn += Math.max(24, 34 - Math.floor((at - SHIP_Z) / 500) * 1.3);
    }
  }
  function burst(x, color, n = 15) {
    for (let i = 0; i < n; i++)
      particles.push({
        x,
        y: 0.75,
        z: SHIP_Z,
        dx: (Math.random() - 0.5) * 9,
        dy: Math.random() * 3 - 0.3,
        dz: (Math.random() - 0.5) * 10,
        color,
        life: 0.55 + Math.random() * 0.3,
      });
  }
  function damage(useShield = true) {
    if (useShield && viewTime < shieldUntil) {
      toast("Shield protected you!");
      beep("shieldHit");
      shieldUntil = 0;
      burst(playerX, CYAN, 10);
      return;
    }
    if (viewTime < hitUntil) return;
    health--;
    combo = 0;
    hitUntil = viewTime + 0.85;
    shake = 8;
    beep("hit");
    burst(playerX, "#ff769b");
    toast(health ? "Lost a life!" : "No lives left", true);
    $("game").classList.remove("flash");
    void $("game").offsetWidth;
    $("game").classList.add("flash");
    if (health <= 0) finish(false, "You ran out of lives.");
  }
  function shieldPower() {
    if (
      state !== "running" ||
      blocked() ||
      energy < 35 ||
      viewTime < shieldUntil ||
      (mode === "training" && lessonIndex !== 9)
    )
      return;
    energy -= 35;
    shieldUntil = viewTime + 2.0;
    beep("shield");
    if (mode === "training") {
      setLesson(10);
      return;
    }
    toast("Shield on!");
    updateHud();
  }
  function bossOpen() {
    return (
      !!boss && boss.fired && !boss.hit && boss.timer < boss.cycleLength - 0.16
    );
  }
  function nextBossAttack() {
    if (!boss) return;
    boss.timer = 0;
    boss.fired = false;
    boss.hit = false;
    boss.color = boss.cycle % 2 ? 0 : 1;
    let target = lane;
    boss.danger = [target];
    if (boss.max >= 5) {
      boss.danger.push((target + 1 + (boss.cycle % 2)) % 3);
    }
    boss.cycle++;
    if (boss.cycle > 1) beep("warning");
  }
  function beginBoss(finalBoss = false) {
    objects = [];
    health = Math.max(health, 2);
    energy = Math.max(energy, 80);
    boss = {
      name: finalBoss ? "Rift guardian" : "Bridge guardian",
      hp: finalBoss ? 5 : 3,
      max: finalBoss ? 5 : 3,
      cycleLength: finalBoss ? 3.55 : 4.05,
      attackAt: finalBoss ? 1.25 : 1.65,
      cycle: 0,
      timer: 0,
      fired: false,
      hit: false,
      color: 1,
      danger: [],
    };
    nextBossAttack();
    toast("Boss ahead! Dodge red lanes.");
    beep("bossStart");
    updateHud();
  }
  function tickBoss(dt) {
    if (!boss) return;
    boss.timer += dt;
    energy = Math.min(100, energy + dt * 23);
    viewDist += dt * 12;
    if (!boss.fired && boss.timer >= boss.attackAt) {
      boss.fired = true;
      bossFlashUntil = viewTime + 0.26;
      beep("bossAttack");
      if (boss.danger.some((i) => Math.abs(playerX - LANES[i]) < 1.42)) {
        damage();
        if (state === "gameover") return;
      } else toast("Nice dodge!");
    }
    if (boss.timer >= boss.cycleLength && state === "running") nextBossAttack();
  }
  function hitBoss() {
    if (!bossOpen()) {
      toast("Wait for the boss to open!", true);
      beep("error");
      return;
    }
    if (phase !== boss.color) {
      toast("Change to " + (boss.color ? "purple" : "blue") + " first!", true);
      beep("error");
      return;
    }
    if (energy < 40) {
      toast("Wait for power energy!", true);
      beep("error");
      return;
    }
    energy -= 40;
    empUntil = viewTime + 0.48;
    beep("emp");
    shake = 6;
    boss.hit = true;
    boss.hp--;
    beep("bossHit");
    score += 500;
    neutralized++;
    burst(playerX, phaseColor(), 24);
    if (boss.hp <= 0) {
      boss = null;
      bossFlashUntil = 0;
      finish(
        true,
        mode === "arena"
          ? "You defeated the guardian!"
          : "You found every key and defeated the guardian!",
      );
    } else toast("Boss hit! " + boss.hp + " left");
    updateHud();
  }
  function setLesson(index) {
    lessonIndex = index;
    lessonMoving = false;
    objects = [];
    if (index >= lessons.length) {
      trainingComplete();
      return;
    }
    const l = lessons[index];
    $("lessonStep").textContent =
      "Lesson " + (index + 1) + " of " + lessons.length;
    $("lessonDots").innerHTML = lessons
      .map((_, i) => '<i class="' + (i <= index ? "done" : "") + '"></i>')
      .join("");
    $("lessonTitle").textContent = l[0];
    $("lessonText").textContent = l[1];
    if (index === 3 || index === 5) {
      lessonMoving = true;
      objects = [
        { type: "wall", phase: index === 3 ? 1 : 0, at: dist + SHIP_Z + 34 },
      ];
    }
    if (index === 6) {
      lessonMoving = true;
      lessonLane = lane === 2 ? 0 : 2;
      energy = 25;
      objects = [{ type: "crystal", lane: lessonLane, at: dist + SHIP_Z + 34 }];
      $("lessonText").textContent =
        "Move to the " +
        (lessonLane === 2 ? "right" : "left") +
        " lane and collect the yellow crystal.";
    }
    if (index === 7) {
      lessonMoving = true;
      objects = [{ type: "block", lane: lane, at: dist + SHIP_Z + 34 }];
    }
    if (index === 8) {
      energy = 80;
      objects = [
        {
          type: "drone",
          lane: lane,
          seed: 1,
          locked: true,
          at: dist + SHIP_Z + 25,
        },
      ];
    }
    if (index === 9) {
      energy = 80;
      objects = [];
      shieldUntil = 0;
    }
    if (index === 10) {
      lessonMoving = true;
      objects = [{ type: "block", lane: lane, at: dist + SHIP_Z + 15 }];
    }
    updateHud();
  }
  function trainingComplete() {
    trained = true;
    saveProgress();
    state = "gameover";
    settleRunVisuals();
    syncOrientation();
    $("lesson").classList.add("hidden");
    $("hud").classList.remove("lesson-mode");
    beep("win");
    showPanel(
      '<div class="eyebrow">Practice complete</div><h2>You’re ready!</h2><p>You can move, match colors, dodge blocks, collect energy, blast drones and use a shield. Now try a real mission, or see how far you can go in endless mode.</p><button class="primary" id="playMission">Play mission</button><button class="secondary" id="tryEndless">Endless run</button><button class="secondary" id="home">Main menu</button>',
    );
    $("playMission").onclick = begin;
    $("tryEndless").onclick = beginEndless;
    $("home").onclick = goMenu;
  }
  function lessonCollision(o) {
    if (o.type === "wall") {
      if (o.phase !== phase) {
        toast("Try again: match the gate color.", true);
        setLesson(lessonIndex);
        return;
      }
      cores++;
      beep("gate");
      toast("Nice! You got a key.");
      setLesson(lessonIndex + 1);
      return;
    }
    if (o.type === "block" && lessonIndex === 10) {
      if (Math.abs(playerX - LANES[o.lane]) < 1.13 && viewTime < shieldUntil) {
        beep("shieldHit");
        shieldUntil = 0;
        toast("Your shield saved you!");
        trainingComplete();
      } else {
        toast("Try again: stay in the lane with your shield on.", true);
        setLesson(9);
      }
      return;
    }
    if (o.type === "block") {
      if (Math.abs(playerX - LANES[o.lane]) > 1.13) {
        toast("Great dodge!");
        setLesson(8);
      } else {
        toast("Try again: move into a different lane.", true);
        setLesson(7);
      }
      return;
    }
    if (o.type === "crystal") {
      if (Math.abs(playerX - LANES[o.lane]) < 0.88) {
        energy = Math.min(100, energy + 32);
        collected++;
        beep("collect");
        toast("Great! Energy collected.");
        setLesson(7);
      } else {
        toast("Try again: aim for the yellow crystal.", true);
        setLesson(6);
      }
    }
  }
  function processCollision(o) {
    if (mode === "training") {
      lessonCollision(o);
      return;
    }
    if (o.type === "wall") {
      if (o.phase !== phase) {
        damage(false);
        if (state === "running") toast("Wrong color! Key missed.", true);
      } else {
        cores++;
        score += 350;
        combo++;
        energy = Math.min(100, energy + 15);
        beep("gate");
        burst(playerX, phaseColor(), 24);
        toast(
          "Key collected! " +
            cores +
            (mode === "mission" ? " / " + contracts[chosen].locks.length : ""),
        );
      }
      return;
    }
    if (o.type === "extract") {
      if (
        cores === contracts[chosen].locks.length &&
        (chosen === 3 || chosen === 7)
      ) {
        dist = contracts[chosen].length;
        beginBoss(chosen === 7);
        return;
      }
      finish(
        cores === contracts[chosen].locks.length,
        cores === contracts[chosen].locks.length
          ? "You collected every key and reached the finish!"
          : "You missed some keys. Get every key to finish the mission.",
      );
      return;
    }
    if (
      Math.abs(playerX - LANES[o.lane]) >
      (o.type === "crystal" ? (viewTime < magnetUntil ? 7.0 : 0.85) : 1.13)
    )
      return;
    if (o.type === "repair") {
      health = Math.min(3, health + 1);
      score += 80;
      beep("repair");
      toast("Life restored!");
      burst(playerX, "#9bffbc", 10);
      return;
    }
    if (o.type === "magnet") {
      magnetUntil = viewTime + 7;
      score += 100;
      beep("magnet");
      toast("Magnet on! Crystals come to you.");
      burst(playerX, "#b9ffe1", 10);
      return;
    }
    if (
      o.type === "block" ||
      o.type === "drone" ||
      (o.type === "mine" && o.phase !== phase)
    ) {
      damage();
      return;
    }
    combo++;
    let reward =
      (o.type === "crystal" ? 75 : 125) *
      Math.min(3, 1 + Math.floor(combo / 4) * 0.5);
    score += reward;
    if (o.type === "crystal") {
      collected++;
      energy = Math.min(100, energy + 32);
      beep("collect");
      toast("+32% power energy");
      burst(playerX, GOLD);
    } else {
      beep("gate");
      toast("Safe! You matched the color.");
      burst(playerX, phaseColor());
    }
  }
  function fireEMP() {
    if (blocked()) return;
    if (state !== "running" || viewTime < empUntil) return;
    if (boss) {
      hitBoss();
      return;
    }
    if (energy < 40 || (mode === "training" && lessonIndex !== 8)) return;
    energy -= 40;
    empUntil = viewTime + 0.48;
    beep("emp");
    shake = 4;
    let count = 0;
    for (const o of objects) {
      let z = o.at - dist;
      if (
        !o.done &&
        ["block", "drone", "mine"].includes(o.type) &&
        z >= SHIP_Z - 1 &&
        z <= SHIP_Z + 39 &&
        Math.abs(objectX(o, z) - playerX) < 3.25
      ) {
        o.done = true;
        count++;
        neutralized++;
        score += 150;
        burst(playerX, GOLD, 8);
      }
    }
    if (count) beep("clear");
    if (mode === "training") {
      if (count) {
        toast("Great work!");
        setLesson(9);
      } else {
        toast("Move near the drone and try again.", true);
        energy = 80;
      }
      return;
    }
    toast(
      count
        ? count + " obstacle" + (count > 1 ? "s" : "") + " cleared!"
        : "Blast used 40% energy",
    );
    updateHud();
  }
  function startRun(nextMode) {
    mode = nextMode;
    state = "running";
    $("game").classList.add("playing");
    touchStart = null;
    syncOrientation();
    dist = 0;
    viewDist = 0;
    viewTime = 0;
    lane = 1;
    playerX = 0;
    phase = 0;
    speed = procedural()
      ? 21
      : mode === "training"
        ? 12
        : contracts[chosen].speed;
    health = 3;
    score = 0;
    combo = 0;
    collected = 0;
    cores = 0;
    energy = 65;
    neutralized = 0;
    sector = chosen;
    objects = [];
    particles = [];
    shake = 0;
    hitUntil = 0;
    empUntil = 0;
    shiftUntil = 0;
    earned = 0;
    shieldUntil = 0;
    magnetUntil = 0;
    boss = null;
    bossFlashUntil = 0;
    $("menu").classList.add("hidden");
    $("modal").classList.add("hidden");
    $("hud").classList.remove("hidden");
    $("lesson").classList.toggle("hidden", mode !== "training");
    $("hud").classList.toggle("lesson-mode", mode === "training");
    $("toast").classList.remove("visible");
    if (mode === "mission") {
      makeCourse();
      toast("Collect every key and reach the finish!");
    }
    if (procedural()) {
      if (mode === "daily") {
        let d = dailyConfig();
        dailyDay = d.day;
        dailyGoal = d.goal;
        dailyKeys = d.keys;
        endlessSeed = d.seed;
      } else endlessSeed = Math.floor(Math.random() * 99999) + 1;
      endlessRow = 0;
      nextSpawn = SHIP_Z + 35;
      fillEndless();
      toast(
        mode === "daily"
          ? "Collect " + dailyKeys + " keys and reach " + dailyGoal + " m!"
          : "Survive as long as you can!",
      );
    }
    if (mode === "arena") beginBoss(false);
    if (mode === "training") setLesson(0);
    updateHud();
    beep("start");
  }
  function begin() {
    startRun("mission");
  }
  function beginEndless() {
    startRun("endless");
  }
  function beginDaily() {
    startRun("daily");
  }
  function beginArena() {
    startRun("arena");
  }
  function beginTraining() {
    startRun("training");
  }
  function restartRun() {
    startRun(mode);
  }
  function startMain() {
    if (trained) begin();
    else beginTraining();
  }
  // The menu is a separate, motionless scene, never a continuation of the last run.
  function settleRunVisuals() {
    shake = 0;
    hitUntil = -1;
    empUntil = 0;
    shieldUntil = 0;
    magnetUntil = 0;
    bossFlashUntil = 0;
    toastUntil = 0;
    particles = [];
    touchStart = null;
    $("game").classList.remove("flash");
    $("toast").classList.remove("visible");
  }
  function goMenu() {
    state = "menu";
    mode = "mission";
    boss = null;
    settleRunVisuals();
    viewTime = 0;
    viewDist = 0;
    dist = 0;
    playerX = 0;
    lane = 1;
    phase = 0;
    objects = [];
    $("game").classList.remove("playing");
    syncOrientation();
    $("modal").classList.add("hidden");
    $("hud").classList.add("hidden");
    $("lesson").classList.add("hidden");
    $("hud").classList.remove("lesson-mode", "boss-mode");
    $("menu").classList.remove("hidden");
    $("menu").scrollTop = 0;
    displayContract();
  }
  function move(d) {
    if (state !== "running" || blocked()) return;
    let prevLane = lane;
    lane = clamp(lane + d, 0, 2);
    if (lane !== prevLane) beep("move");
    if (mode === "training") {
      if (lessonIndex === 0 && lane === 0) {
        toast("Nice!");
        setLesson(1);
      } else if (lessonIndex === 1 && lane === 1) {
        toast("Great!");
        setLesson(2);
      }
    }
  }
  function shift() {
    if (state !== "running" || blocked() || viewTime < shiftUntil) return;
    phase = 1 - phase;
    shiftUntil = viewTime + 0.24;
    beep(phase ? "shiftPurple" : "shiftBlue");
    if (mode === "training") {
      if (lessonIndex === 2 && phase === 1) setLesson(3);
      else if (lessonIndex === 4 && phase === 0) setLesson(5);
    }
    updateHud();
  }
  function showPanel(html) {
    $("panel").classList.toggle("themes-panel", state === "themes");
    $("panel").innerHTML = html;
    $("modal").classList.remove("hidden");
    const first = $("panel").querySelector("button:not(:disabled)");
    first && first.focus();
  }
  function pause() {
    if (state === "running") {
      state = "paused";
      syncOrientation();
      touchStart = null;
      showPanel(
        '<h2>Paused</h2><p>Take your time. You can continue whenever you are ready.</p><button class="primary" id="resume">Continue</button><button class="secondary" id="pauseControls">Settings</button><button class="secondary" id="restart">Start again</button><button class="secondary" id="home">Main menu</button>',
      );
      $("resume").onclick = resume;
      $("pauseControls").onclick = () => controlSettings("paused");
      $("restart").onclick = restartRun;
      $("home").onclick = goMenu;
    } else if (state === "paused") resume();
  }
  function resume() {
    state = "running";
    $("modal").classList.add("hidden");
    syncOrientation();
  }
  function controlSettings(from = "menu") {
    controlsReturn = from;
    state = "controls";
    syncOrientation();
    showPanel(
      '<h2>Settings</h2><p>Swipe left or right to steer. Choose whether you also want arrow buttons on the screen.</p><div class="control-choices"><button id="swipeOnly" class="control-choice" aria-pressed="' +
        !showArrows +
        '"><span>Swipe only</span><small>Steer with your finger</small></button><button id="swipeArrows" class="control-choice" aria-pressed="' +
        showArrows +
        '"><span>Swipe + arrows</span><small>Both ways to steer</small></button></div><p class="controls-note"><b>COLOR</b> changes color. <b>BLAST</b> clears hazards. <b>SHIELD</b> blocks one hit. Keyboard and gamepad still work.</p><div class="audio-settings"><strong>Audio</strong><div class="control-choices audio-choices"><button id="musicToggle" class="control-choice" aria-pressed="' +
        musicOn +
        '"><span>Music</span><small>' +
        (musicOn ? "On" : "Off") +
        '</small></button><button id="effectsToggle" class="control-choice" aria-pressed="' +
        effectsOn +
        '"><span>Sound effects</span><small>' +
        (effectsOn ? "On" : "Off") +
        '</small></button></div><p class="controls-note">Use the speaker icon to mute everything.</p></div><button class="primary" id="controlBack">Done</button>',
    );
    const choose = (v) => {
      setArrows(v);
      $("swipeOnly").setAttribute("aria-pressed", String(!v));
      $("swipeArrows").setAttribute("aria-pressed", String(v));
    };
    $("swipeOnly").onclick = () => choose(false);
    $("swipeArrows").onclick = () => choose(true);
    $("controlBack").onclick = closeControls;
    const setAudioButton = (id, key) => {
      toggleAudioSetting(key);
      const on = key === "music" ? musicOn : effectsOn;
      $(id).setAttribute("aria-pressed", String(on));
      $(id).innerHTML =
        "<span>" +
        (key === "music" ? "Music" : "Sound effects") +
        "</span><small>" +
        (on ? "On" : "Off") +
        "</small>";
    };
    $("musicToggle").onclick = () => setAudioButton("musicToggle", "music");
    $("effectsToggle").onclick = () =>
      setAudioButton("effectsToggle", "effects");
  }
  function closeControls() {
    if (controlsReturn === "paused") {
      state = "running";
      pause();
    } else goMenu();
  }

  function finish(success = false, reason = "Run ended.") {
    if (state === "gameover") return;
    state = "gameover";
    settleRunVisuals();
    syncOrientation();
    boss = null;
    if (mode === "training") {
      trainingComplete();
      return;
    }
    const isEndless = mode === "endless",
      isDaily = mode === "daily",
      isArena = mode === "arena",
      isMission = mode === "mission";
    if (success) {
      score += 500 + health * 100;
      if (isMission) {
        if (!completed.includes(chosen)) completed.push(chosen);
        unlocked = Math.max(
          unlocked,
          Math.min(contracts.length - 1, chosen + 1),
        );
      }
      beep("win");
    } else beep("fail");
    let n = Math.floor(score);
    const record =
      isEndless && (Math.floor(dist) > endlessBest || n > endlessScore);
    if (n > best) best = n;
    if (isEndless) {
      endlessBest = Math.max(endlessBest, Math.floor(dist));
      endlessScore = Math.max(endlessScore, n);
    }
    if (isDaily) {
      if (dailyBestDay !== dailyDay) {
        dailyBestDay = dailyDay;
        dailyBestScore = 0;
      }
      dailyBestScore = Math.max(dailyBestScore, n);
    }
    let bonus = 0;
    if (isDaily && success && dailyRewardDay !== dailyDay) {
      dailyRewardDay = dailyDay;
      bonus = 35;
      reason += " Daily bonus: +35 coins.";
    }
    earned = isArena
      ? 0
      : Math.max(
          0,
          Math.floor(dist / 45) +
            cores * 2 +
            Math.floor(collected / 2) +
            (success ? 12 : 0) +
            bonus,
        );
    coins += earned;
    saveProgress();
    const next = success && isMission && chosen < contracts.length - 1;
    const outcome = isArena
      ? success
        ? "Boss defeated"
        : "Boss practice ended"
      : isDaily
        ? success
          ? "Daily challenge complete"
          : "Daily challenge ended"
        : isEndless
          ? record
            ? "New endless record!"
            : "Endless run ended"
          : success
            ? "Mission complete"
            : "Mission failed";
    showPanel(
      '<div class="eyebrow">' +
        outcome +
        "</div><h2>" +
        (success
          ? isMission && chosen === contracts.length - 1
            ? "All missions cleared!"
            : "Well done!"
          : isEndless
            ? "One more run?"
            : "Try again!") +
        "</h2><p>" +
        reason +
        '</p><div class="result-grid"><div><span class="label">Score</span><strong>' +
        n.toLocaleString() +
        '</strong></div><div><span class="label">' +
        (isArena ? "Boss hits" : "Keys") +
        "</span><strong>" +
        (isArena
          ? neutralized
          : cores +
            (isMission
              ? " / " + contracts[chosen].locks.length
              : isDaily
                ? " / " + dailyKeys
                : "")) +
        '</strong></div><div><span class="label">Distance</span><strong>' +
        Math.floor(dist) +
        ' m</strong></div><div><span class="label">Coins earned</span><strong class="coin-win">+' +
        earned +
        "</strong></div></div>" +
        (next
          ? '<button class="primary" id="nextContract">Next mission</button>'
          : "") +
        '<button class="' +
        (next ? "secondary" : "primary") +
        '" id="retry">Play again</button><button class="secondary" id="goGarage">Visit garage</button><button class="secondary" id="home">Main menu</button>',
    );
    if (next)
      $("nextContract").onclick = () => {
        chosen++;
        begin();
      };
    $("retry").onclick = restartRun;
    $("goGarage").onclick = () => {
      goMenu();
      garage();
    };
    $("home").onclick = () => {
      if (success && isMission) chosen = unlocked;
      goMenu();
    };
    updateHud();
  }
  function drawThemePreview(canvas, i) {
    const preview = canvas.getContext("2d", { alpha: false });
    if (!preview) return;
    const saved = {
      ctx,
      W,
      H,
      DPR,
      F,
      CX,
      HY,
      camX,
      viewTime,
      viewDist,
      themeIndex,
      dist,
      chosen,
      mode,
    };
    try {
      ctx = preview;
      W = canvas.width;
      H = canvas.height;
      DPR = 1;
      F = Math.min(H * 0.93, W * 1.14);
      CX = W * 0.5;
      HY = H * 0.405;
      camX = 0;
      viewTime = 1.2;
      viewDist = 10;
      themeIndex = i;
      dist = 0;
      chosen = 0;
      mode = "mission";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      drawSky(viewTime);
      drawEnvironment();
      drawRoad(viewTime);
      drawWall({ type: "wall", phase: 0 }, 36);
      drawShip(0, SHIP_Z, viewTime, 0);
      weather();
    } finally {
      ({
        ctx,
        W,
        H,
        DPR,
        F,
        CX,
        HY,
        camX,
        viewTime,
        viewDist,
        themeIndex,
        dist,
        chosen,
        mode,
      } = saved);
    }
  }
  function themeMenu() {
    state = "themes";
    showPanel(
      '<div class="theme-heading"><div><h2>Choose your world.</h2><p>Earn coins by playing. Unlock a world, then use it anytime. Your missions stay the same.</p></div><div class="theme-tools"><div class="theme-wallet">Coins <strong id="themeCoins">' +
        coins +
        '</strong></div><button class="theme-back" id="exitThemes" aria-label="Back to main menu">Back</button></div></div><div class="theme-grid">' +
        themes
          .map(
            (t, i) =>
              '<article class="theme-card ' +
              (themeIndex === i ? "selected" : "") +
              '" id="themeCard' +
              i +
              '" style="--preview-accent:' +
              t.accent +
              '"><canvas id="themePreview' +
              i +
              '" width="320" height="150" aria-label="' +
              t.name +
              ' world preview"></canvas><div class="theme-body"><div class="theme-title"><strong>' +
              t.name +
              '</strong><span id="themeStatus' +
              i +
              '"></span></div><p>' +
              t.description +
              '</p><button class="theme-buy" id="themeBuy' +
              i +
              '" data-theme-index="' +
              i +
              '"></button></div></article>',
          )
          .join("") +
        '</div><button class="primary theme-done" id="closeThemes">Done</button>',
    );
    function refresh() {
      $("themeCoins").textContent = coins;
      themes.forEach((t, i) => {
        let owns = ownedThemes.includes(i),
          active = themeIndex === i,
          btn = $("themeBuy" + i);
        $("themeCard" + i).classList.toggle("selected", active);
        $("themeStatus" + i).textContent = active
          ? "Selected"
          : owns
            ? "Owned"
            : t.cost + " coins";
        btn.disabled = active || (!owns && coins < t.cost);
        btn.textContent = active
          ? "Selected"
          : owns
            ? "Use world"
            : coins >= t.cost
              ? "Unlock · " + t.cost + " coins"
              : "Need " + (t.cost - coins) + " more coins";
        btn.setAttribute(
          "aria-label",
          active
            ? t.name + " selected"
            : owns
              ? "Use " + t.name
              : "Unlock " + t.name + " for " + t.cost + " coins",
        );
      });
    }
    themes.forEach((t, i) => {
      drawThemePreview($("themePreview" + i), i);
      $("themeBuy" + i).onclick = () => {
        if (chooseTheme(i)) {
          refresh();
          beep("unlock");
        }
      };
    });
    $("closeThemes").onclick = goMenu;
    $("exitThemes").onclick = goMenu;
    refresh();
    $("exitThemes").focus?.();
  }
  function dailyMenu() {
    state = "dailyMenu";
    let d = dailyConfig();
    showPanel(
      '<div class="daily-date">' +
        d.day +
        '</div><h2>Daily challenge.</h2><p>Play the same course as many times as you like today. A new course arrives tomorrow.</p><div class="daily-info"><div><span>Reach</span><strong>' +
        d.goal +
        " m</strong></div><div><span>Collect</span><strong>" +
        d.keys +
        " keys</strong></div><div><span>One-time daily bonus</span><strong>" +
        (dailyRewardDay === d.day ? "Collected" : "35 coins") +
        "</strong></div><div><span>Today’s best score</span><strong>" +
        (dailyBestDay === d.day ? dailyBestScore.toLocaleString() : "0") +
        '</strong></div></div><button class="primary" id="startDaily">Play daily challenge</button><button class="secondary" id="closeHelp">Back</button>',
    );
    $("startDaily").onclick = beginDaily;
    $("closeHelp").onclick = goMenu;
  }
  function arenaMenu() {
    showPanel(
      '<div class="eyebrow">Boss practice</div><h2>Beat the guardian.</h2><p>Red lanes warn you where the attack will land. Move away or use a shield. When the boss opens, match its color and blast it. Land three hits to win.</p><button class="primary" id="startBoss">Try boss fight</button><button class="secondary" id="closeHelp">Back</button>',
    );
    $("startBoss").onclick = beginArena;
    $("closeHelp").onclick = missionSelect;
  }
  function missionSelect() {
    state = "contracts";
    showPanel(
      '<h2>Choose a mission.</h2><p>Collect every key and reach the finish to unlock the next one.</p><div class="contract-list contract-scroll">' +
        contracts
          .map(
            (c, i) =>
              '<button class="contract-button" data-contract="' +
              i +
              '" ' +
              (i > unlocked ? "disabled" : "") +
              "><span><strong>" +
              (i + 1) +
              ". " +
              c.name +
              "</strong><small>" +
              c.subtitle +
              " · " +
              c.locks.length +
              ' keys</small></span><span class="lock">' +
              (completed.includes(i)
                ? "DONE"
                : i > unlocked
                  ? "LOCKED"
                  : "PLAY") +
              "</span></button>",
          )
          .join("") +
        '</div><div class="mission-list-footer"><button class="secondary" id="bossPractice">Boss practice</button><button class="secondary" id="closeHelp">Back</button></div>',
    );
    $("bossPractice").onclick = arenaMenu;
    for (let b of $("panel").querySelectorAll("[data-contract]"))
      b.onclick = () => {
        chosen = Number(b.dataset.contract);
        begin();
      };
    $("closeHelp").onclick = goMenu;
  }
  function help() {
    beginTraining();
  }
  function garage() {
    state = "garage";
    showPanel(
      '<h2>Your garage.</h2><p>Earn coins by playing missions or endless runs. Spend them on new ship colors. All ships play the same.</p><div class="garage-balance"><span>Coins</span><span>◉ ' +
        coins +
        '</span></div><div class="garage-grid">' +
        skins
          .map((k, i) => {
            let owned = ownedSkins.includes(i);
            return (
              '<div class="skin-card ' +
              (skin === i ? "selected" : "") +
              '"><svg class="skin-art" viewBox="0 0 100 64" aria-hidden="true"><path d="M50 4 94 49 65 54 50 61 35 54 6 49Z" fill="' +
              k.colors[3] +
              '" stroke="' +
              k.colors[2] +
              '" stroke-width="2"/><path d="M50 4 65 41 50 54 35 41Z" fill="' +
              k.colors[2] +
              '"/><path d="M50 16 59 39 50 47 41 39Z" fill="#14243c"/></svg><strong>' +
              k.name +
              "</strong><small>" +
              (owned ? "Owned" : k.cost + " coins") +
              '</small><button data-skin="' +
              i +
              '" ' +
              (skin === i || (!owned && coins < k.cost) ? "disabled" : "") +
              ">" +
              (skin === i
                ? "Selected"
                : owned
                  ? "Use ship"
                  : coins < k.cost
                    ? "Not enough coins"
                    : "Unlock") +
              "</button></div>"
            );
          })
          .join("") +
        '</div><button class="secondary" id="closeHelp">Back</button>',
    );
    for (let b of $("panel").querySelectorAll("[data-skin]"))
      b.onclick = () => {
        let i = Number(b.dataset.skin);
        if (!ownedSkins.includes(i)) {
          if (coins < skins[i].cost) return;
          coins -= skins[i].cost;
          ownedSkins.push(i);
        }
        skin = i;
        saveProgress();
        displayContract();
        beep("unlock");
        garage();
      };
    $("closeHelp").onclick = goMenu;
  }
  $("start").onclick = startMain;
  $("help").onclick = help;
  $("missions").onclick = missionSelect;
  $("endless").onclick = beginEndless;
  $("daily").onclick = dailyMenu;
  $("garage").onclick = garage;
  $("themes").onclick = themeMenu;
  $("pause").onclick = pause;
  $("left").onclick = () => move(-1);
  $("right").onclick = () => move(1);
  $("shift").onclick = shift;
  $("pulse").onclick = fireEMP;
  $("shield").onclick = shieldPower;
  function soundUI() {
    $("soundIcon").textContent = soundOn ? "◖))" : "◖×";
    $("sound").setAttribute("aria-pressed", String(soundOn));
    $("sound").title = soundOn ? "Mute sound" : "Unmute sound";
  }
  soundUI();
  $("sound").onclick = () => {
    soundOn = !soundOn;
    try {
      localStorage.setItem("rift-courier-sound", soundOn ? "on" : "off");
    } catch {}
    soundUI();
    if (soundOn) {
      unlockAudio();
      beep("ui");
    } else resetMusic();
    syncAudioMix();
    musicTick();
  };
  async function tryLandscape() {
    try {
      if (!document.fullscreenElement && $("game").requestFullscreen)
        await $("game").requestFullscreen();
    } catch {}
    try {
      await window.screen?.orientation?.lock?.("landscape");
    } catch {}
    resize();
  }
  $("full").onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else if (mobileDevice()) await tryLandscape();
      else await $("game").requestFullscreen();
    } catch {}
  };
  if (!$("game").requestFullscreen) $("full").hidden = true;
  $("controls").onclick = () =>
    controlSettings(state === "running" ? "paused" : "menu");
  $("arrowToggle").onclick = toggleArrows;
  $("landscapeFull").onclick = tryLandscape;
  if (!$("game").requestFullscreen && !window.screen?.orientation?.lock)
    $("landscapeFull").classList.add("hidden");
  $("portraitPlay").onclick = () => {
    portraitAllowed = true;
    syncOrientation();
  };
  $("rotateHome").onclick = goMenu;

  window.addEventListener("keydown", (e) => {
    if (
      [
        "ArrowLeft",
        "ArrowRight",
        " ",
        "Escape",
        "ArrowUp",
        "ArrowDown",
      ].includes(e.key)
    )
      e.preventDefault();
    if (e.repeat) return;
    let k = e.key.toLowerCase();
    if (k === "a" || k === "arrowleft") move(-1);
    if (k === "d" || k === "arrowright") move(1);
    if (k === " ") {
      if (state === "running") shift();
      else if (state === "menu" && e.target.tagName !== "BUTTON") startMain();
    }
    if (k === "w" || k === "q") fireEMP();
    if (k === "s" || k === "e") shieldPower();
    if (k === "escape" || k === "p") {
      if (state === "controls") {
        closeControls();
        return;
      }
      if (
        state === "help" ||
        state === "contracts" ||
        state === "garage" ||
        state === "dailyMenu" ||
        state === "themes"
      )
        goMenu();
      else pause();
    }
    if (k === "enter" && e.target.tagName !== "BUTTON") {
      if (state === "menu") startMain();
      else if (state === "gameover") restartRun();
      else if (state === "paused") resume();
    }
  });
  // Change lane immediately when a single horizontal swipe crosses the threshold.
  function gestureStart(e) {
    if (state !== "running" || blocked() || touchStart || e.button > 0) return;
    touchStart = { x: e.clientX, y: e.clientY, id: e.pointerId, used: false };
    try {
      C.setPointerCapture?.(e.pointerId);
    } catch {}
  }
  function gestureMove(e) {
    if (
      !touchStart ||
      touchStart.id !== e.pointerId ||
      touchStart.used ||
      state !== "running" ||
      blocked()
    )
      return;
    const dx = e.clientX - touchStart.x,
      dy = e.clientY - touchStart.y,
      threshold = clamp(W * 0.045, 22, 36);
    if (Math.abs(dx) >= threshold && Math.abs(dx) > Math.abs(dy) * 1.15) {
      touchStart.used = true;
      move(Math.sign(dx));
    }
  }
  function gestureEnd(e) {
    if (touchStart?.id === e.pointerId) {
      gestureMove(e);
      touchStart = null;
    }
  }
  function gestureCancel(e) {
    if (touchStart?.id === e.pointerId) touchStart = null;
  }
  C.addEventListener("pointerdown", gestureStart);
  C.addEventListener("pointermove", gestureMove);
  C.addEventListener("pointerup", gestureEnd);
  C.addEventListener("pointercancel", gestureCancel);
  C.addEventListener("lostpointercapture", gestureCancel);
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (state === "running") pause();
      resetMusic();
      syncAudioMix();
      musicTick();
    } else {
      syncAudioMix();
      musicTick();
    }
  });
  function readPad() {
    let g;
    try {
      g = navigator.getGamepads?.()[0];
    } catch {}
    if (!g) return;
    let a = g.axes[0] || 0,
      b = g.buttons;
    let p = {
      l: a < -0.55 || b[14]?.pressed,
      r: a > 0.55 || b[15]?.pressed,
      s: b[0]?.pressed,
      e: b[2]?.pressed,
      h: b[1]?.pressed,
      p: b[9]?.pressed,
    };
    if (p.l && !padPrev.l) move(-1);
    if (p.r && !padPrev.r) move(1);
    if (p.s && !padPrev.s) {
      if (state === "running") shift();
      else if (state === "menu") startMain();
      else if (state === "gameover") restartRun();
    }
    if (p.e && !padPrev.e) fireEMP();
    if (p.h && !padPrev.h) shieldPower();
    if (p.p && !padPrev.p) pause();
    padPrev = p;
  }
  function frame(now) {
    let dt = clamp((now - last) / 1000, 0, 0.05);
    last = now;
    readPad();
    // Only advance the simulation during an active run. Menus, results and paused settings stay still.
    if (state === "running" && !blocked()) {
      viewTime += dt;
      playerX += (LANES[lane] - playerX) * Math.min(1, dt * 12);
      if (boss) {
        speed = 0;
        tickBoss(dt);
      } else {
        speed =
          mode === "training"
            ? lessonMoving
              ? 12
              : 0
            : procedural()
              ? Math.min(43, 21 + dist / 95)
              : Math.min(41, contracts[chosen].speed + dist / 145);
        let prev = dist;
        dist += speed * dt;
        viewDist = dist;
        if (mode !== "training") {
          score += speed * dt * 0.92;
          energy = Math.min(100, energy + dt * 1.4);
        }
        const processing = objects;
        for (const o of processing) {
          if (
            o.type === "wall" &&
            !o.done &&
            !o.warned &&
            o.at - dist < SHIP_Z + 37 &&
            o.at - dist > SHIP_Z
          ) {
            o.warned = true;
            if (o.phase !== phase) beep("warning");
          }
          if (
            mode !== "training" &&
            o.type === "drone" &&
            !o.done &&
            !o.locked &&
            o.at - dist < SHIP_Z + 29
          ) {
            o.locked = true;
            o.lane = lane;
            beep("drone");
          }
          if (!o.done && o.at - prev > SHIP_Z && o.at - dist <= SHIP_Z) {
            o.done = true;
            processCollision(o);
            if (state === "gameover" || objects !== processing) break;
          }
        }
        objects = objects.filter((o) => o.at > dist - 2);
        if (procedural() && state === "running") {
          fillEndless();
          if (mode === "daily" && dist >= dailyGoal) {
            dist = dailyGoal;
            finish(
              cores >= dailyKeys,
              cores >= dailyKeys
                ? "You reached the goal with enough keys!"
                : "You reached the finish but missed too many keys.",
            );
          }
        }
      }
      shake *= Math.exp(-dt * 11);
      for (const p of particles) {
        p.life -= dt;
        p.x += p.dx * dt;
        p.y += p.dy * dt;
        p.z += p.dz * dt;
      }
      particles = particles.filter((p) => p.life > 0);
      if (viewTime > toastUntil) $("toast").classList.remove("visible");
      updateHud();
    }
    musicTick();
    render();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
