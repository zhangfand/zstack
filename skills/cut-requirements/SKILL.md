---
name: cut-requirements
description: Dig the requirements out of an existing product area, price each one in code, and get the user's keep, drop or narrow decision on each, so code can be deleted before anyone simplifies it. Use when the user asks which features or requirements to cut, what a product area really needs to do, what each feature costs in code, or wants to shrink an area before refactoring it. Read-only on the codebase; asks the user one question at a time; its deletions become a tracking issue and PRs.
---

# Cut requirements

End state, in this order of importance:

1. **Decisions.** Every requirement the user was asked about is marked keep, drop or narrow, with the user's reason, in a decision log.
2. **Deletion work.** Each drop or narrow is a work item on one tracking issue, cut into PRs that each merge alone.
3. **Confirmed requirements.** The kept requirements are written as product docs, following [write-product-docs](../write-product-docs/SKILL.md) and its format. They are the input to [analyze-accidental-complexity](../analyze-accidental-complexity/SKILL.md).

The analysis is evidence for those decisions, not the deliverable. Cutting essential complexity comes before cleaning accidental complexity: never spend effort simplifying code that is about to be deleted.

## Steps

1. **Requirements.** List what users or outside systems can observe, each with acceptance criteria. Write each from the user's point of view as a promise about behavior, never as a retelling of what the code does. State it at the level of product intent, not the code's mechanism. Split functional from non-functional requirements (persistence, failure handling, race safety, security), and write the latter as observable behavior. Keep maintainability requirements, such as "new payment methods must plug in", in their own list: they serve the developers, not the users. Reading code is allowed, because many behaviors live only in code. Give each requirement a Source line: doc, issue, review or code only. Where the code holds several copies of one rule that disagree, do not pick one: mark it "needs a product decision".
2. **Goals.** Infer the few business goals the requirements serve and hang each requirement under one. Ask the user to confirm the goals first, because every judgment of necessity rests on them.
3. **Price.** Trace each requirement to the code that implements it. Search is enough here; mark it so. Per requirement, give its exclusive code (code no other requirement uses; count a whole-file item once) and the change frequency of those files. Per variant of the product (each platform, provider or kind), give its code size and change frequency, and flag deprecated variants and variants served twice.
4. **Judge.** Against ISO/IEC/IEEE 29148, mark each requirement that is not necessary (no goal fails without it), not traceable to a goal, not verifiable from outside, describes implementation, or duplicates another. A duplicate or implementation-worded requirement is rewritten, not dropped; do that yourself. A source is not proof of demand: ask for usage data and say which judgments it would change.
5. **Ask.** Write the price list as a document the user can comment on line by line. Then ask about the doubtful requirements one at a time, largest cost first, each with options, your recommendation and the code it costs. The user decides; a question about a state that cannot occur is not a product question.
6. **Hand off.** Record decisions, open the tracking issue for deletions, and write the confirmed requirements as product docs.

## Report back

The report in the conversation stands on its own: the user should not need to open a file to know what was found and what happens next. Files hold the details for when the user wants them, and the message links them. Write the message in product terms, with no code names or internal IDs. Name each problem by the purpose its parts share, the nearest level at which they are one thing: for duplicated code, the function the copies implement; for different flows of one user job, that job. For example, "connecting an account works differently depending on where you start", not "there are five connect implementations". Then the design cause; the code only in the linked file. One topic per message.

Lead with the single most valuable cut found and what it costs. Then say how many decisions are waiting and ask the first one, opening with the situation it affects. Link the price list.
