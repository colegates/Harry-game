# Saucer Strike 3D 🛸

A space shooter designed by Harry (age 10) and built with Claude.

Fly your shiny metal flying saucer anywhere you like around a huge alien-planet arena — forwards, backwards, up, down, left and right — and hunt down **every alien** in each area. Use the radar to find them! Each new area has more aliens.

The arena has **giant boulders**, **floating space rocks** and **rock tunnels you can fly through** (lit by glowing crystals — and some aliens hide inside!). Rocks block lasers, so you can take cover behind them.

Built with [three.js](https://threejs.org) (in `lib/three`, MIT licence) — real 3D models, lighting, glow and explosions.
The original 2D version is still playable at [/classic.html](https://harry.colegates.co.uk/classic.html).

**Play it:** https://harry.colegates.co.uk

## Controls
- **Keyboard:** ↑/↓ or W/S = forward & back, ←/→ or A/D = turn, E/Q = up & down, hold SPACE to fire (it locks on to aliens in front of you), R = rocket, P = pause, M = mute
- **Touch screen:** left joystick to fly & turn, ▲/▼ buttons for up & down, it fires by itself when an alien is in your sights, 🚀 button for rockets

## Aliens
- 🟢 **Blobs** – 100 points
- 🟣 **Squids** – 200 points, they shoot at you
- 🔴 **Brutes** – 400 points, tough, fire triple shots

Hit an alien while it's charging at you for **double points**!

## 🚀 Rockets
Every 10 aliens you zap with lasers earns you a rocket (you can carry 3). Press **R** (or tap the 🚀 button) to launch it — it chases the alien you're locked on to and blows up everything around it!
Area 3 unlocks double shot, area 6 unlocks triple shot, you get an extra life every 2 areas, and a bonus rocket for clearing an area.

## For grown-ups: how it's built
- Game code lives in `src/game.js`; three.js is in `lib/three`.
- Run `sh build.sh` to bundle them into `js/game-<hash>.js` (a new name every build, so browsers never mix old and new files) and point `index.html` at it. Commit both.
- Pushing to `main` publishes to https://harry.colegates.co.uk within a few minutes.
- Devices that can't do 3D (no WebGL 2) are sent to the 2D version automatically.
