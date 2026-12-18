# Code Comments

Comments often repeat code or narrate a diff. Follow [writing.md](writing.md) with two exceptions. Comments allow contractions and semicolons. History words are fine when describing current behavior.

## Format

**Use exact code identifiers throughout the module.** Keep only facts a competent reader would otherwise miss.

### Module comment

**Link the governing doc and add only file-local context.** Put this comment at the top, detached from declarations.

### Boundary comment

**Document every non-default caller obligation or guarantee missing from the public signature.** Cover units, nulls, errors, effects, ordering, invariants, retries, thread safety, blocking, cancellation and ownership where relevant. Omit implementation details. If names and types suffice, omit the comment.

> Prefer: `/** The pool reuses the buffer on the next call. Copy it to retain it. */`
> Over: `/** Returns a buffer. */`

**State relationship invariants once.** Put them on the relationship type, or in the module comment for an inline field.

**Show an example only when callers would guess the input or output shape.** Write it with the contract before implementation. Treat it as illustrative.

### Body comment

**Reserve internal comments for hidden rationale, correctness or cost.** Explain enough of a difficult algorithm to verify its soundness and compare it with the code. Mention costs only when surrounding lines hide them.

**Always explain concurrency guarantees the API and types leave unenforced.** State the relevant ordering, lock discipline, shared-state ownership or cancellation invariant.

> Prefer: `// Only the session loop writes activeSessions, so this read needs no lock.`
> Over: `// Read activeSessions.`

## What to keep

**Describe current behavior.** Leave provenance, tickets and PRs to Git. Cite external constraints only while they govern this code.

> Prefer: `// After unref, the timer no longer keeps the process alive.`
> Over: `// This handler no longer retries because retries moved to the worker.`

## When to cut

**Remove stale comments in the change that invalidates them.** Delete other failing comments on sight without an issue.

**Give a rationale repeated at three sites one home.** Link the owning module or architecture doc. Use an ADR or concept entry only if it qualifies.

**Handle recurring review corrections under [rulebook maintenance](rulebooks.md#keeping-it-alive).**
