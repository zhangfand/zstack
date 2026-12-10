---
status: draft
---

# Components

<One short paragraph with named people. It follows the product's main story and says which component takes each step.>

In each component doc, the contract says what the component guarantees to the outside, and the required interface says what it needs from outside, not who gives it. [between-components.md](between-components.md) holds what several components do together.

## Where the terms come from

- **Contract**: from Design by Contract (Bertrand Meyer). Each item is a guarantee that a caller can rely on and check, and a "Requires:" line is a precondition. Here a contract is written for a component, in sentences.
- **Command and query**: from Command-Query Separation. A command changes state. A query only answers, and changes nothing.
- **Event**: something a component announces has happened, without naming who listens.
- **Required interface**: the name is from UML component diagrams. Unlike UML, it is sorted by who relies on whom, not by the direction of the message. So an event that the component must be told is in its required interface.
