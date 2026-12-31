// Bloch Studio: navegação sem recarregar, botões "?", busca, ajustes de leitura e progresso.
import { mount } from './kit.js';
import { SIMS } from './sims/index.js';

const LANGS = ['pt', 'en', 'es'];
const base = new URL('../', import.meta.url).href;
const main = document.getElementById('main');
const root = document.documentElement;
let here = location.href.split('#')[0];
let lang = root.dataset.lang;
let help = null;
let live = [];
let pushes = true;

const prefs = (() => { try { return JSON.parse(localStorage.getItem('bloch') || '{}'); } catch { return {}; } })();
prefs.done ??= {};
const save = () => { try { localStorage.setItem('bloch', JSON.stringify(prefs)); } catch { /* sem espaço ou bloqueado: o livro funciona igual */ } };
const icon = (n) => `<span class="ms" aria-hidden="true">${n}</span>`;
const L = () => LANGS.indexOf(lang);
const abs = (href) => new URL(href, here).href;
const getHelp = async () => { if (help?.lang === lang) return help; const want = lang; const r = await fetch(`${base}js/data/help-${want}.json`); const j = await r.json(); j.lang = want; help = j; return j; };

/* ---------- explicação do "?" ---------- */
let pop = null; let from = null;
function closePop(focus) { if (!pop) return; pop.remove(); pop = null; from?.removeAttribute('aria-expanded'); if (focus) from?.focus(); from = null; }
function openPop(btn, html, label) {
  const same = from === btn; closePop(); if (same) return;
  pop = document.createElement('div'); pop.className = 'pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', label); pop.tabIndex = -1;
  pop.innerHTML = `<button type="button" class="ib" data-close aria-label="${help.ui.close}">${icon('close')}</button>${html}`;
  document.body.append(pop); from = btn; btn.setAttribute('aria-expanded', 'true');
  if (innerWidth > 640) {
    const b = btn.getBoundingClientRect(); const w = pop.offsetWidth; const h = pop.offsetHeight;
    pop.style.left = `${Math.max(16, Math.min(innerWidth - w - 16, b.left - 20))}px`;
    pop.style.top = `${b.bottom + 8 + h < innerHeight - 8 ? b.bottom + 8 : Math.max(64, b.top - h - 8)}px`;
  }
  pop.focus({ preventScroll: true });
}
const eff = (t) => (t ? `<p class="eff"><strong>${help.ui.ifChanges}:</strong> ${t}</p>` : '');
async function termPop(btn, id) {
  await getHelp(); const g = help.terms[id]; if (!g) return;
  const ch = g.ch && help.chapters[g.ch];
  openPop(btn, `<h3>${g.t}</h3><p>${g.d}</p>${eff(g.e)}${ch?.r && g.ch !== main.dataset.slug ? `<p>${help.ui.explained} <a href="${base}${lang}/${g.ch}.html">${ch.t}</a></p>` : ''}`, g.t);
}
async function eqPop(btn, id) {
  await getHelp(); const e = help.eq[id]; if (!e) return;
  openPop(btn, `<h3>${help.ui.symbols}</h3><div class="eqm">${e.m}</div><p>${e.n}</p><dl>${e.s.map((k) => { const y = help.sym[k]; return `<div><dt>${y.m}</dt><dd><strong>${y.n}.</strong> ${y.d}</dd><dd class="u">${help.ui.unit}: ${y.u || help.ui.noUnit}</dd><dd class="ef"><strong>${help.ui.ifChanges}:</strong> ${y.e}</dd></div>`; }).join('')}</dl>`, help.ui.explainEq);
}
async function simPop(btn, { title, text, effect }) { await getHelp(); const d = document.createElement('div'); d.textContent = text; const e = document.createElement('div'); e.textContent = effect; openPop(btn, `<h3>${title}</h3><p>${d.innerHTML}</p>${eff(e.innerHTML)}`.replaceAll('k_B', 'k<sub>B</sub>'), title); }

