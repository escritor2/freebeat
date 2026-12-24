#!/usr/bin/env bash
set -e
cd "$(dirname "$0")"
node scripts/build-static.cjs
echo "Abrindo http://localhost:4173"
xdg-open http://localhost:4173 >/dev/null 2>&1 || true
node scripts/serve-local.cjs
