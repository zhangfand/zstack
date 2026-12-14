---
name: reach-servers
description: Use when a cloud session must log in to one of zhangfan's servers or run a command on one, such as a proxy host (hkg, nrt, lax, lax2), the devbox or the Mac mini, and no SSH key is at hand. Joins the session to his tailnet as a temporary device that he approves once on his phone; changes nothing on the servers by itself.
---

# Reach servers

Goal end-state: this session reaches the server over Tailscale SSH, with zhangfan's approval from his phone, and leaves no device behind.

Servers accept SSH keys only from zhangfan's MacBook. From a cloud session, the way in is Tailscale SSH in check mode: zhangfan approves this session's login link, and that approval also lets it log in for 12 hours.

1. Run [`tailnet join`](tailnet). It prints a login link. Send zhangfan the link in one line: what you will do on which server, and that approving lets this session log in to his servers for 12 hours. Ask before the work stalls on it, not at the last step.
2. Right after sending the link, run `tailnet wait` as a background command, so that you are woken when he approves and carry on without his telling you. It gives up after 15 minutes; then ask once more and wait again.
3. Run `tailnet ssh <host> [command]`. A long change runs under `systemd-run`, so a dropped connection does not stop it halfway.
4. Run `tailnet leave` when the work is done.

A lasting change to a server still goes through a PR in the server's repo. Log in to look, test or deploy what a PR already holds.
