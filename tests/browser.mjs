// Teste no navegador: cada página nos três idiomas, no computador (claro) e no celular (escuro).
// Uso: npm i -D playwright && npx playwright install chromium && npm run test:browser
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { readdirSync, mkdirSync } from 'node:fs';
import { extname, join } from 'node:path';
const launch = process.env.LAUNCH ? (await import(process.env.LAUNCH)).launch : async () => (await import('playwright')).chromium.launch();
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'text/xml' };
// servido em uma subpasta, como no GitHub Pages
const srv = createServer(async (q, r) => { try { const p = new URL(q.url, 'http://x').pathname.replace(/^\/livro\//, '/'); const f = p.endsWith('/') ? `${p}index.html` : p; const b = await readFile(join('dist', f)); r.writeHead(200, { 'content-type': TYPE[extname(f)] || 'application/octet-stream' }); r.end(b); } catch { r.writeHead(404); r.end(); } }).listen(0, '127.0.0.1');
await new Promise((r) => srv.once('listening', r)); const base = `http://127.0.0.1:${srv.address().port}/livro/`;
const b = await launch(); let ok = 0; const bad = []; const yes = (n, v) => { if (v) ok++; else bad.push(n); };
const LANGS = (process.env.LANGS || 'pt,en,es').split(','); const files = readdirSync('dist/pt').filter((f) => f.endsWith('.html'));
const watch = (p, tag) => { p.on('pageerror', (e) => bad.push(`${tag}: ${e.message}`)); p.on('response', (r) => { if (r.status() >= 400) bad.push(`${tag}: ${r.status()} ${r.url()}`); }); };
const MODES = [{ n: 'computador', o: { viewport: { width: 1280, height: 900 }, colorScheme: 'light' } }, { n: 'celular', o: { viewport: { width: 360, height: 740 }, colorScheme: 'dark', isMobile: true, hasTouch: true } }];
async function sweep(l, m) {
  const c = await b.newContext({ ...m.o, reducedMotion: 'reduce' }); const p = await c.newPage(); let tag = ''; p.on('pageerror', (e) => bad.push(`${tag}: ${e.message}`)); p.on('response', (r) => { if (r.status() >= 400) bad.push(`${tag}: ${r.status()} ${r.url()}`); });
  for (const f of files) {
    tag = `${l}/${f} (${m.n})`; await p.goto(`${base}${l}/${f}`); await p.waitForFunction(() => document.fonts.status === 'loaded');
    yes(`${tag}: sobra na largura`, await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth)); yes(`${tag}: caixas com título em cima e texto legível`, await p.evaluate(() => [...document.querySelectorAll('.box')].every((b) => { const t = b.querySelector('.box-title'); const n = t?.nextElementSibling; if (!n) return true; const x = n.getBoundingClientRect(); const L = (c) => { const v = c.match(/[\d.]+/g).map(Number); return 0.2126 * v[0] + 0.7152 * v[1] + 0.0722 * v[2]; }; const q = n.querySelector('p') || n; const m = getComputedStyle(b).backgroundColor; return x.top >= t.getBoundingClientRect().bottom - 1 && Math.abs(L(getComputedStyle(q).color) - L(m)) > 90; })));
    yes(`${tag}: idioma`, (await p.getAttribute('html', 'lang')).startsWith(l));
    const n = await p.locator('.sim').count(); if (f === 'simulations.html') yes(`${tag}: 18 simulações`, n >= 18);
    for (let i = 0; i < n; i++) { const s = p.locator('.sim').nth(i); await s.scrollIntoViewIfNeeded(); await s.locator('canvas').waitFor(); yes(`${tag}: simulação ${i} em branco`, await s.locator('canvas').evaluate((cv) => { const d = cv.getContext('2d').getImageData(0, 0, cv.width, cv.height).data; let k = 0; for (let j = 3; j < d.length; j += 40) if (d[j]) k++; return k > 200; })); yes(`${tag}: simulação ${i} sem número`, !(await s.locator('output').allTextContents()).some((t) => /NaN|undefined|Infinity/.test(t))); }
  }
  // cada controle das simulações aceita o mínimo, o máximo e todas as opções
  if (l === 'pt') { tag = `controles (${m.n})`; await p.goto(`${base}pt/simulations.html`); for (let i = 0; i < await p.locator('.sim').count(); i++) { const s = p.locator('.sim').nth(i); await s.scrollIntoViewIfNeeded(); await s.locator('canvas').waitFor(); const t = await s.evaluate((el) => { const w = []; const rd = () => { if (/NaN|undefined|Infinity/.test([...el.querySelectorAll('output')].map((o) => o.textContent).join())) w.push(el.querySelector('h2,h3').textContent); }; for (const r of el.querySelectorAll('input[type=range]')) { const v = r.value; for (const x of [r.min, r.max, v]) { r.value = x; r.dispatchEvent(new Event('input')); rd(); } } for (const o of el.querySelectorAll('.ctl button:not(.hq)')) { o.click(); rd(); } return w; }); yes(`${tag}: valor inválido em ${t}`, !t.length); } }
  await c.close();
}
// o endereço muda antes do texto: espera o idioma do texto acompanhar
const at = (p, r) => p.waitForFunction((x) => new RegExp(x).test(location.href) && location.pathname.includes(`/${document.documentElement.dataset.lang}/`), r.source, { timeout: 9000 });
async function flows() {
  const c = await b.newContext({ viewport: { width: 1280, height: 900 }, locale: 'pt-BR' }); const p = await c.newPage(); watch(p, 'percurso');
  await p.goto(base); await at(p, /\/pt\//); yes('abre em português no aparelho em português', true);
  await p.goto(`${base}pt/quantum.html`);
  await p.locator('.term').first().click(); yes('"?" de termo', await p.locator('.pop h3').isVisible()); await p.keyboard.press('Escape'); yes('Esc fecha', await p.locator('.pop').count() === 0);
  for (let i = 0; i < await p.locator('[data-eq]').count(); i++) { await p.locator('[data-eq]').nth(i).click(); yes(`"?" da fórmula ${i + 1}`, await p.locator('.pop dl > div').count() >= 1); await p.keyboard.press('Escape'); }
  const q = p.locator('fieldset').first(); await q.locator('.opt[data-ok="0"]').first().click(); yes('resposta errada explica', await q.locator('.wrong .opt-e').isVisible()); await q.locator('.opt[data-ok="1"]').click(); yes('resposta certa', await q.locator('.right .opt-e').isVisible());
  yes('capítulo atual marcado', await p.locator('.side a[aria-current]').count() === 1);
  await p.locator('[data-setlang=es]').click(); await at(p, /\/es\/quantum/); yes('troca de idioma mantém o capítulo', (await p.locator('h1').textContent()).includes('Mecánica')); await p.goBack(); await at(p, /\/pt\/quantum/); yes('voltar', (await p.locator('h1').textContent()).includes('Mecânica'));
  await p.keyboard.press('/'); await p.locator('.sheet input').fill('tunelamento'); yes('busca acha', await p.locator('.sheet a, .sheet [data-term]').count() >= 1); await p.keyboard.press('Escape');
  await p.locator('[data-done]').click(); await p.goto(`${base}pt/index.html`); await p.locator('a.done').first().waitFor({ state: 'attached', timeout: 8000 }).catch(() => 0); yes('progresso guardado', await p.locator('a.done').count() >= 1); await c.close();
}
const jobs = process.env.ONLY === 'flows' ? [flows()] : [...MODES.flatMap((m) => LANGS.map((l) => sweep(l, m))), flows()];
(await Promise.allSettled(jobs)).forEach((r) => { if (r.status === 'rejected') bad.push(String(r.reason).slice(0, 400)); });
await b.close(); srv.close(); console.log(`${ok} verificações certas, ${bad.length} erradas`); [...new Set(bad)].slice(0, 40).forEach((x) => console.log(`  ${x}`)); process.exit(bad.length ? 1 : 0);
