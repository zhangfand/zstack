---
name: delegate-to-codex
description: Delegate coding tasks to Codex Cloud when the user asks to offload work to Codex workers, run independent tasks in parallel, or collect their results. Submits remote jobs that consume Codex usage through the configured codex MCP server.
---

# Delegate to Codex Cloud

Return the batch ID, each available Cloud thread ID and the checks you verified.
If the user only wants dispatch, stop after the server accepts the batch.

1. Check for `mcp__codex__dispatch` and `mcp__codex__status`. If missing, point to the [Cloudflare setup](../../codex-worker/README.md). Keep OpenAI credentials out of Claude.
2. Split independent work into batches of up to three prompts with disjoint files. Wait for each batch to finish before submitting the next.
3. Include the repository, remote branch, expected commit, scope and acceptance checks in every prompt. Require the worker to stop on a repository or base mismatch. Local edits are invisible to Cloud.
4. Ask each worker for a concise final report with changed paths, test results and a patch or an authorized PR link. Require explicit user authorization for pushes and PRs.
5. Choose a fresh UUID v4 for the batch. Call `dispatch` with `id` and `prompts`. Keep the same ID and prompts on transport retries. For `busy`, wait before resubmitting.
6. Poll `status` with the ID and increasing intervals. On `finished`, match tasks to prompts by position. For `unknown` or a lost response, reconcile against Codex Cloud before starting new work. For `login_required`, have the owner renew the Cloudflare secret.
7. Review the actual changes and rerun checks before integration. A final answer alone cannot prove a patch landed. If truncated or missing, report the thread and the verification gap.
