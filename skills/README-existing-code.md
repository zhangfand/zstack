# Skills for existing code

`cut-requirements`, `analyze-accidental-complexity` and `remove-code-smells` clean up code that already exists. This page says why they exist, how they fit together, and what is still open.

## Why

A large codebase full of tangled code needs a way to improve its architecture step by step, without first writing a full target design. Two ideas shaped these skills.

**Cut before simplifying.** Code complexity is essential complexity, which the requirements demand, plus accidental complexity, which the way of building adds. Removing a requirement removes both. Simplifying code that will later be deleted is wasted work. So requirements come first, then design.

**Subtract, don't add.** Merging copies of one decision, deleting dead code, and making bad states impossible to write each move a design in the right direction, whatever the final design turns out to be. A new abstraction can be the wrong one. These skills ship subtractions as small PRs and hold additions back as hypotheses until evidence confirms them.

## How they relate

The forward skills start from a target and write it down. These start from code and work back to a target, one layer at a time.

| Layer | Forward: from a target | Backward: from existing code |
|---|---|---|
| Requirements | `write-product-docs` | `cut-requirements` |
| Design | `write-component-docs` | `analyze-accidental-complexity` |
| Check | `check-contracts` | `remove-code-smells` |

Each one is separate because a different party decides, and each runs on its own schedule.

- **`cut-requirements`**: the person decides. It runs when the product direction changes. It prices each requirement in code and asks whether to keep, drop or narrow it. It delivers the decisions, the deletion work and the kept requirements, written as product docs.
- **`analyze-accidental-complexity`**: judges whether the design is too complex for the confirmed requirements. It is expensive, so it runs when requirements change a lot. It writes a reference model without seeing the code and compares the two. It delivers subtraction moves and design hypotheses, which feed `write-component-docs`.
- **`remove-code-smells`**: judges design quality that does not depend on requirements. It is cheap and can run any time. It delivers a queue of small refactoring PRs. Once an area has component docs, `check-contracts` replaces it.

Findings flow back up. Copies of a rule that disagree, and code that no requirement explains, go back to `cut-requirements` as questions for the person.

Every skill reports decisions and changes, not analysis. The first sentence says how many questions wait for the person and which change starts first.

## To do

- Run `cut-requirements` and `remove-code-smells` on their own. So far they have only run as parts of one combined skill.
- Isolation of the clean room only detects leaks, it does not prevent them. A cloud session cannot start a separate signed-in agent process, so the clean room runs as a subagent that can read the file system.
- Decide whether `analyze-accidental-complexity` should keep the reference model as its main yardstick, or switch to counting implementations per decision and make the model optional.
- Give `cut-requirements` a way to take usage data. Without it, "necessary" rests on issues and git history.
- Add rerun caching to `cut-requirements` and `remove-code-smells`, as `analyze-accidental-complexity` has in `caching.md`.
- From the first trial, in `analyze-accidental-complexity`:
  - Count code specific to one provider or platform separately. The reference model folds such variants into data.
  - Set one rule for splitting the reference model's shared code across requirements.
  - Define the area's boundary and what counts as a module.
  - Say how to read real code that no requirement traces to.
  - When the clean room finds contradictions in the requirements, send them back for clarification.
- Long steps should report progress in units, such as requirements done.
- `cut-requirements` prices requirements from a search-based trace, which can misattribute code: one price came out more than four times too high. Price from a function-level trace instead.
- From the second rerun, in `caching.md`: whether a re-trace reruns coverage; judging "code changed" per function, not per file; how to split a dropped requirement's trace; caching the area's file list; deepening a shallow clone before counting change frequency.
- From the first solo run of `remove-code-smells` (web, iOS and Android chat, 2026-12-20):
  - "Never adds a layer" and "one decision in several places" pull against each other: merging two copies of a 70-line send flow means a new shared hook or module. Say that moving existing code into one owner is a subtraction, and that only new behavior or a new concept counts as adding.
  - Step 1 asks for screenshots, but says nothing for when the product cannot run in the session. Say to mark each difference as read from code, and how much that lowers the evidence bar.
  - "Report back" says ask the questions one at a time, but also that the first sentence counts them. Say whether the first PR may be one that needs no answer, and where the full queue goes (a file in the user's notes repo was used).
  - Cross-platform: when the fix is "one owner on the server", it is usually new server structure, not a deletion, so it breaks the subtraction rule. Say whether such findings go to the queue or straight to `analyze-accidental-complexity`.
  - Cross-platform: the server can hold a fourth copy of a client rule (unread count). Say to check the server as a copy, not only as the fix.
  - Ranking needs change frequency per copy and how often copies change together. Say how to get it, including deepening a shallow clone.
  - No guidance on finding copies across languages (TypeScript, Swift, Kotlin): name the search, such as shared event names, field names and doc comments that cite the other platform.
- Find the process itself by search: score a process by how well it improves a codebase's design across held-out cases, instead of tuning these skills by hand.
