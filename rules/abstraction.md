# Abstraction

Misplaced decisions leak state and multiply wrappers. For relationships between parts, see [architecture.md](architecture.md).

## Ownership

**Group decisions by reason to change.** Separate independently changing decisions. Give each domain term one type with the same name.

**Put a decision with the state it needs.** Split mixed decisions across their owners. Create an abstraction for unowned decisions. Keep handlers, views and jobs focused on translation and delegation.

> Prefer: `subscription.isActive()`.
> Over: callers interpreting `status` and `expiresAt`.

**Enforce mandatory behavior in the owner.** Leave optional composition to callers. If skipping a step would be a bug, the owner must perform it.

## API

**Expose only results callers need, in domain types.** Hide storage, transport and decision logic.

**Offer atomic capabilities.** Remove redundant wrappers, flags and defaults. Promote composition only when callers cannot perform it safely, as with transactional writes.

**Name methods for their guarantees.** Effects, retry safety and failure semantics are part of compatibility even when signatures stay unchanged.

**Make illegal states unrepresentable.** Model correlated fields as discriminated unions.

**Parse once per input boundary.** Share one parser across entry points before storage or use. Reject unsupported combinations. Pass the parsed type inward. See [cross-process checks](engineering.md#traps).

**Events are public facts in the owner's vocabulary.** Add fields only. Never rename or remove them.
