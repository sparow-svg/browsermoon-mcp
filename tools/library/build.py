"""Builds DESIGN.md, tokens.css and tailwind.preset.js for each brand.

Measured values come from library-raw/<slug>/measure.json (written by extract.js).
The judgement parts (names, roles, overview, do and don't) come from briefs.py.
Usage: python3 tools/library/build.py stripe linear ...
"""
import json, os, re, sys, collections
sys.path.insert(0, os.path.dirname(__file__))
from briefs import BRIEFS

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
RAW = os.path.join(ROOT, 'library-raw')
OUT = os.path.join(ROOT, 'design-md')
SITE = 'https://www.browsermoon.com'


def px(v):
    try:
        return float(str(v).replace('px', ''))
    except ValueError:
        return None


def clean_px(v):
    """'55.2px' -> '55.2px', '16.0005px' -> '16px', 'normal' stays."""
    n = px(v)
    if n is None:
        return v
    return f'{round(n, 2):g}px'


def ratio(lh, size):
    a, b = px(lh), px(size)
    if a is None or not b:
        return lh
    return f'{a / b:.2f}'.rstrip('0').rstrip('.')


def type_scale(d, brief):
    """Unique text styles from the measured headings, largest first, with the phone size beside it."""
    D, M = d['desktop'], d.get('mobile', {})
    mob = {}
    for h in M.get('heads', []) if isinstance(M, dict) else []:
        mob.setdefault(h['text'][:40], h)
    rows, seen = [], set()
    for h in D['heads']:
        if not h['text'] or px(h['size']) is None or px(h['size']) < 13:
            continue
        if h['text'][:40] in brief.get('skip_text', []):
            continue
        key = (clean_px(h['size']), h['weight'], clean_px(h['lh']))
        if key in seen:
            continue
        seen.add(key)
        m = mob.get(h['text'][:40])
        rows.append({'size': clean_px(h['size']), 'weight': h['weight'], 'lh': ratio(h['lh'], h['size']),
                     'ls': clean_px(h['ls']) if h['ls'] != 'normal' else '0', 'family': h['family'].split(',')[0].strip('"'),
                     'phone': clean_px(m['size']) if m else '', 'example': h['text'][:48]})
    for p in D.get('bodyP', []):
        key = (clean_px(p['size']), p['weight'], clean_px(p['lh']))
        if key in seen or px(p['size']) is None or px(p['size']) > 24:
            continue
        seen.add(key)
        rows.append({'size': clean_px(p['size']), 'weight': p['weight'], 'lh': ratio(p['lh'], p['size']),
                     'ls': clean_px(p['ls']) if p['ls'] != 'normal' else '0', 'family': p['family'].split(',')[0].strip('"'),
                     'phone': '', 'example': p['text'][:48]})
    rows.sort(key=lambda r: -px(r['size']))
    return rows[:12]


def buttons(d):
    out, seen = [], set()
    allb = d['desktop']['btns']
    texts = [x['text'] for x in allb]
    for b in allb:
        if b['border'] and b['border'].endswith('null'):
            b['border'] = None
        if not b['bg'] and not b['border']:
            continue  # plain text link, not a button
        if any(len(o) > 3 and o != b['text'] and o in b['text'] for o in texts) or b['text'].startswith('Search'):
            continue  # wrapper around two buttons, or a search field
        b['text'] = re.sub(r'^(\w+)\1', r'\1', b['text'])
        if b['h'] < 24 or b['h'] > 64 or b['text'].lower().startswith('skip') or b['color'] in ('#0000ee', None):
            continue  # #0000ee is the browser default link color: the real label color sits on an inner element
        radius = '9999px (pill)' if (px(b['radius']) or 0) > 200 or b['radius'] in ('50%',) else clean_px(b['radius'])
        key = (b['bg'], b['color'], radius, b['h'])
        if key in seen or b['pad'].startswith('0px'):
            continue
        seen.add(key)
        pad = ' '.join(clean_px(x) for x in b['pad'].split())
        out.append({'text': re.sub(r'^(.+)\1$', r'\1', b['text'])[:24], 'bg': hx(b['bg']) or 'transparent', 'color': hx(b['color']),
                    'border': (b['border'].split()[0] + ' ' + hx(b['border'].split()[1])) if b['border'] else 'none', 'radius': radius, 'pad': pad, 'h': f"{b['h']}px",
                    'font': f"{clean_px(b['size'])} / {b['weight']}"})
        if len(out) >= 6:
            break
    return out


