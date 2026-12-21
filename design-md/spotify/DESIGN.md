---
version: alpha
name: Spotify design system
description: A near-black app page, bold white titles, grey text, round artist photos and one bright green action color.
source: https://www.spotify.com
measured: 2026-12-20
colors:
  bg: "#121212"
  sidebar: "#000000"
  raised: "#1f1f1f"
  control: "#333333"
  text: "#ffffff"
  muted: "#b3b3b3"
  green: "#1ed760"
typography:
  section:
    fontFamily: 'Figtree, "Circular", -apple-system, sans-serif'
    fontSize: 24px
    fontWeight: 700
    lineHeight: 1.2
    letterSpacing: 0
  title:
    fontFamily: 'Figtree, "Circular", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
    letterSpacing: 0
  body:
    fontFamily: 'Figtree, "Circular", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: 0
  small:
    fontFamily: 'Figtree, "Circular", -apple-system, sans-serif'
    fontSize: 14px
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0
rounded:
  sm: 4px
  card: 6px
  panel: 8px
  pill: 9999px
  round: 50%
---

# Spotify design system (DESIGN.md)

A near-black app page, bold white titles, grey text, round artist photos and one bright green action color.

Measured from [www.spotify.com](https://www.spotify.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Spotify homepage on desktop](./desktop.jpg) | ![Spotify homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my app screens using the design system in DESIGN.md. Match the #121212 background, the bold white titles, the round pill buttons and the green #1ed760 exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Spotify looks like its web player: a near-black `#121212` main area beside a black `#000000` sidebar. Section titles are bold white (700, 24px); everything else is 14 to 16px with grey `#b3b3b3` secondary text. Album art has 6px corners, artists are round, and buttons are full pills. One bright green `#1ed760` marks play and sign up.

**What makes it look like this:**

- Near-black `#121212` content beside a black sidebar.
- Bold white section titles, 24px weight 700.
- Grey `#b3b3b3` secondary text.
- Green `#1ed760` for play and sign up only.
- Pill buttons everywhere.
- Square album art (6px corners), round artist photos.

## Colors

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `bg` | `#121212` | Main content area |
| `sidebar` | `#000000` | Sidebar and top bar |
| `raised` | `#1f1f1f` | Cards on hover |
| `control` | `#333333` | Search field and chips |

### Text

| Token | Hex | Used for |
|---|---|---|
| `text` | `#ffffff` | Titles |
| `muted` | `#b3b3b3` | Secondary text |

### Action

| Token | Hex | Used for |
|---|---|---|
| `green` | `#1ed760` | Play and sign up |

## Typography

**Font:** Spotify uses its own Spotify Mix. Figtree (free) is a close geometric match.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 24px | 700 | normal | 0 | 20px | Trending songs |
| 16px | 700 | normal | 0 | same | Your Library |
| 16px | 400 | normal | 0 | same | Sign up to get unlimited songs and podcasts with |

**Rules:**

- Section titles bold 24px white.
- Card titles bold 16px, subtitles 14px grey.
- No light weights.

## Layout

- **Content width:** full-width app layout: sidebar about 420px, content fills the rest.
- **Header:** black top bar with home, a round search field and pill buttons.
- **Side margins:** 8px between panels, 16px inside them.
- Left sidebar: Your Library.
- Main area: rows of cards (Trending songs, Popular artists, Albums) with Show all links.
- Green sign up banner at the bottom.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 3% | Small art |
| `6px` | 40% | Album art |
| `8px` | 3% | Panels |
| `9999px` | 51% | Buttons and search |

## Depth and shadows

Menus and popovers use `0 8px 24px rgba(0,0,0,.5)`.

- `box-shadow: rgba(0, 0, 0, 0.5) 0px 8px 24px 0px`
- `box-shadow: rgb(18, 18, 18) 0px 1px 0px 0px, rgb(124, 124, 124) 0px 0px 0px 1px inset`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| English | `transparent` | `#ffffff` | 1px #7c7c7c | 9999px (pill) | 4px 16px | 32px | 14px / 700 |

- Main button: green `#1ed760` pill, black text, bold.
- Second button: transparent pill with a `#7c7c7c` border, white text.
- Card: art on top, 16px bold title, 14px grey subtitle.

## Do

- Keep two dark levels: black frame, `#121212` content.
- Use green only for play and sign up.
- Make every button a pill.

## Don't

- Use pure white backgrounds.
- Use green for decoration.
- Use square avatars.

## On phones

- Section titles drop from 24px to 20px.
- The sidebar becomes a bottom tab bar.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Spotify is a trademark of its owner. This file describes the public look of www.spotify.com for learning and inspiration and is not affiliated with or endorsed by Spotify. Use it to build your own product, not to copy theirs.
