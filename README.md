# Saucer Strike 3D 🛸

A space shooter designed by Harry (age 10) and built with Claude.

Fly your shiny metal flying saucer through deep space and blast waves of 3D aliens! It gets harder every wave.

Built with [three.js](https://threejs.org) (in `lib/three`, MIT licence) — real 3D models, lighting, glow and explosions.
The original 2D version is still playable at [/classic.html](https://harry.colegates.co.uk/classic.html).

**Play it:** https://harry.colegates.co.uk

## Controls
- **Keyboard:** Arrow keys / WASD to fly (the target ring shows where your lasers will go), hold SPACE to fire, R to launch a rocket, P to pause, M for mute
- **Touch screen:** drag your finger to fly, it fires automatically, tap 🚀 to launch a rocket

## Aliens
- 🟢 **Blobs** – 100 points
- 🟣 **Squids** – 200 points, they shoot at you
- 🔴 **Brutes** – 400 points, tough, fire triple shots

Hit an alien while it's diving at you for **double points**!

## 🚀 Rockets
Every 10 aliens you zap with lasers earns you a rocket (you can carry 3). Press **R** (or tap the 🚀 button) to launch it — it chases the alien nearest your target ring and blows up everything around it!
Wave 4 unlocks double shot, wave 8 unlocks triple shot, and every 4 waves you get an extra life.

## For grown-ups: how it's built
- Game code lives in `src/game.js`; three.js is in `lib/three`.
- Run `sh build.sh` to bundle them into `game.min.js` (the file the page loads). Commit `game.min.js` too.
- Pushing to `main` publishes to https://harry.colegates.co.uk within a few minutes.
- Devices that can't do 3D (no WebGL 2) are sent to the 2D version automatically.
