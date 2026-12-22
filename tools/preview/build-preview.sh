#!/usr/bin/env bash
# Assemble the temporary PR #39 test copy: only the files the public site publishes
# (same exclusions as _config.yml), marked "noindex" and with a visible test banner,
# plus a fictional sample backup. Never used for production.
#   bash tools/preview/build-preview.sh _preview
set -euo pipefail
OUT="${1:-_preview}"
rm -rf "$OUT"; mkdir -p "$OUT"
git ls-files -z \
  | grep -zv -E '^(docs|tools|app|store|\.github)/|^(README\.md|UPGRADE-NOTES\.md|SECURITY\.md|package\.json|package-lock\.json|_config\.yml)$|^[^/]*\.txt$' \
  | xargs -0 cp --parents -t "$OUT"
# Keep search engines and AI crawlers out of the test copy.
printf 'User-agent: *\nDisallow: /\n' > "$OUT/robots.txt"
BANNER='<div role="note" style="background:#5b2a86;color:#fff;font:600 15px/1.4 system-ui,sans-serif;padding:8px 12px;text-align:center">Test copy of SOS for PR #39. Use fictional information only. This is not the official site.</div>'
find "$OUT" -name '*.html' -print0 | while IFS= read -r -d '' f; do
  BANNER="$BANNER" perl -0pi -e 's#<head>#<head><meta name="robots" content="noindex, nofollow">#; s#(<body[^>]*>)#$1$ENV{BANNER}#' "$f"
done
mkdir -p "$OUT/test-data"
cp tools/preview/sos-fictional-test-backup.json "$OUT/test-data/"
cat > "$OUT/test-data/index.html" <<'HTML'
<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex, nofollow"><title>SOS PR #39 test data (fictional)</title>
<style>body{font:17px/1.5 system-ui,sans-serif;max-width:40rem;margin:0 auto;padding:16px}a.btn{display:inline-block;background:#0b2a5b;color:#fff;padding:12px 16px;border-radius:8px;text-decoration:none}code{font-size:18px;background:#eee;padding:2px 6px}td{padding:4px 8px;vertical-align:top}</style></head>
<body><h1>Fictional test data</h1>
<p>Everything here is made up. Phone numbers 555-0100 to 555-0199 are reserved for fiction.</p>
<h2>Ready-made backup file</h2>
<p><a class="btn" href="sos-fictional-test-backup.json" download>Download the sample backup</a></p>
<p>Passphrase: <code>maple river lantern 42</code></p>
<p>It holds 3 contacts (Test Ann, Zoë Müller, Dr. Sample Clinic), a medical form (Sam Sample; allergies "penicillin TEST") and one inventory note ("Lantern TEST").</p>
<h2>Data to type in yourself</h2>
<table><tr><td>Contacts</td><td>Test Ann, 555-0101, note "Neighbor"<br>Zoë Müller, 555-0102</td></tr>
<tr><td>Medical form</td><td>Allergies "penicillin TEST"; Medications "metformin 500 mg TEST"</td></tr>
<tr><td>Inventory</td><td>"Lantern TEST"</td></tr>
<tr><td>Passphrase A</td><td><code>correct horse battery</code></td></tr>
<tr><td>Passphrase B</td><td><code>café crème brûlée</code></td></tr></table>
<p><a href="../index.html#backup">Open the test copy's backup page</a></p>
</body></html>
HTML
echo "built $OUT: $(find "$OUT" -type f | wc -l) files"
