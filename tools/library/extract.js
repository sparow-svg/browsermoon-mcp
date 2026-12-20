// Measures a live website's design: tokens from :root, colors by real usage, type scale,
// buttons, radii, shadows, layout. Writes <out>/<slug>/measure.json and screenshots.
const { chromium } = require('playwright');
const fs = require('fs');

const [, , url, slug, outDir = 'library-raw'] = process.argv;

function collect() {
  const px = v => parseFloat(v) || 0;
  const vis = el => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    // skip visually hidden text (screen-reader only headings) as well as invisible boxes
    if (r.width <= 2 || r.height <= 2 || s.clip === 'rect(0px, 0px, 0px, 0px)' || s.clipPath === 'inset(50%)') return false;
    return s.visibility !== 'hidden' && s.display !== 'none' && +s.opacity > 0.05;
  };
  // Any CSS color (oklch, lab, color(), hsl...) -> rgba via a 1px canvas, so modern color formats are read too
  const cv = document.createElement('canvas'); cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const cache = {};
  const toRgba = c => {
    if (!c || /^rgba?\(/.test(c)) return c;
    if (cache[c]) return cache[c];
    cx.clearRect(0, 0, 1, 1); cx.fillStyle = '#000'; cx.fillStyle = c; cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return (cache[c] = `rgba(${d[0]}, ${d[1]}, ${d[2]}, ${(d[3] / 255).toFixed(3)})`);
  };
  const norm = c0 => {
    const c = toRgba(c0);
    const m = c && c.match(/rgba?\(([^)]+)\)/);
    if (!m) return null;
    const p = m[1].split(/[ ,/]+/).filter(Boolean).map(Number);
    const a = p.length > 3 ? p[3] : 1;
    if (a < 0.04) return null;
    const hex = '#' + p.slice(0, 3).map(n => Math.round(n).toString(16).padStart(2, '0')).join('');
    return a < 0.98 ? `${hex}@${a.toFixed(2)}` : hex;
  };
  const add = (map, k, w) => { if (k) map[k] = (map[k] || 0) + w; };
  const top = (map, n) => Object.entries(map).sort((a, b) => b[1] - a[1]).slice(0, n).map(([k, v]) => [k, Math.round(v)]);

  // 1. Tokens the site itself declares on :root / body
  const vars = {};
  for (const sheet of Array.from(document.styleSheets)) {
    let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
    for (const r of Array.from(rules || [])) {
      if (r.selectorText && /(^|,)\s*(:root|html|body)\s*($|,)/.test(r.selectorText)) {
        for (const p of Array.from(r.style)) if (p.startsWith('--')) vars[p] = r.style.getPropertyValue(p).trim();
      }
    }
  }
  const rootCS = getComputedStyle(document.documentElement);
  const tokenVars = Object.entries(vars).map(([k]) => [k, rootCS.getPropertyValue(k).trim()])
    .filter(([k, v]) => v && v.length < 80 && /(#[0-9a-f]{3,8}\b|rgb|hsl|oklch|px|rem|em|font|shadow|radius)/i.test(v + k)).slice(0, 220);

  const text = {}, bg = {}, border = {}, fonts = {}, radii = {}, shadows = {}, sizes = {};
  const els = Array.from(document.querySelectorAll('body *')).slice(0, 9000);
  const pageArea = innerWidth * Math.max(document.documentElement.scrollHeight, innerHeight);
  for (const el of els) {
    if (!vis(el)) continue;
    const s = getComputedStyle(el), r = el.getBoundingClientRect();
    const own = Array.from(el.childNodes).filter(n => n.nodeType === 3).map(n => n.textContent.trim()).join(' ');
    if (own.length > 1) {
      add(text, norm(s.color), own.length);
      add(fonts, s.fontFamily.split(',').slice(0, 3).join(',').trim(), own.length);
      add(sizes, `${s.fontSize}/${s.fontWeight}`, own.length);
    }
    const area = r.width * r.height;
    if (area > 400) add(bg, norm(s.backgroundColor), area / pageArea * 1000);
    if (px(s.borderTopWidth) > 0 && s.borderTopStyle !== 'none') add(border, `${s.borderTopWidth} ${norm(s.borderTopColor)}`, 1);
    if (px(s.borderTopLeftRadius) > 0 && area > 200) add(radii, s.borderTopLeftRadius, 1);
    if (s.boxShadow && s.boxShadow !== 'none') add(shadows, s.boxShadow.slice(0, 160), 1);
  }

  // 2. Headings and the type scale as rendered
  const typeOf = el => { const s = getComputedStyle(el); return {
    tag: el.tagName.toLowerCase(), text: el.textContent.trim().replace(/\s+/g, ' ').slice(0, 70),
    size: s.fontSize, weight: s.fontWeight, lh: s.lineHeight, ls: s.letterSpacing,
    family: s.fontFamily.split(',').slice(0, 2).join(','), color: norm(s.color), transform: s.textTransform,
    y: Math.round(el.getBoundingClientRect().top + scrollY) }; };
  const heads = Array.from(document.querySelectorAll('h1,h2,h3,h4')).filter(vis).slice(0, 40).map(typeOf);
  const bodyP = Array.from(document.querySelectorAll('p')).filter(vis).filter(p => p.textContent.trim().length > 60).slice(0, 30).map(typeOf);

  // 3. Buttons and links that look like buttons
  const btns = [];
  for (const el of Array.from(document.querySelectorAll('a,button')).filter(vis)) {
    const s = getComputedStyle(el), t = el.textContent.trim().replace(/\s+/g, ' ');
    if (!t || t.length > 32) continue;
    const filled = norm(s.backgroundColor), bordered = px(s.borderTopWidth) > 0;
    if (!filled && !bordered) continue;
    btns.push({ text: t, bg: filled, color: norm(s.color), border: bordered ? `${s.borderTopWidth} ${norm(s.borderTopColor)}` : null,
      radius: s.borderTopLeftRadius, pad: `${s.paddingTop} ${s.paddingRight}`, h: Math.round(el.getBoundingClientRect().height),
      size: s.fontSize, weight: s.fontWeight, shadow: s.boxShadow !== 'none' ? s.boxShadow.slice(0, 120) : null,
      y: Math.round(el.getBoundingClientRect().top + scrollY) });
    if (btns.length > 30) break;
  }

  // 4. Layout: container widths, section spacing, nav
  const widths = {};
  for (const el of els) {
    if (!vis(el)) continue;
    const s = getComputedStyle(el);
    if (s.maxWidth && s.maxWidth !== 'none' && px(s.maxWidth) >= 600) add(widths, s.maxWidth, 1);
  }
  const sections = Array.from(document.querySelectorAll('section, main > div, main > section')).filter(vis).slice(0, 30)
    .map(el => { const s = getComputedStyle(el); return `${s.paddingTop}/${s.paddingBottom}`; });
  const nav = document.querySelector('header, nav');
  let navInfo = null;
  if (nav) { const s = getComputedStyle(nav); navInfo = { h: Math.round(nav.getBoundingClientRect().height), pos: s.position,
    bg: norm(s.backgroundColor), blur: s.backdropFilter, border: `${s.borderBottomWidth} ${norm(s.borderBottomColor)}` }; }

  return {
    title: document.title, lang: document.documentElement.lang,
    pageHeight: document.documentElement.scrollHeight,
    bodyBg: norm(getComputedStyle(document.body).backgroundColor) || norm(rootCS.backgroundColor),
    tokenVars, text: top(text, 14), bg: top(bg, 14), border: top(border, 8), fonts: top(fonts, 6),
    sizes: top(sizes, 18), radii: top(radii, 10), shadows: top(shadows, 8), widths: top(widths, 6),
    sections: sections.slice(0, 14), nav: navInfo, heads, bodyP: bodyP.slice(0, 8), btns,
  };
}

(async () => {
  const dir = `${outDir}/${slug}`;
  fs.mkdirSync(dir, { recursive: true });
  const b = await chromium.launch();
  const result = { url, slug, measuredAt: new Date().toISOString() };
  for (const [name, vp, mobile] of [['desktop', { width: 1440, height: 900 }, false], ['mobile', { width: 390, height: 844 }, true]]) {
    const ctx = await b.newContext({ viewport: vp, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile,
      locale: 'en-US', userAgent: mobile
        ? 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
        : 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36' });
    const p = await ctx.newPage();
    try {
      await p.goto(url, { waitUntil: 'domcontentloaded', timeout: 45000 });
      await p.waitForLoadState('networkidle', { timeout: 15000 }).catch(() => {});
      // dismiss cookie banners so they do not skew colors
      const btn = p.getByRole('button', { name: /^(accept( all)?( cookies)?|allow( all)?( cookies)?|i agree|agree|got it|ok)$/i });
      if (await btn.count().catch(() => 0)) await btn.first().click({ timeout: 2000 }).catch(() => {});
      await p.waitForTimeout(500);
      // scroll through once so lazy sections render
      const H = await p.evaluate(() => document.documentElement.scrollHeight);
      for (let y = 0; y < Math.min(H, 14000); y += 700) { await p.evaluate(y => scrollTo(0, y), y); await p.waitForTimeout(120); }
      await p.evaluate(() => scrollTo(0, 0)); await p.waitForTimeout(900);
      await p.screenshot({ path: `${dir}/${name}-hero.jpg`, type: 'jpeg', quality: 86 });
      if (!mobile) {
        await p.screenshot({ path: `${dir}/${name}-full.jpg`, type: 'jpeg', quality: 70, fullPage: true,
          clip: { x: 0, y: 0, width: 1440, height: Math.min(H, 7200) } }).catch(() => {});
      }
      result[name] = await p.evaluate(collect);
      if (!mobile) {
        await p.emulateMedia({ colorScheme: 'dark' }); await p.waitForTimeout(600);
        result.darkBodyBg = await p.evaluate(() => getComputedStyle(document.body).backgroundColor);
      }
    } catch (e) { result[name] = { error: String(e.message || e).slice(0, 300) }; }
    await ctx.close();
  }
  await b.close();
  fs.writeFileSync(`${dir}/measure.json`, JSON.stringify(result, null, 1));
  console.log(slug, 'ok', result.desktop && result.desktop.error ? 'ERR ' + result.desktop.error : '');
})();
