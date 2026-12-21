---
version: alpha
name: Raycast design system
description: Very dark pages, bold red diagonal light, crisp white headlines and Mac-style app windows. The look of a power tool for Mac users.
source: https://www.raycast.com
measured: 2026-12-20
colors:
  bg: "#07080a"
  grey-700: "#111214"
  grey-500: "#2f3031"
  grey-400: "#434345"
  line: "#ffffff1a"
  text: "#ffffff"
  grey-200: "#9c9c9d"
  grey-300: "#6a6b6c"
  button: "#e6e6e6"
  red: "#ff6363"
typography:
  display:
    fontFamily: 'Inter, "SF Pro Text", -apple-system, sans-serif'
    fontSize: 64px
    fontWeight: 600
    lineHeight: 1
    letterSpacing: -1.28px
  h2:
    fontFamily: 'Inter, "SF Pro Text", -apple-system, sans-serif'
    fontSize: 56px
    fontWeight: 400
    lineHeight: 1.17
    letterSpacing: 0.2px
  h3:
    fontFamily: 'Inter, "SF Pro Text", -apple-system, sans-serif'
    fontSize: 32px
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.8px
  lead:
    fontFamily: 'Inter, "SF Pro Text", -apple-system, sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body:
    fontFamily: 'Inter, "SF Pro Text", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 500
    lineHeight: 1.6
    letterSpacing: 0
  button:
    fontFamily: 'Inter, "SF Pro Text", -apple-system, sans-serif'
    fontSize: 14px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
rounded:
  sm: 6px
  md: 10px
  window: 12px
  lg: 20px
---

# Raycast design system (DESIGN.md)

Very dark pages, bold red diagonal light, crisp white headlines and Mac-style app windows. The look of a power tool for Mac users.

Measured from [www.raycast.com](https://www.raycast.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Raycast homepage on desktop](./desktop.jpg) | ![Raycast homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the dark design system in DESIGN.md. Match the near-black background, the grey scale, the red accent and the 12px window corners exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Raycast is a dark page lit by one dramatic image: bold red diagonal stripes of light behind the hero. The rest is near-black `#07080a` with a clear grey scale for text and panels. Headlines are white Inter at weight 600 with tight spacing; body text is grey. Product shots look like real Mac app windows with 12px corners and fine borders.

**What makes it look like this:**

- Near-black `#07080a` page with a 10-step grey scale.
- One red accent `#ff6363`, used as light and for small highlights.
- Centered white headlines, Inter 600, tight spacing.
- Light grey `#e6e6e6` main button with dark text.
- Mac-style app windows with 12px corners and white-10% borders.
- Monospace (Geist Mono) for keyboard shortcuts and small labels.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#07080a` | Page background |
| `grey-700` | `#111214` | Cards and windows |
| `grey-500` | `#2f3031` | Solid borders, button text |
| `grey-400` | `#434345` | Raised fills |
| `line` | `#ffffff1a` | Window borders (white at 10%) |

### Text

| Token | Hex | Used for |
|---|---|---|
| `text` | `#ffffff` | Headings |
| `grey-200` | `#9c9c9d` | Body text |
| `grey-300` | `#6a6b6c` | Secondary text |

### Action

| Token | Hex | Used for |
|---|---|---|
| `button` | `#e6e6e6` | Main button fill |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `red` | `#ff6363` | Brand red: hero light, highlights |

Raycast declares its own grey scale: `#e6e6e6`, `#cdcece`, `#9c9c9d`, `#6a6b6c`, `#434345`, `#2f3031`, `#1b1c1e`, `#111214`, `#0c0d0f`, `#07080a`.

## Typography

**Font:** Inter (free) for everything, Geist Mono (free) for shortcuts and code.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 64px | 600 | 1 | -1.28px | 36px | Your shortcut to everything. |
| 56px | 400 | 1.17 | 0.2px | 32px | Build the perfect tools. |
| 32px | 500 | 1.2 | -0.8px | 32px | Meet your new virtual assistant |
| 24px | 500 | normal | 0.2px | 24px | Plus thousands more... |
| 24px | 500 | 1.6 | 0.2px | 24px | Cross-platform |
| 20px | 500 | normal | 0.2px | 18px | Take shortcuts, not detours. |
| 18px | 400 | 1.5 | 0.2px | same | A collection of powerful productivity tools all  |
| 16px | 500 | 1.5 | 0 | 15px | AI Chat |
| 16px | 500 | 1.6 | 0 | same | Create, search and modify your issues without le |

**Rules:**

- Hero headline 64px weight 600, tight spacing, centered.
- Body text 16px medium (500) in grey.
- Use monospace for keyboard shortcut labels.

## Layout

- **Content width:** `1204px` main column.
- **Header:** 42px tall, slim dark bar with a centered menu and a light grey Download button right.
- **Side margins:** about 24px on each side.
- Hero: centered headline and subtitle over the red light image, one main button, small install command under it.
- Feature sections show the app in Mac windows.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `6px` | 9% | Small controls |
| `10px` | 9% | Cards |
| `11px` | 29% | List items |
| `12px` | 24% | App windows |
| `16px` | 5% | Panels |
| `20px` | 7% | Big feature cards |
| `9999px` | 10% |  |

## Depth and shadows

Windows use layered shadows plus a 1px inner ring so they look like real Mac windows on the dark page.

- `box-shadow: rgba(0, 0, 0, 0.4) 0px 1.5px 0.5px 2.5px, rgb(0, 0, 0) 0px 0px 0.5px 1px, rgba(0, 0, 0, 0.25) 0px 2px 1px 1px inset, rgba(255, 255, 255, 0.2) 0px 1px 1px 1px in`
- `box-shadow: rgb(27, 28, 30) 0px 0px 0px 1px, rgb(7, 8, 10) 0px 0px 0px 1px inset`
- `box-shadow: rgba(255, 255, 255, 0.2) 0px 0px 0px 1px inset`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Download | `#e6e6e6` | `#2f3031` | none | 8px | 8px 12px | 36px | 14px / 500 |
| Sync linear tasks | `#ffffff1a` | `#ffffff` | none | 10px | 8px 12px | 33px | 13px / 400 |
| Send | `#e6e6e6` | `#2f3031` | none | 4px | 2px 12px | 36px | 14px / 500 |

- Main button: `#e6e6e6` fill, `#2f3031` text, 8px corners, 36px tall, 14px weight 500.
- Secondary button: white 10% fill, white text, 10px corners.
- App window: `#111214`, 12px corners, white-10% border, deep shadow.

## Do

- Keep the page near-black and use the grey scale.
- Use red only as light and small highlights.
- Show the product in realistic windows.

## Don't

- Use pure white body text.
- Use red for buttons.
- Use flat, borderless screenshots.

## On phones

- Hero headline drops from 64px to 36px.
- Body text drops to 14px.
- Windows scale down and stack.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Raycast is a trademark of its owner. This file describes the public look of www.raycast.com for learning and inspiration and is not affiliated with or endorsed by Raycast. Use it to build your own product, not to copy theirs.
