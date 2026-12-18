---
name: check-contracts
description: Find where code breaks a component's contract, mark each place, and get the person's verdict on each. Use when the user asks whether a component still keeps its contract, its promises or its target design, asks to check code against the component docs, or schedules such a check. Adds only marker comments until the person gives a verdict.
---

# Check a component against its contract

Every breach has a marker on the default branch. The user gets counts by item and one decision at a time.

## Find

1. Compare implementation and callers against the [contract](../write-component-docs/SKILL.md), including use of unoffered capabilities. Identify the exact lines and clause they contradict. Mark ambiguous cases `unclear`.
2. Use search to decide import/export constraints and locate other cases for inspection. Skip only what automated checks fully enforce.
3. Remove obsolete markers. Do not report known cases again. Compare unmarked lines with the last merged marker PR to distinguish earlier misses from new breaches.

## Record

If repository comment rules would remove markers, ask the user to amend those rules before adding any.

```
// BREAKS <component>.<item> (<state>): <one sentence on what breaks>
```

Place one single-line marker per breach immediately above the decisive line, even for multiple breaches there. Use the contract owner's vocabulary and item name, or `<component>#<number>` for numbered items. Describe the contradiction only.

Use `undecided`, `unclear` or the verdict. If the item specifies a remedy, apply that verdict and report it in one line without asking. A prohibition alone leaves the remedy open.

Reuse one branch and update any open marker-only PR. Describe coverage and omissions. Enable auto-merge where allowed without requiring user review.

## Ask

Keep silent on scheduled runs with no new findings. Otherwise lead with one line giving counts by item, question count and unread areas. Give locations on request.

Group markers by decision. Ask one question at a time, ambiguities first, then largest group. In about 100 words cover current behavior in plain language, dependents and reasons, the recommended verdict with its clause and the cost of the likeliest alternative. Omit code names. Accept other answers too.

- **keep** changes code to comply.
- **grow** expands the contract to permit current behavior.
- **move out** relocates the responsibility.
- **not a breach** clarifies the wording.

## Fix

Start a separate fix PR immediately per verdict group. Remove its markers and follow repository merge rules. Encode reusable decisions in the contract, always for **grow** and **not a breach**. If blocked, keep the verdict and dependency in each marker.
