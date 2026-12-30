#!/usr/bin/env bash
# Assemble a temporary test copy for review: only the files the public site publishes
# (same exclusions as _config.yml), marked "noindex", with a visible test banner. Never used for production.
#   bash tools/preview/build-preview.sh _preview "Test copy of SOS for PR #56"
# The output folder must not exist yet (the CI runner starts from a clean checkout).
set -euo pipefail
OUT="${1:-_preview}"
LABEL="${2:-Test copy of SOS}"
mkdir "$OUT"
git ls-files -z \
  | grep -zv -E '^(docs|tools|app|store|\.github)/|^(README\.md|CLAUDE\.md|UPGRADE-NOTES\.md|SECURITY\.md|package\.json|package-lock\.json|_config\.yml)$|^[^/]*\.txt$' \
  | xargs -0 cp --parents -t "$OUT"
# Keep search engines and AI crawlers out of the test copy.
printf 'User-agent: *\nDisallow: /\n' > "$OUT/robots.txt"
BANNER="<div role=\"note\" style=\"background:#5b2a86;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:8px 12px;text-align:center\">$LABEL. Use fictional information only. This is not the official site.</div>"
find "$OUT" -name '*.html' -print0 | while IFS= read -r -d '' f; do
  BANNER="$BANNER" perl -0pi -e 's#<head>#<head><meta name="robots" content="noindex, nofollow">#; s#(<body[^>]*>)#$1$ENV{BANNER}#' "$f"
done
echo "built $OUT: $(find "$OUT" -type f | wc -l) files"
