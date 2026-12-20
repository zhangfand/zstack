import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { serve, runBatch } from "./bridge.js";

const env = { MCP_TOKEN: crypto.randomUUID(), CODEX_AUTH_JSON: "private", CODEX_ENV_ID: "approved" };
const id = crypto.randomUUID();

test("MCP requires authentication and constrains the batch", async () => {
  const calls = [];
  const jobs = { submit(...args) { calls.push(args); return { state:"queued" }; } };
  const call = (prompts, token = env.MCP_TOKEN) => serve(new Request("https://mcp.ouou.studio/codex/mcp", {
    method: "POST", headers: { Authorization: "Bearer " + token,
      Accept: "application/json, text/event-stream", "Content-Type":"application/json" },
    body: JSON.stringify({ jsonrpc:"2.0", id:1, method:"tools/call",
      params:{ name:"dispatch", arguments:{id, prompts} } })
  }), { ...env, JOBS:{ getByName: () => jobs } });
  assert.equal((await call(["a"], crypto.randomUUID())).status, 401);
  assert.ok((await (await call(["a","b","c","d"])).json()).result.isError);
  const result = await (await call(["a","b"])).json();
  assert.deepEqual(JSON.parse(result.result.content[0].text), {id, state:"queued"});
  assert.deepEqual(calls, [[id, ["a","b"]]]);
});

test("both processes start before either finishes and failures stay isolated", {timeout:3000}, async () => {
  const barrier = Promise.withResolvers();
  let count = 0;
  const container = {
    images:{cli:"image"}, start(){}, setInactivityTimeout(){},
    async exec(argv, {stdin}) {
      assert.deepEqual(argv, ["node","/runner.mjs"]);
      const {target,prompt} = await new Response(stdin).json();
      assert.equal(target,"approved");
      if (++count === 2) barrier.resolve();
      await barrier.promise;
      if (prompt === "bad") throw Error("private");
      return { output: () => ({exitCode:0, stdout:Buffer.from('{"state":"completed"}')}) };
    }
  };
  assert.deepEqual((await runBatch(container, env, ["bad","ok"])).tasks,
    [{state:"unknown"},{state:"completed"}]);
});

test("CLI receives the prompt as data and reports the cloud thread", () => {
  const dir = mkdtempSync(join(tmpdir(),"codex-test-"));
  writeFileSync(join(dir,"codex"), `#!/bin/sh
set -eu
test "$1 $2 $3 $4" = "exec --cloud --env approved"
test "$(cat "$CODEX_HOME/auth.json")" = private
echo '{"type":"thread.started","thread_id":"abc"}'
cat > "$8"
`, {mode:0o700});
  const prompt = '$(exit 1) "quoted"\nnext';
  const result = spawnSync(process.execPath, ["runner.mjs"], {
    input:JSON.stringify({auth:"private",target:"approved",prompt}),
    env:{PATH:dir+":"+process.env.PATH}, encoding:"utf8"
  });
  assert.equal(result.status,0,result.stderr);
  assert.deepEqual(JSON.parse(result.stdout), {state:"completed",thread:"abc",message:prompt,truncated:false});
});

test("an incomplete Cloud account needs sign-in and never leaks stderr", () => {
  const dir = mkdtempSync(join(tmpdir(),"codex-test-"));
  writeFileSync(join(dir,"codex"), '#!/bin/sh\necho "private: missing ChatGPT account ID" >&2\nexit 1\n', {mode:0o700});
  const result = spawnSync(process.execPath, ["runner.mjs"], {
    input:JSON.stringify({auth:"private",target:"approved",prompt:"test"}),
    env:{PATH:dir+":"+process.env.PATH}, encoding:"utf8"
  });
  assert.equal(JSON.parse(result.stdout).state, "login_required");
  assert.ok(!result.stdout.includes("private"));
});
