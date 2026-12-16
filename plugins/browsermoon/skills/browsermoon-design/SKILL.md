---
name: browsermoon-design
description: Design Apple- and Stripe-style SaaS websites, dashboards, mobile apps, and interactive Claude Artifacts without generic AI slop. Connects to BrowserMoon's live MCP server (v1.3.0) with visual MCP App gallery and MonAI's 31 UX rules.
---

# BrowserMoon Design & Claude Artifacts Skill

Use this skill whenever designing, building, redesigning, or reviewing any website, SaaS landing page, pricing table, dashboard, mobile app UI, or interactive Claude Artifact.

## 1. Connect BrowserMoon Live MCP Server

Endpoint (Streamable HTTP JSON-RPC 2.0 + MCP Apps `ui://browsermoon/gallery.html`):
`https://www.browsermoon.com/api/mcp`

- **Claude Code:** `claude mcp add --transport http browsermoon https://www.browsermoon.com/api/mcp`
- **Free tools (no key):** `search_templates` (with live visual MCP App gallery), `get_template_overview`, `list_categories`, `get_academy_lesson` (Lesson 1 free), `get_ux_audit_checklist`, `get_ux_benchmarks`, `extract_design_md`
- **Licensed tools (permanent MCP key from https://www.browsermoon.com/profile):** `get_template_code` (900+ templates + 400+ full DESIGN.md), `get_agent_instructions` (51 AI agents)

## 2. Core Visual Craft Rules (Stop Generic AI Slop)

1. **One goal per screen:** One primary CTA in brand accent color (`--accent`); keep every secondary button neutral.
2. **Editorial two-tone headlines:** Crisp primary lead in high-contrast ink paired with a muted follow-on line; tight negative tracking (`-0.03em`) on display headings.
3. **Real product UI above the fold:** Show an interactive UI preview, code block, or clean visual directly beneath the hero CTA — never 3 generic icon cards over purple gradients.
4. **Strict contrast & mobile safety:** Maintain >= 4.5:1 text contrast, `16px` base copy, `16px` mobile inputs (no iOS auto-zoom), `>= 44px` tap targets, and `0px` horizontal overflow at `390px`.
5. **Zero dark washes over clean imagery:** Let crisp visuals breathe without muddy gradient scrims.
6. **Accessible motion:** Gate scroll/parallax choreography behind `prefers-reduced-motion: reduce`, and never use `background-attachment: fixed` on iOS.

## 3. Claude Artifacts Workflow

When building a single-file interactive Claude Artifact:
- Call `search_templates` and `get_template_overview` to ground your layout, spacing, and color tokens before writing code.
- Use self-contained system fonts, crisp 1px hairlines, realistic data, and interactive states with zero broken external image links.
- Run a quick pass against `get_ux_audit_checklist` before delivering the Artifact.
