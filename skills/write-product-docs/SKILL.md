---
name: write-product-docs
description: Describe what a product does as independent concepts plus the requirements between them, so that a person or an agent who never saw the chat history can continue the work. Use when the user wants the product's behavior written down, wants a project to move to another agent without losing context, or asks which concepts a product has. Also use when a change adds or changes product behavior in a repo that already has these docs. Describes behavior only, and writes no line the person has not agreed to.
---

# Write the product docs

Goal end-state: the repo holds a `README.md` that says what the product is for, one doc per concept, and one doc named `between-concepts.md`. Together they say what the product does, in words the person agreed to. Every sentence about product behavior has exactly one place.

These docs are the product layer of [project-docs.md](../../rules/project-docs.md). Read it first.

The docs go in `docs/product/` unless the repo already has a place for product docs.

## The rules live in the repo

**The form of these docs is the repo's own, in `docs/product/writing-guide.md`.** Read it before writing a line. A teammate who does not have zstack follows the same rules.

**A repo without a guide gets one from here, once.** Write [templates/writing-guide.md](templates/writing-guide.md) into the folder, in the language of the repo's docs, with the templates it links to placed inline. Where the repo has no `docs/README.md`, write one from [project-docs.md](../../rules/project-docs.md), without its sources. After that the repo's copy is right, and it is not copied again.

**A rule the person changes for this repo changes the repo's guide.** When the rule should hold in every project, change the template here too.

## Find the concepts

**First ask the person what the product is for, in one sentence.**

What counts as a concept is in the repo's guide.

## Agree

**Propose a few lines at a time, and let the person decide each one.** Writing the docs exposes cases nobody decided. Each one is a question for the person, and until it is answered it stays under "Undecided".

> Prefer: "Undecided: what the sender sees when a message request is declined. Today the sender sees nothing."
> Over: a line the agent chose because the doc looked incomplete.

**Ask one question per message, with a blank line between its parts.** The parts are, in order: the question in bold, a short background paragraph, each answer as its own paragraph led by a bold letter, the recommendation in bold with its reason, and how to answer.

> Prefer:
> **Which concepts are core?**
>
> A product is not this product without its core concepts. I found eight: rule, check, gap, group, fix, PR, spot check, comment.
>
> **A.** Core is rule, check and gap.
>
> **B.** Core is rule, check, gap and spot check.
>
> **I recommend A.** Without spot checks the product still finds and fixes gaps.
>
> Please answer A or B.
>
> Over: the question, background and answers in one block with no blank lines.

**Today's code is evidence, not the target**, per [engineering.md](../../rules/engineering.md).

## Threats

**When someone may attack the product, write its threat models in `docs/threats/`, following the repo's `docs/threats/writing-guide.md`.** A repo without that guide gets [templates/threats-writing-guide.md](templates/threats-writing-guide.md) once, like the product guide. The rules are in [project-docs.md](../../rules/project-docs.md).

**Find threats by asking the six questions of the guide at each place where something comes from a party the product does not trust.** Each threat found is a question for the person: which of the four responses, and for an accepted one, until when.
