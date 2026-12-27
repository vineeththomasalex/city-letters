---
name: City Letters
description: An interactive route map for character prediction.
colors:
  ink: "#0b0f15"
  field: "#101923"
  raised: "#1a2837"
  line: "#2a3a4d"
  text: "#eef3fa"
  muted: "#acbbcd"
  primary: "#72debd"
  alternate: "#82beff"
  warning: "#ffab98"
typography:
  display:
    fontFamily: "Georgia, Iowan Old Style, serif"
    fontSize: "4.8rem"
    letterSpacing: "-.035em"
  headline:
    fontFamily: "Segoe UI Variable, system-ui, sans-serif"
    fontSize: "2.28rem"
    fontWeight: 650
    lineHeight: 1.16
  body:
    fontFamily: "Segoe UI Variable, system-ui, sans-serif"
    fontSize: "1rem"
    lineHeight: 1.5
  measurement:
    fontFamily: "Cascadia Mono, SFMono-Regular, Consolas, monospace"
    fontSize: "1rem"
  inspector-heading:
    fontFamily: "Segoe UI Variable, system-ui, sans-serif"
    fontSize: "1.36rem"
  inspector-section:
    fontFamily: "Segoe UI Variable, system-ui, sans-serif"
    fontSize: ".98rem"
  inspector-label:
    fontFamily: "Segoe UI Variable, system-ui, sans-serif"
    fontSize: ".9rem"
  inspector-measurement:
    fontFamily: "Cascadia Mono, SFMono-Regular, Consolas, monospace"
    fontSize: ".88rem"
  inspector-note:
    fontFamily: "Segoe UI Variable, system-ui, sans-serif"
    fontSize: ".825rem"
rounded:
  token: "4px"
  control: "7px"
  field: "14px"
spacing:
  standard: "1rem"
  wide: "2rem"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: ".45rem .85rem"
  playground:
    backgroundColor: "{colors.field}"
    rounded: "{rounded.field}"
---

# Design System: City Letters

## Overview

**Creative North Star: "A route map for letters"**

The prediction is the interface. A visitor starts at a place-name prefix and
chooses one branch at a time. The lessons below change the same model rather
than taking the visitor to separate examples.

## Colors

The leading next token is mint, the runner-up is blue and the remaining
branches are slate. A completion inherits the color of its first token even
if its whole-name rank differs. Always label the token and probability.

## Typography

Use serif type for place names, the system sans for controls and explanations,
and monospace for tokens, probabilities and score effects.

## Layout

Center the work area at a maximum of 1112px. Below 760px, move the input above
the branches and stack the explanation above the interactive experiment.
Keep all five branches visible and leave the full vocabulary expandable.
When Runtime is open on screens at least 1280px wide, reserve a sticky
right column for the inspector. On smaller screens, the inspector sits
between the branches and lessons, never on top of the controls.

## Elevation & Depth

Use flat, tonal surfaces. The playground is one field; lesson sections
share a canvas separated by rules. There are no shadows.

## Shapes

Circular stations represent letters. Wider stops fit Space and Stop.
Align curves with button centers, not the baselines of their labels.

## Components

Branch buttons include the station, a proportional bar and the numeric
chance. The full row is actionable. The training slider controls every
lesson. Temperature is deliberately local to sampling.

The inspector keeps model timings, weight sizes and device signals separate.
Use a text state for unavailable measurements, never a zero or a guessed
CPU gauge.

## Do's and Don'ts

- Do keep native keyboard controls and visible focus states.
- Do use a fixed bar origin and respect reduced motion.
- Don't interpret an attention weight as a signed contribution.
- Don't show replaying saved weights as live training.
