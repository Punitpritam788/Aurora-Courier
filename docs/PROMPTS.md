# Prompt guide: how to build a game like Aurora Courier in one free chat

Aurora Courier was built with **Claude Sonnet 5.5** on the free plan, one step at a time. This page is a **reusable prompt playbook** that follows the same path. It is written from how the project actually went, but it is a cleaned-up guide, not a word-for-word copy of every message. Copy a prompt, replace the parts in `[brackets]`, and send it.

## Rules that make a free plan go further

1. **One goal per message.** Ask for one system at a time (game loop, then styles, then audio...). Small steps use less of the limit and are easier to fix.
2. **Keep it one file.** Tell Claude "single self-contained HTML file, no build step". Then every reply can edit the same file and you can test it by double-clicking.
3. **Ask for data, not code, when you need volume.** 473 styles are compact data entries plus a few generator functions, not 473 hand-written functions.
4. **Test after every step.** Open the file, play 30 seconds, and report exactly what you saw ("the title overlaps the lantern on phones").
5. **If the chat gets long or stops,** type `Continue`. If the limit resets, start a new chat, paste your latest file, and say "continue from this file, do not rewrite it".
6. **Ask for an audit.** Have Claude run the game in a headless browser and check every style for errors.

## Step 1: the idea

```
I want a free browser game in ONE self-contained HTML file using three.js r128 (loaded from a CDN).
Concept: an endless space-flyer called "Aurora Courier". The player is a small courier ship carrying glowing
lanterns across the northern sky. Gold rings are portals: flying through one changes the whole world into a
new art style. Calm, beautiful, easy to play with mouse, touch, keyboard and gamepad.
First give me a short design plan (core loop, controls, scoring, modes), then build a playable version.
```

## Step 2: the core game loop

```
Make the game loop solid: pooled rocks, orbs and rings (no creating objects while playing), steering that eases
toward a target, 3 hearts, combo scoring, screen shake and a short hit-freeze, speed that increases with distance.
Add two modes: Story (reach a mountain village at 2,500 m) and Endless. Keep everything in one IIFE.
```

## Step 3: the art styles (the big one)

Do this in **batches** so each message stays small.

```
Add a style system. Each art style is a plain data object: id, name, render type (solid or wireframe), sky top and
bottom colours, fog colour and density, aurora colour, pixel size, and a colour for each object role
(hull, accent, rock, orb, gold ring, particles). Write applyStyle(id) that swaps everything in one call.
Start with 10 very different styles (pixel art, chalkboard, glow sketch, retro 3D, ...).
```

```
Add 50 more styles from a compact table plus a generator function, based on [a theme: for example regional folk
paintings / print-making traditions]. Each must look clearly different, not a recolour.
```

```
Add another batch of [40] styles inspired by [art movements / animation looks / old computer graphics].
Some can change the frame rate (stop-motion), add hand-drawn wobble, or use a post-processing pass.
```

```
Add a post-processing pass: ordered dithering, palette mapping, halftone dots, hatching and gradient map.
Use it for styles that are only recolours so they look different.
```

```
Audit the styles. Write a script that loads the game in a headless browser, applies every style, runs a few frames,
and reports errors. Then merge look-alike styles so every remaining style is clearly different. Tell me the final count.
```

## Step 4: music and sound with no audio files

```
Generate all audio with the Web Audio API. Build a small music engine: pads, bass, a plucked lead that mutates every
bar, and a soft beat. Choose scale, tempo and root note from the art style (use a hash of the style id) so each
style sounds different. Crossfade the music on every portal. Add short synthesised sounds for pickups, hits and portals.
```

## Step 5: story, cutscenes and endings

```
Add a data-driven cutscene system: a list of camera shots (position, look-at, field of view, duration) with captions.
Make an intro, a gate scene for the first ring, a halfway scene, and endings: Dawn Delivery (arrive),
Flawless Dawn (arrive with no hits), Lost in the Dark (lose all hearts) and The Endless Road (endless mode).
Store unlocked endings in localStorage with a try/catch fallback.
```

## Step 6: a loading screen and every device

```
Make a cool, modern loading screen (not an old progress bar): animated aurora, parallax mountains, drifting lights and
a lantern that fills as the game loads. It must work on phones, tablets and desktops, and show a clear message
if the 3D engine fails to load.
Also add adaptive quality: lower the render resolution when the frame time is high and raise it again when it is low.
```

## Step 7: the style picker

```
Add a style picker: a searchable panel with groups, a "recently used" row (last 8), and a remembered choice.
It must be easy to use with touch.
```

## Step 8: test everything

```
Run the game in a headless browser. Play Story and Endless, force a ring pass, trigger every cutscene, and check the
console for errors. Take screenshots of each ending and report anything that looks wrong.
```

## Step 9: a trailer

```
Make a 30-40 second trailer filmed from the real game. Use a virtual clock so every frame is deterministic, add a
slow-motion ring approach, a circular wipe into a new dimension, an accelerating style montage that counts up to the
total number of styles, and an end card. Write a music track and sound effects synced to the picture.
```

## Step 10: publish

```
Create a detailed README with badges, a thumbnail, a gallery with a screenshot of every art style, how to play,
how it was built and the HTML architecture. Capture the screenshots automatically from the running game.
```

## Step 11: apps for Android, iOS and PC

```
Package the game as a PWA (manifest, service worker, icons), then add a desktop wrapper (Electron) and a mobile
wrapper (Capacitor), plus a GitHub Actions workflow that builds a Windows/macOS/Linux installer, an Android APK
and an iOS simulator build. Explain what needs signing for the app stores.
```

## Prompts for fixing things

```
Here is what I see: [describe it]. On [device / browser]. Fix only that, keep everything else the same, and tell me
which functions you changed.
```

```
The game is slow on my phone. Measure what costs the most per frame and fix the top three things without changing how it looks.
```

## A note on honesty

AI-built does not mean untested. Ask for tests, look at screenshots, and play it yourself on a real phone before you share it.
