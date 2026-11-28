# Pages

A **page** is an HTML document an agent makes for the person to read: a report, an explainer, a map of a system, a comparison. This rulebook decides how a page looks. Its prose follows [writing.md](writing.md).

The miss that earned this rulebook: each agent gave its page a new look. The text was small and grey, the diagrams were outlined boxes with small labels, and the person had to learn each page before reading it.

## The look

**Every page uses the Ink stylesheet, unchanged.** Paste [pages/ink.css](pages/ink.css) into the page, and build the page from the parts its comments name. A page adds no color, face or size of its own. When a page needs a part the stylesheet lacks, add the part to the stylesheet, so the next page has it too. The [sample page](https://claude.ai/artifact/JUwCwDqdu76AonqdE7oMmx) shows every part in use.

**Nothing on a page is decoration.** A pill, a card, a box with a colored bar on one side, an uppercase label above the title, a filled number circle, an emoji, a gradient, a shadow, mono type and a second column of text each add a shape that the reader must read and that says nothing.

## The words

**A section heading is a sentence that states the point of the section.**

> Prefer: "Today, the facts of one server live in two repos"
> Over: "Current state"

**A hard word gets its Traditional Chinese after it, at its first use.** The person reads English as a second language. A term of the field, or a word a second-language reader may not know, is glossed once.

> Prefer: "the SSH host key (主機金鑰)"
> Over: the same term glossed at every use, or a gloss on "server".

## Diagrams

**Diagram text keeps the sizes the stylesheet sets.** When the text does not fit, change the layout: fewer blocks in a row, a flow from top to bottom, or shorter words.

> Prefer: four blocks in a column, each wide enough for a 17px name and a 15px note.
> Over: four blocks in a row with 13px labels.

**One color marks the one line the text is about.** Every other block and line stays neutral, so the eye goes to the marked line first.

## Questions

**A page asks at most one question, in the tinted band.** The band holds one line each for the question, the background, each answer and the recommendation. Nothing else on a page is tinted, so the band shows what waits for the person.

## Before publishing

**The rendered page reads in light and in dark, at desktop and at phone width.** Text that leaves its block, or a color that reads on only one ground, is a defect.
