---
name: frompt
description: An instrument of adoption. Blue-back cover stock, security paper, red tape, one wafer seal, rubber-stamp states.
colors:
  blueback: "oklch(0.47 0.105 252)"
  blueback-ink: "oklch(0.97 0.012 240)"
  blueback-soft: "oklch(0.88 0.035 245)"
  paper: "oklch(0.968 0.013 165)"
  paper-shade: "oklch(0.935 0.018 165)"
  rule: "oklch(0.80 0.025 175)"
  guilloche: "oklch(0.62 0.06 168)"
  ink: "oklch(0.25 0.035 258)"
  ink-soft: "oklch(0.40 0.03 255)"
  typed: "oklch(0.27 0.06 262)"
  tape: "oklch(0.53 0.185 27)"
  tape-deep: "oklch(0.43 0.16 25)"
  seal: "oklch(0.46 0.17 24)"
  seal-ink: "oklch(0.97 0.02 30)"
  on-tape: "oklch(0.99 0.005 30)"
  stamp: "oklch(0.43 0.15 292)"
typography:
  wordmark:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(3.4rem, 2rem + 7vw, 6rem)"
    fontWeight: 880
    lineHeight: 0.9
    letterSpacing: "-0.035em"
    fontVariation: "'wdth' 125"
  headline:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 1.6rem + 1.8vw, 3rem)"
    fontWeight: 800
    lineHeight: 1.05
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 118"
  hook:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2rem)"
    fontWeight: 780
    lineHeight: 1.15
    fontVariation: "'wdth' 110"
  door-verb:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 1.3rem + 0.9vw, 2rem)"
    fontWeight: 820
    lineHeight: 1.05
    fontVariation: "'wdth' 120"
  title:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.42rem)"
    fontWeight: 750
    lineHeight: 1.2
    fontVariation: "'wdth' 110"
  lede:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.2rem, 1.1rem + 0.45vw, 1.42rem)"
    fontWeight: 400
    lineHeight: 1.45
  body:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.02rem, 0.98rem + 0.2vw, 1.12rem)"
    fontWeight: 400
    lineHeight: 1.6
    fontFeature: "tnum"
  label:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(0.84rem, 0.82rem + 0.1vw, 0.9rem)"
    fontWeight: 600
    letterSpacing: "0.02em"
  action:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 700
    letterSpacing: "0.01em"
  stamp:
    fontFamily: "Archivo, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.82rem"
    fontWeight: 850
    letterSpacing: "0.12em"
    fontVariation: "'wdth' 125"
  typed:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "1.05rem"
    fontWeight: 400
    lineHeight: 1.5
  digest:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "1.05rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  source:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "0.8rem"
    fontWeight: 400
    lineHeight: 1.45
  sticker:
    fontFamily: "Courier Prime, Courier New, Courier, monospace"
    fontSize: "0.72rem"
    fontWeight: 700
    letterSpacing: "0.06em"
  screen:
    fontFamily: "ui-monospace, Menlo, Consolas, DejaVu Sans Mono, Courier New, monospace"
    fontSize: "0.84rem"
    fontWeight: 400
    lineHeight: 1.45
rounded:
  square: "0px"
  stamp-round: "999px"
spacing:
  space-1: "0.5rem"
  space-2: "1rem"
  space-3: "1.5rem"
  space-4: "2.5rem"
  space-5: "4rem"
  space-6: "6rem"
  gutter: "clamp(1rem, 4vw, 3rem)"
  measure: "60ch"
  sheet-max: "76rem"
  tape-x: "3.25rem"
  tape-w: "1.4rem"
