#!/usr/bin/env bash
# Local preview for the lesson. Creates the ignored ppt-assets symlink,
# then serves the repository root at http://localhost:3000.
set -euo pipefail
cd "$(dirname "$0")"

if [ ! -e ppt-assets ]; then
  ln -s public/ppt-assets ppt-assets
  echo "Linked ppt-assets -> public/ppt-assets"
fi

PORT="${1:-3000}"
echo "Food Chains & Food Webs: http://localhost:${PORT}/"
exec python3 -m http.server "${PORT}"
