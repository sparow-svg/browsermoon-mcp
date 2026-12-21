---
version: alpha
name: Anthropic design system
description: A warm cream page, near-black ink, a light serif for big headlines and soft pill buttons. Calm, bookish and research-led.
source: https://www.anthropic.com
measured: 2026-12-20
colors:
  bg: "#faf9f5"
  bg-soft: "#f5f4ed"
  line: "#e8e6dc"
  line-strong: "#dedcd1"
  panel-dark: "#141413"
  ink: "#141413"
  body: "#30302e"
  muted: "#5e5d59"
  faint: "#87867f"
typography:
  display:
    fontFamily: '"Source Serif 4", Georgia, serif (headlines); Inter, -apple-system, sans-serif (text)'
    fontSize: 48px
    fontWeight: 350
    lineHeight: 1.16
    letterSpacing: 0
  title:
    fontFamily: '"Source Serif 4", Georgia, serif (headlines); Inter, -apple-system, sans-serif (text)'
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.25
    letterSpacing: 0
  body:
    fontFamily: '"Source Serif 4", Georgia, serif (headlines); Inter, -apple-system, sans-serif (text)'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  small:
    fontFamily: '"Source Serif 4", Georgia, serif (headlines); Inter, -apple-system, sans-serif (text)'
    fontSize: 13px
    fontWeight: 400
    lineHeight: 1.54
    letterSpacing: 0
rounded:
  sm: 4px
  md: 8px
  lg: 16px
  pill: 9999px
---

# Anthropic design system (DESIGN.md)

A warm cream page, near-black ink, a light serif for big headlines and soft pill buttons. Calm, bookish and research-led.

Measured from [www.anthropic.com](https://www.anthropic.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Anthropic homepage on desktop](./desktop.jpg) | ![Anthropic homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my page using the design system in DESIGN.md. Match the cream background, the warm grey scale, the light serif headlines and the pill buttons exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Anthropic looks like a well-made research journal. The page is warm cream `#faf9f5`, text is near-black `#141413` with warm greys, and large headlines use a light serif (weight 350). Everything else is a quiet sans at 13 to 16px. Navigation and small actions are soft pills on `#f5f4ed` with a hairline border. Dark `#141413` panels hold feature stories and big images.

**What makes it look like this:**

- Warm cream page `#faf9f5`, never pure white.
- Near-black ink `#141413` and a warm grey scale (`#5e5d59`, `#87867f`, `#b0aea5`).
- Big headlines in a light serif at weight 350.
- Small text everywhere else: 13px and 16px sans.
- Pill buttons on `#f5f4ed` with a `#e8e6dc` hairline.
- Dark `#141413` story panels with large images.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#faf9f5` | Page background |
| `bg-soft` | `#f5f4ed` | Pills and soft panels |
| `line` | `#e8e6dc` | Hairline borders |
| `line-strong` | `#dedcd1` | Card borders |
| `panel-dark` | `#141413` | Dark story panels |

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#141413` | Headings |
| `body` | `#30302e` | Body text |
| `muted` | `#5e5d59` | Secondary text |
| `faint` | `#87867f` | Dates and labels |

Anthropic declares a warm grey scale from `#ffffff` through `#faf9f5`, `#f5f4ed`, `#f0eee6`, `#e8e6dc`, `#dedcd1`, `#d1cfc5`, `#c2c0b6`, `#b0aea5`, `#9c9a92`, `#87867f` and `#73726c`.

## Typography

**Font:** Anthropic uses its own Anthropic Serif and Anthropic Sans. Source Serif 4 at weight 300 to 400 and Inter (both free) come close.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 48px | 350 | 1.16 | 9.6px | 30.42px | Introducing Claude Conjectures |
| 16px | 400 | 1.25 | -0.16px | 16px | AI research and products that put safety at the  |
| 16px | 700 | 1.25 | 0 | 16px | Introducing Fable 5.2 and Mythos 5.2 |
| 16px | 400 | 1.5 | 0 | same | Our most capable models for daunting technical w |
| 13px | 700 | 1.54 | 0.13px | 13px | Learn moreLearn more |
| 13px | 400 | 1.54 | 0.13px | 13px | Our mission |

**Rules:**

- Big headlines are serif and light (350), never bold.
- Card titles are 16px sans, weight 700.
- Most UI text is 13px.

## Layout

- **Content width:** full width with an `80px` side margin and a `720px` reading column.
- **Header:** 84px tall, cream sticky bar with the wordmark left and small pill links.
- **Side margins:** `80px` side margin on desktop, 16px column gaps.
- Hero: a featured story with a large image or dark panel.
- Story cards: image, 16px bold title, 13px date.
- Sections are spaced 48, 64 or 96px apart.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 11% | Small tags |
| `8px` | 19% | Cards and images |
| `10px` | 8% |  |
| `16px` | 8% | Large panels |
| `9999px` | 53% | Pills and buttons |

## Depth and shadows

No shadows. Separation comes from the cream steps and hairline borders.


## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| News | `#f5f4ed` | `#3d3d3a` | 1px #e8e6dc | 9999px (pill) | 8px 16px | 28px | 13px / 400 |
| Learn more | `#faf9f5` | `#141413` | 1px #faf9f5 | 8px | 8px 12px | 28px | 13px / 400 |
| News | `#262624` | `#faf9f5` | 1px #3d3d3a | 9999px (pill) | 8px 16px | 28px | 13px / 400 |
| Read announcement | `#e8e6dc` | `#30302e` | 1px #dedcd1 | 10px | 12px 20px | 36px | 16px / 400 |
| Research | `transparent` | `#87867f` | 1px #3d3d3a | 0px | 12px 0px | 52px | 11px / 400 |

- Pill button: `#f5f4ed` fill, `#3d3d3a` text, 1px `#e8e6dc` border, 28px tall, 13px.
- Story card: 8px image corners, bold 16px title, grey 13px meta.
- Dark panel: `#141413` with cream text and a large image.

## Do

- Keep the page cream and the greys warm.
- Use the serif only for big headlines, light weight.
- Keep UI text small and calm.

## Don't

- Use pure white or cool greys.
- Use bold serif headlines.
- Add shadows or bright accent colors.

## On phones

- Big serif headline drops from 48px to about 30px.
- Story cards stack in one column.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Anthropic is a trademark of its owner. This file describes the public look of www.anthropic.com for learning and inspiration and is not affiliated with or endorsed by Anthropic. Use it to build your own product, not to copy theirs.
