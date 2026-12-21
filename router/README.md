# Router

The router decides what an agent loads for the task in front of it. It holds no rules and no steps of its own: it points at a [rulebook](../rulebooks/README.md) or a [skill](../skills/), and that file does the work.

Three pieces route:

- This table. [bootstrap.sh](bootstrap.sh) prints it into every session, after [working-with-me.md](../working-with-me.md), so the agent reads the matching rulebook even for content written in the middle of another task, such as a code comment inside a code change. Before the table it prints the Cutting section of [prs.md](../rulebooks/prs.md) in full, because those rules shape the work from the first edit, and the row for a PR is reached only once the diff is written.
- The `rules` skill, which carries the same pointer for a session that missed the bootstrap text.
- Each skill's own `description`, which the agent matches against the task. Skills need no row here.

| When | Read |
|---|---|
| Starting substantial work, or the user asks for deep work: an analysis, a design, a research question, a bug whose cause is unknown | [deep-work.md](../rulebooks/deep-work.md) |
| Writing any prose: docs, reports and replies to the user, PR text, issues | [writing.md](../rulebooks/writing.md) |
| Writing text a user reads in an app's UI: labels, buttons, descriptions, empty states, errors | [ui-copy.md](../rulebooks/ui-copy.md) |
| Making a page for the user to read: a report, an explainer, a diagram, a comparison | [pages.md](../rulebooks/pages.md) |
| Opening or editing a PR, or telling the user what a PR changed | [prs.md](../rulebooks/prs.md) |
| Writing or editing a code comment | [comments.md](../rulebooks/comments.md) |
| Designing an interface: a function, class, module, or service API | [abstraction.md](../rulebooks/abstraction.md) |
| Writing or changing a doc under `docs/` that says what a project's users need, what the product is, or how it is built | [project-docs.md](../rulebooks/project-docs.md) |
| Drawing a component boundary, or choosing how components depend on and talk to each other | [architecture.md](../rulebooks/architecture.md) |
| Changing code in a way a later consumer depends on, or reading data another process wrote | [engineering.md](../rulebooks/engineering.md) |
| Writing or changing a test | [testing.md](../rulebooks/testing.md) |
| Designing how software we ship gets a credential or secret | [security.md](../rulebooks/security.md) |
| Writing an `AGENTS.md` or `CLAUDE.md` | [agents-md.md](../rulebooks/agents-md.md) |
| Writing or editing a skill | [skills.md](../rulebooks/skills.md) |
| Writing a new rulebook | [rulebooks.md](../rulebooks/rulebooks.md) |

The repo's own `CLAUDE.md`, `AGENTS.md` and docs take precedence over zstack where they disagree. When the repo has its own rulebook for the same kind of content, read that one first, and use zstack only for what it leaves open.
