---
version: alpha
name: Stripe design system
description: Light, thin type on bright white, one violet button color and a big flowing color ribbon. The look of a calm, trusted payments company.
source: https://stripe.com
measured: 2026-12-20
colors:
  primary: "#533afd"
  primary-border: "#b9b9f9"
  ink: "#061b31"
  body: "#50617a"
  muted: "#64748d"
  canvas: "#ffffff"
  canvas-soft: "#f8fafd"
  hairline: "#e5edf5"
  navy: "#0d1738"
typography:
  display:
    fontFamily: 'sohne-var, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 56px
    fontWeight: 300
    lineHeight: 1.03
    letterSpacing: -1.4px
  h1:
    fontFamily: 'sohne-var, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 48px
    fontWeight: 300
    lineHeight: 1.15
    letterSpacing: -0.96px
  h2:
    fontFamily: 'sohne-var, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 32px
    fontWeight: 300
    lineHeight: 1.1
    letterSpacing: -0.64px
  h3:
    fontFamily: 'sohne-var, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 26px
    fontWeight: 300
    lineHeight: 1.12
    letterSpacing: -0.26px
  body:
    fontFamily: 'sohne-var, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 300
    lineHeight: 1.4
    letterSpacing: 0
  button:
    fontFamily: 'sohne-var, "SF Pro Display", -apple-system, sans-serif'
    fontSize: 16px
    fontWeight: 400
    lineHeight: 1
    letterSpacing: 0
rounded:
  sm: 4px
  md: 6px
  lg: 16px
---

# Stripe design system (DESIGN.md)

Light, thin type on bright white, one violet button color and a big flowing color ribbon. The look of a calm, trusted payments company.

Measured from [stripe.com](https://stripe.com) on 2026-12-20. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.

| Desktop | Phone |
|---|---|
| ![Stripe homepage on desktop](./desktop.jpg) | ![Stripe homepage on a phone](./phone.jpg) |

## How to use this file

Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):

> Build my landing page using the design system in DESIGN.md. Match the colors, the thin weight-300 type, the 4px button corners and the spacing exactly.

For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.

## Overview

Stripe looks expensive by doing very little. Almost everything is white or a very pale blue-grey, and the type is set in a thin weight (300) even at headline size. The only strong color on the page is a violet used for the main buttons and a large flowing ribbon of orange, pink and violet that sweeps across the top right of the hero. Headlines often run straight into their subtitle in a second, softer blue-grey tone, so a heading reads as one long sentence.

**What makes it look like this:**

- Thin type (weight 300) for headlines and body alike, with slightly tight letter spacing on big sizes.
- Two-tone headlines: the first sentence in dark ink, the rest in blue-grey.
- One violet (`#533afd`) for main buttons and links. Nothing else is that color.
- Buttons are small rectangles with 4px corners, not pills.
- A large abstract color ribbon (orange, pink, violet) as the hero art, on white.
- Pale blue-grey bands and 1px hairlines separate sections instead of shadows.

## Colors

### Brand

| Token | Hex | Used for |
|---|---|---|
| `primary` | `#533afd` | Main buttons, links, the one accent color |
| `primary-border` | `#b9b9f9` | Border of the outline button |

### Text

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#061b31` | Headlines, the first part of a two-tone headline |
| `body` | `#50617a` | Body text and the second, softer part of headlines |
| `muted` | `#64748d` | Captions, small print, secondary text |

### Surfaces

| Token | Hex | Used for |
|---|---|---|
| `canvas` | `#ffffff` | Page background |
| `canvas-soft` | `#f8fafd` | Alternate section background |
| `hairline` | `#e5edf5` | 1px borders, dividers, pale fills |
| `navy` | `#0d1738` | Dark sections (stats, enterprise band) |

The hero ribbon is artwork, not a CSS gradient: an image of warm orange, hot pink and violet folds. Keep it as a picture.

## Typography

**Font:** Söhne (a paid font from Klim Type Foundry), used at weight 300 for almost everything. A free stand-in: Inter at weight 300 with the same negative letter spacing.

Type scale as measured (line height as a ratio of the size):

