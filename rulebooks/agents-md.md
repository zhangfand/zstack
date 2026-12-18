# AGENTS.md Files

Repeated guidance goes stale and loads on every turn. Follow [writing.md](writing.md#structure).

## Format

**Use `AGENTS.md` exclusively in repositories.** Avoid `CLAUDE.md`, `CLAUDE.local.md` and symlink aliases, which can hide nested instructions. The user-level `~/.claude/CLAUDE.md` and its dotfiles copy are exceptions. Run `sh hooks/agents-md.sh check` to find conflicts.

**Put each instruction at the closest shared directory root.** Use the repository, package or directory path as the H1. Nested files add only local differences.

**Limit the root file to 80 lines and nested files to 50.** Allow a short orientation only for roles the environment cannot reveal. Follow with optional `## Playbook` and `## Traps`, in that order. Delete empty files.

**Link sources instead of importing them with `@path`.** Keep values and recipes at their source. Allow fenced code only in Traps.

### Playbook

**Each bullet gives a condition and the next action.** Include only actions the agent would otherwise miss. Link task-specific procedures as skills and reference material under `docs/`.

### Traps

**A trap is a wrong default that passes type checks, lint and tests.** Start each paragraph with the wrong default in bold, then give the corrective action. Leave detectable failures to automated checks.

> Prefer: **Portals outside the shadow root lose styles.** Pass the root container to every portal.
> Over: **The app uses Shadow DOM.**

## Maintenance

**Keep only entries that prevent an identifiable failure.** Reassess after directory changes. Remove obsolete entries and relocate useful overflow behind a Playbook link.

**Cut noise when guidance gets ignored.** If an answered question recurs, rewrite or remove the ambiguous entry. Adopt recurring corrections or record the reason for declining.
