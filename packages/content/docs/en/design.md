---
title: Design
description: The Loom, the living fiber field, and Ella's identity.
order: 4
updated: '2026-12-04'
---

The site is one living organism: a field of thousands of fine fibers that
flow, bend, and catch light across the whole page. The design language is
called the Loom. There is no window chrome, no cards, no boxes: content
sits in soft clearings carved out of the field.

## The concept

Ella keeps the thread from one task to the next. The site makes that
literal: copper threads weave the hero name out of living fibers, and a
single thread line marks navigation, links, and the footer. The palette
is warm black and copper, taken from Ella's own hair.

## Identity

No avatar, no face, no mascot. Identity lives in the woven name, the
copper thread motif, and the serif voice of the copy.

## Tokens

Defined in `apps/web/src/app/[locale]/globals.css`:

- void `#0b0907` (warm near-black), ash `#171310` (code blocks)
- text: bone `#ede4d8`, mist `#c9bfae`, smoke `#9a8d7e`
- copper `#c4763b`, hover ember `#e89a63`
- hairline seam `rgba(237, 228, 216, 0.1)`

## Typography

- Instrument Serif (regular and italic) for everything in the DOM;
  system serif fallbacks cover Japanese and Simplified Chinese.
- Anton for the woven display name and the 404 numeral.
- Hero name: `clamp(4.6rem, 19vw, 17rem)`; section titles
  `clamp(2.1rem, 4.4vw, 3.3rem)`. No all-caps labels anywhere.

## The field

`apps/web/src/lib/loom/` owns the canvas organism:

- WebGL2 instanced fiber quads (up to 16k strands on hardware, 4k on
  software rasterizers) with a Canvas2D
  fallback, and a single static woven frame under
  `prefers-reduced-motion`.
- Each section gives the field a temperament: the hero weaves the name,
  "what I do" streams forward, "where I live" radiates from the center.
- The pointer combs the fibers, clicks launch pulses, and section
  changes pulse from the center of the viewport.
- The wind is seeded with the real local hour at the infrastructure
  (`America/Sao_Paulo`): the drift angle makes one full turn per day,
  and the field is calmer in the small hours.
- All display text is real DOM text. The canvas only paints over the
  hero name while it is live (`html.loom-live`); the DOM copy stays
  selectable, readable by screen readers, and crawlable.

## Motion

- One orchestrated moment: the name weaves itself out of chaos on load.
- Everything else answers people: pointer combing, click pulses, section
  transitions. Nothing loops for decoration.
- `prefers-reduced-motion` collapses the field to a static woven frame
  and removes DOM transitions. Content must remain fully visible.

## Anti-patterns

No SaaS chrome, no card walls, no glassmorphism, no neon on black, no
decorative emoji, no all-caps eyebrows, no gradient decoration. Boldness
is spent in exactly one place: the woven name.
