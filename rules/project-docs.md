# Project docs

The docs of a project let it move to any agent without losing context. Without a fixed cut, agents put a rule in the wrong layer, write it in two layers, or write down what a change did. These rules say which layers a project has and what holds between them. The skills [write-product-docs](../skills/write-product-docs/SKILL.md) and [write-component-docs](../skills/write-component-docs/SKILL.md) write the layers, and [write-threat-model](../skills/write-threat-model/SKILL.md) writes the threat models.

## What the docs hold

**The docs say what the system should be, not what a change did.** Where the code is not there yet, the doc still says what should be, and the line is marked "Not yet true".

> Prefer: "A matter has one assignee."
> Over: "PR 78 added assignees to matters."

## The four layers

**Each layer answers one question.**

- User needs, in `docs/user-needs/`: what do the users want to get done? It comes from them, not from our design.
- Product, in `docs/product/`: what is the product to its user?
- Components, in `docs/components/`: which parts is it built from, and what does each part guarantee?
- Code: how is each part built?

**The line between user needs and product is the line between the world and the thing we build.**

> Prefer: "No customer problem is left without an owner" as a user need, because it speaks of the company. "Each finished step hands the matter to the next person" as product.
> Over: both in one doc of requirements.

**The line between product and components is what a user can see.**

> Prefer: "An action can be undone" as product. "One component records every change" as components.
> Over: a product doc that says which part records a change.

**A small product may leave a layer out, and never merges two.** A tool for one person, with no interviews, has no user needs folder. Its product doc is still apart from its component docs.

## Between the layers

**A lower layer uses the words of the layer above and does not define them again.**

**The layer above never mentions the layer below.** A product doc names no component. A user need names no product feature.

**When two layers disagree, the upper one is right.** Fix the lower one. An agent that thinks the upper one is wrong asks the person and changes nothing.

**The order of authority is not the order of writing.** Work on a lower layer may show a fault in the layer above. The fault goes to the person, and the upper doc changes first.

**The subject of a rule decides its layer, and the rule is written once, there.** A rule about a user or a concept is product. A rule about a component is components.

> Prefer: "A record is never changed" in the product docs. "The record component offers no way to edit an entry" in that component's contract, which cites the product rule.
> Over: "A record is never changed" in both layers.

## Inside a layer

**Product and components have the same shape: units that stand alone, and one doc of what holds between them.** Product has one doc per concept and `between-concepts.md`. Components has one doc per component and `between-components.md`.

**The doc of a unit names no other unit.**

> Prefer: "An answer to: who is this person?"
> Over: "The assistant asks Identity who the person is."

## Threats

**A product that someone may attack has threat models in `docs/threats/`, beside user needs.** Ordinary requirements assume people who want the product to work. An attacker looks for the one case nobody wrote down, so security needs an input of its own. Like user needs, a threat model speaks of the world: who wants to harm the users, and what they can do.

**There is one threat model per thing an attacker sees as one, not one per repo.**

> Prefer: one threat model of signing in, kept with the product, when signing in spans the product and an identity service in another repo.
> Over: half of the sign-in threats in each repo.

**A threat model holds attackers, trust assumptions and threats, and names no mechanism.** An attacker is written by what they can do. Each threat is a short story with one response: mitigate, eliminate, transfer or accept. The defense is written in the layer its subject decides, and cites the threat as its reason.

> Prefer: "T2. Someone who is not the owner becomes the admin. Mitigate." in the threat model, and "Always: only an identity marked as owner makes an account the admin. Why: threat T2." in between-components.
> Over: the signature check described in the threat model.

**An accepted threat says who decided, why, and when to look again.** Without them, a risk we chose looks the same as a risk we missed.

**An assumption one system makes about another is written on both sides.** The system that keeps it states it in its contract. The system that relies on it states it under its required interface. A rule that lives only in two codebases breaks when either side changes.

**A harm that nobody wants is an ordinary requirement, not a threat.** How many steps signing in takes is product. What a user sees while a service is down is product, and that the service may be down is an assumption under a component's required interface.

## What stays out

**The state of the work is in the task system.** That covers plans, tasks and what a pull request did.

**How the person works is not in a project.** It holds for every project, so it is in zstack and in the agent memory.

**How to run and deploy is in the root `AGENTS.md`.**

## In each project

**The project carries its own copy of these rules, so that a teammate without zstack can follow them.** `docs/README.md` holds the layers and the rules between them, and each layer's folder holds a `writing-guide.md` that says how one doc of that layer is written. The doc skills write these files once, and after that the project's copy is right.

**The root `AGENTS.md` only points to `docs/README.md`.**

**How an agent reaches the docs with the person is not copied into the project.** That is the person's way of working, and it stays in the skills.

## Where this comes from

- Layers where the upper one is the reference for the lower one: the V-model of systems engineering.
- User needs apart from product: stakeholder requirements and system requirements in ISO/IEC/IEEE 29148.
- The world and the thing we build: Zave and Jackson, "Four Dark Corners of Requirements Engineering" (1997).
- Authority is not writing order: the Twin Peaks model (Nuseibeh, 2001).
- Units alone and relations apart: Daniel Jackson's concepts, used again for components.
- What a threat model asks: Shostack's four questions and the Threat Modeling Manifesto; the four responses: the OWASP Threat Modeling Cheat Sheet.
- Trust assumptions: Haley, Laney, Moffett and Nuseibeh, "Security Requirements Engineering: A Framework for Representation and Analysis" (2008).
- Threats as stories of abuse: Sindre and Opdahl's misuse cases (2000).
