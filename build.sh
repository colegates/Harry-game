#!/bin/sh
# Bundles src/game.js + three.js into one file (game.min.js) that works on older browsers.
# Needs: npx esbuild (no other setup).  Run from the repo root:  sh build.sh
set -e
npx --yes esbuild@0.24.0 src/game.js --bundle --minify --format=iife \
  --alias:three=./lib/three/three.module.js \
  --alias:three/addons=./lib/three/addons \
  --target=es2018,safari13,chrome70,firefox68 \
  --outfile=game.min.js
