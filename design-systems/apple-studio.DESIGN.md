---
name: Apple Studio Light
license: MIT (Open Source Starter by BrowserMoon)
theme: light
colors:
  background: "#FFFFFF"
  surface: "#F5F5F7"
  ink: "#1D1D1F"
  ink_muted: "#6E6E73"
  accent: "#2B33F0"
  hairline: "#E5E5EA"
typography:
  display: "-apple-system, BlinkMacSystemFont, 'SF Pro Display', Inter, sans-serif"
  body: "-apple-system, BlinkMacSystemFont, 'SF Pro Text', Inter, sans-serif"
  mono: "ui-monospace, SFMono-Regular, 'JetBrains Mono', monospace"
radii:
  card: "16px"
  button: "9999px"
---

# Apple Studio Light — DESIGN.md

A free, MIT-licensed starter design system from [BrowserMoon](https://www.browsermoon.com/design-md) built to stop generic AI purple-gradient slop in Claude Code, Cursor, Codex, and Antigravity.

## 1. Visual Direction
- **Canvas:** Pure studio white (`#FFFFFF`) paired with recessed neutral surfaces (`#F5F5F7`) and zero drop-shadow clutter.
- **Two-tone display headlines:** Lead phrase in crisp `#1D1D1F`, muted follow-on phrase in `#6E6E73`, tight `-0.03em` tracking, `1.06` line height.
- **One accent rule:** Reserve `#2B33F0` strictly for the single primary CTA per screen. Secondary buttons stay neutral (`#F5F5F7`).

## 2. Color Tokens

| Role | CSS Variable | Hex | Usage |
| --- | --- | --- | --- |
| Background | `--bg` | `#FFFFFF` | Main canvas |
| Surface | `--surface` | `#F5F5F7` | Cards, panels, chip pills |
| Primary Ink | `--ink` | `#1D1D1F` | Headings & primary copy |
| Muted Ink | `--ink-muted` | `#6E6E73` | Subtitles, metadata, captions |
| Accent | `--accent` | `#2B33F0` | Primary CTA button only |
| Hairline | `--hairline` | `#E5E5EA` | Subtle 1px dividers |

## 3. Do's and Don'ts for AI Coding Agents
- **Do** show real product UI, interactive demos, or crisp visuals directly beneath the hero CTA.
- **Do** enforce `16px` body copy, `16px` mobile inputs (no iOS zoom), `>= 44px` tap targets, and `0px` horizontal overflow at `390px`.
- **Don't** add dark color washes over clean imagery, neon glow shadows, or 3-column generic icon cards.

---
*Part of [BrowserMoon's free open-source DESIGN.md pack](https://github.com/sparow-svg/browsermoon-mcp). Explore 400+ handcrafted DESIGN.md files paired with 900+ production templates at https://www.browsermoon.com/design-md or extract any site live via MCP (`extract_design_md`).*
