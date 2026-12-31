#!/usr/bin/env bash
# Build, check, commit, and push to main. Does not change repository visibility.
set -euo pipefail
cd "$(dirname "$0")/.."
if [ -z "$1" ]; then echo 'Usage: tools/ship.sh "commit message"'; exit 1; fi
python3 build.py
python3 tools/check_site.py
node tools/check_browser.js
node tools/check_indexes.js
node tools/check_arena.js
node tools/check_dice_den.js
node tools/check_dice_meaning.js
git add -A
git commit -m "$1"
git push origin HEAD:main
git log -1 --format=%H
