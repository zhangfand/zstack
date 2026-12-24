---
name: design-milestone
metadata:
  status: experiment
description: Design one milestone, a change too big for one PR, so that the person decides on one page instead of pulling the design out question by question. Use when the user starts or discusses a milestone, asks how a new layer, interface or large change should be designed, or wants a full plan before building starts. Answers six questions itself, has a fresh agent ask them again, then writes the brief for the builders. Changes no product code. Runs one subagent per round.
---

# Design a milestone

The person reads one page and decides. Every question they would have asked has already been asked, and the design changed wherever the answer was weak.

To document a whole product's components, use [write-component-docs](../write-component-docs/SKILL.md). To agree on what counts as reached for an open goal, use [pursue-goal](../pursue-goal/SKILL.md).

## 1. Set the boundary

Say in one sentence which problem the milestone solves, and list what it leaves alone. Whoever uses the result is outside unless the person said otherwise. Ask only when two readings would build different things. Otherwise state your reading and go on.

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

## 3. Have it questioned

The session that talks with the person starts a fresh agent, because a designer who asks alone finds the small faults and misses the choice behind them. Give the agent the person's request, the design file and the table above, and none of your reasoning. Ask it for this:

- Stand in for the person, and put the six questions to every part.
- Group the weak answers, and name the one choice that causes each group.
- For each cause, say which parts would go if that choice were made the other way.
- Return only what the design answers badly. That may be nothing.

Settle each one by a redesign or by a one-sentence answer. If the answer needs a paragraph of defense, redesign. After a change to an interface, use a new agent. Stop when a round changes no interface, or after three rounds, and say which.

## 4. Show one page

Give the idea in one sentence, about three points of one line each, the diagram of one job, and the choices that are the person's. The points cover what users will notice and how the person can check it. Everything else stays in the design file, unless it changes a choice. Say what has only been tried on stand-ins.

When the person asks a question, answer it. A question is not a request for a change. Change the design only for a reason you can name. When they find a real fault, look for its cause and for the same fault elsewhere before you reply.

## 5. Hand it to the builders

After the person agrees, write a brief that a new session can work from:

- The agreed design is fixed. A builder who finds that it cannot work brings the one case that shows it.
- Someone who builds none of it writes the checks first, and shows that they fail on today's code.
- Work items follow the dependencies between layers, so an item waits only for what it needs. [Track them](../../rulebooks/prs.md#tracking) in one issue.
- The person sees every difference that users can notice before it merges, also one that looks like an improvement.
- An agent that wrote none of the code checks the whole at the end. The person gets the steps to try on real accounts.