/* ---------- painéis ---------- */
let sheet = null; let opener = null;
function closeSheet() { document.querySelectorAll('.veil,.sheet').forEach((x) => x.remove()); sheet = null; opener?.focus(); opener = null; }
function openSheet(btn, title, html) {
  closePop(); closeSheet(); opener = btn;
  document.body.insertAdjacentHTML('beforeend', `<div class="veil" data-shut></div><div class="sheet" role="dialog" aria-modal="true" aria-label="${title}"><h2>${title}</h2><button type="button" class="ib" data-shut aria-label="${help.ui.close}">${icon('close')}</button>${html}</div>`);
  sheet = document.querySelector('.sheet'); return sheet;
}
const plain = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
async function openSearch(btn) {
  await getHelp(); const u = help.ui;
  const box = openSheet(btn, u.search, `<input type="search" id="find" placeholder="${u.searchHint}" aria-label="${u.searchHint}" autocomplete="off"><ul id="found"></ul>`);
  const inp = box.querySelector('#find'); const ul = box.querySelector('#found');
  const go = () => {
    const words = plain(inp.value).split(/\s+/).filter(Boolean);
    const hits = words.length ? help.search.map((x) => { const t = plain(x.t); const all = plain(`${x.t} ${x.s} ${x.x || ''}`); if (!words.every((w) => all.includes(w))) return null; return [words.reduce((a, w) => a + (t.startsWith(w) ? 5 : t.includes(w) ? 3 : 1), x.k === 'c' ? 1 : 0), x]; }).filter(Boolean).sort((a, b) => b[0] - a[0]).slice(0, 14) : help.search.filter((x) => x.k === 'c').map((x) => [0, x]);
    ul.innerHTML = hits.length ? hits.map(([, x]) => (x.k === 't' ? `<li><button type="button" data-term="${x.id}"><strong>${x.t}</strong><span>${x.s}</span></button></li>` : `<li><a href="${base}${lang}/${x.u}"><strong>${x.t}</strong><span>${x.s}</span></a></li>`)).join('') : `<li><span>${u.searchNone}</span></li>`;
  };
  inp.addEventListener('input', go); go(); inp.focus();
}
async function openPrefs(btn) {
  await getHelp(); const u = help.ui;
  const box = openSheet(btn, u.reading, `<div><p class="lab" id="p-s">${u.textSize}</p><div class="seg" role="group" aria-labelledby="p-s">${[['1rem', 'A', .85], ['1.125rem', 'A', 1], ['1.3rem', 'A', 1.2], ['1.5rem', 'A', 1.4]].map(([v, t, z]) => `<button type="button" data-size="${v}" style="font-size:${z}rem" aria-label="${v}">${t}</button>`).join('')}</div></div>
<div><p class="lab" id="p-t">${u.theme}</p><div class="seg" role="group" aria-labelledby="p-t">${[['', u.themeAuto], ['light', u.themeLight], ['dark', u.themeDark]].map(([v, t]) => `<button type="button" data-theme-set="${v}">${t}</button>`).join('')}</div></div>
<label class="check"><input type="checkbox" id="p-w"${prefs.wide ? ' checked' : ''}>${u.wide}</label>`);
  const paint = () => { box.querySelectorAll('[data-size]').forEach((b) => b.setAttribute('aria-pressed', String((prefs.size || '1.125rem') === b.dataset.size))); box.querySelectorAll('[data-theme-set]').forEach((b) => b.setAttribute('aria-pressed', String((prefs.theme || '') === b.dataset.themeSet))); };
  box.addEventListener('click', (e) => {
    const a = e.target.closest('[data-size]'); const t = e.target.closest('[data-theme-set]');
    if (a) { prefs.size = a.dataset.size; root.style.setProperty('--read', prefs.size); }
    if (t) { prefs.theme = t.dataset.themeSet; if (prefs.theme) root.dataset.theme = prefs.theme; else delete root.dataset.theme; live.forEach((x) => x.redraw()); }
    if (a || t) { save(); paint(); }
  });
  box.querySelector('#p-w').addEventListener('change', (e) => { prefs.wide = e.target.checked; root.classList.toggle('wide', prefs.wide); save(); });
  paint(); box.querySelector('button').focus();
}
function openMenu(btn) { getHelp().then(() => { const box = openSheet(btn, help.ui.menu, `<ul>${[...document.querySelectorAll('.links a')].map((a) => `<li><a href="${abs(a.getAttribute('href'))}"><strong>${a.textContent}</strong></a></li>`).join('')}</ul>`); box.querySelector('a').focus(); }); }

