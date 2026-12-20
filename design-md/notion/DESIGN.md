---
version: alpha
name: Notion design system
description: Warm off-white pages, big friendly headlines and black pill buttons. The look of a calm workspace for teams.
source: https://www.notion.com
measured: 2026-12-20
colors:
  ink: "#000000f2"
  ink-2: "#0000008a"
  warm-grey: "#78736f"
  canvas: "#ffffff"
  warm: "#f6f5f4"
  line: "#0000001a"
  button: "#000000"
  blue: "#2383e2"
typography:
  display:
    fontFamily: '"Die Grotesk", Inter, -apple-system, "Segoe UI", sans-serif'
    fontSize: 80px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  h2:
    fontFamily: '"Die Grotesk", Inter, -apple-system, "Segoe UI", sans-serif'
    fontSize: 54px
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: 0
  h3:
    fontFamily: '"Die Grotesk", Inter, -apple-system, "Segoe UI", sans-serif'
    fontSize: 32px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0
  lead:
    fontFamily: '"Die Grotesk", Inter, -apple-system, "Segoe UI", sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: 0
  body:
    fontFamily: '"Die Grotesk", Inter, -apple-system, "Segoe UI", sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  button:
    fontFamily: '"Die Grotesk", Inter, -apple-system, "Segoe UI", sans-serif'
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
rounded:
  sm: 6px
  md: 8px
  lg: 12px
  full: 9999px
---

# Notion design system (DESIGN.md)

Warm off-white pages, big friendly headlines and black pill buttons. The look of a calm workspace for teams.

Measured from [www.notion.com](https://www.notion.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Notion homepage on desktop](./desktop.jpg) | ![Notion homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Match the warm greys, the big display headline, the black pill buttons and the 8px card corners exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Notion feels calm and human. Text is near-black at 95% instead of pure black, the page mixes white with a warm off-white `#f6f5f4`, and headlines are big (80px) in a friendly grotesk at medium weight. The main button is a solid black pill; the second one is a warm grey pill. Product screens sit in rounded cards, often over soft photographic backgrounds.

**What makes it look like this:**

- Big centered display headlines (80px) at weight 500.
- Text in black at 95% and 54%, never pure black.
- Warm off-white `#f6f5f4` sections and cards.
- Black pill main button, warm grey pill second button.
- Rounded 8px and 12px cards everywhere.
- Soft photo backgrounds behind product shots.

## Colors

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#000000f2` | Headlines and main text (black at 95%) |
| `ink-2` | `#0000008a` | Body text and subtitles (black at 54%) |
| `warm-grey` | `#78736f` | Captions |

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `canvas` | `#ffffff` | Page background |
| `warm` | `#f6f5f4` | Sections, cards, secondary button |
| `line` | `#0000001a` | Borders (black at 10%) |

### Action

| Token | Hex | Used for |
|---|---|---|
| `button` | `#000000` | Main button fill (white text) |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `blue` | `#2383e2` | Links and small highlights in product art |

## Typography

**Font:** Die Grotesk (a paid font) for headlines, system UI fonts for body text. A free stand-in for the headlines: Inter at weight 500.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 80px | 500 | 1 | 0 | 40px | A shared brain for your team and agents. |
| 54px | 500 | 1.04 | 0 | 26px | Notion knows what your agents don’t. |
| 18px | 400 | 1.56 | 0 | same | Notion turns your team’s knowledge into the cont |
| 16px | 500 | 1.5 | 0 | 16px | Bring all your context together |
| 16px | 400 | 1.5 | 0 | same | With docs, projects, meetings, and tools togethe |

**Rules:**

- Headlines are medium (500), large and tightly set with line height 1.
- Body text is 16px at 54% black.
- Keep headlines short so they fit in two lines at 80px.

## Layout

- **Content width:** `1100px` main column, wider `1344px` for big product scenes.
- **Header:** 64px tall, sticky white bar with the logo, menus, Request a demo and a small Try Notion button.
- **Side margins:** about 24px on each side.
- Hero: centered headline, one-line subtitle, two pill buttons, then a big product scene on a soft photo background.
- Feature grids of cards on `#f6f5f4`.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 4% | Tags |
| `6px` | 15% | Small controls |
| `8px` | 53% | Cards (most common) |
| `12px` | 10% | Large cards and product frames |
| `16px` | 3% | Big feature panels |
| `9999px` | 14% | Buttons |

## Depth and shadows

Very soft layered shadows on floating product windows; flat cards otherwise.

- `box-shadow: rgba(0, 0, 0, 0.01) 0px 0.175px 1.041px 0px, rgba(0, 0, 0, 0.02) 0px 0.8px 2.925px 0px, rgba(0, 0, 0, 0.027) 0px 2.025px 7.847px 0px, rgba(0, 0, 0, 0.04) 0px 4p`
- `box-shadow: oklch(0.1898 0.0388 86.43 / 0.11) 0px 0px 0px 1px inset`
- `box-shadow: rgba(0, 0, 0, 0) 0px 1px 0px 0px`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Request a demo | `#f6f5f4` | `#000000` | none | 9999px (pill) | 6px 23px | 44px | 16px / 500 |
| How they work | `#000000` | `#ffffff` | none | 9999px (pill) | 6px 23px | 44px | 16px / 500 |
| English (US) | `#ffffff` | `#000000f2` | 1px #0000001a | 9999px (pill) | 8px 16px | 38px | 14px / 500 |

- Main button: black pill, white text, 44px tall, 16px weight 500.
- Secondary button: `#f6f5f4` pill, black text.
- Cards: `#f6f5f4` or white with a 10% black border, 8 to 12px corners.

## Do

- Use warm greys, not cool ones.
- Keep text slightly see-through black.
- Use big, friendly headlines.

## Don't

- Use pure `#000` for text.
- Use bright brand colors for buttons.
- Square off the buttons.

## On phones

- Hero headline drops from 80px to 40px.
- Section headings to 26px.
- Body text stays 16px with 24px line height.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Notion is a trademark of its owner. This file describes the public look of www.notion.com for learning and inspiration and is not affiliated with or endorsed by Notion. Use it to build your own product, not to copy theirs.
