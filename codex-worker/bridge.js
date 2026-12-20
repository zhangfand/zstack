import { Buffer } from "node:buffer";
import { timingSafeEqual } from "node:crypto";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { WebStandardStreamableHTTPServerTransport } from "@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js";
import { z } from "zod";

export async function serve(request, env) {
  const { pathname } = new URL(request.url);
  if (pathname !== "/mcp" && pathname !== "/codex/mcp") {
    return new Response(null, { status: 404 });
  }
  if (!env.CODEX_ENV_ID || !env.CODEX_AUTH_JSON || !(env.MCP_TOKEN?.length >= 32))
    return new Response(null, { status: 503 });
  const expected = Buffer.from("Bearer " + env.MCP_TOKEN);
  const actual = Buffer.from(request.headers.get("authorization") || "");
  if (expected.length !== actual.length || !timingSafeEqual(expected, actual))
    return new Response(null, { status: 401 });
  if (request.method !== "POST") return new Response(null, { status: 405 });
  const jobs = env.JOBS.getByName("owner");
  const server = new McpServer({ name: "codex", version: "1.0.0" });
  const id = z.string().uuid();
  const reply = data => ({ content: [{ type: "text", text: JSON.stringify(data) }] });
  server.registerTool("dispatch", {
    description: "Submit 1–3 independent prompts to the configured Codex Cloud environment. Reuse the UUID for retries.",
    inputSchema: { id, prompts: z.array(z.string().trim().min(1).max(6000)).min(1).max(3) }
  }, async ({ id, prompts }) => reply({ id, ...await jobs.submit(id, prompts) }));
  server.registerTool("status", {
    description: "Read batch state and final answers in input order by UUID.",
    inputSchema: { id }, annotations: { readOnlyHint: true }
  }, async ({ id }) => reply({ id, ...await jobs.status(id) }));
  const transport = new WebStandardStreamableHTTPServerTransport({
    sessionIdGenerator: undefined, enableJsonResponse: true
  });
  await server.connect(transport);
  return transport.handleRequest(request);
}

export async function runBatch(container, env, prompts) {
  container.start({ image: container.images.cli, instance: "lite", enableInternet: true });
  await container.setInactivityTimeout(840000);
  // Each process gets its own home. Preserve input order even when a sibling fails.
  const tasks = await Promise.all(prompts.map(async prompt => {
    try {
      const body = JSON.stringify({ auth: env.CODEX_AUTH_JSON, target: env.CODEX_ENV_ID, prompt });
      const proc = await container.exec(["node", "/runner.mjs"], { cwd: "/home/node", user: "node", stdin: new Response(body).body });
      const result = await proc.output();
      if (result.exitCode === 0) return JSON.parse(new TextDecoder().decode(result.stdout));
    } catch {
      return { state: "unknown" };
    }
    return { state: "unknown" };
  }));
  return { state: "finished", tasks };
}
