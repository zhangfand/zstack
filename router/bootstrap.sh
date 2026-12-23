#!/bin/sh
# Prints the always-on zstack context. Claude Code adds it at session start;
# scripts/setup-codex.sh writes the same text into the Codex AGENTS.md.
# Usage: bootstrap.sh [zstack root], defaulting to $CLAUDE_PLUGIN_ROOT or $PLUGIN_ROOT.
set -eu
root="${1:-${CLAUDE_PLUGIN_ROOT:-${PLUGIN_ROOT:-}}}"
if [ -z "$root" ] || [ ! -f "$root/router/README.md" ] || [ ! -f "$root/working-with-me.md" ] || [ ! -f "$root/rulebooks/prs.md" ]; then
  echo "bootstrap.sh: pass the zstack root, or set CLAUDE_PLUGIN_ROOT or PLUGIN_ROOT" >&2
  exit 1
fi
# The rules for cutting work into PRs are printed in full, not only linked: an
# agent that reads them when it opens the PR has already written the diff.
cutting=$(awk '/^## /{on = ($0 == "## Cutting")} on && !/^## /' "$root/rulebooks/prs.md" | sed '/./,$!d')
if [ -z "$cutting" ]; then
  echo "bootstrap.sh: rulebooks/prs.md has no Cutting section" >&2
  exit 1
fi
tracking=$(awk '/^## /{on = ($0 == "## Tracking")} on && !/^## /' "$root/rulebooks/prs.md" | sed '/./,$!d')
if [ -z "$tracking" ]; then
  echo "bootstrap.sh: rulebooks/prs.md has no Tracking section" >&2
  exit 1
fi

cat <<TEXT
# zstack

zstack is the user's personal development flow, installed for every repo. Its rulebooks are in $root/rulebooks and its skills in $root/skills.

## Working with the user

The user wrote these lines about how they work, so "I" is the user. They hold for every task.

TEXT
# The lines come from working-with-me.md, so this text never drifts from it.
# Its sections sit one level deeper here, under "Working with the user".
sed -n '/^## /,$p' "$root/working-with-me.md" | sed 's/^## /### /'
cat <<TEXT

## Cutting work into PRs

These rules apply from the first edit.

TEXT
# The rules come from rulebooks/prs.md, so this text never drifts from it.
printf '%s\n' "$cutting"
cat <<TEXT

## Tracking work across PRs

These rules also apply from the first edit. The template is in $root/rulebooks/prs.md, under Tracking issue.

TEXT
printf '%s\n' "$tracking"
cat <<TEXT

## Rulebooks

Before writing any content in the table below, read the matching rulebook. That holds for content written in the middle of another task too, such as a code comment inside a code change.

TEXT
# The table and the precedence rule come from router/README.md, so this text
# never drifts from it. Links there are relative to router/.
sed -n '/^| When/,$p' "$root/router/README.md" | sed -E "s#\]\(\.\./#]($root/#g"
