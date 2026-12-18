# Pull Requests

A diff can hide intent, risks and evidence. Follow [writing.md](writing.md).

## Cutting

**Separate refactors from behavior changes.**

**Aim for fewer than 400 changed lines per PR.** Removing a deprecated feature may exceed that limit only for edits the deletion requires.

**Each PR must merge independently and leave main working.**

## Tracking

**Start multi-PR work with one tracking issue.** Map each work item to its target doc line, such as `W2: one session per user (sessions.md, S3)`.

**Name the delivered items in every PR.** Use “Part of #123, W1 and W2” and “Closes #123” for the last PR.

**Update the issue before changing course in code.** Reviewers flag changes outside the named items.

## Title

**Use Conventional Commits.** Write `<type>[(<scope>)][!]: <subject>` with lowercase type and scope. Allowed types are `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style` and `test`.

**Name one change a teammate would notice.** Keep the subject under about 60 characters. For fixes, name the problem resolved.

## Body

**Keep the body within 30 lines excluding screenshots.** Include all five sections in order when applicable. Omit empty sections and placeholders.

| Section | Budget | Content |
|---|---|---|
| Why | 1–3 sentences | Open with the problem. |
| Sketch | One block, about 10 lines | Show an API diff, call tree, component tree or file tree. For refactors this defines the target structure. |
| Scope | Up to 3 bullets | State coverage. Give each deferral a reason or pointer. Name any real alternative and why it lost. |
| Merge danger | 1–2 lines | Identify affected systems, irreversible effects, revert limits and why merging is safe. |
| Evidence | Up to 3 bullets | Give scenarios and outcomes. Mark “fails without the change” where true. Mention routine CI only when its checks change. |

**Show visible changes at phone (390×844) and desktop (1280×900) sizes.** Paste both screenshots into the PR. Never commit them.

## Tracking issue

**Close only when every linked target holds in code.** Keep one checklist. Split off only items needing separate discussion.

**Keep stable literal IDs and never reuse them.** Link each delivering PR and tick its item on merge.

```markdown
## Situation
State the problem in plain language before naming code.

## Target
Link each target, e.g. sessions.md S3 requires one session per user.

## Work items
- [ ] W1: key sessions by user (S3) — #PR
- [ ] W2: migrate existing sessions (S3) — #PR

## Not in this change
- Session expiry stays as it is, tracked in #456.
```
