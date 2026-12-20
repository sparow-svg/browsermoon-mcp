---
version: alpha
name: GitHub design system
description: White pages, a soft green-grey accent world, Mona Sans headlines and a bright green sign-up button. The look of the home of developers.
source: https://github.com
measured: 2026-12-20
colors:
  ink: "#000000"
  ink-2: "#58635b"
  canvas: "#ffffff"
  tint: "#f2f5f3"
  line: "#d2d9d4"
  line-soft: "#e4ebe6"
  green: "#08872b"
  black-button: "#000000"
  purple: "#c898fd"
  pink: "#ff80d2"
typography:
  display:
    fontFamily: '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 56px
    fontWeight: 440
    lineHeight: 1.1
    letterSpacing: 0
  h2:
    fontFamily: '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 40px
    fontWeight: 460
    lineHeight: 1.2
    letterSpacing: 0
  h3:
    fontFamily: '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 28px
    fontWeight: 400
    lineHeight: 1.35
    letterSpacing: 0
  lead:
    fontFamily: '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  body:
    fontFamily: '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  label:
    fontFamily: '"Mona Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0.21px
rounded:
  sm: 4px
  md: 6px
  lg: 8px
  xl: 24px
  full: 9999px
---

# GitHub design system (DESIGN.md)

White pages, a soft green-grey accent world, Mona Sans headlines and a bright green sign-up button. The look of the home of developers.

Measured from [github.com](https://github.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![GitHub homepage on desktop](./desktop.jpg) | ![GitHub homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Match the white layout, the green-grey borders, the green main button and the Mona Sans sizes exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

GitHub's home page is light and editorial. Headlines are large Mona Sans at a light-medium weight (440), body text is a green-tinted grey `#58635b`, and borders and fills share the same soft green-grey family. The main sign-up button is GitHub green `#08872b`. Small labels use a monospace companion font.

**What makes it look like this:**

- White page with green-grey fills `#f2f5f3` and borders `#d2d9d4`.
- Large Mona Sans headlines at weight 440 to 460.
- Green `#08872b` for the main sign-up button.
- Body text in green-grey `#58635b`, not neutral grey.
- Mona Sans Mono for small section labels.
- 6px corners on buttons and inputs.

## Colors

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#000000` | Headlines |
| `ink-2` | `#58635b` | Body text, labels |

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `canvas` | `#ffffff` | Page background |
| `tint` | `#f2f5f3` | Section and card fills |
| `line` | `#d2d9d4` | Borders |
| `line-soft` | `#e4ebe6` | Soft dividers |

### Action

| Token | Hex | Used for |
|---|---|---|
| `green` | `#08872b` | Main sign-up button |
| `black-button` | `#000000` | Header Sign up button |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `purple` | `#c898fd` | Illustration accents |
| `pink` | `#ff80d2` | Illustration accents |

## Typography

**Font:** Mona Sans and Mona Sans Mono (both free and open source from GitHub).

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 56px | 440 | 1.1 | 0 | 36px | Software still starts with you |
| 40px | 460 | 1.2 | 0 | 28px | Let Copilot handle the models |
| 40px | 400 | 1.2 | 0 | 28px | GitHub Platform |
| 34px | 400 | 1.3 | 0 | 24px | Whatever you're building, you can build it on Gi |
| 34px | 460 | 1.3 | 0 | 24px | Join the world's largest developer community |
| 28px | 400 | 1.35 | 0 | 22px | GitHub |
| 24px | 600 | 1.5 | 0 | 24px | Product walkthrough |
| 22px | 400 | 1.4 | 0 | 20px | Figma streamlines development and strengthens se |
| 20px | 400 | 1.3 | 0 | 18px | Actions |
| 18px | 400 | 1.5 | 0.18px | same | Copilot Fusion selects or combines models to bal |
| 16px | 400 | 1.5 | 0.24px | same | Get tips, technical guides, and best practices.  |
| 14px | 400 | 1.5 | 0.21px | 14px | Companies using GitHub |

**Rules:**

- Headlines at in-between weights (440 to 460), not bold.
- Body text 16 to 18px in green-grey.
- Monospace labels slightly spaced out.

## Layout

- **Content width:** `1280px` main column, up to `1376px` for wide sections.
- **Header:** 68px tall, white bar with the logo left, menus, a search field with a `/` hint, Sign in and a black Sign up button right.
- **Side margins:** about 32px on each side.
- Hero: large headline, subtitle, a green Sign up for GitHub button and a light secondary button beside it.
- Sections with big product screenshots and short headings.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 14% | Small tags |
| `6px` | 42% | Buttons and inputs (most common) |
| `8px` | 24% | Cards |
| `24px` | 5% | Big feature panels |
| `9999px` | 12% | Pills and avatars |

## Depth and shadows

Flat. Edges come from 1px green-grey borders; one inset line under the header.

- `box-shadow: rgb(228, 235, 230) 0px -1px 0px 0px inset`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Download GitHub Copilot  | `#0000000f` | `#000000` | 1px #d2d9d4 | 6px | 6px 20px | 53px | 14px / 400 |
| Get started for free | `#08872b` | `#ffffff` | none | 6px | 6px 20px | 43px | 14px / 400 |
| Learn more | `#0000000f` | `#000000` | 1px #d2d9d4 | 6px | 6px 20px | 43px | 14px / 400 |
| English | `#0000000f` | `#000000` | 1px #d2d9d4 | 6px | 2px 12px | 32px | 14px / 400 |

- Main button: `#08872b` fill, white text, 6px corners, 43px tall, 14px text.
- Secondary button: black at 6% fill, 1px `#d2d9d4` border, black text.
- Search field: 1px `#b6bfb8` border, 6px corners, `/` key hint.

## Do

- Use the green-grey family for borders and fills.
- Use green only for the sign-up action.
- Use the monospace font for small labels.

## Don't

- Use neutral cool greys.
- Use heavy bold headlines.
- Use shadows on cards.

## On phones

- Hero headline drops from 56px to 36px; section headings to 28px.
- An email field sits above a full-width green Sign up for GitHub button, with the secondary button under it.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

GitHub is a trademark of its owner. This file describes the public look of github.com for learning and inspiration and is not affiliated with or endorsed by GitHub. Use it to build your own product, not to copy theirs.
