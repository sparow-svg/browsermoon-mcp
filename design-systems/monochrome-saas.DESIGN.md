---
name: Monochrome Swiss SaaS
license: MIT (Open Source Starter by BrowserMoon)
theme: light
colors:
  background: "#FFFFFF"
  surface: "#FAFAFA"
  ink: "#000000"
  ink_muted: "#525252"
  accent: "#000000"
  hairline: "#EAEAEA"
typography:
  display: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
  body: "Inter, -apple-system, BlinkMacSystemFont, sans-serif"
  mono: "'Geist Mono', 'JetBrains Mono', ui-monospace, monospace"
radii:
  card: "10px"
  button: "8px"
---

# Monochrome Swiss SaaS — DESIGN.md

Architectural black-and-white design system for developer platforms, API products, and minimal SaaS studios. Free MIT starter from [BrowserMoon](https://www.browsermoon.com/design-md).

## 1. Visual Direction
- **Strict restraint:** Pure monochrome hierarchy (`#000000` / `#525252` / `#EAEAEA` / `#FFFFFF`) where scale, alignment, and crisp 1px grid lines do all the work.
- **Zero visual noise:** Reserve color exclusively for semantic status pills (green live, red error) and live product previews.

## 2. Color Tokens

| Role | CSS Variable | Hex | Usage |
| --- | --- | --- | --- |
| Background | `--bg` | `#FFFFFF` | Main canvas |
| Surface | `--surface` | `#FAFAFA` | Subtle elevated panels |
| Primary Ink | `--ink` | `#000000` | Headings, primary button fill |
| Muted Ink | `--ink-muted` | `#525252` | Body & secondary metadata |
| Accent | `--accent` | `#000000` | Primary button (white label) |
| Hairline | `--hairline` | `#EAEAEA` | Structural 1px grid lines |

## 3. Do's and Don'ts for AI Coding Agents
- **Do** align cards cleanly to a shared 12-column max `1200px` grid with uniform padding.
- **Don't** add random pastel icon backgrounds or multi-stop gradients.

---
*Part of [BrowserMoon's free open-source DESIGN.md pack](https://github.com/sparow-svg/browsermoon-mcp). Explore 400+ handcrafted DESIGN.md files at https://www.browsermoon.com/design-md.*