/* ---------- página ---------- */
function paintDone() {
  document.querySelectorAll('[data-ch]').forEach((a) => a.classList.toggle('done', !!prefs.done[a.dataset.ch]));
  const b = main.querySelector('[data-done]');
  if (b && help) { const on = !!prefs.done[b.dataset.done]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); b.querySelector('span:last-child').textContent = on ? help.ui.unmark : help.ui.markDone; }
  const p = main.querySelector('[data-prog]');
  if (p && help) { const list = Object.entries(help.chapters).filter(([, c]) => c.r); const n = list.filter(([k]) => prefs.done[k]).length; p.hidden = !n; p.textContent = `${n} ${help.ui.of} ${list.length} ${help.ui.progress}`; const s = main.querySelector('[data-start]'); if (prefs.last && help.chapters[prefs.last]?.r) { s.setAttribute('href', `${base}${lang}/${prefs.last}.html`); s.querySelector('span').textContent = `${help.ui.resume}: ${help.chapters[prefs.last].t}`; } }
}
let spy = null;
function wake() {
  live.forEach((x) => x.destroy()); live = [];
  lang = root.dataset.lang;
  if (main.dataset.slug) { prefs.last = main.dataset.slug; save(); }
  getHelp().then(() => {
    const show = (b, x) => simPop(b, x);
    const lazy = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; lazy.unobserve(e.target); const sim = SIMS[e.target.dataset.sim]; try { live.push(mount(e.target, sim, L(), help.ui, show)); } catch (err) { console.error(sim.id, err); } }), { rootMargin: '600px' });
    main.querySelectorAll('[data-sim]').forEach((el) => lazy.observe(el));
    const hero = main.querySelector('.hero-c');
    if (hero) import('./sims/laue.js').then((m) => live.push(m.hero(hero, L())));
    paintDone();
  }).catch(() => {});
  spy?.disconnect();
  const links = [...main.querySelectorAll('.toc a')];
  if (links.length) { spy = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.hash === `#${e.target.id}`)); }), { rootMargin: '-70px 0px -70% 0px' }); links.forEach((a) => { const h = document.getElementById(a.hash.slice(1)); if (h) spy.observe(h); }); }
  const f = document.getElementById('gl-find');
  f?.addEventListener('input', () => { const w = plain(f.value); main.querySelectorAll('.gl>div').forEach((d) => { d.hidden = !plain(d.textContent).includes(w); }); });
}
const jump = (hash) => { const el = hash && document.getElementById(decodeURIComponent(hash.slice(1))); if (el) el.scrollIntoView(); else scrollTo(0, 0); };
async function open(url, push = true) {
  const u = new URL(url); const path = u.href.split('#')[0].replace(/\/$/, '/index.html');
  closePop(); closeSheet();
  if (path === here.replace(/\/$/, '/index.html')) { if (push) mark(u.href); jump(u.hash); return; }
  let doc;
  try { const r = await fetch(path); if (!r.ok) throw new Error(r.status); doc = new DOMParser().parseFromString(await r.text(), 'text/html'); } catch { await getHelp().catch(() => {}); toast(help?.ui.notFound || '404'); return; }
  const m = doc.getElementById('main');
  here = path; if (push) mark(u.href, push);
  document.title = doc.title; root.lang = doc.documentElement.lang; root.dataset.lang = doc.documentElement.dataset.lang;
  Object.assign(main.dataset, { slug: '', kind: '' }, { ...m.dataset }); main.innerHTML = m.innerHTML;
  document.querySelector('.top').innerHTML = doc.querySelector('.top').innerHTML; document.querySelector('.foot').innerHTML = doc.querySelector('.foot').innerHTML; document.querySelector('.skip').textContent = doc.querySelector('.skip').textContent;
  wake(); jump(u.hash); main.focus({ preventScroll: true });
}
function mark(url, how) { if (!pushes) return; try { history[how === 'replace' ? 'replaceState' : 'pushState']({}, '', url); } catch { pushes = false; } }
addEventListener('popstate', () => open(location.href, false));

