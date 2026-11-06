---
"@mkbabb/latex-paper": patch
---

Figures no longer flicker while you scroll a paper. `PaperSectionBlocks` used to hand your `#figure` and `#callout` slots a brand-new wrapper component every time it re-rendered, so Vue threw away each figure's `<img>` and built a fresh one, and a fresh image shows as an empty box until the browser decodes it again. On a long paper that meant a couple of thousand images rebuilt over one scroll down and back, a couple of hundred of them while they were on screen. The wrapper is now made once for each section, so a re-render updates your figure in place and the image you were looking at stays put.
