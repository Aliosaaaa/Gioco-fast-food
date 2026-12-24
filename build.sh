#!/bin/sh
# Ricrea game.js. Uso: npm i --no-save three@0.169.0 esbuild && ./build.sh
set -e
cd "$(dirname "$0")"
export NODE_PATH="${NODE_PATH:-$PWD/node_modules}"
"${ESBUILD:-node_modules/.bin/esbuild}" src/game.js --bundle --minify --format=esm --target=es2021 --outfile=game.js
V=$(shasum game.js | cut -c1-8)
sed -i '' -E "s/game\.js(\?v=[a-z0-9]+)?\"/game.js?v=$V\"/" index.html
