# zstack

A personal development flow for working with coding agents: the rules and skills that hold in any repo. Project-specific rules stay in each project's own `AGENTS.md` and `docs/`.

## Install

In Claude Code:

```
/plugin marketplace add zhangfand/zstack
/plugin install zstack@zstack
```

Then run `/zstack:setup`. It turns on marketplace auto-update and the Codex side.

In Antigravity, symlink a clone into `~/.gemini/config/plugins/zstack`:

```sh
ln -sfn <path to zstack clone> ~/.gemini/config/plugins/zstack
```

## Layout

zstack has three layers. The router dispatches, skills document workflows, and rules hold judgments. Beside them, [`working-with-me.md`](working-with-me.md) says how I work, and every session reads it in full.

- [`router/`](router/README.md): what to load for a task.
  - [`README.md`](router/README.md): the table from kind of content to rulebook, and the precedence rule.
  - [`bootstrap.sh`](router/bootstrap.sh): prints `working-with-me.md`, the rules for cutting work into PRs, and the table into every session. The SessionStart hook in [`hooks/`](hooks/) runs it, and [`scripts/setup-codex.sh`](scripts/setup-codex.sh) writes the same text into the Codex `AGENTS.md`.
- [`hooks/agents-md.sh`](hooks/agents-md.sh): keeps agent instruction files named `AGENTS.md`. It lists a repo's `CLAUDE.md` files at session start and blocks the agent from writing one.
- [`skills/`](skills/): procedures the agent runs on some tasks. Each one routes itself through its description.
  - `rules`: load the matching rulebook before writing. It is the router's entry point for a session that missed the bootstrap text.
  - `respond-to-review`, `babysit-pr`: drive a PR through review and CI.
  - `ddd`: build a shared domain language with a person as the domain expert.
  - `choose-names` (experiment): choose or check a name by deciding the concept first, then saying the name in full sentences about real events.
  - [`delegate-to-codex`](skills/delegate-to-codex/SKILL.md) dispatches parallel Codex Cloud tasks through the [Cloudflare MCP server](codex-worker/README.md).
  - `design-change` (experiment): find the smallest interface that does the job of a code change, have it judged with `review-design`, and agree on it with the person before building.
  - `review-design` (experiment): judge a design that someone else wrote. Its criteria stay out of `design-change`, so that a designer does not design for the test.
  - `eval-driven-skill`: turn a recurring task into a skill, built on prior art and tested on the real tool.
  - `pursue-goal`: turn an ambiguous goal into acceptance checks agreed with the person, then build and evaluate until every acceptance check passes.
  - `write-product-docs`: describe what a product does as independent concepts plus the requirements between them. The rules for the docs' form are written into the repo.
  - `write-component-docs`: decide which components a product is built from, describe each one alone by its contract and its required interface, and write down what holds between them.
  - `check-contracts`: find where code breaks a component's contract, mark each place, and get the person's verdict on each.
  - `contract-to-properties` (experiment): turn what a component promises its users into checkable properties, split into promises, the premises they rest on and the component's rules at its edge. Gives the person a one-screen decision page and agents a reference for models and tests.
  - `restructure-with-effect` (experiment): redesign TypeScript code around Effect's structures, starting from what lives and ends together, instead of translating it line by line.
  - For existing code, three skills run backward through the same layers, cut first, simplify second. [Why and how they relate](skills/README-existing-code.md).
    - `cut-requirements`: dig the requirements out of the code, price each one, and get the person's keep, drop or narrow decision. Kept requirements become product docs.
    - `analyze-accidental-complexity`: measure how far the code exceeds what its confirmed requirements need, against a reference model written without seeing the code. Its design hypotheses feed `write-component-docs`.
    - `remove-code-smells`: find smells whose fix makes the code smaller, as a queue of small refactoring PRs. With component docs, `check-contracts` replaces it.
  - `setup`: install or repair zstack for Claude Code and Codex on this machine.
- [`rulebooks/`](rulebooks/README.md): rulebooks, one per kind of content.
  - [`deep-work.md`](rulebooks/deep-work.md): how to do a substantial task: find the cause, learn current practice, prove the result.
  - [`writing.md`](rulebooks/writing.md): prose rules for docs, PR text, issues, and comments.
  - [`prs.md`](rulebooks/prs.md): PR title and a short PR body.
  - [`comments.md`](rulebooks/comments.md): when a code comment exists and what it says.
  - [`engineering.md`](rulebooks/engineering.md): traps that pass every gate.
  - [`abstraction.md`](rulebooks/abstraction.md): designing one interface, at any scale.
  - [`architecture.md`](rulebooks/architecture.md): how components own decisions, depend on, and talk to each other.
  - [`project-docs.md`](rulebooks/project-docs.md): the layers of a project's docs and what holds between them.
  - [`agents-md.md`](rulebooks/agents-md.md): the format of `AGENTS.md` files and what to keep in them.
  - [`skills.md`](rulebooks/skills.md): the format of skills and what to keep in them.
  - [`rulebooks.md`](rulebooks/rulebooks.md): how to write a new rulebook.

## Using it from a repo

zstack is installed per machine, never per repo, so it works in repos you do not own and nothing gets committed.

| Situation | Do this |
|---|---|
| Any repo | Nothing. zstack applies. |
| The repo has its own `CLAUDE.md`, `AGENTS.md`, or rulebooks | Nothing. The repo wins where the two disagree, and its rulebook is read first. |
| zstack clashes with a repo | Set `"enabledPlugins": {"zstack@zstack": false}` in that repo's `.claude/settings.local.json`. |
| You want a personal note for one repo | Leave it to the agent's memory. A `CLAUDE.local.md` stops Claude Code from reading `AGENTS.md`. |
| You want to find `CLAUDE.md` files in a repo | Run `sh <zstack root>/hooks/agents-md.sh check`. Every session also lists them at start, and the agent cannot write a new one. |
| A cloud environment | Put step 1 of `/zstack:setup` in the environment's setup script. Cloud sessions do not load the plugins on your machine. |
