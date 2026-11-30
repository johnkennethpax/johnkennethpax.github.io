// Builds the three shareable copies of the portfolio from the built site (dist/) and src/data/profile.ts:
//   John-Kenneth-Paco-Portfolio.html  one self-contained file (CSS and images inlined, no JavaScript)
//   John-Kenneth-Paco-Portfolio.pdf   A4, the portfolio page as it looks on screen, then the thesis case study
//   John-Kenneth-Paco-Slides.pdf      16:9 slides made from the same content
// Usage: npm run build && npm run exports [-- <output dir>]   (default: exports/; needs Playwright with Chromium)
import { createServer } from 'node:http';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { extname, join, normalize, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import {
  profile, about, education, thesis, experience, skills, certifications, awards,
} from '../src/data/profile.ts';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const root = fileURLToPath(new URL('../dist/', import.meta.url));
const outDir = resolve(process.argv[2] ?? fileURLToPath(new URL('../exports/', import.meta.url)));
await mkdir(outDir, { recursive: true });
const out = (f) => join(outDir, f);

const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.woff2': 'font/woff2', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.ico': 'image/x-icon', '.pdf': 'application/pdf' };
const server = createServer(async (req, res) => {
  let path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname));
  if (path.endsWith('/')) path += 'index.html';
  try {
    const body = await readFile(join(root, path));
    res.writeHead(200, { 'content-type': types[extname(path)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(0);
const base = `http://127.0.0.1:${server.address().port}`;

const dataUri = async (p) => {
  const file = join(root, p.split('?')[0]);
  return `data:${types[extname(file)] ?? 'application/octet-stream'};base64,${(await readFile(file)).toString('base64')}`;
};
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- 1. Standalone HTML: the pre-rendered page with everything inlined ----------
const site = 'https://johnkennethpax.github.io';
let html = await readFile(join(root, 'index.html'), 'utf8');
for (const m of [...html.matchAll(/<link rel="stylesheet"[^>]*href="(\/assets\/[^"]+\.css)"[^>]*>/g)]) {
  let css = await readFile(join(root, m[1]), 'utf8');
  for (const f of [...new Set([...css.matchAll(/url\((\/assets\/[^)]+)\)/g)].map((x) => x[1]))]) {
    css = css.split(`url(${f})`).join(`url(${await dataUri(f)})`);
  }
  html = html.replace(m[0], `<style>${css}</style>`);
}
html = html
  .replace(/<script type="module"[^>]*><\/script>/g, '')
  .replace(/<link rel="modulepreload"[^>]*>/g, '')
  .replace(/html\.kp-boot body \{ visibility: hidden; \}/, '')
  .replace(/\s(srcset|sizes)="[^"]*"/g, '')
  .replace(/<details /g, '<details open ')
  // Resume PDFs are not bundled into the copies, so their links point at the live site.
  .replace(/href="\/([^"/]+\.pdf)"/g, `href="${site}/$1"`)
  // Project case studies live on their own pages, so the cards link to the live site.
  .replace(/href="\/projects\//g, `href="${site}/projects/`);
for (const src of [...new Set([...html.matchAll(/(?:src|href)="(\/(?:img|brand)\/[^"]+|\/favicon\.[a-z]+[^"]*)"/g)].map((x) => x[1]))]) {
  html = html.split(`"${src}"`).join(`"${await dataUri(src)}"`);
}
// Without JavaScript these controls do nothing, so the file copy leaves them out.
html = html.replace('</head>', `<style>
  .theme-option, [data-theme-option], button[title^="Opens the print dialog"], [aria-label="Filter projects by track"],
  button[aria-label^="Copy"], footer button { display: none !important; }
  details > summary { pointer-events: none; }
  .scroll-progress, .dot-field, .shortcut-hint, .avail-ping { display: none !important; }
  [data-reveal], .dim-item, .tilt-card { opacity: 1 !important; transform: none !important; }
</style></head>`);
await writeFile(out('John-Kenneth-Paco-Portfolio.html'), html);
console.log('wrote HTML');

// ---------- 2. A4 PDF of the portfolio as it looks on screen ----------
const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 860, height: 1200 }, reducedMotion: 'reduce', colorScheme: 'light' });
await ctx.addInitScript(() => {
  try { sessionStorage.setItem('kp-boot-shown', '1'); localStorage.setItem('kp-theme', 'light'); } catch {}
});
const page = await ctx.newPage();
await page.goto(`${base}/`, { waitUntil: 'networkidle' });
await page.evaluate(() => document.fonts.ready);
await page.evaluate(() => document.querySelectorAll('details').forEach((d) => { d.open = true; }));
await page.evaluate((site) => document.querySelectorAll('a[href$=".pdf"]').forEach((a) => {
  if (a.getAttribute('href').startsWith('/')) a.href = site + a.getAttribute('href');
}), site);
// The thesis case study (its own page on the site) is appended to the A4 PDF after the portfolio,
// so the PDF keeps the full engineering details: metrics, pipeline, hardware and build log.
const casePage = await ctx.newPage();
await casePage.goto(`${base}/projects/${thesis.slug}.html`, { waitUntil: 'networkidle' });
const caseStudy = await casePage.evaluate(() => ({
  html: document.querySelector('main article')?.outerHTML ?? '',
  css: [...document.querySelectorAll('link[rel="stylesheet"][href^="/assets/"]')].map((l) => l.getAttribute('href')),
}));
await casePage.close();
await page.evaluate(({ html, css, slug }) => {
  for (const href of css) {
    if (document.querySelector(`link[href="${href}"]`)) continue;
    const l = document.createElement('link');
    l.rel = 'stylesheet';
    l.href = href;
    document.head.append(l);
  }
  const wrap = document.createElement('section');
  wrap.id = 'case-study';
  wrap.style.breakBefore = 'page';
  wrap.innerHTML = `<p class="label" style="margin-bottom:1rem">Case study: johnkennethpax.github.io/projects/${slug}.html</p>${html}`;
  document.querySelector('#content footer')?.before(wrap);
  document.querySelectorAll('img[loading="lazy"]').forEach((i) => { i.loading = 'eager'; });
}, { ...caseStudy, slug: thesis.slug });
await page.waitForLoadState('networkidle');
await page.evaluate(() => Promise.all([...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })))));
const pipelineSvg = await page.evaluate(() => {
  // The wide (horizontal) diagram only shows at desktop widths, so unhide its wrapper while copying it.
  const svg = [...document.querySelectorAll('#case-study figure svg')].find((s) => s.viewBox.baseVal.width > s.viewBox.baseVal.height);
  if (!svg) return '';
  const holder = svg.parentElement;
  const prevDisplay = holder.style.display;
  holder.style.display = 'block';
  // The diagram is styled by the site's CSS, so copy the computed paint onto a clone for the slide.
  const clone = svg.cloneNode(true);
  const src = [svg, ...svg.querySelectorAll('*')];
  const dst = [clone, ...clone.querySelectorAll('*')];
  src.forEach((el, i) => {
    const cs = getComputedStyle(el);
    for (const prop of ['fill', 'stroke', 'stroke-width', 'stroke-dasharray', 'font-family', 'font-size', 'font-weight', 'opacity', 'color']) {
      dst[i].style.setProperty(prop, cs.getPropertyValue(prop));
    }
  });
  clone.removeAttribute('class');
  clone.removeAttribute('width');
  clone.removeAttribute('height');
  clone.style.removeProperty('width');
  holder.style.display = prevDisplay;
  return clone.outerHTML;
});
await page.emulateMedia({ media: 'screen' });
await page.addStyleTag({ content: `
  nav[aria-label="Sections"], .theme-option, [data-theme-option], [aria-label="Filter projects by track"], footer button { display: none !important; }
  button[title^="Opens the print dialog"], button[aria-label^="Copy"] { display: none !important; }
  figure, li, tr, dl > div, h2, h3, .card:not(.spotlight-card) { break-inside: avoid; }
  h2, h3, h4 { break-after: avoid; }
  img { filter: none !important; }
  .scroll-progress, .dot-field, .shortcut-hint, .avail-ping { display: none !important; }
  [data-reveal], .dim-item, .tilt-card { opacity: 1 !important; transform: none !important; transition: none !important; }
  a[target="_blank"] > .arrow-shift { display: none !important; }
` });
await page.waitForTimeout(300);
await page.pdf({ path: out('John-Kenneth-Paco-Portfolio.pdf'), format: 'A4', printBackground: true, scale: 0.82, margin: { top: '12mm', bottom: '12mm', left: '10mm', right: '10mm' } });
console.log('wrote A4 PDF');

// ---------- 3. 16:9 slides from the same content ----------
const img = async (p) => dataUri(p);
const emblem = await readFile(join(root, 'brand', 'jk-mark.svg'), 'utf8').then((s) => `data:image/svg+xml;base64,${Buffer.from(s).toString('base64')}`);
const mono = await dataUri('/' + (await readFile(join(root, 'index.html'), 'utf8')).match(/assets\/jetbrains-mono-latin-wght-normal[^")]+\.woff2/)?.[0]).catch(() => '');
const schemImgs = await Promise.all(thesis.schematics.map((s) => img(s.src)));
const leadership = experience.filter((e) => e.bullets?.length);
const slide = (title, body, cls = '') => `<section class="s ${cls}">${title ? `<h2>${esc(title)}</h2>` : ''}${body}<footer><span><img src="${emblem}" alt="">${esc(profile.shortName)}</span><span>${esc(title || 'Portfolio')}</span></footer></section>`;
const ul = (xs) => `<ul>${xs.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>`;
const pills = (xs, c = 'pill') => `<div class="pills">${xs.map((x) => `<span class="${c}">${esc(x)}</span>`).join('')}</div>`;

const slides = [
  `<section class="s cover">
    <div><img class="logo" src="${emblem}" alt="">
      <h1>${esc(profile.name)}</h1>
      <p class="mono">${esc(profile.headline)}</p>
      <p class="lead">${esc(profile.summary.join(' '))}</p>
      <p class="mono small">${esc(profile.availability)}<br>johnkennethpax.github.io</p></div>
    <img class="head" src="${await img(profile.headshot)}" alt="">
  </section>`,
  slide('About', `<div class="cols"><div><p class="lead">${esc(about.text)}</p>
    <dl class="facts">${about.facts.map((f) => `<div><dt>${esc(f.label)}</dt><dd>${esc(f.value)}</dd></div>`).join('')}</dl></div>
    <div><h3>Education</h3>${education.map((e) => `<div class="entry"><b>${esc(e.title)}</b><span>${esc(e.org ?? '')}</span><span class="mono small">${esc(e.dates ?? '')}</span></div>`).join('')}</div></div>`),
  slide('Thesis', `<div class="cols wide-left"><div><p class="mono small">${esc(thesis.role)}</p><h3 class="big">${esc(thesis.title)}</h3><p class="muted">${esc(thesis.subtitle)}</p>
    <p>${esc(thesis.summary)}</p>${pills(thesis.callouts, 'callout')}</div>
    <img class="photo" src="${await img('/img/thesis/nodes-side-by-side.webp')}" alt=""></div>`),
  slide('How it works', `<div class="diagram">${pipelineSvg}</div><div class="cols"><div><h3>Problem</h3><p>${esc(thesis.problem)}</p><h3>Solution</h3><p>${esc(thesis.solution)}</p></div>
    <div><h3>Signal path</h3><ol>${thesis.steps.map((s) => `<li>${esc(s)}</li>`).join('')}</ol></div></div>`),
  slide('Design decisions', `<div class="grid2">${thesis.decisions.map((d) => `<div class="box"><b>${esc(d.title)}</b><p>${esc(d.text)}</p></div>`).join('')}</div>`),
  slide('Hardware', `<div class="cols">${thesis.schematics.map((s, i) => `<figure><img class="schem" src="${schemImgs[i]}" alt=""><figcaption>${esc(s.caption)} schematic</figcaption></figure>`).join('')}</div>
    ${ul(thesis.hardware.map((h) => `${h.label}: ${h.text}`))}`),
  slide('Specifications and status', `<div class="cols"><table>${thesis.metrics.map((m) => `<tr><th>${esc(m.label)}</th><td>${esc(m.value)}</td><td class="mono small">${esc(m.basis)}</td></tr>`).join('')}</table>
    <div><h3>Engineering challenge</h3><p>${esc(thesis.challenge)}</p><h3>Next steps</h3>${pills(thesis.nextSteps)}</div></div>`),
  slide('Build log', `<div class="gallery">${(await Promise.all(thesis.gallery.map(async (g) => `<img src="${await img(`/img/thesis/${g.name}-sm.webp`)}" alt="">`))).join('')}</div>`),
  slide('Leadership', `<div class="cols">${leadership.map((e) => `<div><p class="mono small">${esc(e.dates ?? '')}</p><h3>${esc(e.title)}</h3><p class="muted">${esc(e.org ?? '')}</p>${ul(e.bullets ?? [])}</div>`).join('')}</div>`, 'dense'),
  slide('Skills and credentials', `<div class="cols"><div>${skills.map((s) => `<div class="skill"><b>${esc(s.label)}</b>${pills(s.items)}</div>`).join('')}</div>
    <div><h3>Certifications</h3>${certifications.map((c) => `<div class="entry"><b>${esc(c.title)}</b><span>${esc(c.org ?? '')}</span><span class="mono small">${esc(c.dates ?? '')}</span></div>`).join('')}
    <h3>Awards</h3>${awards.map((c) => `<div class="entry"><b>${esc(c.title)}</b><span>${esc(c.org ?? '')}</span><span class="mono small">${esc(c.dates ?? '')}</span></div>`).join('')}</div></div>`, 'dense'),
  `<section class="s cover end"><div><img class="logo" src="${emblem}" alt=""><h1>Thank you</h1>
    <p class="lead">${esc(profile.email)}<br>${esc(profile.linkedinLabel)}<br>johnkennethpax.github.io</p>
    <p class="mono small">${esc(profile.location)}</p></div></section>`,
];

const deck = `<!doctype html><html><head><meta charset="utf-8"><style>
  ${mono ? `@font-face{font-family:JBM;src:url(${mono}) format('woff2');font-weight:100 800}` : ''}
  @page{size:1280px 720px;margin:0}
  *{box-sizing:border-box}
  body{margin:0;font-family:Satoshi,Inter,ui-sans-serif,system-ui,sans-serif;color:#09090b;background:#fff}
  .s{width:1280px;height:720px;padding:56px 72px 64px;position:relative;overflow:hidden;break-after:page;display:flex;flex-direction:column}
  h1{font-size:64px;font-weight:900;letter-spacing:-.03em;line-height:1.02;margin:24px 0 14px}
  h2{font-size:34px;font-weight:800;letter-spacing:-.02em;margin:0 0 26px;padding-bottom:14px;border-bottom:1px solid #e4e4e7}
  h3{font-size:19px;margin:0 0 10px}
  h3.big{font-size:28px;line-height:1.2;margin:6px 0 4px}
  p{font-size:17px;line-height:1.5;margin:0 0 14px;color:#3f3f46}
  .lead{font-size:20px;color:#3f3f46;max-width:60ch}
  .muted{color:#71717a}
  .mono{font-family:JBM,ui-monospace,monospace}
  .small{font-size:13px;color:#71717a;letter-spacing:.02em}
  .cols{display:grid;grid-template-columns:1fr 1fr;gap:48px;flex:1;min-height:0}
  .cols.wide-left{grid-template-columns:1.15fr 1fr}
  .cover{flex-direction:row;align-items:center;justify-content:space-between;gap:56px}
  .cover .logo{width:56px;height:56px}
  .cover .head{width:300px;height:300px;border-radius:50%;object-fit:cover;border:1px solid #e4e4e7}
  .end{justify-content:flex-start}
  .photo{width:100%;height:100%;max-height:540px;object-fit:cover;border-radius:12px;border:1px solid #e4e4e7}
  .pills{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0 14px}
  .pill{font:13px JBM,ui-monospace,monospace;border:1px solid #e4e4e7;background:#fafafa;border-radius:999px;padding:3px 10px;color:#3f3f46}
  .callout{font:13px JBM,ui-monospace,monospace;background:#09090b;color:#fff;border-radius:6px;padding:5px 9px}
  .facts{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:20px 0 0}
  .facts div{border:1px solid #e4e4e7;border-radius:10px;padding:12px 14px}
  .facts dt{font:12px JBM,monospace;color:#71717a}.facts dd{margin:4px 0 0;font:15px JBM,monospace}
  .entry{display:flex;flex-direction:column;gap:2px;padding:12px 0;border-bottom:1px solid #e4e4e7;font-size:16px}
  .entry span{color:#52525b;font-size:15px}
  .diagram{border:1px solid #e4e4e7;border-radius:12px;padding:8px 16px;margin-bottom:18px}
  .diagram svg{display:block;width:100%!important;height:190px!important;max-width:none!important}
  ol,ul{margin:0;padding-left:1.2em}
  li{font-size:16px;line-height:1.45;margin:0 0 8px;color:#3f3f46}
  li::marker{color:#d97706}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:20px}
  .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:20px}
  .box{border:1px solid #e4e4e7;border-radius:12px;padding:20px 22px}
  .box b{display:block;font-size:19px;margin-bottom:8px}
  figure{margin:0}.schem{width:100%;height:280px;object-fit:contain;border:1px solid #e4e4e7;border-radius:10px;background:#fff}
  figcaption{font:13px JBM,monospace;color:#71717a;margin:6px 0 14px}
  table{border-collapse:collapse;width:100%;font-size:15px;align-self:start}
  th,td{text-align:left;padding:9px 8px 9px 0;border-bottom:1px solid #e4e4e7;vertical-align:top}
  th{font-weight:500;color:#71717a;width:34%}
  .gallery{display:grid;grid-template-columns:repeat(5,1fr);gap:14px;flex:1;min-height:0}
  .gallery img{width:100%;height:100%;max-height:540px;object-fit:cover;border-radius:10px;border:1px solid #e4e4e7}
  .skill{margin-bottom:10px}.skill b{font-size:15px}.skill .pills{margin:6px 0 0}
  .dense li{font-size:15px;margin-bottom:6px}.dense .entry{padding:8px 0;font-size:15px}.dense .entry span{font-size:14px}
  footer{position:absolute;left:72px;right:72px;bottom:24px;display:flex;justify-content:space-between;font:12px JBM,monospace;color:#a1a1aa}
  footer span{display:flex;align-items:center;gap:8px}footer img{width:16px;height:16px}
  .cover footer,.end footer{display:none}
</style></head><body>${slides.join('\n')}</body></html>`;
const sp = await ctx.newPage();
await sp.setViewportSize({ width: 1280, height: 720 });
await sp.setContent(deck, { waitUntil: 'load' });
await sp.evaluate(() => document.fonts.ready);
const overflow = await sp.evaluate(() => [...document.querySelectorAll('.s')].map((s, i) => [i + 1, s.scrollHeight > s.clientHeight + 1]).filter((x) => x[1]).map((x) => x[0]));
if (overflow.length) console.warn(`warning: slides ${overflow.join(', ')} overflow`);
await sp.pdf({ path: out('John-Kenneth-Paco-Slides.pdf'), width: '1280px', height: '720px', printBackground: true, preferCSSPageSize: true });
console.log('wrote slides PDF');

await browser.close();
server.close();
console.log(`Exports in ${outDir}`);
