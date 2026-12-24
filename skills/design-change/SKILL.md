---
name: design-change
metadata:
  status: experiment
description: Design a code change before building it, so that the person agrees on one short summary instead of pulling the design out question by question. Use for a change that adds or alters an interface, a layer or a concept, or that needs more than one PR, even when the user only says what they want to do next. Skip it when the shape of the fix is already clear. Runs a fresh subagent each round to cut the interface down, and changes no product code.
---

# Design a change

The person reads one summary, agrees, and building can start. They find no question left to ask and no part of the interface left to cut.

To document a whole product's components, use [write-component-docs](../write-component-docs/SKILL.md). To agree on what an open goal means, use [pursue-goal](../pursue-goal/SKILL.md).

## 1. Set the boundary

Write one sentence on the problem, and list what is outside it. The code that uses the result is outside, unless the person said otherwise. Ask only when two readings would build different things.

Read the repo's product principles, and the design decisions recorded in its docs and in the project's memory. Today's code shows how things work now. It decides neither the design nor what must stay. Keep a behavior only when a real job needs it, and tell the person which ones go.

## 2. Answer six questions

Start from the jobs that people do. Write the answers in a design file. When an answer fails, change the design and answer all six again.

| Question | The answer fails when |
|---|---|
| **1. What problem does this solve, and why does each part exist?** | The reason is "as today" or "someone may need it". |
| **2. What does each layer do, and what does it promise the layer above?** Use one sentence each. | The sentence needs "and", or a layer must know how or when the layer below works. |
| **3. What happens in each layer during real jobs?** Walk a common job, a failing job and the job that fits worst. Name each call, what it carries and what is stored. | A layer passes on or decides something that is not its own. |
| **4. Where is an exception, and what can go?** | A part serves one provider or one case, even as an accepted exception. |
| **5. Can each concept be explained to someone new?** Use one sentence and one example. [Choose its name](../choose-names/SKILL.md) the same way. | The concept is only clear beside another one. |
| **6. How will we check it?** Say what a person tries, what a machine checks and what should stay the same for users. | The check passes on today's code, or only its author can judge it. |

When a part is hard to justify, doubt the choice behind it, such as which layer starts the work and which one only answers. Try the opposite choice and see which parts go.

When parts interact over time, run the interface against stand-ins.

## 3. Cut the interface

The first interface is rarely the smallest. Check every part, old ones included:

- **It repeats an existing part.** Remove it. Look up what today's names mean in the code, its comments and those decisions.
- **No real job fails without it.** Remove it. A case that nobody has met does not count, even when a past decision rests on it. Tell the person when such a decision falls.
- **Callers do not see it.** Take it off the list. A new rule inside an existing function is not an interface change.
- **It serves only some cases.** Make it serve all of them, or remove it. A rollout that leaves some behind is an exception too.

After each cut, start again, because one part often needed another. Stop when a full pass removes nothing.

## 4. Have a fresh agent cut it again

Designers keep the parts they invented. The session that talks with the person therefore starts a fresh agent. Give it the request, the design file, today's code, and sections 2 and 3. Leave out your reasoning. Ask for three things:

- A smaller interface that still does the jobs, with one reason for each part that stays or goes.
- The answers that fail, grouped by the choice that causes them.
- What the design misses, and what the person could give up to make it smaller.

Check its claims in the code. Take the smaller interface unless a real job fails with it. Redesign whatever needs more than one sentence of defense.

After an interface change, repeat with a new agent. Stop when a round changes nothing, or after three rounds.

## 5. Show one summary

Send it as a message. Describe the design, not how you reached it:

1. **Problem.** Write one sentence, so the person can see that you both mean the same thing.
2. **Result.** Say what will exist, what each layer does and what users will notice.
3. **Interface.** Show the signatures that callers see, compared with today's. Beside each new part, name the job that fails without it. If this fills more than one screen, cut again.
4. **One real job**, as a sequence diagram.
5. **Decisions**, if any pass the test below.

Everything else stays in the design file.

### What the person decides

Ask only when both are true:

- **Facts do not settle it.** Two sensible people with the same facts would still differ on taste, priority or risk.
- **A wrong choice is costly to undo.** Examples are lost data, a promise to users and an interface that others build on.

Recommend one option, and say what each option changes for users. Decide everything else yourself. If users would notice your choice, state it in the result, so the person can object.

### When the person replies

- When they ask a question, answer it. Change the design only for a reason you can name.
- When they doubt one part, repeat section 3 for the whole interface before you reply.

## 6. Make it ready to build

After the person agrees, write a brief that a new session can work from. If the change needs more than one PR, open a [tracking issue](../../rulebooks/prs.md#tracking). The brief sets these rules:

- The design is fixed. A builder who cannot follow it brings the case that shows why.
- Someone who builds none of it writes the checks first, and shows that they fail today.
- Each work item waits only for the layers that it needs.
- The person sees every difference that users can notice before it merges.
- An agent that wrote none of the code checks the whole at the end. It gives the person the steps to try on real accounts.
