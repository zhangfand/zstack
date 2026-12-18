---
name: respond-to-review
description: Settle every review comment on a PR without letting it grow past its scope, then close the loop in one reply. Use when the user asks to address review comments.
---

# Respond to review feedback

Settle every finding within the PR's original scope.

- **Defect introduced by this PR.** Fix it here. Follow [testing.md](../../rulebooks/testing.md) for code fixes. Correct inaccurate prose directly, including the PR description.
- **Existing defect that makes this PR incorrect or unsafe.** Open a separate PR off the base branch, using a new session when available. Add a **Blocked by** line linking it in this PR's description.
- **Other real defect.** File a bug issue unless one exists.
- **Other feedback.** Decline it with a reason.

In one short reply, say what changed, what did not, and why.

If the issue this PR closes looks wrong, ask the user. Never edit that issue.