| Size | Weight | Line height | Letter spacing | Phone size | Example |
|---|---|---|---|---|---|
| 56px | 300 | 1.03 | -1.4px | 34px | The backbone of global commerce |
| 48px | 300 | 1.15 | -0.96px | 34px | Financial infrastructure to grow your revenue. A |
| 48px | 300 | 1.03 | -0.96px | 28px | 500M+ |
| 32px | 300 | 1.1 | -0.64px | 22px | Flexible solutions for every business model. |
| 26px | 300 | 1.12 | -0.26px | 20px | Accept and optimize payments globally—online, in |
| 22px | 300 | 1.1 | -0.22px | 18px | Hertz unifies commerce with Stripe. |
| 18px | 300 | 1.4 | 0 | same | 50% of Fortune 100 companies have used Stripe to |
| 16px | 400 | 1.4 | 0 | 16px | Professional services. |
| 16px | 300 | 1.4 | 0 | 16px | Lovable grows into a vibe-coding juggernaut with |

**Rules:**

- Keep weight 300 for headlines. Bolder weights lose the Stripe feel.
- Tighten letter spacing as size grows: about -0.02em at 48px and up, normal at body size.
- Body text is blue-grey `#50617a`, not black.
- Buttons use weight 400 so they read slightly stronger than the thin text around them.

## Layout

- **Content width:** `1266px` main column, with reading text around `600 to 860px`.
- **Header:** 76px tall, sits on white, not sticky in the hero, logo left, menu in the middle-left, Sign in and a violet Contact sales button right.
- **Side margins:** content column framed by faint vertical hairlines on wide screens.
- Hero: small stat line, a four-line two-tone headline, then two buttons side by side.
- Logo strip of customers right under the hero, between two hairlines.
- Sections stack with generous white space and switch between white and `#f8fafd`.

## Corners

| Radius | How often it appears | Used for |
|---|---|---|
| `4px` | 52% | Buttons, inputs, small cards |
| `5px` | 3% |  |
| `6px` | 35% | Cards and panels |
| `8px` | 2% | Larger cards |
| `16px` | 1% | Big feature tiles |
| `9999px` | 2% | Avatars and dots only |

## Depth and shadows

Shadows are rare and soft, blue-tinted and pushed downward. Use them only on product screenshots and floating cards.

- `box-shadow: rgba(3, 3, 39, 0.25) 0px 14.088px 21.132px -14.088px, rgba(0, 0, 0, 0.1) 0px 8.453px 16.906px -8.453px`
- `box-shadow: rgba(50, 50, 93, 0.25) 0px 30px 45px -30px, rgba(0, 0, 0, 0.1) 0px 18px 36px -18px`
- `box-shadow: rgba(23, 23, 23, 0.08) 0px 15px 35px 0px`

## Components

### Buttons (measured)

| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |
|---|---|---|---|---|---|---|---|
| Sign in | `transparent` | `#533afd` | 1px #ffffff | 4px | 10.5px 20px | 40px | 14px / 400 |
| Contact sales | `#533afd` | `#ffffff` | none | 4px | 11.5px 20px | 40px | 14px / 400 |
| Get started | `#533afd` | `#ffffff` | none | 4px | 15.5px 24px | 48px | 16px / 400 |
| Sign up with Google | `#ffffffa6` | `#533afd` | 1px #b9b9f9 | 4px | 14.5px 24px | 48px | 16px / 400 |
| Register now | `#ffffff` | `#533afd` | none | 4px | 15.5px 24px | 48px | 16px / 400 |
| View Stripe’s GitHub | `transparent` | `#ffffff` | 1px #4834dbb2 | 4px | 14.5px 24px | 48px | 16px / 400 |

- Main button: violet fill, white text, 4px corners, 48px tall in the hero and 40px in the header, with a small `›` after the label.
- Secondary button: white (slightly see-through) with a pale violet 1px border and violet text.
- Cards: white on `#f8fafd`, 1px `#e5edf5` border, 6px corners, no shadow.

## Do

- Use one violet button per screen.
- Let headlines run into their subtitle in the second tone.
- Keep lots of white space and pale bands.
- Use hairlines to separate things.

## Don't

- Make buttons pill shaped.
- Use bold headlines.
- Add more bright colors to the UI; color lives in the artwork.
- Put heavy shadows on cards.

## On phones

- Hero headline drops from 48px to 34px and is cut to its first sentence; section titles to about 22px, card titles to 20px.
- The two hero buttons go full width and stack.
- The color ribbon stays, running behind the headline.

---

Made by [BrowserMoon](https://www.browsermoon.com/design-md). Need one for another site? [Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator), free.

Stripe is a trademark of its owner. This file describes the public look of stripe.com for learning and inspiration and is not affiliated with or endorsed by Stripe. Use it to build your own product, not to copy theirs.
