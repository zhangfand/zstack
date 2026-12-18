---
name: babysit-pr
description: Keep a PR mergeable until it is reviewed clean, green, and conflict-free, or blocked by another PR.
argument-hint: [pr]
disable-model-invocation: true
---

# Babysit a PR

Watch $ARGUMENTS or, by default, the current branch's PR. Run [respond-to-review](../respond-to-review/SKILL.md) on each new review round, fix CI failures caused by the diff, and resolve conflicts with the base branch. Leave merging to the user.

Keep the watcher active or schedule the next check before ending each turn. Stop watching in these cases.

- **Ready.** CI is green, the branch merges cleanly, and the PR has approval or a review round raised no new findings. Report the outcome.
- **Blocked by another PR.** Name it and tell the user to rerun `/babysit-pr` after it merges.
- **Needs a user decision.** Stop and ask.
