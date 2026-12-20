"""Writes design-md/README.md: a picture grid of every brand in the collection."""
import os, sys
sys.path.insert(0, os.path.dirname(__file__))
from briefs import BRIEFS

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), '..', '..'))
OUT = os.path.join(ROOT, 'design-md')
slugs = [s for s in BRIEFS if os.path.exists(os.path.join(OUT, s, 'DESIGN.md'))]

L = ['# DESIGN.md files for famous websites, measured from the live sites', '',
     'Free `DESIGN.md` files you can drop into your project so Claude Code, Cursor, Codex, Lovable, v0 or any AI coding tool builds pages that look like these sites.', '',
     'Every color, font size, corner radius and shadow is **measured from the live website** in a real browser on desktop and phone, with the date it was measured. Nothing is guessed. Each folder also has `tokens.css` and a Tailwind preset.', '',
     '## How to use one', '',
     '1. Open a folder below and copy its `DESIGN.md` into the root of your project.',
     '2. Tell your AI tool: *"Build my landing page using the design system in DESIGN.md."*', '',
     '## The collection', '', '<table>']
for i in range(0, len(slugs), 3):
    L.append('<tr>')
    for s in slugs[i:i + 3]:
        b = BRIEFS[s]
        L.append(f'<td width="33%" valign="top"><a href="./{s}/DESIGN.md"><img src="./{s}/desktop.jpg" alt="{b["name"]} DESIGN.md"></a><br><b><a href="./{s}/DESIGN.md">{b["name"]}</a></b><br><sub>{b["one_line"].split(". ")[0]}.</sub></td>')
    L.append('</tr>')
L += ['</table>', '',
      '## Want one for a site that is not here?', '',
      '[Make a DESIGN.md from any URL](https://www.browsermoon.com/design-md-generator) with the free BrowserMoon generator, or ask your AI tool through the [BrowserMoon MCP server](https://www.browsermoon.com/mcp).', '',
      'All brand names are trademarks of their owners. These files describe public websites for learning and inspiration and are not affiliated with or endorsed by those companies.', '']
open(os.path.join(OUT, 'README.md'), 'w').write('\n'.join(L))
print(len(slugs), 'brands')
