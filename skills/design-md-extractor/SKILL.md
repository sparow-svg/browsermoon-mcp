---
name: design-md-extractor
description: Extract colors, light/dark theme mode, typography stacks, and corner radii from any public website URL into a valid Google Stitch / Claude Code / Cursor DESIGN.md file and enforce design token consistency across every screen.
---

# Website URL to DESIGN.md Extractor & Enforcer Skill

Use this skill whenever a user wants to extract a design system or style guide from a website URL, create a `DESIGN.md` file, or keep colors, fonts, and border radii consistent across multiple AI-generated screens.

## Workflow

1. **Extract tokens live from any URL:** Call BrowserMoon MCP `extract_design_md(url)` (free, no API key required) — or use the free web tool at https://www.browsermoon.com/design-md-generator.
2. **Save at repo root:** Write the returned YAML-frontmatter Markdown to `./DESIGN.md` and reference it from `CLAUDE.md`, `.cursor/rules`, or `AGENTS.md`.
3. **Or start from a curated MIT system:** Pick one of the 6 free starter files in `design-systems/` (`apple-studio`, `obsidian-dev`, `clean-fintech`, `warm-editorial`, `monochrome-saas`, `ios-minimal`), or browse 400+ handcrafted `DESIGN.md` systems paired with real templates at https://www.browsermoon.com/design-md.
4. **Enforce tokens strictly:** Map `--bg`, `--surface`, `--ink`, `--ink-muted`, `--accent`, and card/button radii into CSS variables so no component introduces stray hex codes or unverified contrast ratios.
