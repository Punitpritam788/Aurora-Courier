<div align="center">

# 🏮 Aurora Courier

### Carry glowing lanterns across the northern sky.
*Fly through gold ring portals into 473 different art dimensions — in your browser, free, no install.*

![Built by Claude Sonnet 5.5](https://img.shields.io/badge/Built%20entirely%20by-Claude%20Sonnet%205.5-d97757?style=for-the-badge&logo=anthropic&logoColor=white)

![Art styles](https://img.shields.io/badge/art%20styles-473-ff5ea8?style=flat-square)
![Three.js](https://img.shields.io/badge/three.js-r128-049ef4?style=flat-square&logo=threedotjs&logoColor=white)
![WebGL](https://img.shields.io/badge/WebGL-powered-990000?style=flat-square&logo=webgl&logoColor=white)
![Single file](https://img.shields.io/badge/single%20file-HTML-e34f26?style=flat-square&logo=html5&logoColor=white)
![No install](https://img.shields.io/badge/install-none-2ea44f?style=flat-square)
![Mobile friendly](https://img.shields.io/badge/mobile-friendly-8957e5?style=flat-square)
![Gamepad](https://img.shields.io/badge/gamepad-supported-f5a623?style=flat-square)
![License MIT](https://img.shields.io/badge/license-MIT-blue?style=flat-square)

**[▶ Play it now](https://punitpritam788.github.io/Aurora-Courier/)** · **[🎬 Watch the trailer](media/Aurora_Courier_Trailer.mp4)** · **[🎨 See all 473 styles](docs/STYLES.md)**

<a href="media/Aurora_Courier_Trailer.mp4"><img src="media/trailer-preview.gif" alt="Aurora Courier trailer preview (click for the full video)" width="640"></a>

*Click the preview to watch the full 38-second trailer.*

</div>

---

## About

**Aurora Courier** is a calm-but-thrilling endless space-flyer. You are a small courier ship carrying glowing lanterns through the northern lights to a mountain village before dawn. Every **gold ring** you fly through is a portal: the entire world — sky, rocks, lights, even the music — snaps into a brand-new art style. Pixel art, woodblock prints, neon wireframes, oil paintings, paper lanterns, folk art, synthwave… **473 styles** in total.

Everything is a single HTML file. No build step, no assets to download, no account.

**Tags:** `game` · `browser-game` · `html5-game` · `webgl` · `threejs` · `3d` · `space-flyer` · `endless-runner` · `arcade` · `generative-art` · `procedural-audio` · `art-styles` · `single-file` · `mobile-friendly` · `gamepad` · `indie` · `ai-generated` · `claude`

> 🤖 **This entire project — the game, all 473 art styles, the procedural music and sound, the cutscenes, the loading screen, the trailer and this README — was built by Claude Sonnet 5.5.**

---

## 🎬 Trailer

<a href="media/Aurora_Courier_Trailer.mp4"><img src="media/shot2.jpg" alt="Trailer frame" width="49%"></a> <a href="media/Aurora_Courier_Trailer.mp4"><img src="media/shot4.jpg" alt="Trailer frame" width="49%"></a>

The trailer was filmed frame-by-frame from the real game (not mocked up): slow-motion ring approach, a circular wipe into a new dimension, an accelerating style montage that counts up to 473, and a closing card with a cascade of physics-driven lanterns. Full video: [`media/Aurora_Courier_Trailer.mp4`](media/Aurora_Courier_Trailer.mp4).

## ✨ Features

- 🎨 **473 art styles** – each one changes the sky, geometry, lighting, palette, post-processing and music. [Full list →](docs/STYLES.md)
- 🌀 **Ring portals** – fly through gold rings to jump to a new dimension, earn a bonus and heal.
- 📖 **Story mode** – a 2,500 m journey to the mountain village, with an opening cutscene, a mid-way scene, a gate cutscene and multiple endings.
- ♾️ **Endless mode** – fly as far as you can; every ring opens another dimension.
- 🎵 **Procedural music & sound** – generated live in the browser and re-tuned for every style, no audio files.
- 🎬 **Cinematic cutscenes** – camera-directed intro, gate, halfway and ending scenes.
- 🚀 **Cool loading screen** – animated aurora, parallax mountains and a lantern that fills as the game loads.
- 📱 **Every device** – mouse, touch, keyboard, gamepad; adaptive resolution and quality for phones and low-end laptops.
- 📦 **One file** – `index.html` is the whole game.

<p align="center">
  <img src="media/shot3.jpg" width="32%"> <img src="media/shot5.jpg" width="32%"> <img src="media/shot6.jpg" width="32%">
</p>
<p align="center">
  <img src="media/shot7.jpg" width="32%"> <img src="media/shot8.jpg" width="32%"> <img src="media/shot1.jpg" width="32%">
</p>

## 🎮 How to play

| Device | Controls |
|---|---|
| 🖱️ Mouse | Move the mouse to steer |
| ⌨️ Keyboard | Arrow keys or **WASD** to steer · **P** pause · **M** mute |
| 📱 Touch | Drag anywhere to steer · tap the pause button (top right) |
| 🎮 Gamepad | Left stick to steer |

**Goal:** collect glowing orbs, dodge rocks, and fly through gold rings. Keep your lanterns alive (3 hearts) until you reach the village.

## 🏁 Modes & endings

| Mode | What happens |
|---|---|
| **Story (2,500 m)** | Reach the village for the **Dawn Delivery** ending — or **Flawless Dawn** if you finish without a single hit. Lose all your lanterns and you get **Lost in the Dark**. |
| **Endless Road** | No finish line. When the lanterns finally go out you get the Endless Road ending, summarising distance and dimensions crossed. |

<p align="center">
  <img src="media/cut_intro_3.png" width="32%"> <img src="media/cut_flawless_1.png" width="32%"> <img src="media/cut_endless_1.png" width="32%">
</p>

## 🚀 Run it

**Online:** enable GitHub Pages (Settings → Pages → Deploy from branch → `main` / root) and open
`https://punitpritam788.github.io/Aurora-Courier/`

**Locally:** download `index.html` and double-click it. That's it. (An internet connection is needed once per session to load the 3D engine from a CDN.)

```bash
git clone https://github.com/Punitpritam788/Aurora-Courier.git
cd Aurora-Courier
# open index.html in any modern browser
```

## 🧱 Tech

- **Rendering:** [three.js](https://threejs.org/) r128 (WebGL), custom per-style post-processing
- **Audio:** Web Audio API – fully procedural music and effects
- **Code:** vanilla JavaScript, one self-contained HTML file
- **Styles:** data-driven – each style is a compact definition (palette, lighting, render mode, fog, music scale)

## 📁 Repository layout

```
├── index.html                  # the game (same file as Aurora_Courier.html)
├── Aurora_Courier.html         # the game, original filename
├── docs/STYLES.md              # all 473 art styles
├── media/                      # trailer video, preview GIF, screenshots
└── LICENSE
```

## 📜 License

MIT — see [LICENSE](LICENSE). three.js is loaded from a CDN under its own MIT license.

<div align="center">

Made with 🏮 entirely by **Claude Sonnet 5.5**

</div>
