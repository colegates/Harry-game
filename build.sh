#!/bin/sh
# Bundles src/game.js + three.js into one file that works on older browsers.
# Each build gets its own file name (js/game-<hash>.js) so browsers can never
# mix an old saved copy with a new page. Run from the repo root:  sh build.sh
set -e
npx --yes esbuild@0.24.0 src/game.js --bundle --minify --format=iife \
  --alias:three=./lib/three/three.module.js \
  --alias:three/addons=./lib/three/addons \
  --target=es2018,safari13,chrome70,firefox68 \
  --outfile=game.min.js
H=$(sha256sum game.min.js | cut -c1-10)
mkdir -p js
cp game.min.js "js/game-$H.js"
sed -i -E "s#(s\.src = ')[^']*(';)#\1js/game-$H.js\2#" index.html
sed -i -E "s#(<div id=\"ver\" class=\"ui\">)[^<]*(</div>)#\1version $H · $(date -u +%Y-%m-%d)\2#" index.html
echo "built js/game-$H.js"
