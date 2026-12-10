# How to write the component docs

Read this before writing or changing a file of the component docs. A reader of the docs does not need it.

## A component doc

**It names no other component.** Where it depends on something outside itself, it says under Required interface what it needs, and not who gives it.

> Prefer: "An answer to: does this person still exist?"
> Over: "Sessions asks Accounts whether a person still exists."

**The purpose names the one thing the component owns.** Every later line serves it. A line that does not is in the wrong doc.

**A part that owns nothing is not a component.** A page, a request handler or a storage layer that decides nothing gets no doc.

**It uses the product's own word for a thing, and does not define it again.**

> Prefer: "gap", the word of this product.
> Over: "item", the neutral word that a concept doc uses for it.

**A section with nothing to say is left out.**

### Contract

**One item is one command, one query or one event, and its guarantees are listed under it.** A command is asked of the component, a query is answered by it, and an event is something it announces. A guarantee that holds for the whole component is a paragraph above the list.

> Prefer: "`say` Say a message in a group." Under it: "The same idempotency key is said only once."
> Over: `say` and `say_once` as two items, five items apart.

**An event says how it is delivered.** Its guarantees say whether every one arrives, in what order, and whether one may repeat.

**What the component does when it is told something is a contract item that opens with that event.** No caller asks for it, so it is not written as a command.

> Prefer: "On each `message`: when it is a new matter, raise it in the speaker's name."
> Over: "`recognize` Read a message of a group."

**What a caller must do goes under the item as a line that starts "Requires:".** It binds the caller of that one item, and nothing behind the component.

**Each item has a short English name.** A command is a verb, a query or an event is a noun, and a guarantee of its own is a phrase: `change`, `history`, `message`, `at_least_once`. Other docs cite the item as `<component>.<item>`, and the code uses the same name. A name is never given to another item.

**An item says what the component offers or keeps, in the component's own words.** It names no caller, and nothing that a caller does with it.

> Prefer: "A delivery may repeat, and each repeat carries the same id."
> Over: "The inbox drops repeated deliveries."

**Its words decide real cases.** Hold each item against a few cases where the right answer is not obvious. Where the words do not decide, put the answer into the words.

> Prefer: "It reports every message the platform delivered and leaves none out."
> Over: "It reports messages faithfully."

**What a caller can see goes in the contract. What holds only inside the component's own data is left to the code.** The test: would the line need new words if the data were stored another way?

> Prefer: "A matter keeps the workflow version it started with."
> Over: "A matter that has an assignee has an empty end mark."

**A component that exists covers only what a caller uses now, at the weakest strength that serves that caller.** A use that fits no item is a question for the person: an item grows to cover it, the use is removed, or the thing moves out of the component. A component that is not built offers what the product docs need of it.

**Once a component exists in code, each item says how far it can be trusted:** the check that enforces it, "No check yet", or "Not yet true". A design ahead of its code carries no marks.

### Required interface

**It holds what the component relies on, in the same three kinds.** A command is a thing it needs done, a query is an answer it needs, and an event is something it must be told. Each item has its kind and an English name.

> Prefer: "event `message` Each message of a group: its id, its words, the speaker and the group."
> Over: a contract command `receive` that nothing in the doc says anyone must call.

**Each item says what the component assumes of it.** The contract holds only while these assumptions hold, and the one who wires the components looks for a contract item of the same kind that meets them.

> Prefer: "Assumes: every message arrives, in the order said within one group, and one may repeat."
> Over: "Messages of the group."

### Terms

**A word gets a row only when all three hold.** It appears in the contract or the required interface. The product docs do not define it. A caller who does not know its exact meaning would use the component wrongly.

> Prefer: "undo action" in a component that records changes.
> Over: "person", which the product docs define, or "see", which nobody gets wrong.

**A word that one contract item uses is explained under that item.**

### Decisions

**A decision is written down only where an agent would likely choose otherwise and a wrong choice is costly to undo.** Everything else is left to the agent that builds the component.

### Names

**In a doc that is not in English, every contract item and every term also carries its English name.** Choose the English name first, and prefer the term the field already uses.

Template: [component.md](component.md).

## Between components

**A sentence that needs two or more components goes in `between-components.md` and in no component doc.** 

**Each entry is Always, Never, or Whenever.**

**An Always or a Never is a rule that every component keeps, also one that is added later.** The entry gives the rule, why it exists, the one entry that makes it hold, what each component does for it, and the check.

> Prefer: "Always: a change asks for permission first, leaves a record, and can be undone. Entry: Record. What is recorded changes only through `record.change`."
> Over: each component asking for permission and writing its own history.

**The entry of a rule is a component like any other.** Its doc describes it alone. Each component writes its own part of a rule into its own contract, in its own words.

**A Whenever tells how several components carry one thing of the product.** Its steps are numbered. Each step names the component that acts and ends with the contract item it relies on, as `<component>.<item>`. What is true only of the whole comes after the steps.

**Every entry says why it exists:** a requirement of the product docs, or a quality the person named. A Whenever with nothing above it in the product docs shows that the product docs miss a line. Ask the person.

**Every cited item exists in its component's doc.**

**A number is never reused.**

Template: [between-components.md](between-components.md).

## The README

**It does not list the files of its folder.** The folder already shows them, and a list is one more thing to keep true.

**It names the source of a term only when that adds something.** The line brings in a rule the docs do not state, or it says where the docs differ from the source. A line that does neither is left out.

> Prefer: "Required interface: the name is from UML. Unlike UML, it is sorted by who relies on whom."
> Over: "Decisions: from Architecture Decision Records."

Template: [README.md](README.md).

## Status

**The front matter of each doc carries `status`.** It is `draft` until the person agreed to every line in the doc, and `agreed` after that.

## Keep the docs true

**A change to a contract or a required interface changes the doc in the same pull request.**

**Before adding a component, read every Always and Never in `between-components.md`.**

**When the code and a doc disagree, the doc is right.** Fix the code, or ask the person to change the doc.

**When a change needs something of a component that its contract does not name, stop before writing it and ask the person.** When existing code breaks a contract, leave it and do not copy it.

**The `AGENTS.md` in a component's folder has one line that points to its doc.**
