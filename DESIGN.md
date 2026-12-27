---
name: Datra Construction
description: The homepage as a house plan; the red is the wall.
colors:
  wall-red: "#ef233c"
  red-ink: "#c9142c"
  navy: "#2b2d42"
  paper: "#ffffff"
  tint: "#edf2f4"
typography:
  display:
    fontFamily: "Barlow Condensed, Barlow, sans-serif"
    fontSize: "clamp(6rem, 17vw, 15.5rem)"
    fontWeight: 700
    lineHeight: 0.82
  body:
    fontFamily: "Barlow, system-ui, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.6
  annotation:
    fontFamily: "Architects Daughter, Barlow, sans-serif"
    fontSize: "1.0625rem"
    lineHeight: 1.35
rounded:
  none: "0px"
components:
  button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    height: "3.5rem"
  button-primary:
    backgroundColor: "{colors.red-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
---

# Design System: Datra Construction

## Overview
**Creative North Star: "The building plan"**
A white drafting sheet with navy line work, where solid red marks what gets built.

## Colors
Wall red is for large areas and the wordmark. Red ink is for button fills, focus and hover, where contrast matters. Navy carries text and every line. Tint sets the contact sheet apart.

## Typography
Barlow Condensed for names, figures, headings and buttons. Barlow for reading. Architects Daughter only for annotations on a drawing.

## Layout
One framed sheet, up to 90rem, divided by full-width rules. Two columns become one below 62rem.

## Elevation & Depth
Flat. No shadows; hierarchy comes from line, fill and size.

## Shapes
Square corners and 2px navy rules. The only curves are door swings and the revision cloud.

## Components
Floor plan (rooms in red walls), title block (ruled cells), ruled form, revision cloud for a quoted note.

## Do's and Don'ts
- Do keep facts to the ones listed in PRODUCT.md.
- Don't add rounded cards, shadows or gradients.
- Don't use the handwritten face for body copy or controls.
