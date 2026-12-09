---
status: draft
---

# <Component name>

## Purpose

<One or two sentences: the decision or the guarantee that this component owns.>

## Terms

| Word | What it is |
| --- | --- |
| <Word> | <What it means from what a caller sees, not how it is built.> |

## Contract

<Only when one guarantee holds for the whole component: that guarantee, in one or two sentences.>

1. `<name>` **<One command, query or event: what the component does, answers or announces.>** <Once the component exists in code: the check, "No check yet", or "Not yet true".>
   - <A guarantee of this item.> Case: <a real case that this line decides.>
   - Requires: <only when the caller must do something: what.>

## Required interface

- <command, query or event> `<name>` **<What the component needs from outside itself: a thing done, an answer, or something it is told.>** Assumes: <what the component assumes of it.>

## Decisions

### Chosen

- **<The design.>** <Its reason.>

### Decided against

- **<The design.>** <Why not.>

### Accepted limits

- **<The limit.>** <What it costs.>
