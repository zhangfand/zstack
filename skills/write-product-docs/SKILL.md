---
name: write-product-docs
description: Describe what a product does as independent concepts plus the requirements between them, so that a person or an agent who never saw the chat history can continue the work. Use when the user wants the product's behavior written down, wants a project to move to another agent without losing context, or asks which concepts a product has. Also use when a change adds or changes product behavior in a repo that already has these docs. Describes behavior only, and writes no line the person has not agreed to.
---

# Write the product docs

Goal end-state: the repo holds a `README.md` that says what the product is for, one doc per concept, and one doc named `between-concepts.md`. Together they say what the product does, in words the person agreed to. Every sentence about product behavior has exactly one place.

These docs are the product layer of [project-docs.md](../../rules/project-docs.md). Read it first.

The docs go in `docs/product/` unless the repo already has a place for product docs. Start each file from [templates/README.md](templates/README.md), [templates/concept.md](templates/concept.md) or [templates/between-concepts.md](templates/between-concepts.md).

## Find the concepts

**First ask the person what the product is for, in one sentence.**

**A concept serves one need of a user, remembers something, and has actions.** A thing that fails one of the three is not a concept.

> Prefer: Follow is a concept. It lets a person keep seeing another person's content, it remembers who follows whom, and a person can follow and unfollow.
> Over: Home feed as a concept. It remembers nothing, and only shows what two concepts hold.

**A switch on one concept stays inside that concept.**

> Prefer: "Require approval" as an action of Follow.
> Over: Private account as a concept of its own.

**A user would know the concept by its story.** Two things with one name and different stories are two concepts.

## A concept doc

**It names no other concept, except in one line under the title.** Where it acts on something from outside, it uses a neutral word such as "an item". The line under the title says what that word stands for in this product.

> Prefer: Group: "In this product, an item is a gap." Then: "A group holds the items put into it."
> Over: "item" with no line that says what it is, or "A group holds gaps, and closes when every gap in it is closed."

**A rule that needs only this concept is written at the action it limits.**

> Prefer: under "Follow a person": "When the person already follows them, nothing changes."

**An action is written as a user would say it.** No parameters, no variables, no return values.

**The story uses the actions in order and ends with the purpose served.**

## Between concepts

**A sentence that needs two or more concepts goes here and in no concept doc.**

**Write what must hold, not how the product makes it hold.** One requirement replaces every per-action check that enforces it.

> Prefer: "Never: a blocked person sees or reaches anything of the person who blocked them."
> Over: one line each for view, search, like, comment and message, each with "unless blocked".

**Test a requirement with an action the product does not have yet.** If the new action would have to follow the requirement without anyone writing a new line, the requirement is worded at the right level.

**Each requirement is Always, Never, or Whenever.** A sentence that fits none of the three describes a mechanism or belongs in a concept doc.

**A numbered requirement gives the reason for the lines under it.** A line with no requirement above it is a question for the person: what is it for?

**Use named people in a scene, not roles and variables.**

> Prefer: "Ming blocked Hong. Never: Hong learns that she is blocked."
> Over: "For users A and B where blocked(A, B), the system shall not disclose the block."

**When two requirements disagree, the doc says which one wins.** The person decides it.

**Who may do an action is a requirement here, written once.** A concept doc names no role.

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

**The front matter of each doc carries `status`.** It is `draft` until the person agreed to every line in the doc, and `agreed` after that.

## Keep the docs true

**A change to product behavior changes these docs in the same pull request.**

**Before adding an action, read every requirement in `between-concepts.md` and decide which ones cover it.**

**When the code and a doc disagree, the doc is right.** Fix the code, or ask the person to change the doc.

**When a change needs behavior that no doc states, stop and ask the person.**

## The README

**It is the first doc a newcomer reads, and it says where the weight of the product is.**

**The purpose sentence, the core concepts, and the requirements the product cannot lose come from the person.** The docs alone do not show them, so ask.

**A concept is core when the product is not this product without it.**

> Prefer: Gap as core and Comment as support, in a product that tracks gaps.
> Over: every concept in one flat list.

**It does not list the files of its folder.** The folder already shows them. It names the core concepts in a sentence, because the folder does not show which ones are core.

**It names the source of a term only when that adds something.** The line brings in a rule the docs do not state, or it says where the docs differ from the source.

## Format

**A heading names a section. Bold marks only the lead of a list item. Parallel items are a list.**

## What stays out

How the product is built, how it is run, the state of the work, and how the screens look. What a screen lets a user do or undo is behavior, and it stays in.
