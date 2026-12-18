# Engineering

These failures can survive lint, type checks and tests.

## Traps

**Migrate with expand–migrate–contract.** Preserve existing interfaces, schemas and contracts until consumers migrate. Land breaking changes last or behind a switch.

**Keep development-only paths out of production.** Prefer existing configuration switches. Seed data and fixtures in setup scripts.

**Exercise user-visible changes through the real interface.** Verify the intended behavior in the browser, API or CLI.

**Reparse data at every process boundary.** Readers share the writer's validator for stored rows, files, messages and requests. Treat invalid values as absent.

**Fail fast and loudly on invariant violations.** Report diagnostic context at detection. Handle expected conditions explicitly and log or count them. Never swallow errors. If classification is uncertain, clarify the invariant.

**Remove invalidated [comments](comments.md#when-to-cut), docs and rules in the same change.**

**Use contracts to decide responsibilities.** Where contracts are silent, reason from the goal. Existing code documents current behavior only.
