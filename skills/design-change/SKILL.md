---
name: design-change
metadata:
  status: experiment
description: Design a code change that is not trivial, so that the person agrees on one short summary instead of pulling the design out question by question. Use before building anything that adds or changes an interface, a layer or a concept, or that needs more than one PR, also when the user only says what they want to do next. Skip it for a fix whose shape is already clear. Answers six questions itself, cuts the interface to the smallest one that works, has a fresh agent cut it again, shows it, then prepares the work for the builders. Changes no product code. Runs one subagent per round.
---

# Design a change

The person reads one summary, agrees, and building can start. Every question they would have asked has already been asked, and every part of the interface that they would have cut is gone.

To document a whole product's components, use [write-component-docs](../write-component-docs/SKILL.md). To agree on what counts as reached for an open goal, use [pursue-goal](../pursue-goal/SKILL.md).

## 1. Set the boundary

Say in one sentence which problem the change solves, and list what it leaves alone. Whoever uses the result is outside unless the person said otherwise. Ask only when two readings would build different things. Otherwise state your reading and go on.

Read the repo's product principles and the decisions already made. Existing code shows what must keep working. It does not show what the design should be.

## 2. Design, and answer six questions in writing

Start from the jobs, not from the code. Write the answers into the design file. An answer that fails is a fault in the design: change the design, not the wording, then answer all six again.

| Question | The answer fails when |
|---|---|
| **1. What problem does it solve, and why is each part needed?** Ask it of every setting, state, method and concept. | A reason ends at "the code does this today" or "someone may need it". A known fault that stays "as today" needs a reason too. |
| **2. What does each layer do, and what does it promise the layer above?** One sentence each, then the types. | The sentence needs "and", or a layer must know how or when the layer below does its work. |
| **3. What happens in each layer during real jobs?** Walk at least three from start to end: a common one, a failing one, and one for the case that fits worst. Name each call, what it carries and what is stored. Draw one as a sequence diagram. | A layer passes on or decides something that is not its own. |
| **4. Where is an exception, and what can go?** Take away each method, field and concept in turn, and walk the jobs again. | Something exists for one provider or one case, or a job still works without it. Listing it as an accepted exception is not an answer. |
| **5. Can each concept be explained to someone new?** One sentence and one example each. Check new names with [choose-names](../choose-names/SKILL.md). | It is defined by what it is not, or two concepts are only clear side by side. |
| **6. How will we check it?** What a person tries, what a machine checks, and what must stay the same for users. | The check would pass on today's code, or only its author can judge it. |

For a weak answer, ask why once more before you patch it. A part that is hard to justify often comes from a choice made one step earlier, such as which layer starts the work and which one only answers. Try the opposite choice, and see which parts go.

When parts interact over time, run the interface against stand-ins before you trust it.

## 3. Cut the interface down

The first interface that works is rarely the smallest. Cut it before anyone sees it:

1. **Compare it with today's interface.** Look up what each existing name already means, in the code, its comments and past decisions. A new part that repeats an existing one goes.
2. **Give each part the real job that fails without it.** A case that somebody imagined and nobody has met is not a job, also when an earlier decision rests on it. Tell the person when such a decision falls.
3. **List only what callers see.** A rule that changes inside an existing function is not an interface change.
4. **Treat every case the same.** A part that serves one of them, or a rollout that leaves some behind, is an exception.
5. **After each cut, start again from the whole interface**, old parts included, because one part often needed another. Stop when a full pass removes nothing.

## 4. Have a fresh agent cut it again

The session that talks with the person starts a fresh agent, because a designer who asks alone finds the small faults and keeps the parts they invented. Give it the person's request, the design file, today's code, the table in step 2 and the rules in step 3. Leave out your reasoning. Ask it for this:

- A smaller interface that still does the jobs. For each part of yours: stays or goes, and the one reason.
- The six questions put to what is left, as the person would. Return only what the design answers badly, grouped by the one choice that causes it.
- What the design misses, and what the person could give up to make it smaller.

Check each claim in the code. Take the smaller interface unless a real job fails with it. Settle each question by a redesign or by a one-sentence answer. If the answer needs a paragraph of defense, redesign. After a change to the interface, use a new agent. Stop when a round changes no interface, or after three rounds, and say which.

## 5. Show one summary

Send it as a message, not as a link to a file:

1. **The problem**, in one sentence. The person checks here that you both mean the same thing.
2. **The result**, summarized: what will exist, what each layer does, and what users will notice. Describe the design and leave out how you reached it.
3. **The interface**, as signatures compared with today's. Beside each new part, write the job that fails without it. Say so if nothing changes. The person judges the quality of the code by this, so a link to a file is not enough. If it is longer than one screen, cut it again, then show the part that callers use.
4. **One real job** as a sequence diagram.
5. **What the person must decide**, only if something passes the test below.

Everything else stays in the design file.

### What the person must decide

Ask only when both are true:

- **Facts do not settle it.** Two sensible people who know everything you know would still choose differently, because it depends on taste, priority or accepted risk. If code, docs, a principle or a trial can settle it, settle it.
- **A wrong choice is costly to undo**, such as lost data, a promise to users, or an interface that others build on.

Decide everything else yourself. If users would notice your choice, state it in the result as a fact, so that the person can object. If not, keep it in the design file.

Ask with your recommendation and what each choice changes for users. If more than two questions pass, look for the one choice behind them.

### When the person replies

When the person questions one part of the interface, do step 3 again for all of it before you reply. The part they noticed is seldom the only one.

When they ask a question, answer it. A question is not a request for a change. Change the design only for a reason you can name. When they find a real fault, look for its cause and for the same fault elsewhere before you reply.

## 6. Make it ready to build

This ends when building can start. After the person agrees, write a brief that a new session can work from, and open the tracking issue if the change needs more than one PR:

- The agreed design is fixed. A builder who finds that it cannot work brings the one case that shows it.
- Someone who builds none of it writes the checks first, and shows that they fail on today's code.
- Work items follow the dependencies between layers, so an item waits only for what it needs. Follow [the tracking rules](../../rulebooks/prs.md#tracking).
- The person sees every difference that users can notice before it merges, also one that looks like an improvement.
- An agent that wrote none of the code checks the whole at the end. The person gets the steps to try on real accounts.
