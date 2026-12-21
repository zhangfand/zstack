---
name: contract-to-properties
metadata:
  status: experiment
description: Turn what a component promises its users into checkable properties, split into requirements on the world, assumptions about the world and the component's own behavior at its boundary. Use when the user asks what a component must guarantee, what to check in a formal model or test suite, which properties a model checker should verify, whether a review finding is a real bug, or why a fix that looked right failed on one platform. Produces a one-screen decision page for the person and a reference for agents. Writes no model code and changes no code.
---

# Component contract to properties

The end state is a decision page the person reads in two minutes, and a reference that agents use to check the code. Underneath, the work answers three questions:

- **R, requirements**: what the component's users can count on, written in things that happen in the world.
- **W, world assumptions**: what must be true of everything outside the component for R to hold.
- **S, specification**: what the component does at its boundary, written only in what it sends, receives and shows.

The reference shows that S and W together give R. This is Michael Jackson's machine–world split ("Problem Frames"): S ∧ W ⇒ R. The page also maps every known bug to the line it breaks, and says how each promise gets checked.

## Inputs

- The component: where its code lives, or a design description.
- Who uses it: people, other modules, agents.
- Optional: known bugs, incidents, review findings and rejected fixes. They test the page.

Work the page out alone first. Bring it to the person only when the completion test below passes.

## Work it out

1. **Draw the boundary.** List the shared phenomena: every event or value that both the component and the world see. Mark each as in (commands, answers), out (replies, requests to outside systems) or shown (status and values others read). Then list the world phenomena users care about that the component never touches directly, such as "the payment provider holds this charge". Decide on which side storage, plug-ins and timers sit, and say so on the page. By default they are world: the component sends them requests and relies on their contracts.
2. **Write R from each user's side.** Get candidates from two questions:
   - For each user: what would make them say "it broke"?
   - For each value the component shows: what must be true in the world while it shows that value? "Shown as working" must mean something the user can rely on.

   Write each promise as one sentence in world phenomena. Mark it **always** (a bad thing never happens, a safety property) or **eventually** (a good thing in the end happens, a liveness property). Merge promises that fail together, and split a promise that needs both tags. Expect three to six. A promise that names an internal state or an internal value, such as "the saved credential is never older than …", is a step in a proof, not a promise. Ask what the user would notice if it failed, and promise that instead.
3. **Write S in shared phenomena only.** Give the component's rules as "when it receives X, it (eventually) sends Y". S may name the values the component shows, but not world phenomena: the component cannot make a platform do anything, it can only send a request.
4. **Derive each promise and collect W.** For each R, chain S rows to the promise. Every link the component does not control is a world assumption. Before listing one, check whether the component already enforces it, such as with its own timeout. If it does, it is S. For each kind of outgoing request, ask four questions, because their answers are where most assumptions hide:
   - Does it always end, with one of a fixed set of results?
   - Can it run twice safely?
   - Is its effect complete when it answers? For example, does "stopped" mean its last save has landed?
   - Does its answer mean what the component takes it to mean? For example, does "rejected" mean the platform refused, or only that the network failed?

   For **eventually** promises, the fairness the proof needs, such as "the network recovers", is also W. Name each assumption by its established term where one fits. Give each assumption an owner: a platform, the network, storage, a plug-in kind, a caller, the operator.
5. **Test each assumption.** For each W, name the promise that fails without it and the shortest story of how. An assumption with no such story is not needed, so delete it. Check each assumption against every variant the component serves, such as every platform or plug-in kind, and list the variants where it does not hold. With many variants, check the ones the code or the known items point to, and name the ones left unchecked. A wrong assumption breaks a promise even when S is correct.
6. **Back-check with known items.** For each known bug, finding or rejected fix, name the line it touches and how: it breaks an R because S was wrong, it relies on a false W, or it matches no line. An item may touch two lines; name both. An item that matches no line means a promise is missing or it is out of scope. Say which and why. For a bug already fixed, name the S rule that fixes it.
7. **Plan the checks.** For each promise, say how it gets checked: a model checker (TLA+, P), tests, or review. Prefer a model for promises about interleavings and restarts. Say which W the model assumes and which it leaves out. Mark a promise the current code breaks as **not yet**, with the reason, or as **except <variants>** when only some variants break it.

The page is done when every R has a derivation, every W names a promise that fails without it, and every known item is placed.

## Write two files

The work produces two readers' files. Write both in the person's language, following [writing.md](../../rulebooks/writing.md).

- **The decision page** is for the person. Its job is to let them settle what the component promises and which premises they accept. It fits on one screen: about 40 lines.
- **The reference** is for agents that write models, write tests or judge review findings. It holds everything else.

Use [template.md](template.md) for both.

### The decision page

1. **No method jargon.** The reader may never have heard of Jackson, R, W or S. Use those letters only while working. Name parts with short noun phrases, such as "User promises", "External premises" and "Open questions", and number lines as Promise 1, Premise 1, Rule 1. Say "always" and "eventually" in the person's language, never "safety" or "liveness".
2. **Promises first.** List every promise as a bullet: its ID, a two-to-six-word name, its tag, and one sentence. Each line carries its ID once.
3. **Premises by established term.** Name each premise with the term a systems engineer already knows, from [premise-terms.md](premise-terms.md), such as "asynchronous network", "atomic write", "durable", "idempotent". The term replaces the explanation. Group premises by who must keep them. List routine premises as bare terms, one line per owner, such as "Storage: atomic write, durable, read-latest". Give a bullet with one sentence only to a premise that has an exception, an unchecked variant or an unclear owner. Weakest-case assumptions with no failure story, such as "asynchronous", belong in the owner's line too: they state what the design tolerates.
4. **Questions last.** List only the questions whose answer changes a promise or a premise. At most five.
5. **Cut.** No derivation, no bug table, no edge rules, no term list, no drafting history. A sentence that does not change the person's decision goes to the reference.

### The reference

It holds the full premise table with the promise each one protects, the edge rules, the derivation, the known-items check, the check plan and the terms. Cells hold one short sentence.

## Agree

The person owns R and W. Present the promises first and ask which to keep, change or drop. Then present the assumptions that have an exception or an unclear owner. Change the page only with the person's answer.
