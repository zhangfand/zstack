---
name: remove-code-smells
description: Find code smells in one area of a codebase whose fix makes the code smaller, and turn them into a ranked queue of small refactoring PRs. Use when the user asks to clean up an area, find duplicated logic, explain why the same thing behaves differently in different places, or wants safe refactors that need no target design. Needs no requirements or design docs. Read-only on the codebase until the user picks a PR to start.
---

# Remove code smells

End state: a ranked queue of refactoring PRs for the area, each under 400 changed lines and able to merge alone, plus a short list of questions for the user. The first PR is ready to start.

Only take smells whose fix removes code or makes a bad state impossible to write. This skill subtracts; it never adds a layer, a pattern or an abstraction. A fix that needs new structure goes to the report as a design hypothesis for [analyze-accidental-complexity](../analyze-accidental-complexity/SKILL.md). If the area has component docs, use [check-contracts](../check-contracts/SKILL.md) instead: a scattered decision is then a contract breach.

## What counts

- **One decision in several places** (duplicated code, shotgun surgery): the same rule, mapping or branch written more than once. In a UI, the same action implemented once per entry point. Across client platforms (web, desktop, mobile), the same product rule implemented in each client; its fix is usually one owner on the server or in a shared package. Layout and native controls that differ by platform for good reason are not smells.
- **Bad states that can be written** (primitive obsession): flags or loose fields that allow combinations the code then has to guard against.
- **Unused flexibility** (speculative generality): options, parameters, maps or loops over things that only ever have one value.
- **Dead code**: no caller, or a flag never set. Search every consumer before calling something dead, including clients in other packages and apps.

## Steps

1. **Find.** For each smell, record the places, their lines, and whether the copies behave the same. Run the product where possible and confirm user-visible differences with screenshots.
2. **Check what the user must decide.** Copies that behave differently need the user to pick the correct behavior, unless the differing case cannot occur, in which case make it impossible to write. Copies that only look alike may serve different requirements: if no requirement says they must match, ask before merging. Decide a low-stakes difference yourself, such as a rare corner case, and say why in the PR; ask only where users would notice. Ask the question with the largest user impact first, not the one the first PR needs. These questions go to the user, and to [cut-requirements](../cut-requirements/SKILL.md) when they are about whether a behavior should exist at all.
3. **Rank.** First by copies removed, then by lines removed times change frequency, divided by risk. Lines alone undervalue merging disagreeing copies, which often removes no net code.
4. **Queue.** For each PR: what changes, evidence, lines removed, whether users see a change, risk and size.

## Report back

The first sentence says which PR you will start with and how many questions are waiting. Then each question, one at a time. Give the full list of smells and their locations only when asked.
