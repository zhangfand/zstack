import { DurableObject } from "cloudflare:workers";
import { serve, runBatch } from "./bridge.js";

export default { fetch: serve };

export class Jobs extends DurableObject {
  async submit(id, prompts) {
    const db = this.ctx.storage;
    return db.transaction(async tx => {
      const previous = await tx.get(id);
      if (previous) return previous.prompts ? { state: "queued" } : previous;
      if (await tx.get("active")) return { state: "busy" };
      await tx.put("active", id);
      await tx.put(id, { prompts });
      await tx.setAlarm(Date.now());
      return { state: "queued" };
    });
  }

  async status(id) {
    const row = await this.ctx.storage.get(id);
    return row?.prompts ? { state: "queued" } : row ?? { state: "missing" };
  }

  async alarm() {
    const db = this.ctx.storage;
    const id = await db.get("active");
    if (!id) return;
    const { prompts } = await db.get(id);
    // A retried alarm cannot tell whether OpenAI accepted a previous submission.
    let result = { state: "unknown" };
    if (prompts) {
      await db.put(id, { state: "running" });
      try {
        result = await runBatch(this.ctx.container, this.env, prompts);
      } catch {
        result = { state: "unknown" };
      } finally {
        if (this.ctx.container?.running) await this.ctx.container.destroy();
      }
    }
    await db.transaction(async tx => {
      await tx.put(id, result);
      await tx.delete("active");
    });
  }
}
