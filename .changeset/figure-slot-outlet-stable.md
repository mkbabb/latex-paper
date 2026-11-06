---
"@mkbabb/latex-paper": patch
---

vue: `PaperSectionBlocks` renders a consumer's `#figure` and `#callout` slots through one outlet component created per instance, not an inline `:is="() => slot(...)"`. The inline arrow was a new component type on every render, so each re-render of the block list unmounted and remounted the consumer's figure DOM: a fresh `<img>` that paints blank until it decodes again. Measured on fourier.babb.dev /paper: about 2,000 `<img>` re-creations over one scroll down and back, about 200 while the figure was on screen. A re-render now patches the slot's DOM in place.
