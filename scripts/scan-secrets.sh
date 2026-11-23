#!/usr/bin/env bash
# Server-side secret pattern check used by CI (DEMO-03 step 7). Prints file names only, never the matched text.
set -euo pipefail
pattern='-----BEGIN [A-Z ]*PRIVATE KEY-----|AccountKey=|DefaultEndpointsProtocol=|Password=[^;<]+;'
hits=$(git ls-files -z | xargs -0 grep -lIE -e "$pattern" -- 2>/dev/null | grep -v '^scripts/scan-secrets.sh$' || true)
if [ -n "$hits" ]; then echo "Secret-like content found in:"; echo "$hits"; exit 1; fi
echo "No secret-like content found."
