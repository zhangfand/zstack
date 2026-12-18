#!/bin/sh
# Antigravity SessionStart hook: emits zstack bootstrap text and any CLAUDE.md
# violations in the active workspace as strict protojson.
set -eu
root="${PLUGIN_ROOT:-$(cd "$(dirname "$0")/.." && pwd)}"

cwd="$(python3 -c '
import json, sys
try:
    data = json.load(sys.stdin)
except Exception:
    data = {}
cwd = data.get("cwd") or ""
if not cwd:
    paths = data.get("workspacePaths") or []
    if paths:
        cwd = paths[0]
print(cwd)
')"

body="$(sh "$root/router/bootstrap.sh" "$root")"
if [ -n "$cwd" ] && [ -d "$cwd" ]; then
  warn="$(sh "$root/hooks/agents-md.sh" session "$cwd" || true)"
  if [ -n "$warn" ]; then
    body="$body

$warn"
  fi
fi

printf '%s' "$body" | python3 -c '
import json, sys
msg = sys.stdin.read()
print(json.dumps({"injectSteps": [{"systemMessage": {"systemMessage": msg}}]}))
'