components:
  act:
    backgroundColor: "{colors.tape}"
    textColor: "{colors.on-tape}"
    typography: "{typography.action}"
    rounded: "{rounded.square}"
    padding: "0.7rem 1.25rem 0.7rem 1.1rem"
    height: "2.9rem"
  act-hover:
    backgroundColor: "{colors.tape-deep}"
  docket-link:
    textColor: "{colors.blueback-ink}"
    typography: "{typography.label}"
    height: "44px"
  blank-fill:
    textColor: "{colors.typed}"
    typography: "{typography.typed}"
    padding: "0.35rem 0.1rem 0.2rem"
    height: "2.6rem"
  blank-withheld:
    textColor: "{colors.ink-soft}"
    typography: "{typography.label}"
  chooser-select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.typed}"
    typography: "{typography.digest}"
    rounded: "{rounded.square}"
    padding: "0.55rem 2.4rem 0.55rem 0.8rem"
    height: "2.75rem"
  chooser-select-hover:
    backgroundColor: "{colors.paper-shade}"
  stamp:
    textColor: "{colors.stamp}"
    typography: "{typography.stamp}"
    rounded: "{rounded.square}"
    padding: "0.28em 0.7em"
  stamp-refused:
    backgroundColor: "{colors.stamp}"
    textColor: "{colors.paper}"
  stamp-lapsed:
    rounded: "{rounded.stamp-round}"
    padding: "0.28em 1em"
  knot:
    backgroundColor: "{colors.tape-deep}"
    textColor: "{colors.blueback-ink}"
    typography: "{typography.sticker}"
    height: "1.6rem"
  knot-hover:
    backgroundColor: "{colors.ink}"
  sticker:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.sticker}"
    padding: "0.25rem 0.5rem"
  transcript:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.ink}"
    typography: "{typography.screen}"
    padding: "{spacing.space-3}"
  codeline:
    backgroundColor: "{colors.paper-shade}"
    textColor: "{colors.typed}"
    typography: "{typography.digest}"
    padding: "0.9rem 1rem 0.7rem"
  capability-chip:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.typed}"
    padding: "0.05rem 0.3rem"
  source-note:
    textColor: "{colors.ink-soft}"
    typography: "{typography.source}"
    width: "14rem"
  seal:
    backgroundColor: "{colors.seal}"
    textColor: "{colors.seal-ink}"
    size: "clamp(7.5rem, 13vw, 10.5rem)"
  sheet:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    width: "{spacing.sheet-max}"
---

# Design System: frompt

## Overview

**Creative North Star: "The Instrument of Adoption"**

The site is a legal instrument, a form that has no force until someone executes it, because a frompt has no force until a pilot adopts it. Blue-back cover stock is the ground and every frame. On it lies one sheet of pale security paper printed with fine-line guilloche in green-grey. A single red tape runs down the sheet and ties every section to it, a red wafer seal carries the chosen frompt's digest, and protocol states are rubber-stamp marks in violet ink. Archivo, expanded and heavy, sets the engraved form headings; Archivo at normal width carries the clauses; Courier Prime is the typewriter that fills the blanks.

The system refuses the category default for agent tooling: the dark terminal with a glowing prompt, and its opposite, the cream essay. Everything a reader might copy or verify is typed, every claim has a source in the margin, and every state can be told apart in greyscale by the shape of its stamp. The page reads like a document, not a dashboard.

Two places where the build departs from the direction it was drawn from, and the build is the record: the tape runs down the sheet's left gutter (the direction placed its entry at the top right), and the primary action reads "Read the document".

**Key Characteristics:**
- One paper sheet on blue cover stock, square-cornered, lifted by a soft shadow.
- One red tape, one seal, one red primary action: red marks only what binds.
- Two families: Archivo (variable width and weight) for the form, Courier Prime for every filled value.
- States as stamp shapes in one violet ink, never as a colour code.
- Guilloche plates, paper noise and a light ink displacement give the paper its material; nothing glows.

## Colors

A cold, official palette: blue-back cover stock and green-grey security paper, with red reserved for the act of binding and violet for stamped states.

