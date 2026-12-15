# BrowserMoon MCP Server & Agent Design Skill

Official remote Model Context Protocol (MCP) server configuration and free Agent `SKILL.md` for [BrowserMoon](https://www.browsermoon.com/mcp) — connecting Claude Code, Cursor, ChatGPT Codex, Google Antigravity, Windsurf, Cline, and any MCP client to 900+ Apple- and Stripe-style website templates, mobile app UI screens, `DESIGN.md` design token systems, a 31-rule UX audit checklist, and 2026 AI & SaaS UX benchmarks.

- **Remote MCP Endpoint (Streamable HTTP JSON-RPC 2.0):** `https://www.browsermoon.com/api/mcp`
- **MCP Discovery Manifest:** `https://www.browsermoon.com/.well-known/mcp.json`
- **Documentation & Setup:** https://www.browsermoon.com/mcp
- **Live Startup Redesign Preview:** https://www.browsermoon.com/restyle
- **2026 AI & SaaS UX Benchmarks:** https://www.browsermoon.com/ux-audit/benchmarks

---

## Quick Start

### Claude Code (1 command)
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

### Free Agent Design Skill (`SKILL.md`)
Drop [`SKILL.md`](./SKILL.md) into `.claude/skills/browsermoon/SKILL.md` (or `.cursor/rules/`) to give your coding agent Apple-grade layout discipline and a 31-rule UX checklist:

```bash
mkdir -p .claude/skills/browsermoon && curl -fsSL https://www.browsermoon.com/skill.md -o .claude/skills/browsermoon/SKILL.md
```

---

## Tools Exposed by `https://www.browsermoon.com/api/mcp`

All tools are **read-only** (`readOnlyHint: true`). Free discovery, Academy, UX checklist, and benchmark tools work immediately with **no login and no API key**.

| Tool | Auth | Description |
| --- | --- | --- |
| `search_templates` | Free | Search 900+ website, mobile app, and AI agent templates by keyword, use case, or style |
| `get_template_overview` | Free | Inspect tags, live preview URL, and opening `DESIGN.md` token preview for any template |
| `list_categories` | Free | List template categories, AI coding tool hubs, and live library counts |
| `get_academy_lesson` | Free | Read BrowserMoon Academy scroll/animation walkthroughs and copyable AI prompts |
| `get_ux_audit_checklist` | Free | Retrieve MonAI's 31-rule UX audit checklist with concrete fixes |
| `get_ux_benchmarks` | Free | Query 2026 AI & SaaS UX Benchmarks across 16 iconic sites (Linear, Stripe, Resend, Vercel, Anthropic, etc.) |
| `get_template_code` | Optional API key | Retrieve full production HTML/CSS and `DESIGN.md` for licensed Pro/Max accounts |
| `get_agent_instructions` | Optional API key | Retrieve full AI agent system prompts and setup files for licensed Pro/Max accounts |

---

## Example Prompts to Try

- *"Search BrowserMoon for a dark SaaS landing page template with a pricing section and show its opening DESIGN.md tokens."*
- *"Fetch BrowserMoon's 31-rule UX audit checklist for Headlines, Main buttons, and Mobile layout, then audit our hero section."*
- *"Query BrowserMoon's 2026 AI & SaaS UX benchmarks for Developer Tools and compare our landing page against Linear and Resend."*

---

## Free Web Tools

- **Live Website Redesign Preview:** https://www.browsermoon.com/restyle
- **Free Website UX Audit:** https://www.browsermoon.com/ux-audit
- **2026 AI & SaaS UX Benchmarks:** https://www.browsermoon.com/ux-audit/benchmarks
- **400+ DESIGN.md Library:** https://www.browsermoon.com/design-md
- **30% Affiliate & Partner Program:** https://www.browsermoon.com/affiliates

## License

This repository (connector configuration, documentation, `server.json`, and free `SKILL.md`) is MIT-licensed. Commercial BrowserMoon templates and full source libraries are licensed separately via [browsermoon.com/pricing](https://www.browsermoon.com/pricing).
