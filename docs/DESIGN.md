# Eigen design system

Eigen should feel like a well-made textbook from a research lab, not an app template. Every rule below exists to keep it that way.

## Principles

1. **Paper and ink.** A warm paper ground, near-black ink, and exactly one signal colour (vermilion) for whatever the reader should look at now. Colour is information, never decoration.
2. **Rules, not boxes.** Structure comes from hairline rules (1px), alignment and whitespace. No cards, no drop shadows, no glows, no gradients, no rounded corners.
3. **Type does the work.** Large, light serif headlines; a serif reading face for prose; a technical sans for interface; mono for numbers and code.
4. **Figures are drawings.** 3D scenes and SVG plates look engraved or plotted: lines, flat fills, labels in mono. If an effect doesn't explain something, remove it.
5. **Motion has a job.** The camera moves to the next idea; an arrow re-points because a name was rebound; a path draws because a model is learning. Nothing pulses, floats or bounces for attention. `prefers-reduced-motion` turns motion off.

## Colour

| Token | Hex | Use |
| --- | --- | --- |
| `--paper` | `#f2efe7` | page ground |
| `--paper-2` | `#faf8f3` | figure ground |
| `--paper-3` | `#e8e4d8` | quiet fills, code background |
| `--ink` | `#17160f` | text, rules, primary marks |
| `--ink-2` | `#4a4740` | secondary text |
| `--ink-3` | `#86827a` | labels, captions, inactive |
| `--rule` | `#d4cfc1` | hairlines |
| `--vermilion` | `#c8401c` | the one signal colour: active state, the thing that changed, key result |
| `--indigo` | `#263a6b` | second data series, surfaces |
| `--ochre` | `#a97617` | third data series |
| `--sage` | `#557352` | fourth data series |

Figures import the same values from `src/lib/palette.ts`. Series order: vermilion, indigo, ochre, sage, ink-2. Never introduce a new colour in a lesson.

## Type

| Role | Face | Notes |
| --- | --- | --- |
| Display | Newsreader (variable, optical sizes), weight 300 | tight tracking (−0.03em), italic + vermilion for one emphasised word at most |
| Reading | Newsreader 19px / 1.6 | measure ≈ 34rem |
| Interface | IBM Plex Sans 12–15px | buttons, captions, tables |
| Labels | IBM Plex Sans 11.5px, uppercase, +0.12em tracking | the `.label` class |
| Data and code | IBM Plex Mono 12–15px | readouts, code, figure labels |

## Layout

- 12-column frame, max width 1320px, gutters `clamp(20px, 4vw, 56px)`.
- Pages open with a label column (3/12) beside the content (9/12).
- Lessons: a 5/12 narrative column and a 7/12 sticky figure. On narrow screens the figure sticks to the top and the text scrolls beneath.
- Sections are separated by a full ink rule; items inside by `--rule` hairlines.

## Components

- **Buttons:** square, 1px ink border; `.btn.solid` is ink-filled and turns vermilion on hover. Arrows are typed in mono (→), not icons.
- **Figure:** caption line above (`Fig. n.m` in bold + description), ink rules top and bottom, readouts in mono at top-left, controls in a ruled bar under the canvas.
- **Controls:** 1px ink slider track with a square thumb; segmented buttons are a row of square cells, the active one ink-filled.
- **Code:** Plex Mono on `--paper-2`, ink rule on top, line numbers, output in a dashed-ruled area labelled `out`.
- **Try prompts:** `.try` with a mono vermilion "Try" in the margin column.
- **Contents ledger:** numbered rows with dotted leaders and a small-caps status.

## Writing

- One idea per scene. Open with what the figure shows, then name it.
- Short sentences, plain words, British spelling in lesson prose is fine but be consistent within a lesson.
- Never quote or paraphrase the book closely, and never attribute an example or claim to the author. Lessons are Eigen's own explanations of the book's topics.

## Don't

Gradients, glows, bloom, neon, star fields, glassmorphism, rounded cards, drop shadows, emoji, stock icons, hover lifts, decorative particles, more than one accent colour, centred hero layouts with a gradient button.

## Dark mode

A warm near-black page with soft ink (`:root[data-theme='dark']` in global.css, or the device setting when the reader hasn't chosen). Figures stay on light paper in both modes: `.figure-frame`, `.plate`, `.fig2d` and `.stepper` reset the palette to the light values, so drawings made with `src/lib/palette.ts` never need a second version. UI outside figures must use the CSS variables, never palette hex values.
