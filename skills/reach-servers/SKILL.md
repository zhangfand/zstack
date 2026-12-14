---
name: reach-servers
description: Use when a cloud session must log in to one of zhangfan's servers or run a command on one, such as a proxy host (hkg, nrt, lax, lax2) or the Mac mini, and no SSH key is at hand. Joins the session to his tailnet as a temporary device that he approves once on his phone; changes nothing on the servers by itself.
---

# Reach servers

Goal end-state: this session reaches the server over Tailscale SSH, with zhangfan's approval from his phone, and leaves no device behind.

Servers accept SSH keys only from zhangfan's MacBook. From a cloud session, the way in is Tailscale SSH as a device tagged `tag:agent`, which may log in to servers (`tag:server`) and nothing else. The approval server (approve.ouou.studio) pushes the request to zhangfan's phone, and after he approves with his passkey it hands this session a one-time key. It removes the device 12 hours after it joined.

1. Run [`tailnet join "<reason>"`](tailnet). The reason is all zhangfan sees before he approves, so name the thread, the server and the work, such as `"Thread 'Fix lax2 xray': read xray logs on lax2"`. Send the request before the work stalls on it, not at the last step.
2. Right after, run `tailnet wait` as a background command, so that you carry on as soon as he approves. It exits 1 if he denied or the request expired after 15 minutes; then tell him in the thread, and send a new request only if he asks.
3. Run `tailnet ssh <host> [command]`. A long change runs under `systemd-run`, so a dropped connection does not stop it halfway.
4. Run `tailnet leave` when the work is done.

A lasting change to a server still goes through a PR in the server's repo. Log in to look, test or deploy what a PR already holds.
