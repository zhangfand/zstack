---
name: analyze-accidental-complexity
description: Compare how much code one product area needs for its confirmed requirements with how much it has, find where the excess comes from, and propose target components. Use when the user asks whether an area is over-complex for what it does, how far the code is from its requirements, or for an architecture direction for one product area. Run cut-requirements first. Read-only on the codebase; writes a report folder and runs two isolated subagents.
---

# Analyze accidental complexity in one product area

Input: the area's confirmed requirements from [cut-requirements](../cut-requirements/SKILL.md). Without them, run that skill first: analyzing requirements that are about to be dropped wastes the run.

End state: a report folder for the area holding every artifact in the table below, and a direction document with two lists. The first is **subtraction moves** ranked by payoff: consolidate a duplicated decision into one owner, delete dead code or unused flexibility, make illegal states unrepresentable, narrow an interface. Each can ship as a small strangler-fig PR without a full target design. The second is **design hypotheses**: changes that add an abstraction, layer or component. Do not act on these yet; note what evidence would confirm each. No code in the codebase changes.

**Essential complexity** is what the requirements themselves demand. **Accidental complexity** is what the current way of building adds. The method estimates essential complexity with a minimal executable **reference model** written from the requirements alone, then compares the real code with it. The reference model's module split is also a first sketch of the target architecture: the design hypotheses and that split are the input to [write-component-docs](../write-component-docs/SKILL.md), which makes the design decisions. Smells that need no requirements to judge belong to [remove-code-smells](../remove-code-smells/SKILL.md).

## Information isolation

Use three separate contexts. No context may receive this conversation, earlier analyses, or your opinion of the code; pass inputs as files.

- **Main agent**: steps 1, 5, 6 and 7. It reads the code.
- **Scrubber**: step 2 only. It reads `1-requirements.md` and nothing else.
- **Clean room**: steps 3 and 4. It reads only `2-requirements-clean.md` and issue titles, in a working directory that holds nothing else. It must never see the code, the unscrubbed requirements, issue bodies or PRs. A reference model that has seen the code grows the code's structure and stops being a yardstick.

| Step | Context | Writes |
|---|---|---|
| 1 Requirements | main | `1-requirements.md` |
| 2 Scrub | scrubber | `2-requirements-clean.md` |
| 3 Decisions | clean room | `3-decisions.md` |
| 4 Reference model | clean room | `4-reference/` with tests |
| 5 Trace | main | `5-trace.md` |
| 6 Measure | main | `6-measures.md` |
| 7 Direction | main | `7-direction.md` |

Subagents share the main agent's file system and memory tools, so a prompt alone does not isolate them. Do this for each isolated context:

1. Copy its inputs into a new empty directory outside every repository and project folder. For the clean room on a rerun, also copy the previous `2-requirements-clean.md` and `4-reference/`.
2. Write the subagent's prompt yourself, naming only that directory and its task. Never quote the user, this conversation or earlier reports. Tell it to read and write only inside that directory and not to use memory tools.
3. Ask it to end its answer with every path it read. Treat any path outside its directory as a leak and record it in the report.
4. After step 4, run `check-leak.py <report-folder> <codebase-root> <area files>`. It lists distinctive code identifiers that appear in the reference model but in none of the clean room's inputs. Review each: a name the requirements make natural is fine; a name only the code would suggest is a leak. Record the list and your verdict in the report.

If the environment can run the clean room as a separate sandboxed process that sees only its directory, prefer that.

Record in the report which files each context received.

## Steps

1. **Requirements.** Turn the confirmed requirements into `1-requirements.md`: one observable promise per requirement with acceptance criteria, functional and non-functional apart, each with a Source line so step 5 can trace it. Add nothing the user did not confirm. Requirements found in code but missing from the confirmed list go back to cut-requirements as questions.
2. **Scrub.** The scrubber removes every implementation detail: file, function, type, table and field names, libraries, and anything an outside observer could not see. Done when every line is testable from outside the system. A maintainability requirement, such as "new payment methods must plug in", cannot be tested from outside but is not an implementation detail: move it to a section headed "Decisions likely to change", which step 3 uses, instead of deleting it.
3. **Decisions.** List domain concepts, their states, invariants, and the design decisions that may change. Judge volatility from recurring themes in issue titles. Boundaries should later be drawn around volatile decisions.
4. **Reference model.** Write the smallest in-memory implementation that satisfies the clean requirements, with tests covering every acceptance criterion. Meet non-functional requirements in the simplest honest way, such as fault injection for failures. Put failure modes in the types. Tag each requirement's code so its size can be counted. Show the user the test list before step 6; a model that is too thin makes all real code look bloated.
5. **Trace.** Map each requirement to the real code that implements it. Prefer runtime evidence: run the tests for each requirement's scenario with V8 coverage (for TypeScript, `c8`) and record the files and functions executed. Fill gaps by search and mark them "not runtime-verified".
6. **Measure**, per requirement:
   - accidental complexity ratio = real code size / reference code size;
   - spread = number of modules involved;
   - decision spread = for each decision in step 3, the number of modules that know it.
   Optionally weight by change frequency from git history; this affects priority only.
7. **Direction.** For the top items, name the cause: a decision leaked into several modules, a missing abstraction, an interface that promises too much (flags, unused flexibility), duplication, or a legitimate non-functional requirement (not a problem). Turn each cause into a subtraction move or a design hypothesis. For each subtraction move give the evidence (requirement IDs, files), the expected code removed, whether behavior changes (consolidating inconsistent copies does, and needs the user to pick the correct version; first check that the case where the copies disagree can actually happen, and if it cannot, make it unrepresentable instead of asking), and an estimated PR size under 400 lines. Rank first by copies removed: how many modules stop knowing a decision, from the decision spread in step 6. Break ties by code removed times change frequency, divided by risk. Lines alone undervalue merging disagreeing copies of one rule, which often removes no net code. Write the direction document.

## Reruns

Before starting, look for a cached run of the same area. If one exists, follow [caching.md](caching.md) and rerun only what changed. Store every run in that layout.

## Report back

The report in the conversation stands on its own: the user should not need to open a file to know what was found and what happens next. Files hold the details for when the user wants them, and the message links them. Write the message in product terms, with no code names or internal IDs. Name each problem by the purpose its parts share, the nearest level at which they are one thing: for duplicated code, the function the copies implement; for different flows of one user job, that job. For example, "connecting an account works differently depending on where you start", not "there are five connect implementations". Then the design cause; the code only in the linked file. One topic per message.

Lead with where the code most exceeds what users need and why, in a sentence or two. Then the change you will start with and whether users will notice it. Then ask the waiting questions one at a time, each opening with the situation it affects. Link the report folder for ratios, the trace, isolation checks and which numbers rest on search.
