---
name: setup
description: Install or repair zstack on this machine for Claude Code and Codex. Never writes into a repo.
disable-model-invocation: true
---

# Set up zstack

Install at user scope only. Leave repositories, `~/.claude/CLAUDE.md` and `~/.claude/rules/` untouched.

1. Check `claude plugin list` for enabled `zstack@zstack`. If missing, run `claude plugin install zstack --marketplace zhangfand/zstack`. For development, register the working clone instead with `claude plugin marketplace add <path to clone>`. In containers without GitHub SSH keys, set `CLAUDE_CODE_PLUGIN_PREFER_HTTPS=1` first.
2. In `~/.claude/settings.json`, set `extraKnownMarketplaces.zstack.autoUpdate` to `true`. Preserve `source`.
3. Use the zstack marketplace's `installLocation` in `~/.claude/plugins/known_marketplaces.json` as the root. Without Claude Code, use a `zhangfand/zstack` clone.
4. If `~/.codex` exists, run `sh <root>/scripts/setup-codex.sh <root>`. It owns only the marked zstack block in global `AGENTS.md` (`AGENTS.override.md` takes precedence) and `~/.agents/skills/zstack-*` links.
5. Quote script output and report changes and remaining user actions.

Repeat on new machines. Cloud setup scripts need only plugin installation and the Codex script. Refresh the Codex snapshot after adding skills or rulebooks. To opt out per repo, the user sets `"enabledPlugins": {"zstack@zstack": false}` in `.claude/settings.local.json`.
