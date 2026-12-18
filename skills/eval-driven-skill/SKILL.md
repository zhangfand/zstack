---
name: eval-driven-skill
description: Turn a recurring task into a skill that fits the user, built on how others already solve it and proven on the user's own tools. Use when the user wants a new workflow or skill, or asks how others handle a recurring task.
---

# Eval-driven skill

The user approves the workflow and the PR reports experimental results from their tools.

1. Apply [deep work](../../rulebooks/deep-work.md). Define the action, constraints and completion criteria. Test assumptions from both sides.
2. Inspect the user's setup. Compare official documentation, public implementations at source, general tools and adjacent fields. Record benefits, gaps and reusable ideas per approach.
3. Test each deciding fact headlessly on the real tool with per-input canaries, an unchanged control and at least three runs per arm. Report counts and explain untested cases.
4. In chat, recommend one direction with evidence and one line per rejected option. Wait for agreement before writing.
5. Follow [skills.md](../../rulebooks/skills.md), update the plugin index and rerun the experiments on the finished skill. Include counts in the PR.
6. Save durable, hard-to-rediscover findings to memory.
