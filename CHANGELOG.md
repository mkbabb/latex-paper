# Changelog

## 0.3.2

### Patch Changes

-   The package now names its repository, and npm shows where each release was built. Nothing in the code changed.

## 0.3.1

### Patch Changes

-   680f562: Figures no longer flicker while you scroll a paper. `PaperSectionBlocks` used to hand your `#figure` and `#callout` slots a brand-new wrapper component every time it re-rendered, so Vue threw away each figure's `<img>` and built a fresh one, and a fresh image shows as an empty box until the browser decodes it again. On a long paper that meant a couple of thousand images rebuilt over one scroll down and back, a couple of hundred of them while they were on screen. The wrapper is now made once for each section, so a re-render updates your figure in place and the image you were looking at stays put.
-   e6c7736: `useVirtualSectionWindow` now keeps the page still when a section that is far from the screen mounts or unmounts, so you can give it a wide overscan in both directions. If you pair the window with `content-visibility: auto`, the browser doesn't lay out a section until it comes near the screen, and until then the section's height is only its placeholder. The window used to record that placeholder as the section's real height, and when the section later left the window the content beneath jumped by the difference, which on a long paper could be a thousand pixels or more. It now records a height only once the section has actually rendered, it keeps that height as a section leaves and comes back, and it gives each newly mounted section the height it already knows as its `contain-intrinsic-block-size`, so a section that the browser is still skipping takes up exactly the space the window planned for it. If you were thinking of widening the window above the screen so images coming back into view are decoded before you see them, this is what makes that safe.

## 0.3.0

### Minor Changes

-   5166529: theme: read colour tokens as full colours (`var(--primary)`, `color-mix(in srgb, var(--border) 50%, transparent)`), not `hsl(var(--token))` over bare `H S% L%` triples. Glass 8+ consumers ship full colour values, against which every `hsl(var(--x))` was invalid (theorem rules fell back to ink, sticky section headers went transparent). The display equation's hover rule-bar is removed, and a sub-section heading's space before is 2.5rem (X-DS DS-F7-C1, DS-F7-C4). With the flat theorem block, straight theorem rule and flat section rule already on master (DS-F-C3, DS-F3-C9/C10, DS-F5-C6). Breaking for a consumer that still defines bare triples.

    Also (X-DS DS-F8-C1, C3, C5): the theorem, proposition and corollary rule and label read an optional `--theorem-accent` (defaulting to `--primary`), for consumers whose `--primary` is an ink in one theme; an equation number is upright inside a theorem's italic; and below a 40rem viewport the equation number drops under its display so the equation takes the full width.

    Also (X-DS DS-F9-C2, C3, C6): `\item[term]` in a `description` environment is parsed into `DescriptionNode.term` (the item command's optional argument was dropped by the item split, so every `<dt>` rendered empty); `ol.paper-list` and `ul.paper-list` restate their `decimal` and `disc` markers (muted `::marker`) against a host's CSS reset; and in the below-40rem arm a display's block-end margin and padding are zeroed so the stacked number hugs its last line.

    Also (X-DS DS-F4-C1): a description term (`<dt>`) sits on the semibold rung (600, was 700), flush, its definition hanging under it.

    Also (X-DS DS-F7C-C2): a proof's label sets its period against its word ("Proof."); the Vue template's line breaks rendered it as "Proof . ".

    Also (X-DS DS-F8C-C1, C2, T1): a theorem-like environment's optional title (`\begin{theorem}[Name \cite{key}]`) is parsed through the inline parser, as prose is, so `\cite` renders as `.paper-cite` (with accents, math and nested commands) instead of a raw text node whose `\c` was read as the cedilla accent ("Name itekey"); `.paper-cite` is set in the text face on the line (`font: inherit`, no `vertical-align: super`, no mono), since every citation is author-year; and the theme's `white-space: nowrap` on `.math-inline` is removed, so a long inline formula breaks at KaTeX's own relation and operator points instead of running past the measure.

    Also (X-DS DS-F11C-L1): a proof block's 3px rule runs straight (`border-radius: 0 0.5rem 0.5rem 0`, as the theorem block's), and its 60% card tint is removed, so the rule alone marks the environment.

    Also (X-DS DS-F12C-T1): a theorem block and a proof block read one environment inset (`padding: 0.75rem 1.25rem`), so a proof's content keeps the theorem's inner edge and vertical padding (the proof was `0.875rem 1rem`, stepping 4px left); the proof block's border-radius is removed, since it has no fill and no right or bottom border.

    Also (X-DS DS-F13C-T1, N1): a display's spacing is its row's. Inside a `.math-block` the KaTeX display carries no margin; a display row in a theorem body is set off by 0.75rem with no padding, and the last row ends on the block's 0.75rem inset, so a theorem's label-to-formula and formula-to-foot gaps are one step; below 40rem the stacked equation number carries a 0.75rem step below it (replacing DS-F9-C6's zeroed display foot). The theorem block's trailing-corner radius is removed, as the proof block's was (no fill, no right or bottom border).

    Also (X-DS DS-F14C-T1, T2): a theorem block and a proof block carry no inline-end inset (`padding-inline: 1.25rem 0`; with no fill and no right border it only narrowed the measure, so a block's equation numbers ended 20px short of a prose number's); a `.math-block` has no `padding-left` (it set the ink off the hover rule DS-F7-C1 deleted), and a theorem body's display has no 0.5rem inline-start margin, so every display, in prose, a theorem or a proof, starts on its column's text edge.

## 0.2.1 — 2026-05-28 (G.W5 cohort)

The current published version, seeded as the initial CHANGELOG entry as part of the
muster tranche G release-engineering wave (G.W5 sub-wave D). Future entries accrete
from changesets.

`@mkbabb/latex-paper@0.2.1` ships the LaTeX → navigable-paper pipeline across five
entry points (`/`, `/transform`, `/vite`, `/vue`, `/theme`): `parseLatex()` AST build,
the `Transformer` AST → `PaperSectionData[]` transform, `flattenPaperSections()`
depth-first flattening, the `useVirtualSectionWindow()` bounded render window, and the
`latexPaperPlugin()` Vite virtual module emitting `paperSections` + `labelMap` +
`pageMap` + `totalPages` + `extractedMacros` through `virtual:paper-content`. The Vue
entry adds the rendering + windowing primitives (`PaperSection`, `MathBlock`,
`Theorem`, `useKatex`, `useSidebarFollow`, …). The page map is built from LaTeX TOC
artifacts — ordered, not title-matched. Consumed by `fourier-analysis` + `words`
through the npm registry.
