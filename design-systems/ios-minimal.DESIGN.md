---
name: iOS Minimal App
license: MIT (Open Source Starter by BrowserMoon)
theme: light
colors:
  background: "#F2F2F7"
  surface: "#FFFFFF"
  ink: "#000000"
  ink_muted: "#6C6C70"
  accent: "#007AFF"
  hairline: "#E5E5EA"
typography:
  display: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif"
  body: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, sans-serif"
  mono: "ui-monospace, SFMono-Regular, monospace"
radii:
  card: "16px"
  button: "14px"
---

# iOS Minimal App — DESIGN.md

Native mobile-first consumer app UI system designed for onboarding flows, paywalls, settings sheets, and thumb-friendly navigation. Free MIT starter from [BrowserMoon](https://www.browsermoon.com/design-md).

## 1. Visual Direction
- **Grouped cards:** Soft iOS grouped background (`#F2F2F7`) with clean white cards (`#FFFFFF`) and generous `16px` horizontal gutters.
- **Thumb ergonomics:** Primary CTAs pinned cleanly to the bottom safe area (`min-height: 50px`), every interactive control `>= 44x44px`, and `16px` minimum input font size.

## 2. Color Tokens

| Role | CSS Variable | Hex | Usage |
| --- | --- | --- | --- |
| Background | `--bg` | `#F2F2F7` | Grouped screen canvas |
| Surface | `--surface` | `#FFFFFF` | List groups, cards, sheets |
| Primary Ink | `--ink` | `#000000` | Titles & primary list labels |
| Muted Ink | `--ink-muted` | `#6C6C70` | Secondary captions & timestamps |
| Accent | `--accent` | `#007AFF` | Primary action & active tab |
| Hairline | `--hairline` | `#E5E5EA` | Inset list row separators |

## 3. Do's and Don'ts for AI Coding Agents
- **Do** verify every mobile view at `390x844` with safe-area bottom padding (`env(safe-area-inset-bottom)`).
- **Don't** cram desktop multi-column tables onto phones or place tiny close buttons near notch/Dynamic Island edges.

---
*Part of [BrowserMoon's free open-source DESIGN.md pack](https://github.com/sparow-svg/browsermoon-mcp). Explore 120+ mobile app UI templates at https://www.browsermoon.com/app-templates.*
