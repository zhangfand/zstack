---
name: write-threat-model
description: Write down whom a product defends against, what each attacker could do, and what was decided about each threat, so that later agents keep the defenses and see the risks accepted on purpose. Use when the user designs or changes sign-in, accounts, permissions, sharing, invitations, tokens or calls from outside systems; asks whether something is safe, how it could be abused, or how to record a security decision; or when a review finds a security hole. Writes no line the person has not agreed to, and changes no code.
---

# Write a threat model

Each threat in `docs/threats/` has a user-approved response. Each defense cites its threat in the owning layer. Leave code unchanged.

1. Read [project docs](../../rulebooks/project-docs.md) and the repository's threat writing guide. If missing, seed `docs/threats/writing-guide.md` once from the [template](templates/writing-guide.md) in the repository's language.
2. Start with product behavior from docs or discussion. Research known attacks and defenses in [primary sources](../../rulebooks/deep-work.md).
3. Identify each party's capabilities and ask whom the product excludes from its defenses. Apply the guide's six questions at every untrusted input. Keep only threats with a concrete abuse story.
4. List unchecked trust assumptions and confirm external guarantees appear in both systems' docs.
5. Ask for a response to one story per message with a recommendation. Batch obvious choices for confirmation. For accepted risks, agree on a review date.
6. Write only approved decisions. Cite `Why: threat Tn` in each [product rule](../write-product-docs/SKILL.md) or [component guarantee](../write-component-docs/SKILL.md).
