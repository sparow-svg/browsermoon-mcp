---
version: alpha
name: Figma design system
description: Pure black and white, big thin headlines and a wall of bright, bold work samples. The look of a creative tool that lets the work shine.
source: https://www.figma.com
measured: 2026-12-20
colors:
  black: "#000000"
  white: "#ffffff"
  grey: "#e6e6e6"
  white-60: "#ffffff99"
  line: "#00000029"
typography:
  display:
    fontFamily: 'figmaSans, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 72px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: -1.44px
  h2:
    fontFamily: 'figmaSans, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 44px
    fontWeight: 400
    lineHeight: 1.1
    letterSpacing: -0.66px
  h3:
    fontFamily: 'figmaSans, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 30px
    fontWeight: 400
    lineHeight: 1.2
    letterSpacing: -0.66px
  lead:
    fontFamily: 'figmaSans, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 18px
    fontWeight: 330
    lineHeight: 1.4
    letterSpacing: 0
  body:
    fontFamily: 'figmaSans, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
  label:
    fontFamily: 'figmaSans, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.3
    letterSpacing: 0.48px
rounded:
  xs: 2px
  sm: 8px
  lg: 24px
  full: 9999px
---

# Figma design system (DESIGN.md)

Pure black and white, big thin headlines and a wall of bright, bold work samples. The look of a creative tool that lets the work shine.

Measured from [www.figma.com](https://www.figma.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Figma homepage on desktop](./desktop.jpg) | ![Figma homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Keep the UI strictly black and white, use the big weight-400 headlines and let colorful images carry the color.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Figma keeps its own interface strictly black and white and lets a grid of bright, varied design work bring all the color. Headlines are large (72px) in their own grotesk at a regular weight with tight spacing. The main button is a black rectangle with small 8px corners. There are no grey text tones on the main page: text is black on white or white on black.

**What makes it look like this:**

- Interface in only black `#000000` and white `#ffffff`.
- All color comes from showcase images and illustrations.
- Large headlines at regular weight (400) with tight letter spacing.
- Black buttons with 8px corners; big rounded 24px panels for feature blocks.
- A monospace font for small labels and footer headings.
- Mosaic grid of work samples right under the hero.

## Colors

### Core

| Token | Hex | Used for |
|---|---|---|
| `black` | `#000000` | Text, buttons, dark sections |
| `white` | `#ffffff` | Page background, text on black |
| `grey` | `#e6e6e6` | Light fills, placeholders |
| `white-60` | `#ffffff99` | Muted labels on black (footer) |
| `line` | `#00000029` | Hairlines (black at 16%) |

There is no brand accent in the UI. The bright colors on the page belong to the images.

## Typography

**Font:** figmaSans (their own font) with figmaMono for labels. Free stand-ins: Inter for text, JetBrains Mono or IBM Plex Mono for labels.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 72px | 400 | 1 | -1.44px | 44px | Build with the full-stack creative canvas |
| 44px | 400 | 1.1 | -0.66px | 32px | Trusted by teams at |
| 30px | 400 | 1.2 | -0.66px | 24px | Move fast in the right direction on an AI-native |
| 18px | 330 | 1.4 | 0 | 18px | Figma Socials |
| 16px | 400 | 1.4 | 0 | 16px | Your built-in creative collaborator |
| 16px | 400 | 1.3 | 0.48px | 16px | Product |

**Rules:**

- Headlines stay regular weight (400); never bold.
- Negative letter spacing on large text (-0.02em).
- Monospace with slight positive spacing for small labels.

## Layout

- **Content width:** full width mosaic; text columns `640 to 900px`.
- **Header:** 78px tall, fixed white bar, logo left, menus beside it, Log in, Contact sales and a black Get started for free button right.
- **Side margins:** small, so the mosaic runs nearly edge to edge.
- Hero headline left, then a dense mosaic of colorful work samples.
- Feature sections in large rounded panels.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `2px` | 29% | Image tiles in the mosaic |
| `4px` | 7% | Small controls |
| `8px` | 7% | Buttons |
| `24px` | 16% | Large feature panels |
| `9999px` | 38% | Pills and chips |

## Depth and shadows

Flat. Thin black-16% hairlines instead of shadows; one large soft shadow (`0 24px 70px rgba(0,0,0,0.1)`) for floating cards.

- `box-shadow: oklch(0 0 none / 0.16) 0px 0px 0px 1px inset`
- `box-shadow: oklch(0 0 none / 0.16) 0px 1px 0px 0px`
- `box-shadow: rgba(0, 0, 0, 0.1) 0px 24px 70px 0px`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Get started | `#000000` | `#ffffff` | none | 8px | 12px 20px | 46px | 18px / 480 |

- Main button: black fill, white text, 8px corners, 46px tall, 18px.
- Big CTA: black panel with 24px corners.
- Footer: black, monospace section labels at 60% white.

## Do

- Keep the UI black and white.
- Show real, colorful work.
- Use big regular-weight headlines.

## Don't

- Add a brand color to buttons.
- Use grey text on white.
- Make headlines bold.

## On phones

- Hero headline drops from 72px to 44px; section headings to 32px and 24px.
- Mosaic becomes two columns.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Figma is a trademark of its owner. This file describes the public look of www.figma.com for learning and inspiration and is not affiliated with or endorsed by Figma. Use it to build your own product, not to copy theirs.