### Primary
- **Blue-Back Cover** (oklch(0.47 0.105 252), about #295d94): the page ground under the sheet, edge to edge; also the browser theme colour. Carries a faint radial highlight and a 7% white noise tile.
- **Cover Ink** (oklch(0.97 0.012 240), about #eef6fd): all text, links and focus rings set directly on the cover stock (the docket above the sheet, the foot below it), and the numeral on a tape knot.
- **Cover Rule** (oklch(0.88 0.035 245), about #c5dbee): the hover underline on docket links.

### Secondary
- **Tape Red** (oklch(0.53 0.185 27), about #c02c29): the red tape, the primary action, the focus ring on paper, and the link-hover underline.
- **Tape Shadow Red** (oklch(0.43 0.16 25), about #94151d): the tape's edges and top tie, section knots, and the primary action's hover fill.
- **Wafer Seal** (oklch(0.46 0.17 24), about #a21924): the seal only. Its lettering is **Seal Ink** (oklch(0.97 0.02 30), about #fff1ed).
- **On Tape** (oklch(0.99 0.005 30), about #fffbfa): text on a tape-red fill.

### Tertiary
- **Stamp Violet** (oklch(0.43 0.15 292), about #543999): every rubber-stamp state mark, outline or solid.

### Neutral
- **Security Paper** (oklch(0.968 0.013 165), about #edf7f2): the sheet, stickers, capability chips and the select field.
- **Paper Shade** (oklch(0.935 0.018 165), about #dfeee6): transcripts, code lines and the select's hover fill.
- **Form Rule** (oklch(0.80 0.025 175), about #aec3bd): hairline rules between clauses and table rows, transcript borders, the rule above each source note.
- **Guilloche Green** (oklch(0.62 0.06 168), about #62927f): the printed plates only, always at reduced opacity (band 0.55, rosette 0.32).
- **Ink** (oklch(0.25 0.035 258), about #172232): body text and the 1.5px form lines (blank underlines, table heads, door rules).
- **Soft Ink** (oklch(0.40 0.03 255), about #3d4958): captions, notes, source lines, joiners, readouts.
- **Typewriter Ink** (oklch(0.27 0.06 262), about #162644): every typed value: code, digests, ids, URLs, filled blanks.

### Named Rules
**The Red Binds Rule.** Red appears only on things that bind: the tape and its knots, the seal, and the one primary action per view. It is never a decoration, a heading colour or a status colour.

**The Stamp Ink Rule.** All protocol states share one violet ink. What tells them apart is the stamp's shape, so the meaning survives greyscale and colour blindness.

## Typography

**Display and Text Font:** Archivo (variable, weight 100 to 900, width 62% to 125%), falling back to Helvetica Neue and Arial. Expanded widths and heavy weights make it read as engraved form headings; at normal width it is a plain, legible clause face.
**Typewriter Font:** Courier Prime (400 and 700), falling back to Courier New. It fills the blanks: digests, ids, URLs, commands, source notes, stickers.
**Screen Font:** the platform monospace (ui-monospace, Menlo, Consolas) for verbatim terminal transcripts only, so a recorded screen looks like a screen and not like the form.

Both families are self-hosted. Body text uses tabular figures throughout.

### Hierarchy
- **Wordmark** (880, width 125%, 3.4rem to 6rem fluid, line-height 0.9, tracking -0.035em): the name on the home page, once.
- **Headline** (800, width 118%, 2rem to 3rem, line-height 1.05, tracking -0.02em): section headings.
- **Hook** (780, width 110%, 1.5rem to 2rem, line-height 1.15, max 34ch): the one question under the wordmark.
- **Door Verb** (820, width 120%, 1.5rem to 2rem): the three closing actions.
- **Title** (750, width 110%, 1.2rem to 1.42rem, line-height 1.2): sub-headings and the adoption-line title.
- **Lede** (400, 1.2rem to 1.42rem, line-height 1.45, 60ch): the opening paragraph of a section.
- **Body** (400, 1.02rem to 1.12rem, line-height 1.6, 60ch measure): clauses and prose.
- **Label** (600, 0.84rem to 0.9rem, tracking 0.02em): docket navigation, chooser label, notes.
- **Stamp** (850, width 125%, 0.82rem, tracking 0.12em, uppercase): state marks only.
- **Typed** (Courier Prime 400, 1.05rem, line-height 1.5): filled blanks. **Digest** is the same face at 700 with 0.06em tracking, so a hash reads character by character.
- **Source** (Courier Prime 400, 0.8rem, line-height 1.45): margin notes and readouts.

### Named Rules
**The Typewriter Fills the Blanks Rule.** Anything a reader might copy, compare or verify (a digest, an id, a URL, a command, a source) is set in Courier Prime in Typewriter Ink. Archivo sets the form around it, never the values.

**The Engraved Heading Rule.** Headings use Archivo widened (110% to 125%) and heavy (750 to 880). Running text stays at normal width and weight 400.

## Layout

The page is a docket strip on cover stock, one sheet, and a foot on cover stock, each capped at 76rem and centred. Horizontal padding is a fluid gutter (1rem to 3rem). The sheet's left gutter is reserved for the tape: content starts after the tape's offset (3.25rem), its width (1.4rem) and a 2.5rem gap.

Spacing is a six-step scale (0.5, 1, 1.5, 2.5, 4, 6rem). Sections are separated by 6rem (4rem on narrow screens); the sheet's inner padding is 4rem top and bottom. Prose holds a 60ch measure.

Claims sit in a two-column grid with a 14rem right margin column for their source note. The adoption line is a five-track grid (three blanks and two hyphen joiners) with the URL blank spanning the full row. Tables keep a ruled form layout and become labelled stacks on narrow screens.

Breakpoints, in use: 62rem (margin notes drop under their text, the adoption line becomes two columns), 48rem (narrow layout: tape narrows to 0.7rem at 0.9rem, knots hide, the seal shrinks to a corner, tables stack, the foot goes to one column), 40rem (doors go to one column).

### Named Rules
**The One Tape Rule.** One red tape runs the length of the sheet, and every section is a tie on it. On the home page each tie shows a knot with a lower-case roman numeral that links to its section. Nothing floats free of the tape.

**The Margin Source Rule.** Every quoted exhibit and every claim carries its source (transcript, spec section, manifest) in a typewriter margin note under a hairline rule.

## Elevation & Depth

Depth belongs to physical objects only. The sheet lifts off the cover stock with a hairline edge and a long soft shadow; the tape, its knots and the seal cast small, warm shadows; the primary action sits slightly proud of the paper. Everything printed on the paper (rules, plates, stamps, blanks, tables, transcripts) is flat.

**Shadow Vocabulary:**
- **Sheet** (`0 1px 0 oklch(0.3 0.05 255 / 0.25), 0 18px 40px -18px oklch(0.2 0.08 255 / 0.55)`): the sheet on cover stock.
- **Tape** (`1px 2px 3px oklch(0.25 0.08 25 / 0.35)`): the red tape.
- **Knot** (`0 1px 2px oklch(0.2 0.08 25 / 0.4)`): a section knot on the tape.
- **Act** (`0 6px 14px -6px oklch(0.3 0.12 25 / 0.6)`): the primary action's soft drop.
- **Seal** (`drop-shadow(0 3px 2px oklch(0.25 0.1 25 / 0.35))`): a filter, so it follows the seal's scalloped edge.

### Named Rules
**The Paper Is Flat Rule.** If it is printed, typed or stamped on the sheet, it has no shadow. Only the sheet, the tape, the knots, the seal and the primary action have depth.

## Shapes

Corners are square everywhere: the sheet, the primary action, the select, stickers, chips, transcripts. Lines are form lines: 1px hairlines in Form Rule for separation, 1.5px Ink lines for the edges a person fills or reads across (blank underlines, table heads, the doors). The consent-sentence blank is hatched with a fine 45-degree stripe, the form convention for a field this site does not fill.

Round forms are kept for two objects: the seal (a scalloped wafer with two inner rings and the ring legend set on a circle) and the lapsed stamp (a fully rounded date stamp, 999px). The tape's top tie is a trapezoid. Stamps sit at a slight rotation (-3 degrees, the breach stamp +2) and pass through a light turbulence displacement (scale 1.6) so their edges read as inked rubber.

### Named Rules
**The Square Form Rule.** Every box on the sheet has square corners. Roundness means a seal or a dated stamp, nothing else.

## Components

### Primary Action
The red tab, clipped to the form: the one act on a view. Tape Red fill, On Tape text, Archivo 700 at 1rem, square corners, at least 2.9rem tall, with an inline SVG arrow. Hover deepens to Tape Shadow Red and lifts 1px; press drops 1px. Transitions run 160ms on an expo-out curve. A plain variant (weight 600) exists for secondary placements.

### Docket Navigation
The strip of cover stock above the sheet: the wordmark (Archivo 850, width 125%, 1.35rem) on the left, links on the right in Label type and Cover Ink, each at least 44px tall. Hover shows a 2px Cover Rule underline; the current page shows a 2px Cover Ink underline. Focus rings on cover stock use Cover Ink.

### Adoption-Line Blanks
A typed form field: a value in Courier Prime (Typed) over a 1.5px Ink underline, with a numbered caption beneath (the number bold in Courier Prime, the caption in Soft Ink). The withheld blank (the consent sentence) is hatched, set in Archivo at 0.9rem in Soft Ink, and is never filled. A blank that a light prompt does not ask for drops to Archivo in Soft Ink. Hyphen joiners between blanks are Courier Prime in Soft Ink.

### Chooser Select
A square select on paper: Courier Prime 700 in Typewriter Ink, 1.5px Ink border, 2.75rem tall, with a drawn chevron. Hover fills with Paper Shade. In forced-colours mode it returns to the native control.

### Stamps
Rubber-stamp state marks in Stamp Violet, Archivo 850 at width 125%, uppercase, tracked 0.12em, rotated -3 degrees, inked through the displacement filter. Each state has its own shape:
- **Adopted:** a 3px double-ruled box.
- **Refused:** solid violet with paper-coloured lettering, the struck mark.
- **Lapsed:** a fully rounded 2px ring, the dated round.
- **Terms not held (breach):** a 3px dotted box rotated +2 degrees.
- **Preview:** a 2px dashed box.
A stamp may carry a small Courier Prime suffix (an id and version).

### Tape, Knots and Ties
The red tape is a 1.4rem vertical band with darker edges and a trapezoid tie above the sheet's top edge. Each section is a tie; on the home page its knot is a Tape Shadow Red tab (1.6rem tall) carrying a lower-case roman numeral in Courier Prime 700, linking to the section. Knot hover turns Ink.

### Exhibits
A recorded run: a Courier Prime 700 sticker (EXHIBIT A, B, ...) with a 1.5px Ink border on paper beside the exhibit heading, then a transcript on Paper Shade with a 1px Form Rule border. Terminal captures keep the screen font and their own line breaks; prose transcripts wrap in Courier Prime. A row of stamps records the outcome, and the source sits in the margin.

### Source Note
Courier Prime 0.8rem in Soft Ink under a 1px Form Rule, in the 14rem margin column. Links inside stay Soft Ink.

### Clauses and Form Tables
Clauses are a lettered list, (a), (b), (c), each under a hairline, the letter in Courier Prime 700 Soft Ink. Form tables have a 1.5px Ink head rule, hairline rows, and bold row heads; count figures are set in Archivo 800 at width 115%. Capability chips are small Courier Prime codes in a 1px Form Rule box on paper; a denied capability uses a dashed Soft Ink box.

### Code Line
A command to copy: Courier Prime 700 in Typewriter Ink on Paper Shade, ruled above and below with 1.5px Ink, scrolling sideways rather than wrapping.

### The Seal
A Wafer Seal wafer, 7.5rem to 10.5rem, rotated -8 degrees, carrying the ring legend and the chosen frompt's seven-character digest in Courier Prime. It is the only animated object: on load it presses in (700ms, expo-out, 120ms delay), only when motion is allowed and script runs.

### Notice
A boxed aside with a 1.5px dashed Soft Ink border, set entirely in Courier Prime.

## Do's and Don'ts

### Do:
- **Do** set every digest, id, URL and command in Courier Prime, and digests at 700 with 0.06em tracking.
- **Do** mark every protocol state with a stamp whose shape differs (double box, solid, round, dotted, dashed) and whose word names the state.
- **Do** tie each new section to the tape and give each claim a margin source note.
- **Do** keep the focus ring at 3px Tape Red with a 3px offset on paper, and Cover Ink on cover stock.
- **Do** keep interactive targets at least 44px tall on the docket and 2.75rem or more on the sheet.
- **Do** keep transcripts and code as real text, never images.
- **Do** gate every animation behind prefers-reduced-motion, and keep the page complete without script.

### Don't:
- **Don't** build the dark terminal with a glowing prompt, or the cream essay page.
- **Don't** use red for anything but the tape, the knots, the seal and the one primary action.
- **Don't** let colour alone carry a state; a state without its stamp shape is incomplete.
- **Don't** round the corners of boxes, buttons or fields; only the seal and the lapsed stamp are round.
- **Don't** put shadows on anything printed on the sheet.
- **Don't** use a stamp to rate, approve or rank a prompt; stamps record protocol states only.
- **Don't** fill the consent-sentence blank or set a consent sentence anywhere on the site.
- **Don't** load fonts or scripts from a third party.
