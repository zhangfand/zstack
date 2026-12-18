# Architecture

Independent changes can split ownership and create drift. Shape [abstractions](abstraction.md) around quality attributes, infrastructure and teams.

## Ownership

**Give each decision one owner.** Redraw boundaries when a decision is split. Consumers import the owner's types.

## Communication

**Choose calls or events by dependency direction.** Call for an action or answer. Publish an event when the owner should remain independent of consumers.

> Prefer: billing publishes `PlanChanged` for subscribers.
> Over: billing calls `notifier.sendPlanEmail()`.

**Follow [migration rules](engineering.md#traps) for existing APIs.**
