---
name: design-change
metadata:
  status: experiment
description: Design a code change that is not trivial, and agree on it with the user before building. Use when a change adds or alters an interface, a layer or a concept, or needs more than one PR, even when the user only says what they want to do next. Ends with a short summary that shows the interface. Runs subagents as reviewers and changes no product code.
---

# Design a change

Find the smallest interface that does the job, and have the person agree on it before anyone builds.

## 1. Design

Start from the job to be done, not from today's code. Aim for deep modules, where a small interface hides a lot.

- **Problem.** Say in one sentence what it is, and what is out of scope.
- **Layers.** Say in one sentence what each layer promises the one above. No layer needs to know how or when another does its work.
- **Walkthrough.** Follow real jobs through every layer, including one that fails.
- **Cut.** Remove each part that no real job needs, that repeats an existing concept or that serves only some cases. A case that nobody has met is not a real job, even when an earlier decision assumes it. Look up what existing concepts mean before you add one. After each cut, look at the whole again. When a part is hard to justify, go up a layer, because a choice made there often created it.
- **Concepts.** Explain each one to a newcomer in one sentence. If you cannot, change the concept.
- **Checks.** Say how a person and a machine will see that it works.

## 2. Review

You will defend the parts you invented, so somebody else must judge them. Start a fresh agent, and tell it to use the `review-design` skill. Give it the person's own words, the design and the code. Do not read that skill, and do not tell the agent how to judge.

Follow each finding unless a real job fails with it. Repeat with a new agent until nothing goes, for three rounds at most.

## 3. Show

Send the person a short message:

1. The problem, in one sentence.
2. The result, and what users will notice.
3. The interface, compared with today's.
4. A sequence diagram of one real job.

Ask them to decide only what facts cannot settle and what is costly to undo. Decide the rest yourself, and say so where users will notice.

If they doubt one part, go through the whole interface again before you reply. Once they agree, write the brief for the builders.
