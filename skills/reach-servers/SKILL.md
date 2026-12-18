---
name: reach-servers
description: Use when a cloud session must log in to one of zhangfan's servers or run a command on one, such as Devbox, a proxy host (hkg, nrt, lax, lax2) or the Mac mini, and no SSH key is at hand. Joins the session to his tailnet as a temporary device that he approves once on his phone; changes nothing on the servers by itself.
---

# Reach servers

The session uses phone-approved Tailscale SSH and removes its temporary `tag:agent` device afterward. Joining alone changes nothing on the servers. The approval service at approve.ouou.studio issues a one-time key after passkey approval and removes devices after 12 hours.

1. Request access early with [`tailnet join "<reason>"`](tailnet). Name the thread, host and work in the reason, the only text zhangfan sees.
2. Immediately background `tailnet wait`. On denial or 15-minute expiry (exit 1), report in the thread. Retry only on request.
3. Use `tailnet ssh <host> [command]` for inspection, testing or deployment. The helper uses `zhangfan` on Devbox and `root` on `tag:server` hosts. Run long changes under `systemd-run`. Lasting changes require a PR in the server's repo.
4. Run `tailnet leave` when done.
