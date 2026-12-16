# BrowserMoon MCP Server, Free `DESIGN.md` Pack & Agent Skill

Connect **Claude Code, Cursor, ChatGPT Codex, Google Antigravity, Windsurf, Cline, or Claude Desktop** directly to [BrowserMoon](https://www.browsermoon.com/mcp) — 900+ Apple- and Stripe-style website templates, mobile app UI screens, live URL-to-`DESIGN.md` extraction, a 31-rule UX audit checklist, and 2026 AI & SaaS UX benchmarks.

[![Add to Cursor](https://img.shields.io/badge/Add%20to%20Cursor-1--Click%20MCP-2B33F0?style=for-the-badge)](cursor://anysphere.cursor-deeplink/mcp/install?name=browsermoon&config=eyJ1cmwiOiJodHRwczovL3d3dy5icm93c2VybW9vbi5jb20vYXBpL21jcCJ9)
[![BrowserMoon MCP connector](https://glama.ai/mcp/connectors/com.browsermoon/browser-moon/badges/score.svg)](https://glama.ai/mcp/connectors/com.browsermoon/browser-moon)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

- **Remote MCP Endpoint (Streamable HTTP JSON-RPC 2.0):** `https://www.browsermoon.com/api/mcp`
- **MCP Discovery Manifest:** `https://www.browsermoon.com/.well-known/mcp.json`
- **Free Live URL → `DESIGN.md` Generator:** https://www.browsermoon.com/design-md-generator
- **Free Live Website Redesign Preview:** https://www.browsermoon.com/restyle
- **2026 AI & SaaS UX Benchmarks:** https://www.browsermoon.com/ux-audit/benchmarks

---

## 1-Command Setup (Choose Your Surface)

### Claude Code — Native Plugin Marketplace (MCP + 3 Skills)
```text
/plugin marketplace add sparow-svg/browsermoon-mcp
/plugin install browsermoon@browsermoon
```

### Vercel `skills.sh` — Install All 3 Skills (Claude Code, Cursor, Codex, Copilot, Antigravity)
```bash
npx skills add sparow-svg/browsermoon-mcp
```

### Claude Code CLI (Remote MCP Only)
```bash
claude mcp add --transport http browsermoon https://www.browsermoon.com/api/mcp
```

### Cursor / Windsurf / Google Antigravity / Cline (`mcp.json`)
```json
{
  "mcpServers": {
    "browsermoon": {
      "url": "https://www.browsermoon.com/api/mcp"
    }
  }
}
```

### Interactive Visual Gallery (MCP Apps `ui://`)
When connected inside **Claude.ai, ChatGPT, VS Code, Cursor, or Google Antigravity**, `search_templates` automatically renders an interactive **MCP App visual gallery** (`ui://browsermoon/gallery.html`, SEP-1865) with real thumbnails, live search/filter tabs, `DESIGN.md` token previews, and direct preview links — while gracefully falling back to structured JSON in terminal CLIs.

---

## Free Open-Source `DESIGN.md` Starter Pack (MIT)

Drop any of these 6 handcrafted starter files at your repo root as `DESIGN.md` and reference it in `CLAUDE.md`, `.cursor/rules`, `AGENTS.md`, or Google Stitch so every generated screen shares one clean design system:

| Design System | Theme | Best For | File |
| --- | --- | --- | --- |
| **Apple Studio Light** | Light (`#FFFFFF` / `#2B33F0`) | Consumer AI, SaaS launches, marketing heroes | [`apple-studio.DESIGN.md`](./design-systems/apple-studio.DESIGN.md) |
| **Obsidian Dev Dark** | Dark (`#08090A` / `#5E6AD2`) | Developer tools, CLIs, observability, AI IDEs | [`obsidian-dev.DESIGN.md`](./design-systems/obsidian-dev.DESIGN.md) |
| **Clean Fintech Light** | Light (`#FFFFFF` / `#635BFF`) | Payments, billing, pricing pages, B2B SaaS | [`clean-fintech.DESIGN.md`](./design-systems/clean-fintech.DESIGN.md) |
| **Warm Editorial AI** | Light (`#FAF9F5` / `#D97757`) | AI labs, writing tools, docs, research products | [`warm-editorial.DESIGN.md`](./design-systems/warm-editorial.DESIGN.md) |
| **Monochrome Swiss SaaS** | Light (`#FFFFFF` / `#000000`) | API platforms, infrastructure, minimal studios | [`monochrome-saas.DESIGN.md`](./design-systems/monochrome-saas.DESIGN.md) |
| **iOS Minimal App** | Light (`#F2F2F7` / `#007AFF`) | iOS/Android onboarding, paywalls, mobile UI | [`ios-minimal.DESIGN.md`](./design-systems/ios-minimal.DESIGN.md) |

> Need 400+ handcrafted `DESIGN.md` files paired with full production HTML/CSS templates? Explore https://www.browsermoon.com/design-md or extract any public site live at https://www.browsermoon.com/design-md-generator.

---

## Tools Exposed by `https://www.browsermoon.com/api/mcp` (v1.3.0)

All 9 tools are **read-only** (`readOnlyHint: true`). **Seven free tools** work immediately with **no login and no API key**.

| Tool | Auth | Description |
| --- | --- | --- |
| `search_templates` | Free | Search 900+ website, mobile app, and AI agent templates by keyword, use case, or style |
| `get_template_overview` | Free | Inspect tags, live preview URL, and opening `DESIGN.md` token preview for any template |
| `list_categories` | Free | List template categories, AI coding tool hubs, and live library counts |
| `get_academy_lesson` | Free | Read BrowserMoon Academy scroll/animation walkthroughs and copyable AI prompts |
| `get_ux_audit_checklist` | Free | Retrieve MonAI's 31-rule UX audit checklist with concrete fixes |
| `get_ux_benchmarks` | Free | Query 2026 AI & SaaS UX Benchmarks across 16 iconic sites (Linear, Stripe, Resend, Vercel, Anthropic, etc.) |
| `extract_design_md` | Free | Inspect any public website URL and extract its live colors, typography, and radii into a valid `DESIGN.md` file |
| `get_template_code` | Optional API key | Retrieve full production HTML/CSS and `DESIGN.md` for licensed Pro/Max accounts |
| `get_agent_instructions` | Optional API key | Retrieve full AI agent system prompts and setup files for licensed Pro/Max accounts |

---

## Example Prompts to Try

- *"Use BrowserMoon `extract_design_md` on `https://linear.app` and save the output as `DESIGN.md` in this repo."*
- *"Search BrowserMoon for a dark SaaS landing page template with a pricing section and show its opening `DESIGN.md` tokens."*
- *"Fetch BrowserMoon's 31-rule UX audit checklist for Headlines, Main buttons, and Mobile layout, then audit our hero section."*
- *"Query BrowserMoon's 2026 AI & SaaS UX benchmarks for Developer Tools and compare our landing page against Linear and Resend."*

---

## Free Web Tools & Partner Program

- **Live Website Redesign Preview:** https://www.browsermoon.com/restyle
- **Free Website URL → `DESIGN.md` Generator:** https://www.browsermoon.com/design-md-generator
- **Free Website UX Audit:** https://www.browsermoon.com/ux-audit
- **2026 AI & SaaS UX Benchmarks:** https://www.browsermoon.com/ux-audit/benchmarks
- **30% Affiliate & Partner Program (`$104.70`–`$299.70`/sale):** https://www.browsermoon.com/affiliates

## License

This repository (connector config, `server.json`, free `SKILL.md`, and the 6 starter files in `design-systems/`) is MIT-licensed. Commercial BrowserMoon templates and full source libraries are licensed separately via [browsermoon.com/pricing](https://www.browsermoon.com/pricing).
