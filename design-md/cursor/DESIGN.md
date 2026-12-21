---
version: alpha
name: Cursor (Grok Build) design system
description: Warm paper-white pages, dark brown-black text, a hot orange accent and a mix of gothic, serif and mono type. The look of a crafted tool for coders.
source: https://www.cursor.com
measured: 2026-12-20
colors:
  paper: "#f7f7f4"
  paper-2: "#f2f1ed"
  paper-3: "#e6e5e0"
  stone: "#d9d5cf"
  ink: "#26251e"
  ink-2: "#26251e8c"
  orange: "#f54e00"
typography:
  display:
    fontFamily: 'CursorGothic, system-ui, -apple-system, sans-serif'
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -2.16px
  h1:
    fontFamily: 'CursorGothic, system-ui, -apple-system, sans-serif'
    fontSize: 36px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.72px
  h2:
    fontFamily: 'CursorGothic, system-ui, -apple-system, sans-serif'
    fontSize: 26px
    fontWeight: 400
    lineHeight: 1.25
    letterSpacing: -0.33px
  h3:
    fontFamily: 'CursorGothic, system-ui, -apple-system, sans-serif'
    fontSize: 22px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: -0.11px
  body:
    fontFamily: 'CursorGothic, system-ui, -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  small:
    fontFamily: 'CursorGothic, system-ui, -apple-system, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.14px
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  full: 9999px
---

# Cursor (Grok Build) design system (DESIGN.md)

Warm paper-white pages, dark brown-black text, a hot orange accent and a mix of gothic, serif and mono type. The look of a crafted tool for coders.

Measured from [www.cursor.com](https://www.cursor.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Cursor (Grok Build) homepage on desktop](./desktop.jpg) | ![Cursor (Grok Build) homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Match the warm off-white background, the brown-black text, the orange accent, the pill buttons and the type sizes exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Cursor, now called Grok Build, uses warm paper tones instead of white: the page is `#f7f7f4` with slightly darker `#f2f1ed` bands, and text is a brown-black `#26251e` rather than pure black. One hot orange `#f54e00` marks links and highlights. Type mixes their own gothic sans for headings, a serif (EB Garamond) for quotes and a mono for code. Buttons are dark pills.

**What makes it look like this:**

- Warm off-white `#f7f7f4` page, not pure white.
- Brown-black text `#26251e`, with 55% for secondary text.
- One orange accent `#f54e00`.
- Dark pill buttons with light text.
- Three type voices: gothic sans, serif for quotes, mono for code.
- Regular weight (400) headlines, no bold.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `paper` | `#f7f7f4` | Page background |
| `paper-2` | `#f2f1ed` | Bands and cards |
| `paper-3` | `#e6e5e0` | Raised fills, dividers |
| `stone` | `#d9d5cf` | Image frames, placeholders |

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#26251e` | Text and dark buttons |
| `ink-2` | `#26251e8c` | Secondary text (ink at 55%) |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `orange` | `#f54e00` | Links, highlights |

## Typography

**Font:** CursorGothic (their own font) for headings and body, EB Garamond (free) for quotes, Berkeley Mono for code. Free stand-ins for the sans: Inter or Geist.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 72px | 400 | 1.1 | -2.16px | 48.75px | Try Cursor now. |
| 36px | 400 | 1.5 | 0.08px | 30px | Grok Build |
| 36px | 400 | 1.2 | -0.72px | 33.75px | The new way to build software. |
| 26px | 400 | 1.25 | -0.33px | 24.38px | Cursor is your coding agent for building ambitio |
| 22px | 400 | 1.3 | -0.11px | 15px | Agents turn ideas into code |
| 17.28px | 400 | 1.35 | 0 | same | Software creation is changing. We are a group of |
| 16px | 400 | 1.5 | 0.08px | 15px | Use the best model for every task |
| 14px | 400 | 1.5 | 0.14px | 13.12px | Trusted every day by teams that build world-clas |
| 14px | 600 | 1.55 | 0 | 14px | View Behavior |
| 13px | 400 | 1.55 | 0 | same | A grid view of all open windows as scaled previe |

**Rules:**

- All headings are regular weight (400).
- Slight negative spacing on large text.
- Secondary text is the same ink at 55%, not a separate grey.

## Layout

- **Content width:** `1300px` main column, reading text up to `650px`.
- **Header:** 52px tall, sticky bar on the page color, logo left, menu, Sign in, Contact sales and a dark pill Download button right.
- **Side margins:** about 24px on each side.
- Hero: short headline and two pill buttons, then a large product demo.
- Customer quotes set in a serif.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `2px` | 2% | Tiny tags |
| `4px` | 41% | Cards and image frames (most common) |
| `8px` | 12% | Panels |
| `10px` | 8% | Demo windows |
| `12px` | 3% | Large panels |
| `9999px` | 31% | Buttons |

## Depth and shadows

Large demo windows float with a deep soft shadow (`0 28px 70px rgba(0,0,0,0.14)`); everything else is flat.

- `box-shadow: rgba(0, 0, 0, 0.14) 0px 28px 70px 0px, rgba(0, 0, 0, 0.1) 0px 14px 32px 0px, oklab(0.263078 -0.0023028 0.0124791 / 0.1) 0px 0px 0px 1px`
- `box-shadow: rgb(252, 252, 252) 0px 0px 0px 2px`
- `box-shadow: rgba(0, 0, 0, 0.3) 0px 22px 70px 4px, rgba(0, 0, 0, 0.15) 0px 0px 0px 0.5px`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Download | `#26251e` | `#f7f7f4` | 1px #26251e | 9999px (pill) | 5.6px 10.5px | 27px | 14px / 400 |
| Download | `#26251e` | `#f7f7f4` | 1px #26251e | 9999px (pill) | 12.48px 21.6px | 43px | 16px / 400 |
| View announcement | `#e6e5e0` | `#26251e` | none | 9999px (pill) | 12.48px 21.6px | 43px | 16px / 400 |
| See projects | `#26251e0f` | `#26251e8c` | none | 0px | 6px 12px | 35px | 17.28px / 400 |
| View PR | `#34785c` | `#ffffff` | 1px #34785c | 4px | 6px 10px | 29px | 12px / 600 |
| New agent5:21 PM | `#0a0a0a0f` | `#141414` | none | 10px | 8px 8px | 53px | 16px / 400 |

- Main button: `#26251e` pill, `#f7f7f4` text, 43px tall with 16px text in the hero, 27px tall with 14px text in the header.
- Text buttons in the header: no fill, ink text.
- Demo windows on `#f2f1ed` with deep soft shadow.

## Do

- Use warm paper tones.
- Keep one orange accent.
- Mix serif quotes with the sans for warmth.

## Don't

- Use pure white or pure black.
- Make headings bold.
- Use cool blue-greys.

## On phones

- Hero headline drops from 36px to 30px; section headings to 24px.
- Body drops to 15px.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Cursor (Grok Build) is a trademark of its owner. This file describes the public look of www.cursor.com for learning and inspiration and is not affiliated with or endorsed by Cursor (Grok Build). Use it to build your own product, not to copy theirs.
