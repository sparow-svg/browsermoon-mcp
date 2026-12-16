---
name: browsermoon-design
description: Design Apple- and Stripe-style SaaS websites, dashboards, and mobile apps without generic AI slop. Connects to BrowserMoon's MCP server and audits pages against MonAI's 31 UX conversion rules.
---

# BrowserMoon Design & UX Audit Skill

Use this skill whenever building, redesigning, or reviewing a landing page, SaaS website, pricing page, dashboard, or mobile app UI.

## 1. Connect the live BrowserMoon MCP server

Endpoint (Streamable HTTP JSON-RPC 2.0): `https://www.browsermoon.com/api/mcp`

- Claude Code: `claude mcp add --transport http browsermoon https://www.browsermoon.com/api/mcp`
- Free tools (no key): `search_templates`, `get_template_overview`, `list_categories`, `get_academy_lesson`, `get_ux_audit_checklist`, `get_ux_benchmarks`, `extract_design_md`
- Licensed tools (Bearer token, $349 one-time at https://www.browsermoon.com/pricing): `get_template_code`, `get_agent_instructions`

## 2. Core UI design rules (stop generic AI slop)

- **One goal per screen:** One primary CTA in brand accent color; secondary controls stay neutral.
- **Editorial two-tone headlines:** Crisp primary headline with a muted second half; tight negative tracking on display sizes; never stack 3 generic icon cards over purple gradients.
- **Readable contrast:** Keep all body text at or above 4.5:1 contrast; keep body copy at 16px and mobile inputs at 16px so iOS Safari never zooms.
- **No dark color washes over clean imagery or product shots:** Let crisp product visuals breathe without muddy overlays.
- **Respect reduced motion:** Gate scroll-driven and parallax motion behind `prefers-reduced-motion: reduce`, and never use `background-attachment: fixed` on iOS.
- **Zero horizontal scroll on 390px phones:** Verify `document.documentElement.scrollWidth === window.innerWidth`.

## 3. MonAI 31-rule UX audit checklist

Check every page before shipping (or run the live automated audit free at https://www.browsermoon.com/ux-audit):

1. **[CRITICAL · Headline] Does the first screen ask visitors to do one main thing?** — Every extra choice above the fold splits attention. Pages with one clear goal turn more visitors into signups.
2. **[CRITICAL · Headline] Does the headline say what visitors get?** — Visitors decide in seconds whether to stay. A clever or vague headline makes them guess, and most leave instead.
3. **[HIGH · Headline] Is it clear who the product is for?** — People look for proof that a product is made for someone like them. Naming the audience makes the right visitors stay.
4. **[HIGH · Main button] Does the main button say what happens next?** — A button that says what happens next feels safer to click than a generic one.
5. **[HIGH · Trust] Can visitors see the real product?** — Seeing the real product answers 'what is it?' faster than any sentence, and builds trust before signup.
6. **[MEDIUM · Readability] Do section headings lead with benefits?** — People buy outcomes. Feature names make visitors do the work of figuring out why they matter.
7. **[MEDIUM · Trust] Are common doubts like price and setup answered?** — Unanswered questions turn into exits. Answering the top doubts on the page removes the reason to leave.
8. **[MEDIUM · Visual design] Is the first screen free of clutter?** — A crowded screen makes it hard to find the one thing that matters, so people skim and leave.
9. **[MEDIUM · Visual design] Is the most important thing the most visible?** — Eyes go to the biggest, boldest thing first. If that is not your message or your main action, visitors miss both.
10. **[LOW · Navigation] Are navigation labels plain words?** — People scan navigation to find one thing. Plain labels get them there; vague ones make them give up.
11. **[CRITICAL · Main button] Is the main button visible without scrolling?** — Many visitors never scroll. If the main action is below the first screen, they never see it.
12. **[HIGH · Main button] Is there only one filled button on the first screen?** — When several buttons look equally important, people hesitate and often click none.
13. **[HIGH · Headline] Does the page have one clear main headline?** — Without one clear headline, visitors and search engines cannot tell what the page is about.
14. **[LOW · Search] Is there only one H1 heading?** — Several H1 headings blur what the page is about for search engines and screen readers.
15. **[MEDIUM · Headline] Is the headline 10 words or fewer?** — Long headlines get skimmed, not read. The point gets lost in the middle.
16. **[HIGH · Trust] Is there proof others use it, like logos or reviews?** — People trust what other people already use. Logos, reviews and real numbers lower the risk of signing up.
17. **[MEDIUM · Navigation] Does the top navigation have 7 links or fewer?** — Each extra top link adds a choice. Past about 7, people stop scanning and miss what they came for.
18. **[HIGH · Forms] Does the form ask only for what you need?** — Every extra field is a reason to quit. Short forms get more completed signups.
19. **[HIGH · Mobile] Does the page fit a phone screen without sideways scroll?** — Sideways scrolling makes a page feel broken on a phone, and text gets cut off at the edge.
20. **[MEDIUM · Mobile] Is body text at least 16px on phones?** — Text under 16 px makes people zoom or squint, and many give up reading.
21. **[MEDIUM · Mobile] Are buttons big enough to tap on a phone?** — Small targets cause mis-taps and frustration on touch screens.
22. **[CRITICAL · Mobile] Does the page have a viewport tag for phones?** — Without a viewport tag, phones show a tiny desktop page that people have to pinch to read.
23. **[HIGH · Accessibility] Is text easy to read against its background?** — Low contrast text is hard to read for many people, in sunlight and on cheap screens.
24. **[MEDIUM · Accessibility] Do images have alt text?** — Screen readers and search engines cannot see images without alt text.
25. **[MEDIUM · Accessibility] Do form fields have labels?** — Without labels, people forget what a field is for once they start typing, and screen readers cannot announce it.
26. **[MEDIUM · Accessibility] Do icon buttons have names screen readers can read?** — Icon-only buttons with no name are announced as just 'button', so people using screen readers cannot use them.
27. **[LOW · Readability] Are lines of text short enough to read comfortably?** — Very long lines make the eye lose its place when jumping to the next line.
28. **[LOW · Readability] Are paragraphs short?** — Visitors scan. Big blocks of text get skipped, along with the point inside them.
29. **[LOW · Visual design] Does the page use two fonts or fewer?** — Mixing many fonts makes a page look less polished and harder to scan.
30. **[MEDIUM · Speed] Does the page load fast?** — Every extra second of loading loses visitors, most of all on phones.
31. **[LOW · Search] Does the page have a title and meta description?** — The title and description are what people see in Google before they click.

## 4. Reference links

- Templates (900+): https://www.browsermoon.com/templates
- DESIGN.md library (400+): https://www.browsermoon.com/design-md
- Free AI UX Audit: https://www.browsermoon.com/ux-audit
- MCP Server docs: https://www.browsermoon.com/mcp
- Academy video lessons: https://www.browsermoon.com/academy
