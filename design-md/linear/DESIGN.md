---
version: alpha
name: Linear design system
description: Near-black pages, soft white text in three grey steps, pill buttons and crisp product screenshots. The look of a fast tool for software teams.
source: https://linear.app
measured: 2026-12-20
colors:
  bg: "#08090a"
  panel: "#0f1011"
  panel-2: "#131415"
  line: "#23252a"
  line-soft: "#ffffff14"
  text-1: "#f7f8f8"
  text-2: "#d0d6e0"
  text-3: "#8a8f98"
  text-4: "#62666d"
  button: "#e5e5e6"
  lavender: "#828fff"
typography:
  display:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 72px
    fontWeight: 510
    lineHeight: 1
    letterSpacing: -1.44px
  h1:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 44px
    fontWeight: 590
    lineHeight: 1
    letterSpacing: -0.44px
  h2:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 32px
    fontWeight: 590
    lineHeight: 1.25
    letterSpacing: -0.16px
  h3:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 24px
    fontWeight: 590
    lineHeight: 1.33
    letterSpacing: 0
  lead:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.56
    letterSpacing: 0
  body:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 15px
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  small:
    fontFamily: '"Inter Variable", "SF Pro Display", -apple-system, sans-serif'
    fontSize: 13px
    fontWeight: 510
    lineHeight: 1.7
    letterSpacing: -0.13px
rounded:
  sm: 6px
  md: 8px
  lg: 20px
  full: 9999px
---

# Linear design system (DESIGN.md)

Near-black pages, soft white text in three grey steps, pill buttons and crisp product screenshots. The look of a fast tool for software teams.

Measured from [linear.app](https://linear.app) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Linear homepage on desktop](./desktop.jpg) | ![Linear homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the dark design system in DESIGN.md. Match the near-black background, the grey text steps, the pill buttons and the Inter weights exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Linear is dark, quiet and very precise. The page is almost black (`#08090a`), and text comes in clear grey steps from soft white down to dim grey, so hierarchy comes from brightness instead of size or color. The product itself is the hero: large, sharp screenshots of the app sit on the dark page with thin translucent borders. Buttons are pills, the main one a light grey fill with dark text.

**What makes it look like this:**

- Near-black background with slightly lighter panels (`#0f1011`, `#101112`).
- Text in steps: `#f7f8f8` for headings, `#d0d6e0` for strong body, `#8a8f98` for normal body, `#62666d` for the least important.
- Inter Variable at in-between weights (510 and 590), not regular bold.
- Pill buttons: light grey main button, see-through dark secondary.
- Borders are white at 8% opacity, so edges glow faintly instead of showing lines.
- Product screenshots carry the page; almost no illustrations.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#08090a` | Page background |
| `panel` | `#0f1011` | Cards and app window frames |
| `panel-2` | `#131415` | Raised panels, hover |
| `line` | `#23252a` | Solid 1px borders |
| `line-soft` | `#ffffff14` | See-through borders and button fills (white at 8%) |

### Text

| Token | Hex | Used for |
|---|---|---|
| `text-1` | `#f7f8f8` | Headings, important text |
| `text-2` | `#d0d6e0` | Strong body text, labels |
| `text-3` | `#8a8f98` | Normal body text, subtitles |
| `text-4` | `#62666d` | Least important text |

### Accent

| Token | Hex | Used for |
|---|---|---|
| `button` | `#e5e5e6` | Main button fill (with `#08090a` text) |
| `lavender` | `#828fff` | Small highlights and links inside product shots |

## Typography

**Font:** Inter Variable (free), with Berkeley Mono for code. Use weights 510 and 590 for a sharper look than plain 500 and 600.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 72px | 510 | 1 | -1.44px | 38px | Built for the future. Available today. |
| 44px | 590 | 1 | -0.44px | 24px | Where your teams plan, build, and review softwar |
| 32px | 590 | 1.25 | -0.16px | 20px | Build on a shared foundation. Structured context |
| 18px | 400 | 1.56 | 0 | same | Documents. Turn ideas into concrete specs, PRDs, |
| 15px | 510 | 1.6 | -0.17px | same | Plan |
| 15px | 400 | 1.6 | 0 | same | The trip summary is the last thing a rider sees, |
| 13px | 510 | 1.69 | -0.13px | 13px | Features |

**Rules:**

- Big headings have tight letter spacing (about -0.02em at 72px).
- Body text is grey `#8a8f98`; only headings are near-white.
- Use 510 for UI labels and 590 for headings.

## Layout

- **Content width:** `1250px` main column, reading text up to `672px`.
- **Header:** 73px tall, transparent with a 20px background blur and a faint white 8% bottom line, links in grey, Log in plus a pill Sign up button right.
- **Side margins:** about 24px on each side, content centered.
- Hero: big headline left aligned, short grey subtitle, two pill buttons, then a full-width app screenshot.
- Feature sections pair a short heading with a large product screenshot.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 7% | Tags, tiny controls |
| `6px` | 21% | Small buttons and inputs inside the app |
| `8px` | 17% | Cards |
| `20px` | 8% | App window frames, big panels |
| `9999px` | 43% | Main buttons, chips |

## Depth and shadows

Depth comes from a 1px white-at-8% ring rather than drop shadows. Large app screenshots get a soft dark shadow.

- `box-shadow: lch(100 0 0 / 0.137) 0px 0px 0px 1px, lch(0 0 0 / 0.3) 0px 0.5px 1px 1px`
- `box-shadow: rgba(255, 255, 255, 0.08) 0px 0px 0px 1px inset`
- `box-shadow: rgba(0, 0, 0, 0) 0px 8px 2px 0px, rgba(0, 0, 0, 0.01) 0px 5px 2px 0px, rgba(0, 0, 0, 0.04) 0px 3px 2px 0px, rgba(0, 0, 0, 0.07) 0px 1px 1px 0px, rgba(0, 0, 0, 0`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|

- Main button: pill, `#e5e5e6` fill, `#08090a` text, 40px tall, 15px weight 510.
- Secondary button: pill, white 5% fill, near-white text, no border.
- App screenshots: 20px corners, 1px white 8% ring, on the black page.

## Do

- Keep the page near-black and let screenshots bring the color.
- Use brightness steps for hierarchy.
- Use 1px translucent borders.

## Don't

- Use pure black `#000` or pure white text everywhere.
- Add bright brand colors to buttons.
- Use heavy shadows or gradients behind text.

## On phones

- Hero headline drops from 44px to 24px; section headings to 20px.
- Body text stays 15px with 24px line height.
- Screenshots scale down but keep their frame and corners.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Linear is a trademark of its owner. This file describes the public look of linear.app for learning and inspiration and is not affiliated with or endorsed by Linear. Use it to build your own product, not to copy theirs.
