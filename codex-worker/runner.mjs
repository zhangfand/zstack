import { text } from "node:stream/consumers";
import { mkdtemp, writeFile, readFile, rm } from "node:fs/promises";
import { spawnSync } from "node:child_process";

const home = await mkdtemp(process.cwd() + "/codex-");
try {
  const { auth, target, prompt } = JSON.parse(await text(process.stdin));
  await writeFile(home + "/auth.json", auth, { mode: 0o600 });
  const output = home + "/answer";
  const cli = spawnSync("codex", ["exec", "--cloud", "--env", target,
    "--skip-git-repo-check", "--json", "-o", output, "-"], {
    env: { PATH: process.env.PATH, HOME: home, CODEX_HOME: home },
    cwd: home, input: prompt, encoding: "utf8", timeout: 720000, maxBuffer: 8 << 20
  });
  let thread;
  for (const line of (cli.stdout || "").split("\n").filter(Boolean)) {
    const event = JSON.parse(line);
    if (event.type === "thread.started") thread = event.thread_id;
  }
  const message = cli.status === 0 ? await readFile(output, "utf8") : "";
  const state = message.trim() ? "completed" :
    /expired|sign in with chatgpt|unauthorized|missing chatgpt account id|token data is not available/i.test(cli.stderr) ? "login_required" : "unknown";
  console.log(JSON.stringify({ state, thread, message: message.slice(0, 6000), truncated: message.length > 6000 }));
} finally {
  await rm(home, { recursive: true, force: true });
}
