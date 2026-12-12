---
name: write-component-docs
description: Decide which components a product is built from, describe each one alone by its contract and its required interface, and write down what holds between them. Use when the user wants the architecture or the components of a product designed or written down, asks which part owns a decision, wants to write down what a component promises or is responsible for, or wants agents to stop guessing what belongs where. Also use when a change adds a component or changes a contract in a repo that already has these docs. Thinks the design through before the person sees it, changes no code, and writes no line the person has not agreed to.
---

# Write the component docs

Goal end-state: the repo holds a `README.md` that tells the product's main story across the components, one doc per component, and one doc named `between-components.md`. Each component doc describes one component alone, in words the person agreed to, and names no other component. Every decision the product needs has exactly one component that owns it.

These docs are the components layer of [project-docs.md](../../rules/project-docs.md). Read it first.

The docs go in `docs/components/` unless the repo already has a place for them.

## The rules live in the repo

**The form of these docs is the repo's own, in `docs/components/writing-guide.md`.** Read it before writing a line. A teammate who does not have zstack follows the same rules.

**A repo without a guide gets one from here, once.** Write [templates/writing-guide.md](templates/writing-guide.md) into the folder, in the language of the repo's docs, with the templates it links to placed inline. Where the repo has no `docs/README.md`, write one from [project-docs.md](../../rules/project-docs.md), without its sources. After that the repo's copy is right, and it is not copied again.

**A rule the person changes for this repo changes the repo's guide.** When the rule should hold in every project, change the template here too.

## Gather

**The design starts from what the product must do.** Read the product docs that [write-product-docs](../write-product-docs/SKILL.md) writes. Where the repo has none, get the product's constraints from the person first.

**The person judges a cut by [architecture.md](../../rules/architecture.md) and [abstraction.md](../../rules/abstraction.md).** Read both before the first cut.

**Do the deep work of [deep-work.md](../../rules/deep-work.md) here.** The rawest material is the product docs. Current practice is how known systems cut the same problem, and why. The proof is the fresh agent's attack in [Think it through](#think-it-through).

**Today's code shows what is, not what should be**, per [engineering.md](../../rules/engineering.md). For a component that exists, collect what code outside it uses of it today. A caller is evidence for a contract item, and never part of one.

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

**Ask of the cut what the person would ask.**

- What does each component own, a decision or a guarantee, in one sentence without "and"?
- What is the design with one component fewer, and what does that design lose?
- Which line is here because the code does it today or because designs usually have it, and not because the product needs it?
- Which real case can a component's contract not decide?
- What must every component do in the same way, and which one entry makes that hold?

**A fresh agent attacks the result.** Give a subagent the product docs and the drafts, and none of your reasoning. Ask it for the weakest points, and tell it that "none" is an answer. Each point changes the design, gets an answer in one sentence, or is a question about the product.

**After a change to the cut, a new fresh agent attacks again.** Stop when a round changes no component's purpose.

## Agree

**Show the cut first, on one screen.** It holds each component with its purpose sentence, each cut that lost with the case that beat it, the hardest case with how the design decides it, and each thing the design assumed about the product. The reasoning stays out, and the person can ask for it.

**Then show one doc at a time.**

**Give one design, with its reasons.** A choice goes to the person only when it depends on what they want from the product.

> Prefer: "A removed member's person is deleted. If it were kept, inviting someone else with the same account would find the old person."
> Over: "Should a removed member's person be kept or deleted?"

**While the person is still weighing a choice, change no doc.** Change it when they have decided.

**A correction from the person is a new case.** Walk it through the whole design, as [Think it through](#think-it-through) says.

## Keep the docs true

**[check-contracts](../check-contracts/SKILL.md) finds where the code breaks a contract.**