def radii(d):
    vals = []
    for r, n in d['desktop']['radii']:
        v = px(r)
        if v is None or v > 200:
            vals.append(('9999px', n))
        else:
            vals.append((clean_px(r), n))
    merged = collections.OrderedDict()
    for r, n in vals:
        merged[r] = merged.get(r, 0) + n
    return sorted(merged.items(), key=lambda x: (px(x[0]) or 0))


def hx(c):
    """'#ffffff@0.65' -> '#ffffffa6' so values paste straight into CSS."""
    if not c or '@' not in c:
        return c
    h, a = c.split('@')
    return h + format(round(float(a) * 255), '02x')


def usage_share(d, hexv, kind):
    pool = dict(d['desktop'][kind])
    total = sum(pool.values()) or 1
    return pool.get(hexv, 0) / total


def build(slug):
    b = BRIEFS[slug]
    d = json.load(open(os.path.join(RAW, slug, 'measure.json')))
    D = d['desktop']
    date = d['measuredAt'][:10]
    scale = type_scale(d, b)
    btns = buttons(d)
    rad = radii(d)
    out_dir = os.path.join(OUT, slug)
    os.makedirs(out_dir, exist_ok=True)

    # ---------- front matter (Google DESIGN.md spec) ----------
    fm = ['---', 'version: alpha', f'name: {b["name"]} design system',
          f'description: {b["one_line"]}', f'source: {d["url"]}', f'measured: {date}', 'colors:']
    for c in b['colors']:
        fm.append(f'  {c["token"]}: "{c["hex"]}"')
    fm.append('typography:')
    for t in b['type_tokens']:
        fm.append(f'  {t["token"]}:')
        fm.append(f"    fontFamily: '{b['font_stack']}'")
        for k in ('fontSize', 'fontWeight', 'lineHeight', 'letterSpacing'):
            if t.get(k) is not None:
                fm.append(f'    {k}: {t[k]}')
    fm.append('rounded:')
    for name, v in b['radius_tokens']:
        fm.append(f'  {name}: {v}')
    fm.append('---')

    L = fm + ['', f'# {b["name"]} design system (DESIGN.md)', '',
              f'{b["one_line"]}', '',
              f'Measured from [{d["url"].replace("https://", "")}]({d["url"]}) on {date}. Every color, size, radius and shadow in this file was read from the live site as it renders in Chrome, at 1440px and on an iPhone-size screen. Nothing is estimated.',
              '',
              '| Desktop | Phone |', '|---|---|',
              f'| ![{b["name"]} homepage on desktop](./desktop.jpg) | ![{b["name"]} homepage on a phone](./phone.jpg) |', '',
              '## How to use this file', '',
              'Put this file in the root of your project as `DESIGN.md`, then tell your AI coding tool (Claude Code, Cursor, Codex, Lovable, v0 and others):', '',
              f'> {b["prompt"]}', '',
              'For exact values in code, `tokens.css` (CSS variables) and `tailwind.preset.js` sit next to this file.', '',
              '## Overview', '', b['overview'], '', '**What makes it look like this:**', '']
    L += [f'- {k}' for k in b['traits']]

    # ---------- colors ----------
    L += ['', '## Colors', '']
    groups = collections.OrderedDict()
    for c in b['colors']:
        groups.setdefault(c['group'], []).append(c)
    for g, cs in groups.items():
        L += [f'### {g}', '', '| Token | Hex | Used for |', '|---|---|---|']
        for c in cs:
            L.append(f'| `{c["token"]}` | `{c["hex"]}` | {c["use"]} |')
        L.append('')
    if b.get('color_notes'):
        L += [b['color_notes'], '']

    # ---------- typography ----------
    L += ['## Typography', '', f'**Font:** {b["font_note"]}', '',
          'Type scale as measured (line height as a ratio of the size):', '',
          '| Size | Weight | Line height | Letter spacing | Phone size | Example |', '|---|---|---|---|---|---|']
    for r in scale:
        L.append(f'| {r["size"]} | {r["weight"]} | {r["lh"]} | {r["ls"]} | {r["phone"] or "same"} | {r["example"]} |')
    L += ['', '**Rules:**', ''] + [f'- {x}' for x in b['type_rules']]

    # ---------- layout ----------
    nav = D.get('nav') or {}
    widths = ', '.join(f'`{clean_px(w)}`' for w, _ in D['widths'][:3] if px(w) and px(w) < 3000)
    L += ['', '## Layout', '',
          f'- **Content width:** {b.get("container", widths or "full width")}.',
          (f'- **Header:** {nav.get("h")}px tall, {b["nav_note"]}.' if isinstance(nav.get('h'), (int, float)) and 30 <= nav.get('h') <= 160 else f'- **Header:** {b["nav_note"]}.'),
          f'- **Side margins:** {b["gutters"]}.'] + [f'- {x}' for x in b.get('layout', [])]

    # ---------- shapes & depth ----------
    L += ['', '## Corners', '', '| Radius | How often it appears | Used for |', '|---|---|---|']
    uses = dict(b.get('radius_uses', {}))
    total = sum(n for _, n in rad) or 1
    for r, n in [x for x in rad if x[1] / total >= 0.05 or x[0] in uses][:7]:
        L.append(f'| `{r}` | {round(100 * n / total)}% | {uses.get(r, "")} |')
    L += ['', '## Depth and shadows', '']
    if b.get('shadow_note'):
        L += [b['shadow_note'], '']
    sh = [s for s, _ in D['shadows'] if 'rgba(0, 0, 0, 0) 0px 0px 0px 0px' not in s][:3]
    for s in sh:
        L.append(f'- `box-shadow: {s}`')

    # ---------- components ----------
    L += ['', '## Components', '', '### Buttons (measured)', '',
          '| Label | Fill | Text | Border | Radius | Padding (top, side) | Height | Font |', '|---|---|---|---|---|---|---|---|']
    for x in btns:
        L.append(f'| {x["text"]} | `{x["bg"]}` | `{x["color"]}` | {x["border"]} | {x["radius"]} | {x["pad"]} | {x["h"]} | {x["font"]} |')
    L += ['', *[f'- {x}' for x in b['components']]]

    # ---------- do / don't ----------
    L += ['', '## Do', ''] + [f'- {x}' for x in b['do']] + ['', "## Don't", ''] + [f'- {x}' for x in b['dont']]

    # ---------- phones ----------
    L += ['', '## On phones', ''] + [f'- {x}' for x in b['phone']]

    L += ['', '---', '',
          f'Made by [BrowserMoon]({SITE}/design-md). Need one for another site? [Make a DESIGN.md from any URL]({SITE}/design-md-generator), free.', '',
          f'{b["name"]} is a trademark of its owner. This file describes the public look of {d["url"].replace("https://", "")} for learning and inspiration and is not affiliated with or endorsed by {b["name"]}. Use it to build your own product, not to copy theirs.', '']
    open(os.path.join(out_dir, 'DESIGN.md'), 'w').write('\n'.join(L))

    # ---------- tokens.css ----------
    css = [f'/* {b["name"]} design tokens, measured {date} from {d["url"]} by BrowserMoon */', ':root {']
    css += [f'  --color-{c["token"]}: {c["hex"]};' for c in b['colors']]
    css.append(f'  --font-sans: {b["font_stack"]};')
    for t in b['type_tokens']:
        css.append(f'  --text-{t["token"]}: {t["fontSize"]};')
    for name, v in b['radius_tokens']:
        css.append(f'  --radius-{name}: {v};')
    css.append('}')
    open(os.path.join(out_dir, 'tokens.css'), 'w').write('\n'.join(css) + '\n')

    # ---------- tailwind preset ----------
    tw = ['/** @type {import("tailwindcss").Config} */',
          f'// {b["name"]} design tokens, measured {date} from {d["url"]} by BrowserMoon', 'module.exports = {', '  theme: {', '    extend: {', '      colors: {']
    tw += [f'        "{c["token"]}": "{c["hex"]}",' for c in b['colors']]
    tw += ['      },', f'      fontFamily: {{ sans: {json.dumps([f.strip().strip(chr(34)) for f in b["font_stack"].split(",")])} }},', '      fontSize: {']
    for t in b['type_tokens']:
        tw.append(f'        "{t["token"]}": ["{t["fontSize"]}", {{ lineHeight: "{t["lineHeight"]}", letterSpacing: "{t.get("letterSpacing", "0")}", fontWeight: "{t["fontWeight"]}" }}],')
    tw += ['      },', '      borderRadius: {']
    tw += [f'        "{name}": "{v}",' for name, v in b['radius_tokens']]
    tw += ['      },', '    },', '  },', '};']
    open(os.path.join(out_dir, 'tailwind.preset.js'), 'w').write('\n'.join(tw) + '\n')
    return os.path.join(out_dir, 'DESIGN.md')


if __name__ == '__main__':
    for s in sys.argv[1:]:
        print(build(s))
