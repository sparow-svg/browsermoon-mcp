---
version: alpha
name: Framer design system
description: All-black pages, white text at two brightness levels, tight bold-ish headlines and glowing product demos. The look of a pro website builder.
source: https://www.framer.com
measured: 2026-12-20
colors:
  bg: "#000000"
  panel: "#121212"
  line: "#ffffff14"
  fill: "#ffffff1a"
  text: "#ffffff"
  text-2: "#ffffff99"
  text-3: "#999999"
  blue: "#0099ff"
typography:
  display:
    fontFamily: '"GT Walsheim", "Inter Variable", Inter, -apple-system, sans-serif'
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: -2.16px
  h2:
    fontFamily: '"GT Walsheim", "Inter Variable", Inter, -apple-system, sans-serif'
    fontSize: 44px
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -1.76px
  lead:
    fontFamily: '"GT Walsheim", "Inter Variable", Inter, -apple-system, sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: -0.2px
  body:
    fontFamily: '"GT Walsheim", "Inter Variable", Inter, -apple-system, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: -0.1px
  button:
    fontFamily: '"GT Walsheim", "Inter Variable", Inter, -apple-system, sans-serif'
    fontSize: 12px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
rounded:
  xs: 3px
  sm: 6px
  md: 8px
  lg: 18px
---

# Framer design system (DESIGN.md)

All-black pages, white text at two brightness levels, tight bold-ish headlines and glowing product demos. The look of a pro website builder.

Measured from [www.framer.com](https://www.framer.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Framer homepage on desktop](./desktop.jpg) | ![Framer homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the dark design system in DESIGN.md. Match the black background, white and 60% white text, the tight headline spacing and the small white buttons exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Framer is black from top to bottom. Text is either pure white for headings or white at 60% for everything else. Headlines use a geometric grotesk at medium weight with very tight letter spacing (-0.04em), which makes them feel dense and confident. Buttons are small white rectangles with 8px corners. Product demos glow softly in blue on the black page.

**What makes it look like this:**

- Black `#000000` page with near-black `#121212` panels.
- Two text levels: white for headings, white at 60% for body.
- Very tight headline spacing (-0.04em) at weight 500.
- Small white buttons with black text and 8px corners.
- Soft blue glow `#0099ff` around product demos.
- Hairline rings (white at 8%) instead of borders.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#000000` | Page background |
| `panel` | `#121212` | Cards and demo frames |
| `line` | `#ffffff14` | Hairline rings (white at 8%) |
| `fill` | `#ffffff1a` | Secondary button fill (white at 10%) |

### Text

| Token | Hex | Used for |
|---|---|---|
| `text` | `#ffffff` | Headings and buttons |
| `text-2` | `#ffffff99` | Body text and subtitles (white at 60%) |
| `text-3` | `#999999` | Small print |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `blue` | `#0099ff` | Glow around product demos, focus |

## Typography

**Font:** GT Walsheim Medium (a paid font) for headlines and Inter Variable for everything else. A free stand-in for the headlines: Inter at 600 with the same tight spacing.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 54px | 500 | 1 | -2.16px | 36px | Framer is the pro website builder with a world-c |
| 54px | 500 | 0.8 | -2.16px | 54px | uptime |
| 44px | 500 | 1.1 | -1.76px | 28px | The website builder for shipping standout sites |
| 18px | 400 | 1.35 | -0.2px | 18px | Design with an agent |
| 15px | 400 | 1.35 | -0.1px | 15px | Start with the agent |
| 12px | 500 | 1.4 | 0 | same | Add a 3D image ticker to the hero section and wr |

**Rules:**

- Headlines: weight 500, letter spacing -0.04em, line height 1.
- Body text is white at 60%, 15 to 18px.
- Buttons use small 12 to 14px text.

## Layout

- **Content width:** `1200px` main column.
- **Header:** 64px tall, black bar, logo left, menus in the middle, Log in and a small white Sign up button right.
- **Side margins:** about 24px on each side.
- Hero: two-line headline left aligned, one subtitle line, a small white button, then a large glowing product demo.
- Long page of feature sections, each a short heading over a demo.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `3px` | 3% | Tags |
| `6px` | 7% | Small controls |
| `8px` | 51% | Buttons and cards (most common) |
| `15px` | 17% |  |
| `18px` | 4% | Large demo frames |
| `20px` | 7% |  |
| `25px` | 2% | Big feature cards |

## Depth and shadows

Depth comes from a 1px white-8% ring and a soft blue glow, not from drop shadows.

- `box-shadow: rgba(0, 0, 0, 0.15) 0px 0.3px 0.78px -1.33px, rgba(0, 0, 0, 0.13) 0px 1.14px 2.98px -2.67px, rgba(0, 0, 0, 0.04) 0px 5px 13px -4px`
- `box-shadow: rgb(17, 17, 17) 0px 0px 0px 1.5px`
- `box-shadow: rgba(255, 255, 255, 0.35) 0px 1px 1px 0px inset, rgba(255, 255, 255, 0.35) 0px -1px 1px 0px inset`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|

- Main button: white fill, black text, 8px corners, about 30 to 34px tall, 12 to 14px text.
- Secondary button: white at 10% fill, white text.
- Demo frames: `#121212`, 18px corners, white-8% ring, faint blue glow.

## Do

- Keep everything black.
- Use only two text brightness levels.
- Squeeze headline spacing tight.

## Don't

- Use colored buttons.
- Use big buttons; they are small and neat here.
- Use grey backgrounds.

## On phones

- Hero headline drops from 54px to 36px; section headings to 28px.
- Body text stays 15 to 18px.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Framer is a trademark of its owner. This file describes the public look of www.framer.com for learning and inspiration and is not affiliated with or endorsed by Framer. Use it to build your own product, not to copy theirs.
