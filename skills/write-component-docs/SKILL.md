---
name: write-component-docs
description: Decide which components a product is built from, describe each one alone by its contract and its required interface, and write down what holds between them. Use when the user wants the architecture or the components of a product designed or written down, asks which part owns a decision, wants to write down what a component promises or is responsible for, or wants agents to stop guessing what belongs where. Also use when a change adds a component or changes a contract in a repo that already has these docs. Thinks the design through before the person sees it, changes no code, and writes no line the person has not agreed to.
---

# Write the component docs

The README tells the main story across components. Each standalone component doc defines its contract and required interface. `between-components.md` holds relationships. Every decision has one owner.

## Gather

1. Read [project docs](../../rulebooks/project-docs.md) and the local component guide. Follow [local guide rules](../../rulebooks/project-docs.md#in-each-project) with the [component template](templates/writing-guide.md). Default to `docs/components/`.
2. Start with [product docs](../write-product-docs/SKILL.md). Ask only for missing product constraints, expected changes and guarantees the product must keep. Gather [current callers](../../rulebooks/engineering.md) as evidence. Keep them outside the contract.
3. Apply [architecture](../../rulebooks/architecture.md), [abstraction](../../rulebooks/abstraction.md) and [deep work](../../rulebooks/deep-work.md). Compare how established systems divide the same responsibilities and why.

## Think it through

1. Compare viable decompositions against real cases. Trace every action and requirement to exactly one owner per decision. Take conflicting requirements or missing actions back to the user.
2. Simulate expected changes. Reconsider boundaries when a decision spans components. For a failing case, redesign against all cases before proposing an exception.
3. State each purpose without “and”. Test removing a component, dropping inherited conventions, finding an undecidable contract case and enforcing shared behavior through one entry point.
4. Give a fresh subagent only the product docs and drafts. Ask for weak points, allowing none. Resolve each by redesign, a one-sentence answer or a product question. Repeat with a fresh reviewer after each boundary change until a round changes no purpose.

## Agree

1. Present one screen with purposes, the case defeating each alternative, the hardest case and its resolution, and product assumptions.
2. Show one doc at a time with one reasoned design. Leave product choices to the user. Recheck corrections against the entire design.
3. Write only agreed decisions. Leave code unchanged. Use [check-contracts](../check-contracts/SKILL.md) for implementation drift.
