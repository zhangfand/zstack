---
name: write-product-docs
description: Describe what a product does as independent concepts plus the requirements between them, so that a person or an agent who never saw the chat history can continue the work. Use when the user wants the product's behavior written down, wants a project to move to another agent without losing context, or asks which concepts a product has. Also use when a change adds or changes product behavior in a repo that already has these docs. Describes behavior only, and writes no line the person has not agreed to.
---

# Write the product docs

The README states the product's purpose. Each concept stands alone. `between-concepts.md` holds relationships. Give each agreed behavior one home.

1. Read [project docs](../../rulebooks/project-docs.md) and the local product guide. Follow [local guide rules](../../rulebooks/project-docs.md#in-each-project) with the [product template](templates/writing-guide.md). Default to `docs/product/`.
2. Ask first for the product's purpose in one sentence. Apply the guide's concept criteria and [deep work](../../rulebooks/deep-work.md). Compare real stories and the user's words with how established products model each concept and why. Treat [current behavior](../../rulebooks/engineering.md) as evidence.
3. Propose a few lines at a time. Obtain agreement on each. Track unresolved cases under **Undecided** without inventing behavior.
4. Walk real stories through the docs until every step has an answer.

Ask one question per message. Separate each part with a blank line in this order.

- **Question in bold**
- Brief context
- One paragraph per option starting with a bold letter
- **Recommendation in bold** with its reason
- Reply instructions
