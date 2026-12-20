---
version: alpha
name: Apple design system
description: Huge product photos, big bold centered headlines and blue pill buttons on white and light grey tiles. The classic Apple store look.
source: https://www.apple.com
measured: 2026-12-20
colors:
  ink: "#1d1d1f"
  ink-2: "#6e6e73"
  on-dark: "#f5f5f7"
  canvas: "#ffffff"
  tile: "#f5f5f7"
  tile-dark: "#000000"
  blue: "#0071e3"
  link: "#0066cc"
  link-on-dark: "#2997ff"
typography:
  hero:
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 56px
    fontWeight: 600
    lineHeight: 1.07
    letterSpacing: -0.28px
  tile:
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 40px
    fontWeight: 600
    lineHeight: 1.1
    letterSpacing: 0
  subtitle:
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 21px
    fontWeight: 400
    lineHeight: 1.19
    letterSpacing: 0
  body:
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1.24
    letterSpacing: 0
  button:
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 17px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0
  small:
    fontFamily: '"SF Pro Display", "SF Pro Text", -apple-system, "Helvetica Neue", Helvetica, Arial, sans-serif'
    fontSize: 12px
    fontWeight: 400
    lineHeight: 1.33
    letterSpacing: -0.12px
rounded:
  pill: 980px
  sm: 8px
  card: 18px
---

# Apple design system (DESIGN.md)

Huge product photos, big bold centered headlines and blue pill buttons on white and light grey tiles. The classic Apple store look.

Measured from [www.apple.com](https://www.apple.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Apple homepage on desktop](./desktop.jpg) | ![Apple homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Use centered headlines, full-width product tiles, blue pill buttons and the exact SF Pro sizes.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Apple builds the home page from full-width tiles. Each tile has one product, a big centered headline in near-black, a one-line subtitle and two small pill buttons, with a large product photo filling the rest. Tiles alternate between white, light grey `#f5f5f7` and black. The header is a slim 44px bar that turns frosted glass as you scroll.

**What makes it look like this:**

- Centered layout: headline, subtitle and buttons stacked in the middle.
- Full-width tiles in white, `#f5f5f7` and black, one product each.
- SF Pro Display at weight 600 for headlines with slightly tight spacing.
- Two pill buttons: a solid blue one and a blue outline one.
- A slim 44px frosted-glass header (white at 80% with blur).
- Product photography does the selling; almost no icons or illustrations.

## Colors

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#1d1d1f` | Headlines and body text on light tiles |
| `ink-2` | `#6e6e73` | Secondary text |
| `on-dark` | `#f5f5f7` | Text on black tiles |

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `canvas` | `#ffffff` | Page and white tiles |
| `tile` | `#f5f5f7` | Light grey tiles and footer |
| `tile-dark` | `#000000` | Black tiles |

### Action

| Token | Hex | Used for |
|---|---|---|
| `blue` | `#0071e3` | Solid button fill |
| `link` | `#0066cc` | Links and outline buttons on light tiles |
| `link-on-dark` | `#2997ff` | Links and outline buttons on black tiles |

## Typography

**Font:** SF Pro (Display for 20px and up, Text below). On Apple devices `-apple-system` gives you SF Pro for free; elsewhere Inter is the closest free match.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 56px | 600 | 1.07 | -0.28px | 32px | Last-minute gifts they’ll love. |
| 40px | 600 | 1.1 | 0 | 32px | iPad |
| 21px | 400 | 1.19 | 0.23px | same | Now with the speed of the A16 chip and double th |
| 12px | 400 | 1.33 | -0.12px | same | To access and use all Apple Card features and pr |

**Rules:**

- Headlines are weight 600, never 700 or more.
- Subtitles are 21px regular, one line if possible.
- Footer and legal text is 12px at 56% black.

## Layout

- **Content width:** tiles run full width; text sits in a centered column about `980px` wide.
- **Header:** 44px tall, fixed, white at 80% with a saturate and 20px blur, small links spread across the width.
- **Side margins:** tiles run edge to edge with thin white gaps between them.
- Each tile: headline, subtitle, two buttons, then the product image below or behind.
- Two tiles side by side further down the page, each half width.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `8px` | 8% | Small cards and inputs |
| `9999px` | 92% | Round icons |

## Depth and shadows

Almost none. Tiles are flat; depth comes from photography.

- `box-shadow: rgba(0, 0, 0, 0.22) 3px 5px 30px 0px`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Shop gifts | `#0071e3` | `#ffffff` | none | 9999px (pill) | 11px 21px | 44px | 17px / 400 |
| Shop iPhone | `transparent` | `#0066cc` | 1px #0066cc | 9999px (pill) | 11px 21px | 44px | 17px / 400 |
| Learn more | `#0071e3` | `#ffffff` | none | 9999px (pill) | 8px 15px | 36px | 14px / 400 |
| Buy | `transparent` | `#0066cc` | 1px #0066cc | 9999px (pill) | 8px 15px | 36px | 14px / 400 |
| Buy | `transparent` | `#2997ff` | 1px #2997ff | 9999px (pill) | 8px 15px | 36px | 14px / 400 |

- Solid button: `#0071e3` fill, white text, pill, 44px tall in hero tiles (17px text) and 36px in smaller tiles (14px text).
- Outline button: transparent, 1px blue border and blue text, same size.
- Header: Apple logo left, product names across, search and bag icons right.

## Do

- Center everything in hero tiles.
- Give each tile one product and one message.
- Use real product photos, big.

## Don't

- Left align hero text.
- Use more than two buttons per tile.
- Add borders or shadows to tiles.

## On phones

- Tile headlines drop from 56px to 32px with 36px line height.
- Buttons stay small pills, side by side, centered.
- Header becomes logo, search, bag and a two-line menu icon.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Apple is a trademark of its owner. This file describes the public look of www.apple.com for learning and inspiration and is not affiliated with or endorsed by Apple. Use it to build your own product, not to copy theirs.
