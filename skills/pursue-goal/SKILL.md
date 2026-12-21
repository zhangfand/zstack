---
name: pursue-goal
description: Use when the user gives a goal that does not translate into a specific task, where what counts as reached is a judgment to agree on with them. Agrees on pass or fail acceptance checks with the user, then builds and evaluates until every acceptance check passes, with a record of each evaluation. Long-running. It runs builders as subagents and writes to the user's tracker.
---

# Pursue a goal

Every approved acceptance check passes on a committed product. A reproducible trajectory records each evaluation.

The planner owns the checks, plan and trajectory. The planner delegates all building. Separate builders own the product, verifier and environment. Keep plans, notes, phases, decisions and pending requests in the tracker or files. Show the user only checks, phases, design decisions and requests only they can answer.

## Agreement

1. Inspect the baseline and record gaps. Propose about ten binary checks grouped by outcome, following [rulebooks.md](../../rulebooks/rulebooks.md). Include recommended choices where a decision matters.
2. Specify the test, measurable threshold and scorer for each check. Prefer an executable [independent verifier](../../rulebooks/deep-work.md), then an agent, then the user. Keep tests under a few minutes with a [fake clock](../../rulebooks/testing.md). Identify any real-time portion as a scheduled test.
3. Get approval for the checks. Keep one authoritative list in the user's chosen location and format, otherwise in a file. Only the user can change it. Version every change and store results separately.
4. After the user approves the checks, split large goals into independently usable phases. Name each by its capability and assign each check to exactly one phase. Get phase approval before building.

## Design

Before building, put accepted decisions in one GitHub issue with Why, Design, Sketch and Not in this change. Group decisions by topic. Each stable ID (`D3`) carries a bold decision sentence, a real example and at most one further sentence. Never reuse IDs. Trace one case through the sketch, citing decision IDs. List unchanged behavior under exclusions.

Have a subagent interpret each line using only the issue. Show the user rewrites for any misreadings. Confirm changes with the user and update the issue before changing course.

## Builders

1. Inventory prerequisites, readiness, owners, production differences and alternate tests for unsupported checks. Ask once for user-only inputs, including the builder model if unspecified. Start independent work while resources arrive.
2. Run builders, research, verification and replays as subagents reporting summaries to one planner session. Use separate sessions only for separate PRs or independent user decisions.
3. Assign each builder one exclusive folder. Give each a self-contained brief with goal, folder, exclusions and assigned checks with exact thresholds and tests. Link the issue as the sole design source.
4. Keep verifier scenarios and expected answers hidden from the product builder. Validate the verifier independently against a stand-in. Each PR [tracks](../../rulebooks/prs.md#tracking) its design IDs. No builder merges without the user. Brief the user on each PR as [prs.md](../../rulebooks/prs.md#briefing-the-user-on-a-pr-experiment) says.

## Evaluation

1. Builders commit. The verifier refuses uncommitted code and reports all commits. The environment reports its own commit and model.
2. Run the verifier and designated agent checks, including completed phases. Scheduled tests independently score the latest commit. Keep their latest results and tested commits.
3. Record each run. Route product, environment and verifier failures to their builders. Bring faulty checks to the user.
4. Once automated and agent checks pass, ask once for remaining user scores. Complete a phase only when every check passes and scheduled tests pass on that commit or later.

## Trajectory

Start with a newest-first table of iterations showing product commit, checklist version, passes by phase, failures and changes. Each replayable entry includes all three commits, model, checklist version, pass or fail per check (explain any untested checks), fault assignments, user and builder feedback and next changes.
