# Testing

Tests that mirror the implementation can miss bugs and break on refactors.

**Write black-box tests.** Assert observable behavior through public APIs.

**Use an independent test oracle.** Derive expected results from requirements.

**Use test doubles only at external boundaries.** Run your own code for real. Use a fake clock for time-dependent behavior.

**Treat poor testability as design feedback.** Revisit the [abstraction](abstraction.md) before complicating the test.

**Use risk-based testing.** Prefer no test over one that violates these rules.

**Every bug fix needs a regression test.** Run it on the old code to verify it fails for the right reason, then confirm it passes with the fix.

**Change a failing test only when the intended behavior changes.** Never weaken assertions or skip tests just to get green.
