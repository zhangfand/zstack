---
name: ddd
description: Build a shared domain language and model with the user as the domain expert, and bring the code in line with it. Use when the user wants to model a domain or settle what its terms mean.
---

# Domain-driven design

The domain expert approves one ubiquitous language. It governs the model, implementation briefs and post-merge review.

## Interview

1. Agree on the focus. Mark everything outside it as retaining current behavior and leave it there.
2. Read the code, platform behavior, docs and earlier notes. Record today's terms, locations, conflicting names and surprising identities in `model.md`. Treat current behavior as one labeled option. Cost affects priority only.
3. Start with the expert's own definition of a central term. Test it against a concrete counterexample. Ask a few questions per round with options and a recommendation.
4. Use agreed domain words plus the term under discussion. Keep code details out of questions and the language document. If a question confuses the expert, show a table of real cases. Test lifecycle with a numbered story, asking what exists after each step.
5. State your interpretation and resolve conflicting readings before proceeding. Record answers verbatim, summarize their effect in one line and flag departures from shipped behavior. On a reversal, ask which rule now applies.

Keep the domain artifacts together. In `model.md`, keep ground rules, current behavior, dated decisions (D1, D2, …) and a log by round. Tag facts **code** with a source, **said** or **guess**. Update every affected artifact in the same turn and name the files.

## Ubiquitous language

Edit `language.md` in place after each round until the expert accepts it. Keep decision history in the notes. Use this order.

1. Introduce the document to the domain expert in one paragraph.
2. Pair each bounded context with the question it answers. Include `map.svg` with a caption explaining dependency direction and which side conforms.
3. Give each context a section. Give each **term** one sentence of meaning, then bullets for identity, lifecycle, domain operations and invariants. Put verbs under the term they act on. Qualify shared terms with their context everywhere.
4. Tell a short story in the agreed vocabulary. Locate each step in the product or the external platform.
5. Include open questions only while unresolved.

When the expert considers it complete, audit every term against all five fields in `review.md`. Check dependency direction and lost decisions. Retain a term only for a distinct identity, lifecycle or invariant. Rank missing concepts ahead of missing fields by default. Check that each invariant applies only in its intended context. Resolve gaps with the expert or explicitly exclude them.

## Model

After acceptance, publish a commentable page with the context map, aggregate diagram, five fields per concept, story walkthrough and initial divergence table. Revise it in place.

- Without persistent identity, use a value object. An entity created and removed only through another belongs to that aggregate. Otherwise use an aggregate root.
- Assign each invariant to the aggregate that enforces it. Return to the interview for any story step or screen vocabulary the model cannot express.

## Divergence and handoff

1. In `divergence.md`, compare the agreed model with today's behavior in plain language. Give each row an ID, model, current behavior, required change, depth and current file/symbol. Only that last field may expose code to the expert.
2. Classify depth as words, rule (no stored changes) or data (migration). Rank rows with the expert. Record deferral reasons, deliberate keeps and the agreed order with author and date.
3. For owned code, use expand–migrate–contract and remove temporary adapters. Reserve anti-corruption layers for contexts outside the team's control.
4. Hand off one session per priority tier or PR-sized row. Supply the language, divergence map and assigned rows. Answer model questions. If the map conflicts with the language, correct the map and notify all affected sessions. Bring unresolved choices to the expert.

## Drift check

After merge, run one read-only audit in `drift.md`.

1. List adopted and lingering terms by location, separating product wording, platform wording and compatibility keys.
2. Mark each invariant implemented, partial or missing with file references.
3. For new states, refusals, defaults or concepts, recommend a language or code change to the expert.
4. Give a two- or three-sentence verdict.

Update the language and divergence map with the decisions and hand off follow-up rows.
