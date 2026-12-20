# Reruns from a cached run

Commit every run's report folder to a repository, one folder per area. Git history is the record of what changed. Add a `manifest.json` holding only `codeCommit`, the commit of the analyzed codebase. Also commit, under `tools/`, every script and file list used to compute step 6, so a rerun recomputes the same numbers the same way.

Steps 1–4 depend on requirements; steps 5–7 depend on code and requirements. Keeping the reference model unless its requirements change also keeps the yardstick fixed, so ratios stay comparable between runs.

## What a rerun redoes

1. **Requirements changed** (a user review, or edits to the requirement files since the last run): rerun steps 2–4 for those requirements. A rewording that leaves behavior the same is still a change here, even if every requirement was reworded: the clean room compares each requirement with its tagged reference tests and code and puts it in one of three groups: unchanged, tests changed, code changed. It deletes what covers dropped behavior and adds what is new. When requirements merge or are dropped, update their tags in the trace, the reference model and the step-6 scripts.
2. **Re-trace** (step 5) every requirement whose traced files changed (`git diff <codeCommit>..HEAD`) and every requirement whose behavior changed in item 1. For a narrowed requirement, list the code that serves only the promise it no longer makes. That code is a deletion candidate, and it needs a question to the user, because removing words from a requirement is not a decision to remove the behavior.
3. Recompute step 6 and redo step 7, and mark which subtraction moves and design hypotheses are new, changed or gone. Change frequency and decision spread depend only on code and history: reuse them when the code did not change. Keep move, hypothesis and question IDs from the last run and give new ones the next free number, so no ID appears twice.
4. Update `codeCommit`.

Report reuse in step-4 groups (unchanged, tests changed, code changed, new), plus how many requirements were re-traced.

Rebuild from scratch now and then, and compare reference model sizes with the cache to see how much the model itself varies.