function toast(t) { document.querySelector('.toast')?.remove(); const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.append(d); setTimeout(() => d.remove(), 3200); }

document.addEventListener('click', async (e) => {
  const at = (s) => e.target.closest(s);
  if (at('[data-close]')) return closePop(true);
  if (at('[data-shut]')) return closeSheet();
  const term = at('[data-term]'); if (term) { e.preventDefault(); if (at('.sheet')) { const id = term.dataset.term; const o = opener; closeSheet(); return termPop(o, id); } return termPop(term, term.dataset.term); }
  const eq = at('[data-eq]'); if (eq) return eqPop(eq, eq.dataset.eq);
  const act = at('[data-act]'); if (act) return { search: openSearch, prefs: openPrefs, menu: openMenu }[act.dataset.act](act);
  const cp = at('[data-copy]'); if (cp) { try { await navigator.clipboard.writeText(cp.parentElement.querySelector('code').textContent); await getHelp(); toast(help.ui.copied); } catch { getSelection().selectAllChildren(cp.parentElement.querySelector('code')); } return undefined; }
  const dn = at('[data-done]'); if (dn) { const k = dn.dataset.done; if (prefs.done[k]) delete prefs.done[k]; else prefs.done[k] = Date.now(); save(); return paintDone(); }
  const op = at('.opt'); if (op && !op.disabled) {
    await getHelp(); const f = op.closest('fieldset'); const ok = op.dataset.ok === '1';
    op.classList.add(ok ? 'right' : 'wrong'); const x = op.querySelector('.opt-e'); if (x.hidden) { x.insertAdjacentHTML('afterbegin', `<strong>${ok ? help.ui.quizRight : help.ui.quizWrong}</strong> `); x.hidden = false; }
    if (ok) f.querySelectorAll('.opt').forEach((b) => { b.disabled = true; }); else op.disabled = true; return undefined;
  }
  const a = at('a[href]');
  if (a && !a.target && !e.metaKey && !e.ctrlKey && !e.shiftKey && e.button === 0) {
    const raw = a.getAttribute('href');
    const url = raw.startsWith('#') ? `${here}${raw}` : abs(raw);
    if (a.dataset.setlang) { prefs.lang = a.dataset.setlang; save(); }
    if (url.startsWith(base)) { e.preventDefault(); return open(url); }
  }
  if (pop && !at('.pop')) closePop();
  return undefined;
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (pop) closePop(true); else if (sheet) closeSheet(); }
  if (e.key === '/' && !sheet && !/INPUT|TEXTAREA/.test(document.activeElement.tagName)) { e.preventDefault(); openSearch(document.querySelector('[data-act=search]')); }
  if (e.key === 'Tab' && sheet) { const f = [...sheet.querySelectorAll('a,button,input')]; if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f.at(-1).focus(); } else if (!e.shiftKey && document.activeElement === f.at(-1)) { e.preventDefault(); f[0].focus(); } }
});
addEventListener('scroll', () => { if (pop && innerWidth > 640 && from) { const b = from.getBoundingClientRect(); if (b.bottom < 0 || b.top > innerHeight) closePop(); } }, { passive: true });
matchMedia('(prefers-color-scheme: dark)').addEventListener?.('change', () => live.forEach((x) => x.redraw()));

// na porta de entrada, abre no idioma escolhido antes ou no do aparelho
if (here.replace(/index\.html$/, '') === base) {
  const want = prefs.lang || LANGS.find((l) => (navigator.language || '').toLowerCase().startsWith(l)) || 'en';
  open(`${base}${want}/index.html`, 'replace');
} else wake();
if ('serviceWorker' in navigator && location.protocol === 'https:' && !/claude/.test(location.hostname) && window.top === window) navigator.serviceWorker.register(`${base}sw.js`).catch(() => {});
