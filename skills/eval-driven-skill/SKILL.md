---
name: eval-driven-skill
description: Turn a recurring task into a skill that fits the user, built on how others already solve it and proven on the user's own tools. Use when the user wants a new workflow or skill, or asks how others handle a recurring task.
---

# Eval-driven skill

Goal end-state: a skill the user agreed to, whose deciding choices were tested against the real tool, with the counts in its PR. The miss it prevents: a home-made workflow that repeats a known mistake, or skips a mechanism the tool already ships.

This is [deep-work.md](../../rules/deep-work.md) applied to a workflow. Here the rawest material is the user's own setup: the files, installed tools, existing skills and config the workflow will touch. Current practice is the official docs of each tool it runs in, named public implementations of the same workflow read in their source, generic tools for the general case, and the same problem in an adjacent field. The proof is the experiments below.

## Steps

1. **Frame the task.** Write down the verb the task really is, the user's constraints, and what done looks like. List every assumption, the user's included, as a hypothesis to test.

2. **Read the setup, then survey current practice.** For each approach, record what it gives, where it falls short for this user, and what to take from it.

3. **Test the deciding questions.** Each choice between candidates turns on a few facts. Turn each fact into an experiment against the real tool: a headless run, a canary word planted in each input, at least three runs per arm, and a control arm without the change. Report the counts. Name what could not be tested and why.

4. **Get sign-off.** Give one recommendation and what it rests on in chat, with each rejected option in one line. Do not write the skill until the user agrees with the direction.

5. **Write the skill.** Follow [skills.md](../../rules/skills.md), keep project names out of anything meant for every repo, and add it to the plugin's index. Rerun the step 3 experiments against the finished skill and put the counts in the PR.

6. **Record what lasts.** Save to memory the facts a later session would otherwise rediscover, such as tool behavior the docs do not state.
