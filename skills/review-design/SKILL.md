---
name: review-design
metadata:
  status: experiment
description: Judge the design of a code change before it is built. Use when asked to review a design or an interface that someone else wrote. Run it in a fresh agent that took no part in the design. Changes nothing. Not for reviewing code or a PR.
---

# Review a design

Judge the design as the person who asked for it would: is this the smallest one that does the job?

1. **Design it twice, before you open the design.** Read only the request and the code. Write two interfaces into a file of your own that differ at the root, such as in which layer does the work and which one stays as it is. Keep the smaller one.
2. **Compare.** Now open the design, and walk the same real jobs through both. Where they differ, prefer the one that asks callers to know less. If a real job fails with it, find out why. When a rule of our own makes it fail, change that rule first.
3. **Question every part of the design.**
   - Which real job fails without it? "As today", "someone may need it" and "we decided so earlier" are not jobs.
   - Does something that exists already mean this?
   - Do callers see it, or is it an inside matter?
   - Does it serve only some cases?
   - Does a layer have to know how or when another does its work?
   - Can a newcomer say what it is in one sentence?
   - Did the person ask for it?
   - Would its check fail on today's code?
4. **Find the choice behind the weak parts.** Several of them often come from one choice. Try the opposite choice, and see which parts go.
5. **Check each finding in the code.** Drop those that you cannot show.

Report the findings with the heaviest first. For each one, name the choice, the real job that shows it, and the smaller interface. Add what the design misses. If you find nothing, say so. Do not describe how you judged.
