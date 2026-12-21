---
version: alpha
name: Shopify design system
description: A deep black page, huge light-weight white headlines, white pill buttons and full-bleed photos. Bold commerce storytelling.
source: https://www.shopify.com
measured: 2026-12-20
colors:
  bg: "#000000"
  panel: "#02090a"
  panel-green: "#041e18"
  panel-blue: "#000a1e"
  text: "#ffffff"
  body: "#9dabad"
  muted: "#a1a1aa"
  button: "#ffffff"
  mint: "#36f4a4"
typography:
  display:
    fontFamily: 'Inter, Helvetica, Arial, sans-serif'
    fontSize: 56px
    fontWeight: 330
    lineHeight: 1.08
    letterSpacing: -1.68px
  h3:
    fontFamily: 'Inter, Helvetica, Arial, sans-serif'
    fontSize: 44px
    fontWeight: 330
    lineHeight: 1.1
    letterSpacing: -1.3px
  lead:
    fontFamily: 'Inter, Helvetica, Arial, sans-serif'
    fontSize: 24px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0
  title:
    fontFamily: 'Inter, Helvetica, Arial, sans-serif'
    fontSize: 20px
    fontWeight: 450
    lineHeight: 1.3
    letterSpacing: 0
  body:
    fontFamily: 'Inter, Helvetica, Arial, sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  button:
    fontFamily: 'Inter, Helvetica, Arial, sans-serif'
    fontSize: 18px
    fontWeight: 550
    lineHeight: 1
    letterSpacing: 0
rounded:
  sm: 4px
  md: 8px
  lg: 12px
  pill: 9999px
---

# Shopify design system (DESIGN.md)

A deep black page, huge light-weight white headlines, white pill buttons and full-bleed photos. Bold commerce storytelling.

Measured from [www.shopify.com](https://www.shopify.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Shopify homepage on desktop](./desktop.jpg) | ![Shopify homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Match the black page, the light 56px headlines, the white pill buttons and the deep green-black panels exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Shopify tells its story on a black page. Headlines are very large and very light (Inter-style, weight 300 to 330, 56px) in white, with tight negative spacing. Body text is grey-teal. The main button is a white pill with black text; the second is an outlined white pill. Sections sit on near-black tints (`#02090a`, `#041e18`, `#000a1e`) with full-bleed photography, and a mint `#36f4a4` adds small highlights.

**What makes it look like this:**

- Black page with green-black and blue-black section tints.
- Huge white headlines at weight 300 to 330.
- Grey-teal body text (`#9dabad`, `#99b3ad`).
- White pill main button, outlined pill second.
- Mint `#36f4a4` for small highlights.
- Full-bleed lifestyle photos.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#000000` | Page background |
| `panel` | `#02090a` | Section background |
| `panel-green` | `#041e18` | Green-black sections |
| `panel-blue` | `#000a1e` | Blue-black sections |

### Text

| Token | Hex | Used for |
|---|---|---|
| `text` | `#ffffff` | Headings |
| `body` | `#9dabad` | Body text |
| `muted` | `#a1a1aa` | Secondary text |

### Action

| Token | Hex | Used for |
|---|---|---|
| `button` | `#ffffff` | Main button fill |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `mint` | `#36f4a4` | Highlights |

## Typography

**Font:** Shopify uses its own cut of Inter; free Inter with weights 300 to 550 matches it.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 64px | 330 | 1.08 | -1.28px | 44px | There’s no better place for you to build |
| 56px | 330 | 1.08 | -1.68px | 36px | Your brand has entered the chat |
| 56px | 300 | 1.08 | -1.68px | 36px | Show up everywhere. Without going anywhere. |
| 44px | 330 | 1.1 | -0.44px | 30px | The world’s best-converting checkout |
| 24px | 400 | 1.3 | -0.48px | same | Dream big and build fast on Shopify. The world’s |
| 20px | 450 | 1.3 | 0 | 16px | Get a store that’s built to sell |
| 20px | 450 | 1 | 0 | 20px | Shopify |
| 18px | 400 | 1.4 | 0 | same | Get discovered across AI channels. Shoppers chec |
| 14px | 420 | 1.37 | 0 | same | Build your online store instantly with AI. Or us |

**Rules:**

- Headlines are light (300 to 330), large and tightly spaced.
- Lead text 24px white; body 18px grey-teal.
- Buttons are semibold (550).

## Layout

- **Content width:** `650px` text column inside full-bleed sections.
- **Header:** 72px tall, black sticky bar, 72px tall, menus left, Log in and a white pill right.
- **Side margins:** about 40px on desktop.
- Hero: full-bleed photo with a large light headline over it.
- Feature rows: headline, short text and a product screen.
- Each section has its own near-black tint.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 11% | Small buttons |
| `5px` | 9% |  |
| `8px` | 30% | Cards |
| `12px` | 20% | Images and panels |
| `9999px` | 24% | Main buttons |

## Depth and shadows

No visible shadows; depth comes from photos and section tints.


## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Fall ’26 Edition | `transparent` | `#ffffff` | 2px #ffffff | 9999px (pill) | 8px 13px | 44px | 16px / 550 |
| Start for free | `#ffffff` | `#000000` | none | 9999px (pill) | 8px 20px | 44px | 16px / 550 |
| Start for free | `#ffffff` | `#000000` | none | 9999px (pill) | 12px 24px | 56px | 18px / 550 |
| Pick a plan that fits | `transparent` | `#ffffff` | 2px #ffffff | 9999px (pill) | 12px 24px | 56px | 18px / 550 |
| Build custom storefronts | `#ffffff33` | `#ffffff` | none | 4px | 12px 16px | 43px | 16px / 400 |

- Main button: white pill, black text, 56px tall, 18px weight 550.
- Second button: transparent pill, 2px white border, white text.
- Product screen: 12px corners on a tinted panel.

## Do

- Keep headlines big and light.
- Give each section its own near-black tint.
- Use real product and lifestyle photos.

## Don't

- Use bold headlines.
- Use colored buttons.
- Put grey boxes around photos.

## On phones

- Headlines drop from 56px to 36px.
- Body drops to 16px.
- Photos crop to tall frames.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Shopify is a trademark of its owner. This file describes the public look of www.shopify.com for learning and inspiration and is not affiliated with or endorsed by Shopify. Use it to build your own product, not to copy theirs.
