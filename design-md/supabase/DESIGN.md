---
version: alpha
name: Supabase design system
description: A clean white developer page with one green action color, Manrope headlines and grey Inter text. Product cards in a soft grid.
source: https://supabase.com
measured: 2026-12-20
colors:
  bg: "#fdfdfd"
  card: "#ffffff"
  line: "#00000014"
  ink: "#030303"
  body: "#696969"
  strong: "#464646"
  brand: "#0e7e4e"
  on-brand: "#fafcfb"
  brand-text: "#15593b"
typography:
  display:
    fontFamily: 'Manrope, system-ui (headlines); Inter, system-ui, sans-serif (text)'
    fontSize: 46px
    fontWeight: 500
    lineHeight: 1
    letterSpacing: 0
  h2:
    fontFamily: 'Manrope, system-ui (headlines); Inter, system-ui, sans-serif (text)'
    fontSize: 34px
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: 0
  title:
    fontFamily: 'Manrope, system-ui (headlines); Inter, system-ui, sans-serif (text)'
    fontSize: 16px
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: 0
  body:
    fontFamily: 'Manrope, system-ui (headlines); Inter, system-ui, sans-serif (text)'
    fontSize: 16px
    fontWeight: 450
    lineHeight: 1.5
    letterSpacing: 0
  small:
    fontFamily: 'Manrope, system-ui (headlines); Inter, system-ui, sans-serif (text)'
    fontSize: 14px
    fontWeight: 450
    lineHeight: 1.43
    letterSpacing: 0
rounded:
  sm: 5px
  md: 8px
  card: 10.7px
  lg: 16px
  xl: 21px
  pill: 9999px
---

# Supabase design system (DESIGN.md)

A clean white developer page with one green action color, Manrope headlines and grey Inter text. Product cards in a soft grid.

Measured from [supabase.com](https://supabase.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Supabase homepage on desktop](./desktop.jpg) | ![Supabase homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Match the white page, the green #0e7e4e main button, Manrope headlines and the 10px card corners exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Supabase is a bright, tidy developer site. The page is near-white `#fdfdfd`, headlines are Manrope (500 to 600) in near-black `#030303`, and body text is grey `#696969` Inter. One green `#0e7e4e` marks the main action. Product features sit in a grid of white cards with 8% black borders and about 10px corners. A full dark theme exists with the same layout.

**What makes it look like this:**

- Near-white page `#fdfdfd` with white cards.
- One green action color `#0e7e4e`.
- Manrope headlines, Inter body text.
- Grey body text `#696969`.
- Hairline borders at black 8%.
- Monospace (Source Code Pro) for code.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#fdfdfd` | Page background |
| `card` | `#ffffff` | Cards |
| `line` | `#00000014` | Card borders (black 8%) |

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#030303` | Headings |
| `body` | `#696969` | Body text |
| `strong` | `#464646` | Labels |

### Action

| Token | Hex | Used for |
|---|---|---|
| `brand` | `#0e7e4e` | Main button |
| `on-brand` | `#fafcfb` | Text on the green button |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `brand-text` | `#15593b` | Green text and links |

Supabase also ships a dark theme with a white-alpha scale from `#ffffff08` to `#ffffffeb`.

## Typography

**Font:** Manrope, Inter and Source Code Pro are all free on Google Fonts.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 46px | 500 | 1 | 0 | 34px | Build in a weekendScale to millions |
| 34px | 600 | 1.11 | 0 | 22px | Stay productive and manage your app without leav |
| 34px | 600 | 1.2 | 0 | 25.6px | Build in a weekend, scale to millions |
| 22px | 450 | 1.33 | -0.16px | same | Use one or all. Best of breed products. Integrat |
| 16px | 600 | 1.5 | 0 | 16px | Postgres Database |
| 16px | 450 | 1.5 | 0 | same | Start your project with a Postgres database. Add |
| 14px | 500 | 1.43 | 0 | 14px | Stripe Subscriptions Starter |
| 14px | 450 | 1.43 | 0 | same | Every project is a full Postgres database, the w |

**Rules:**

- Hero headline in two lines, the second in green.
- Body weight is 450, between regular and medium.
- Card titles 16px weight 600.

## Layout

- **Content width:** `1280px` main column.
- **Header:** 56px tall, white bar, 56px tall, logo and menus left, Sign in and a small green button right.
- **Side margins:** about 24px on each side.
- Hero: left-aligned headline, short text, green and white buttons.
- Product grid: cards for Database, Auth, Edge Functions, Storage, Realtime and Vector.
- Logo strip and code samples below.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `5.33px` | 13% |  |
| `8px` | 7% | Small buttons |
| `10.67px` | 36% |  |
| `16px` | 7% | Large panels |
| `21.33px` | 8% |  |
| `9999px` | 22% |  |

## Depth and shadows

Almost no shadows: cards use a 1px border at black 8%.

- `box-shadow: rgba(255, 255, 255, 0.12) 0px 0px 0px 1px inset`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Sign in | `#ffffff` | `#030303` | none | 8px | 4px 10px | 26px | 12px / 500 |
| Start your project | `#0e7e4e` | `#fafcfb` | none | 8px | 4px 10px | 26px | 12px / 500 |
| Start your project | `#0e7e4e` | `#fafcfb` | none | 9.29px | 8px 16px | 38px | 14px / 500 |
| Request a demo | `#ffffff` | `#030303` | none | 9.29px | 8px 16px | 38px | 14px / 500 |
| Table Editor | `#fdfdfd` | `#030303` | 1px #030303 | 9999px (pill) | 8px 32px | 38px | 14px / 450 |
| Read docs for React | `#ffffff` | `#464646` | 1px #00000014 | 9999px (pill) | 6px 12px | 30px | 12px / 450 |

- Main button: `#0e7e4e` fill, `#fafcfb` text, about 9px corners, 38px tall, 14px weight 500.
- Secondary button: white fill, `#030303` text, same size.
- Product card: white, 1px black-8% border, 10.7px corners, icon, 16px title, grey text.

## Do

- Use green only for the main action.
- Keep cards white with hairline borders.
- Pair Manrope headlines with Inter text.

## Don't

- Use green as a background.
- Add heavy shadows.
- Use pure black body text.

## On phones

- Hero headline drops from 46px to 34px.
- Product cards stack in one column.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Supabase is a trademark of its owner. This file describes the public look of supabase.com for learning and inspiration and is not affiliated with or endorsed by Supabase. Use it to build your own product, not to copy theirs.
