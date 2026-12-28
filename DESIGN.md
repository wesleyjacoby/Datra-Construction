---
name: Datra Construction
description: The homepage as a house plan; the red is the wall.
colors:
  wall-red: "#ef233c"
  red-ink: "#c9142c"
  navy: "#2b2d42"
  paper: "#ffffff"
  tint: "#edf2f4"
  draft: "#aeb5c4"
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
Wall red is for large areas and the wordmark. Red ink is for button fills, focus and hover, where contrast matters. Navy carries text and structural lines. Draft, a pale grey-navy, is for thin drawn detail that must stay behind the writing. Tint sets the contact sheet apart.

## Typography
Barlow Condensed for names, figures, headings and buttons. Barlow for reading. Architects Daughter only for annotations on a drawing.

## Layout
One framed sheet, up to 90rem, divided by full-width rules. Two columns become one below 62rem.

## Elevation & Depth
Flat. No shadows; hierarchy comes from line, fill and size.

## Shapes
Square corners and 2px navy rules. Curves appear only in drawings: door swings, fixtures, trees and grid bubbles.

## Components
Floor plan (rooms in red walls, with pale fixtures at the edges), sheet frame with grid references, generic house elevation (About), generic site plan (Contact), title block (ruled cells), ruled form, crossed red setting-out lines around the quoted review.

## Do's and Don'ts
- Do keep facts to the ones listed in PRODUCT.md.
- Don't put drawn detail behind text, or add invented measurements, scales or drawing numbers.
- Don't add rounded cards, shadows or gradients.
- Don't use the handwritten face for body copy or controls.
