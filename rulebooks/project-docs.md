# Project docs

Duplicated requirements drift across layers. Document the intended system and mark unmet statements “Not yet true”. Keep plans and change history in the tracker.

## Documentation structure

**Give each requirement one home according to its subject.** Small projects may omit layers but never combine them.

| Layer | Document | Question |
|---|---|---|
| Requirements | User needs (`docs/user-needs/`) | What do users need to accomplish? |
| Requirements | Threat models (`docs/threats/`) | Who can cause harm, and how? |
| Product | Product docs (`docs/product/`) | What behavior do users see? |
| Design | Component docs (`docs/components/`) | What does each component guarantee and require? |
| Implementation | Code | How does it work? |

> Prefer: “A user can undo an action” in product docs and a component contract citing it as the reason to record changes.
> Over: a product requirement that prescribes the component.

## Between the layers

**Lower layers inherit vocabulary and cite upper-layer rules.** Upper layers never name lower layers.

**Higher layers take precedence regardless of drafting order.** Correct the lower layer. If the higher one seems wrong, ask the user before changing anything. Apply agreed corrections at the higher layer first.

## Inside a layer

**Each product concept or component stands alone.** A unit doc names no peer. Put relationships in `between-concepts.md` or `between-components.md` respectively.

## In each project

**Keep project guidance self-contained.** For documentation rules, root `AGENTS.md` points to `docs/README.md`, which owns the layers and relationships. Keep run and deployment instructions in root `AGENTS.md`. Personal preferences and interview workflows stay outside the project.

**The repository's local guides take precedence.** Each documentation folder has its own `writing-guide.md` in the project's documentation language. Seed missing guides once with linked templates inline. For product and component docs, seed a missing `docs/README.md` from these rules without sources. Update local decisions in the local guide and universal changes in the shared template too.

## Where this comes from

- V-model, ISO/IEC/IEEE 29148, Zave and Jackson's “Four Dark Corners of Requirements Engineering”, and Nuseibeh's Twin Peaks model.
- Daniel Jackson's concept design.
- Shostack's four questions, the Threat Modeling Manifesto, OWASP's Threat Modeling Cheat Sheet, Haley et al. on trust assumptions and Sindre and Opdahl on misuse cases.
