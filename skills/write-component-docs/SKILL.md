---
name: write-component-docs
description: Decide which components a product is built from, and describe each one alone, what it is for, what always holds inside it, what it promises and what it needs. Use when the user wants the architecture or the components of a product designed or written down, asks which part owns a decision, or wants agents to stop guessing what belongs where. Also use when a change adds a component or changes what one promises in a repo that already has these docs. Thinks the design through before the person sees it, changes no code, and writes no line the person has not agreed to.
---

# Write the component docs

Goal end-state: the repo holds one doc per component and a `README.md` that lists them. Each doc describes one component alone, in words the person agreed to, and names no other component. Every decision the product needs has exactly one component that owns it.

The docs go in `docs/components/` unless the repo already has a place for them. Start each file from [templates/component.md](templates/component.md) or [templates/README.md](templates/README.md).

## Gather

**The design starts from what the product must do.** Read the product docs that [write-product-docs](../write-product-docs/SKILL.md) writes. Where the repo has none, get the product's constraints from the person first.

**The person judges a cut by [architecture.md](../../rules/architecture.md) and [abstraction.md](../../rules/abstraction.md).** Read both before the first cut.

**Today's code is evidence, not the target**, per [engineering.md](../../rules/engineering.md).

**Ask the person only what is theirs to know and the product docs do not say:** which parts of the product will change, and what it must never lose. A question about the design is yours to answer.

## Think it through

The person reads a design that survived this section, never a first draft. The first cut that works is rarely the best one, and one question from the person usually finds a better one. Ask those questions yourself, before the person has to.

**Let cases choose between cuts that could each be right.** Variants of the best cut count. A cut made only to lose does not.

> Prefer: "Cut B loses. Removing a member changes three components there, and one in cut A."
> Over: one cut, with a list of its advantages.

**Walk every action and every requirement of the product docs through the cut.** For each one, name the single component that makes each decision on the way. A decision with two owners, or with none, sends you back to the cut.

**A fault that no cut can fix is a fault of the product docs.** Two requirements that collide, or an action that is missing, goes to the person as a question about the product. No component doc settles it.

> Prefer: "Requirement 3 says the owner never sees the result. Requirement 4 moves the gap on at once, which shows the result. Which one gives way?"
> Over: an accepted limit in one component that breaks a "Never" of the product.

**Walk through the changes the person expects.** A change that touches many components shows a decision that is spread over them.

**When a case breaks the design, derive the design again from all the cases.** A component, an exception or a section added for that one case is a patch.

> Prefer: a mail's sender line must never sign anyone in, so the meaning of "account" is drawn again, and sign-in and mail get separate accounts.
> Over: a new rule in one component, "except when the account is a mail sender".

**Ask of every component what the person would ask.**

- What does it own, a decision or a guarantee, in one sentence without "and"?
- What is the design with one component fewer, and what does that design lose?
- Which line is here because the code does it today or because designs usually have it, and not because the product needs it?
- Which real case can its constraints and promises not decide?

**A fresh agent attacks the result.** Give a subagent the product docs and the drafts, and none of your reasoning. Ask it for the weakest points, and tell it that "none" is an answer. Each point changes the design, gets an answer in one sentence, or is a question about the product.

**After a change to the cut, a new fresh agent attacks again.** Stop when a round changes no component's purpose.

## A component doc

**It names no other component.** Where it depends on something outside itself, it says under Needs what it needs, and not who gives it.

> Prefer: "An answer to: does this person still exist?"
> Over: "Sessions asks Accounts whether a person still exists."

**The purpose names the one thing the component owns.** Every later line serves it. A line that does not is in the wrong doc.

**A part that owns nothing is not a component.** A page, a request handler or a storage layer that decides nothing gets no doc.

**It uses the product's own word for a thing, and does not define it again.** Concepts holds only the words that this component adds.

> Prefer: "gap", the word of this product.
> Over: "item", the neutral word that a concept doc uses for it.

**A section with nothing to say is left out.**

**Constraints are few, and each decides real cases.** Many constraints are a sign of a wrong cut, or of an exception that should be split from the general case.

**A promise follows [write-promises](../write-promises/SKILL.md#a-promise).** A component that is not built has no callers yet, so it promises what the product docs need of it.

**A decision is written down only where an agent would likely choose otherwise and a wrong choice is costly to undo.** Everything else is left to the agent that builds the component.

**Once a component exists in code, each promise says how far it can be trusted**, and a line that the code does not keep ends with "Not yet true". A design ahead of its code carries no marks.

## Agree

**Show the cut first, on one screen.** It holds each component with its purpose sentence, each cut that lost with the case that beat it, the hardest case with how the design decides it, and each thing the design assumed about the product. The reasoning stays out, and the person can ask for it.

**Then show one component doc at a time.**

**Give one design, with its reasons.** A choice goes to the person only when it depends on what they want from the product.

> Prefer: "A removed member's person is deleted. If it were kept, inviting someone else with the same account would find the old person."
> Over: "Should a removed member's person be kept or deleted?"

**A correction from the person is a new case.** Walk it through the whole design, as [Think it through](#think-it-through) says.

**The front matter of each doc carries `status`.** It is `draft` until the person agreed to every line in the doc, and `agreed` after that.

## Between components

**What several components do together goes in no component doc.** The walk-through finds these. The README lists each one in a line with the components that take part, under "Between components".

## Keep the docs true

**A change to what a component promises, needs or keeps changes its doc in the same pull request.**

**When the code and a doc disagree, the doc is right.** Fix the code, or ask the person to change the doc.

**When a change needs something of a component that its doc does not name, stop and ask the person.**

**The `AGENTS.md` in a component's folder has one line that points to its doc**, per [agents-md.md](../../rules/agents-md.md).
