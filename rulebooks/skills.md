# Skills

Overprescribed workflows can make an agent follow a worse path than it would choose unaided. Apply [writing.md](writing.md) and keep repository instructions in [AGENTS.md](agents-md.md).

## Format

**Each skill has a `SKILL.md` with a matching directory name.** Frontmatter includes `name` and `description`.

**Mark a skill in trial as `experiment`.** Set `metadata.status: experiment` in its frontmatter and tag it in the README's skill list. Its method may change after any use. Remove the mark once runs stop changing it.

**Open with the end state.** Keep shared requirements in the body and link conditional material where needed. All links and named dependencies must resolve.

## Description

**Describe the trigger and outcome.** Spend most words on distinctive user phrases, artifacts or task moments, including implicit requests. Avoid generic triggers, internal terminology and redundant synonyms.

**State unexpected limits and side effects.** Examples include read-only reports and writes to shared systems.

**For manual invocation only, set `disable-model-invocation: true`.** Give the user a one-line summary.

**Change triggers only after a missed or false activation.**

## What to keep

**Keep only instructions that change behavior.** Omit defaults, lookups and repeated rules. Link the authoritative source. Automate enforceable checks.

**Specify the result and the completion test.** Prescribe a command or sequence only when the correct path is obscure or mistakes are costly.

**Keep skills portable.** Use neutral examples and leave project vocabulary, paths and commands in the project.

## Maintenance

**Remove obsolete safeguards and steps that worsen results.** A single bad session does not justify a rule.

**Address recurring corrections.** Change future behavior or record why the maintainer declined. Propose a skill for a recurring workflow without one.
