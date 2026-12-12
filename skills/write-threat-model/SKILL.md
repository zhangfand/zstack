---
name: write-threat-model
description: Write down whom a product defends against, what each attacker could do, and what was decided about each threat, so that later agents keep the defenses and see the risks accepted on purpose. Use when the user designs or changes sign-in, accounts, permissions, sharing, invitations, tokens or calls from outside systems; asks whether something is safe, how it could be abused, or how to record a security decision; or when a review finds a security hole. Writes no line the person has not agreed to, and changes no code.
---

# Write a threat model

Goal end-state: the repo holds a threat model in `docs/threats/` for the thing under discussion, every threat in it has a response the person chose, and every defense is written in the layer below that owns it, citing its threat.

The rules are in [project-docs.md](../../rules/project-docs.md). Read it first.

## The rules live in the repo

**The form of a threat model is the repo's own, in `docs/threats/writing-guide.md`.** Read it before writing a line.

**A repo without a guide gets one from here, once.** Write [templates/writing-guide.md](templates/writing-guide.md) into the folder, in the language of the repo's docs. After that the repo's copy is right.

## Find the threats

**Do the deep work of [deep-work.md](../../rules/deep-work.md) here.** Current practice is the known attacks and defenses for this kind of feature, from primary sources. The proof is a story for each threat.

**Start from what the product does, not from a list of attacks.** Read the product docs, the component docs, or the discussion at hand.

**Name the attackers before the threats.** For each party that can touch the thing, write what they can do. Then ask the person whom the product does not defend against.

**At each place where something comes from a party the product does not trust, ask the six questions of the guide.** A question with no story behind it is dropped.

**List what the product relies on and does not check.** Each one is a trust assumption. When another system keeps it, that system's docs must state it too.

## Agree

**Each threat is a question for the person: which response, and for an accepted one, until when.** Ask one threat per message, told as its story, with your recommendation. Threats with an obvious answer go together in one message for a yes.

**Write the defense where its subject lives.** A rule a user sees is product, a rule about a component is components; each one says "Why: threat Tn". Use [write-product-docs](../write-product-docs/SKILL.md) and [write-component-docs](../write-component-docs/SKILL.md) for those lines.
