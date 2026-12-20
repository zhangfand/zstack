# Codex Cloud dispatch on Cloudflare

One private [MCP](https://modelcontextprotocol.io/) endpoint accepts a batch of up to three tasks.
One [Durable Object](https://developers.cloudflare.com/durable-objects/) stores the batch and starts a [Container](https://developers.cloudflare.com/containers/).
Each process runs Codex CLI 0.179.0 with `exec --cloud --env` and a separate temporary home.
OpenAI hosts the coding sessions.

## Before deployment

Use a Cloudflare account with Containers enabled, Node 24 and Docker on the build machine.
Choose a dedicated saved Codex Cloud environment with only the repositories and permissions Claude needs.
Test the [Cloud preview](https://github.com/openai/codex/blob/rust-v0.179.0/codex-rs/app-server-client/src/cloud_backend/auth.rs) with your own account first.
A successful login alone does not prove preview access.

The Worker receives a dedicated ChatGPT login stored as a [Cloudflare secret](https://developers.cloudflare.com/workers/configuration/secrets/).
This credential can carry wider account access than the configured environment.
Only deploy where you trust everyone able to change Worker or image code.
The single MCP bearer grants task submission, usage of your quota and access to stored answers by ID.
Keep it out of repositories and untrusted Claude sessions.

## Deploy from GitHub Actions

Changes to this directory on main run [Deploy Codex MCP](../.github/workflows/codex-deploy.yml).
The main-only environment `codex-deploy` supplies `CLOUDFLARE_API_TOKEN` and `MCP_TOKEN`.
The workflow publishes the CLI image and sets the MCP key without changing the owner's login.
The endpoint returns 503 until the two owner secrets are set.

## Configure the owner's login

1. From this directory, run `npm ci` and `npx wrangler login` on a trusted computer with Codex CLI 0.179.0.
2. Set `ENV_ID` to your saved environment ID. Run `npx wrangler secret put CODEX_ENV_ID` and enter the same ID.
3. In a private terminal, set `ENV_ID` to the same saved environment and use a fresh dedicated Codex home. Complete the device sign-in yourself. Verify the smoke task before uploading the login.

```bash
umask 077
export CODEX_HOME="$(mktemp -d "$HOME/.codex-cloud.XXXXXXXX")"
codex -c 'cli_auth_credentials_store="file"' login --device-auth
codex -c 'cli_auth_credentials_store="file"' exec --cloud --env "$ENV_ID" --skip-git-repo-check "Report the checked-out repository and commit. Make no changes."
npx wrangler secret put CODEX_AUTH_JSON < "$CODEX_HOME/auth.json"
printf 'Temporary login directory: %s\n' "$CODEX_HOME"
unset CODEX_HOME
```

Remove the dedicated temporary directory securely after upload. Never paste credentials into a chat.
The CLI reads a snapshot on each run. If it expires, repeat step 3. The service cannot renew the snapshot automatically.

## Connect Claude Code

In a trusted Claude Code environment, allow outbound HTTPS to the deployed hostname.
Provide `ZSTACK_MCP_TOKEN` through the environment's secret settings.
Merge this entry into the client's [.mcp.json](https://code.claude.com/docs/en/mcp) using the shared MCP hostname. Complete Cloudflare Access sign-in if prompted.

```json
{"mcpServers":{"codex":{
  "type":"http","url":"https://mcp.ouou.studio/codex/mcp",
  "headers":{"Authorization":"Bearer ${ZSTACK_MCP_TOKEN}"}
}}}
```

Approve the server once where supported. To preapprove the two calls, add
`mcp__codex__dispatch` and `mcp__codex__status` to Claude Code's `permissions.allow`.
Check that both tools appear in a new web session. A connector that only accepts OAuth needs a separate OAuth front end.
This build requires support for custom HTTP headers.

## Verify and recover

1. Run `/zstack:delegate-to-codex` with one read-only task asking for the repository and commit.
2. Check the returned thread and commit against Codex Cloud. The server stores up to 6,000 characters of each final answer indefinitely with its ID.
3. Repeat the exact batch ID to retrieve its state. One batch runs at a time. A later batch can retry after `busy`.
4. If a process times out after 12 minutes, inspect Codex Cloud before resubmitting. A lost CLI connection can leave the remote task running.

The server returns answers and thread IDs. It does not download a Git diff automatically.
