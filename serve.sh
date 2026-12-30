#!/usr/bin/env bash
# Serve the Little Nest baby care site on a local static server.
# Usage: ./serve.sh [port]
set -e
PORT="${1:-8000}"
cd "$(dirname "$0")"
echo "Little Nest baby care site -> http://0.0.0.0:${PORT}"
python3 -m http.server "${PORT}" --bind 0.0.0.0
