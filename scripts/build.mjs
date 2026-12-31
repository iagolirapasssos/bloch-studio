import { createHash } from 'node:crypto';
// Monta o site em dist/: uma página de verdade por capítulo e idioma, já com as fórmulas prontas.
// node scripts/build.mjs          monta
// node scripts/build.mjs --check  só confere
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { inline, blocks, tex, esc } from './markdown.mjs';
import { UI } from '../content/data/ui.mjs';
import { BOOK, VELLO } from '../content/data/book.mjs';
import { GLOSSARY } from '../content/data/glossary.mjs';
import { SYMBOLS } from '../content/data/symbols.mjs';
import { EQUATIONS } from '../content/data/equations.mjs';
import { REFS } from '../content/data/refs.mjs';
import { SIMS } from '../js/sims/index.js';
const num = (t, L) => (L === 1 ? t.replaceAll('{,}', '.') : t); // vírgula decimal vira ponto em inglês

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const SITE = process.env.SITE_URL || 'https://iagolirapasssos.github.io/bloch-studio/';
const VELLO_URL = 'https://iagolirapasssos.github.io/vello-tb/';
export const LANGS = ['pt', 'en', 'es'];
const TAG = { pt: 'pt-BR', en: 'en', es: 'es' };
const NAMES = { pt: 'Português', en: 'English', es: 'Español' };
const VERSION = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8')).version;
const problems = [];
const warn = [];

const flat = BOOK.flatMap((p, pi) => p.ch.map((c) => ({ ...c, part: p, pi })));
flat.forEach((c, i) => { c.n = i + 1; });
const bySlug = Object.fromEntries(flat.map((c) => [c.slug, c]));
const usedTerms = new Set();
const usedRefs = new Map();
const usedEq = new Set();
const usedSim = new Map();
const search = { pt: [], en: [], es: [] };

function front(src) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(src);
  const meta = { goals: [] };
  for (const l of m[1].split('\n')) { if (/^- /.test(l)) meta.goals.push(l.slice(2)); else { const [k, ...v] = l.split(':'); if (v.join(':').trim()) meta[k.trim()] = v.join(':').trim(); } }
  return [meta, src.slice(m[0].length)];
}

function context(lang, slug) {
  const L = LANGS.indexOf(lang);
  const cites = [];
  const eqs = [];
  const sims = [];
  const terms = new Set();
  const at = `${lang}/${slug}`;
  const cx = {
    heads: [], cites, eqs, sims, terms,
    ui: Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v[L]])),
    fail: (m) => problems.push(`${at}: ${m}`),
    term: (id) => {
      const g = GLOSSARY[id];
      if (!g) { cx.fail(`termo sem explicação: ${id}`); return ''; }
      usedTerms.add(id); terms.add(id);
      return g.t[L];
    },
    cite: (id) => {
      if (!REFS[id]) { cx.fail(`fonte desconhecida: ${id}`); return 0; }
      if (!cites.includes(id)) cites.push(id);
      if (!usedRefs.has(id)) usedRefs.set(id, new Set());
      usedRefs.get(id).add(slug);
      return cites.indexOf(id) + 1;
    },
    eqNumber: (id) => { if (!EQUATIONS[id]) { cx.fail(`fórmula desconhecida: ${id}`); return '?'; } const k = eqs.indexOf(id); return `${bySlug[slug].n}.${(k < 0 ? eqs.push(id) - 1 : k) + 1}`; },
    chapterLink: (id) => { const c = bySlug[id]; if (!c) { cx.fail(`capítulo desconhecido: ${id}`); return ''; } return c.ready ? `<a href="${id}.html">${esc(c.t[L])}</a>` : `<em>${esc(c.t[L])}</em>`; },
    equation: (id) => {
      const e = EQUATIONS[id];
      if (!e) { cx.fail(`fórmula desconhecida: ${id}`); return ''; }
      usedEq.add(id);
      for (const s of e.sym) if (!SYMBOLS[s]) cx.fail(`símbolo sem explicação: ${s} em ${id}`);
      const n = cx.eqNumber(id);
      return `<figure class="eq" id="eq-${id}"><div class="eq-body" tabindex="0">${tex(num(e.tex, L), true)}</div><figcaption><span class="eq-n">(${n})</span><button type="button" class="help" data-eq="${id}" aria-label="${cx.ui.explainEq} ${n}"><span class="q" aria-hidden="true">?</span></button></figcaption></figure>`;
    },
    sim: (id) => {
      const s = SIMS[id];
      if (!s) { cx.fail(`simulação desconhecida: ${id}`); return ''; }
      sims.push(id);
      if (!usedSim.has(id)) usedSim.set(id, slug);
      return simShell(id, L, cx.ui);
    },
  };
  return cx;
}
const simShell = (id, L, ui) => `<section class="sim" data-sim="${id}" aria-label="${ui.simulation}: ${esc(SIMS[id].title[L])}"><header><span class="ms" aria-hidden="true">tune</span><h3>${esc(SIMS[id].title[L])}</h3></header><p class="sim-about">${esc(SIMS[id].about[L])}</p><div class="sim-body"></div></section>`;

const icon = (n) => `<span class="ms" aria-hidden="true">${n}</span>`;

function refItem(id, n, L, ui) {
  const r = REFS[id];
  const how = { full: ui.readFull, part: ui.readPart, abstract: ui.readAbstract, page: ui.readPage, meta: ui.readMeta }[r.read];
  if (!how) problems.push(`fonte ${id}: falta dizer o que foi lido`);
  const url = r.doi ? `https://doi.org/${r.doi}` : r.url;
  return `<li${n ? ` id="ref-${n}" value="${n}"` : ''}><span class="ref-a">${esc(r.a)}</span> <cite>${esc(r.t)}</cite>${r.j ? ` ${esc(r.j)}` : ''}${r.y ? ` (${r.y})` : ''}. <a href="${esc(url)}" target="_blank" rel="noopener">${esc(r.doi ? `doi:${r.doi}` : url.replace(/^https?:\/\//, '').replace(/\/$/, ''))}</a>${r.open ? ` · <a href="${esc(r.open)}" target="_blank" rel="noopener">${esc(r.open.replace(/^https?:\/\//, ''))}</a>` : ''} <span class="read rd-${r.read}">${how}</span></li>`;
}

function page({ lang, file, title, desc, main, kind, slug = '', extra = '' }) {
  const L = LANGS.indexOf(lang);
  const ui = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v[L]]));
  const up = file.includes('/') ? '../' : '';
  const name = file.split('/').pop();
  const alt = LANGS.map((l) => `<link rel="alternate" hreflang="${TAG[l]}" href="${SITE}${l}/${name === 'index.html' ? '' : name}">`).join('');
  return `<!DOCTYPE html>
<html lang="${TAG[lang]}" data-lang="${lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="claude:search" content="Interactive textbook on solid state physics in Portuguese, English and Spanish. Chapters with formulas, question-mark buttons that explain each term and symbol, live simulations, quizzes and cited sources. Reads like a book, with a contents list, glossary and search.">
<meta name="description" content="${esc(desc)}">
<meta name="theme-color" content="#0d2b33">
<link rel="canonical" href="${SITE}${lang}/${name === 'index.html' ? '' : name}">${alt}<link rel="alternate" hreflang="x-default" href="${SITE}">
<meta property="og:type" content="${kind === 'chapter' ? 'article' : 'website'}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="${SITE}icon-512.png">
<link rel="icon" href="${up}favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="${up}icon-192.png"><link rel="manifest" href="${up}manifest.json">
<link rel="preload" href="${up}fonts/icons.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${up}css/katex.css"><link rel="stylesheet" href="${up}css/styles.css">
<script>try{const p=JSON.parse(localStorage.getItem('bloch')||'{}');const r=document.documentElement;if(p.theme)r.dataset.theme=p.theme;if(p.size)r.style.setProperty('--read',p.size);if(p.wide)r.classList.add('wide')}catch(e){}</script>
</head>
<body data-kind="${kind}" data-slug="${slug}">
<a class="skip" href="#main">${ui.skip}</a>
<header class="top"><a class="brand" href="${up}${lang}/index.html"><span class="mark" aria-hidden="true"></span><span>Bloch Studio</span></a>
<nav class="links" aria-label="${ui.menu}"><a href="${up}${lang}/index.html#contents">${ui.contents}</a><a href="${up}${lang}/simulations.html">${ui.sims}</a><a href="${up}${lang}/glossary.html">${ui.glossary}</a><a href="${up}${lang}/sources.html">${ui.sources}</a></nav>
<div class="acts"><button type="button" class="ib" data-act="search" aria-label="${ui.search}">${icon('search')}</button><button type="button" class="ib" data-act="prefs" aria-label="${ui.reading}">${icon('format_size')}</button><button type="button" class="ib only-s" data-act="menu" aria-label="${ui.menu}">${icon('menu')}</button>
<div class="langs" role="group" aria-label="${ui.language}">${LANGS.map((l) => `<a href="${up}${l}/${name}" data-setlang="${l}" hreflang="${TAG[l]}" lang="${TAG[l]}" aria-label="${NAMES[l]}"${l === lang ? ' aria-current="true"' : ''}>${l.toUpperCase()}</a>`).join('')}</div></div></header>
<main id="main" tabindex="-1" data-slug="${slug}" data-kind="${kind}" data-title="${esc(title)}">${main}</main>
<footer class="foot"><p>${ui.footer}</p><p>${ui.reviewNote}</p></footer>
<script type="module" src="${up}js/app.js"></script>${extra}
</body>
</html>
`;
}

const files = {};
const put = (f, s) => { files[f] = s; };

// ---------- capítulos ----------
const shape = {};
for (const lang of LANGS) {
  const L = LANGS.indexOf(lang);
  const ui = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v[L]]));
  for (const ch of flat.filter((c) => c.ready)) {
    const src = join(ROOT, 'content', lang, `${ch.slug}.md`);
    if (!existsSync(src)) { problems.push(`${lang}/${ch.slug}: falta o texto`); continue; }
    const [meta, body] = front(readFileSync(src, 'utf8'));
    const cx = context(lang, ch.slug);
    const lead = meta.lead ? `<p class="lead">${inline(meta.lead, cx)}</p>` : (cx.fail('falta lead'), '');
    const goals = meta.goals.map((g) => `<li>${inline(g, cx)}</li>`).join('');
    const html = blocks(body, cx);
    if (/[\u{1F300}-\u{1FAFF}\u2600-\u26FF]/u.test(body)) cx.fail('emoji no texto');
    if (/ [—–] /.test(body)) warn.push(`${lang}/${ch.slug}: travessão no texto`);
    if (cx.cites.length < 3) cx.fail(`só ${cx.cites.length} fontes`);
    const words = body.replace(/\$[^$]+\$/g, ' x ').split(/\s+/).length;
    (shape[ch.slug] ??= {})[lang] = { eq: cx.eqs.join(), sims: cx.sims.join(), cites: [...cx.cites].sort().join(), heads: cx.heads.length, quiz: (html.match(/<fieldset/g) || []).length, terms: [...cx.terms].sort().join(), words };
    const ready = flat.filter((c) => c.ready);
    const k = ready.indexOf(ch);
    const near = (c, dir) => c ? `<a class="go ${dir}" href="${c.slug}.html" rel="${dir}"><span>${dir === 'prev' ? ui.prev : ui.next}</span><strong>${esc(c.t[L])}</strong></a>` : '<span></span>';
    const main = `<div class="read-grid">
<nav class="side" aria-label="${ui.contents}"><p class="side-part">${ui.part} ${ch.pi + 1}<br><strong>${esc(ch.part.t[L])}</strong></p><ol>${ch.part.ch.map((c) => c.ready ? `<li><a href="${c.slug}.html" data-ch="${c.slug}"${c.slug === ch.slug ? ' aria-current="page"' : ''}>${esc(c.t[L])}</a></li>` : `<li class="soon">${esc(c.t[L])}</li>`).join('')}</ol><a class="all" href="index.html#contents">${icon('toc')}${ui.contents}</a></nav>
<article class="chapter">
<header class="ch-head"><p class="where">${ui.part} ${ch.pi + 1}, ${esc(ch.part.t[L])}</p><h1>${esc(ch.t[L])}</h1>${lead}<p class="meta">${icon('schedule')}${Math.max(5, Math.round(words / 170))} ${ui.minutes}</p><div class="goals"><p>${ui.goals}</p><ul>${goals}</ul></div></header>
${html}
<section class="refs" aria-labelledby="refs-h"><h2 id="refs-h">${ui.refs}</h2><p class="small">${ui.refsNote}</p><ol>${cx.cites.map((id, n) => refItem(id, n + 1, L, ui)).join('')}</ol></section>
<div class="finish"><button type="button" class="btn" data-done="${ch.slug}">${icon('check_circle')}<span>${ui.markDone}</span></button></div>
<nav class="near" aria-label="${ui.chapter}">${near(ready[k - 1], 'prev')}${near(ready[k + 1], 'next')}</nav>
</article>
<nav class="toc" aria-label="${ui.onThis}"><p>${ui.onThis}</p><ol>${cx.heads.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join('')}</ol></nav></div>`;
    put(`${lang}/${ch.slug}.html`, page({ lang, file: `${lang}/${ch.slug}.html`, title: `${ch.t[L]} | Bloch Studio`, desc: ch.s[L], main, kind: 'chapter', slug: ch.slug }));
    search[lang].push({ k: 'c', t: ch.t[L], s: ch.s[L], u: `${ch.slug}.html`, x: cx.heads.map((h) => h.text).join(' · ') });
  }
}
for (const [slug, by] of Object.entries(shape)) {
  for (const key of ['eq', 'sims', 'cites', 'heads', 'quiz', 'terms']) {
    const vals = LANGS.filter((l) => by[l]).map((l) => String(by[l][key]));
    if (new Set(vals).size > 1) problems.push(`${slug}: ${key} diferente entre os idiomas\n    ${LANGS.map((l, i) => `${l}: ${vals[i]}`).join('\n    ')}`);
  }
}

// ---------- início, glossário, simulações, fontes ----------
const readyCount = flat.filter((c) => c.ready).length;
for (const lang of LANGS) {
  const L = LANGS.indexOf(lang);
  const ui = Object.fromEntries(Object.entries(UI).map(([k, v]) => [k, v[L]]));
  const first = flat.find((c) => c.ready);
  const parts = BOOK.map((p, i) => {
    const n = p.ch.filter((c) => c.ready).length;
    return `<section class="part${n ? '' : ' later'}" id="part-${p.id}"><header><span class="pn">${i + 1}</span><div><h3>${esc(p.t[L])}</h3><p>${esc(p.s[L])}</p></div></header><ol>${p.ch.map((c) => c.ready
      ? `<li><a href="${c.slug}.html" data-ch="${c.slug}"><strong>${esc(c.t[L])}</strong><span>${esc(c.s[L])}</span></a></li>`
      : `<li class="soon"><strong>${esc(c.t[L])}</strong><span>${esc(c.s[L])}</span></li>`).join('')}</ol>${n < p.ch.length ? `<p class="soon-n">${icon('edit_note')}${ui.soon}: ${p.ch.length - n} ${ui.of} ${p.ch.length}</p>` : ''}</section>`;
  }).join('');
  const home = `<section class="hero"><div class="hero-in"><div class="hero-t"><h1>${esc(ui.tagline)}</h1><p>${esc(ui.intro)}</p><div class="cta"><a class="btn hot" href="${first.slug}.html" data-start><span>${ui.start}</span>${icon('arrow_forward')}</a><p class="prog" data-prog hidden></p></div></div><div class="hero-sim" data-hero aria-label="${esc(ui.heroCaption)}"><div class="hero-c"></div><p>${esc(ui.heroCaption)}</p></div></div></section>
<section class="how"><h2>${ui.howTitle}</h2><div>${[1, 2, 3].map((n) => `<div><h3>${n === 1 ? `<span class="q" aria-hidden="true">?</span>` : icon(n === 2 ? 'tune' : 'menu_book')}${ui[`how${n}`]}</h3><p>${ui[`how${n}t`]}</p></div>`).join('')}</div></section>
<section class="contents" id="contents"><h2>${ui.contents}</h2><p class="small">${flat.length} ${lang === 'en' ? 'chapters' : 'capítulos'}, ${readyCount} ${ui.readyMany}</p><div class="parts">${parts}</div></section>
<section class="ide"><div><h2>${ui.velloTitle}</h2><p>${ui.velloText}</p><a class="btn" href="${VELLO_URL}" target="_blank" rel="noopener">${ui.velloOpen}${icon('open_in_new')}</a></div><ul>${VELLO.map((v) => `<li><a href="${VELLO_URL}#project=${v.key}" target="_blank" rel="noopener"><strong>${esc(v.t[L])}</strong><span>${esc(v.s[L])}</span></a></li>`).join('')}</ul></section>`;
  put(`${lang}/index.html`, page({ lang, file: `${lang}/index.html`, title: `Bloch Studio | ${ui.tagline}`, desc: ui.description, main: home, kind: 'home' }));

  const plain = context(lang, first.slug);
  const gl = Object.entries(GLOSSARY).map(([id, g]) => ({ id, t: g.t[L], d: inline(g.d[L], plain), e: g.e ? inline(g.e[L], plain) : '', ch: g.ch })).sort((a, b) => a.t.localeCompare(b.t, TAG[lang]));
  put(`${lang}/glossary.html`, page({ lang, file: `${lang}/glossary.html`, title: `${ui.glossary} | Bloch Studio`, desc: ui.allTerms, kind: 'glossary', main: `<div class="wrap"><h1>${ui.glossary}</h1><p class="lead">${ui.allTerms}</p><label class="find">${icon('search')}<span class="sr">${ui.search}</span><input id="gl-find" type="search" placeholder="${ui.search}" autocomplete="off"></label><dl class="gl">${gl.map((g) => `<div id="t-${g.id}"><dt>${esc(g.t)}</dt><dd>${g.d}${g.e ? ` <span class="eff"><strong>${ui.ifChanges}:</strong> ${g.e}</span>` : ''}${g.ch && bySlug[g.ch]?.ready ? ` <a href="${g.ch}.html">${esc(bySlug[g.ch].t[L])}</a>` : ''}</dd></div>`).join('')}</dl></div>` }));
  gl.forEach((g) => search[lang].push({ k: 't', t: g.t, s: g.d.replace(/<[^>]+>/g, '').slice(0, 120), id: g.id }));

  put(`${lang}/simulations.html`, page({ lang, file: `${lang}/simulations.html`, title: `${ui.sims} | Bloch Studio`, desc: ui.allSims, kind: 'sims', main: `<div class="wrap wide-w"><h1>${ui.sims}</h1><p class="lead">${ui.allSims}</p>${[...usedSim].map(([id, slug]) => `<div class="sim-entry" id="sim-${id}">${simShell(id, L, ui)}<p class="small">${ui.simUsed} <a href="${slug}.html">${esc(bySlug[slug].t[L])}</a></p></div>`).join('')}</div>` }));
  [...usedSim.keys()].forEach((id) => search[lang].push({ k: 's', t: SIMS[id].title[L], s: SIMS[id].about[L], u: `simulations.html#sim-${id}` }));

  put(`${lang}/sources.html`, page({ lang, file: `${lang}/sources.html`, title: `${ui.sources} | Bloch Studio`, desc: ui.allSources, kind: 'sources', main: `<div class="wrap"><h1>${ui.sources}</h1><p class="lead">${ui.allSources}</p><p class="small">${ui.refsNote}</p><ol class="refs all-refs">${[...usedRefs.keys()].sort((a, b) => REFS[a].a.localeCompare(REFS[b].a)).map((id) => refItem(id, 0, L, ui)).join('')}</ol></div>` }));

  // explicações dos botões "?"
  const help = { ui: { ...ui }, terms: {}, eq: {}, sym: {}, chapters: Object.fromEntries(flat.map((c) => [c.slug, { t: c.t[L], r: c.ready ? 1 : 0 }])), search: search[lang] };
  for (const g of gl) help.terms[g.id] = { t: g.t, d: g.d, e: g.e || undefined, ch: g.ch };
  for (const id of usedEq) {
    const e = EQUATIONS[id];
    help.eq[id] = { m: tex(num(e.tex, L), true), n: inline(e.note[L], plain), s: e.sym };
    for (const s of e.sym) { const y = SYMBOLS[s]; if (y && !help.sym[s]) help.sym[s] = { m: tex(num(y.tex, L)), n: y.n[L], d: inline(y.d[L], plain), u: y.u ? tex(num(y.u, L)) : '', e: inline(y.e[L], plain) }; }
  }
  put(`js/data/help-${lang}.json`, JSON.stringify(help));
}
// porta de entrada: escolhe o idioma do aparelho
put('index.html', page({ lang: 'pt', file: 'index.html', title: `Bloch Studio | ${UI.tagline[0]}`, desc: UI.description[0], main: files['pt/index.html'].match(/<main[^>]*>([\s\S]*)<\/main>/)[1].replace(/href="([a-z0-9-]+\.html)/g, 'href="pt/$1'), kind: 'home' }));

// ---------- conferências ----------
const triple = (o, where) => { if (!Array.isArray(o) || o.length !== 3 || o.some((x) => typeof x !== 'string' || !x.trim())) problems.push(`${where}: faltam idiomas`); };
Object.entries(UI).forEach(([k, v]) => triple(v, `ui.${k}`));
BOOK.forEach((p) => { triple(p.t, p.id); triple(p.s, p.id); p.ch.forEach((c) => { triple(c.t, c.slug); triple(c.s, c.slug); }); });
Object.entries(GLOSSARY).forEach(([k, g]) => { triple(g.t, `glossário ${k}`); triple(g.d, `glossário ${k}`); if (g.e) triple(g.e, `glossário ${k}`); if (g.ch && !bySlug[g.ch]) problems.push(`glossário ${k}: capítulo ${g.ch}`); });
Object.entries(SYMBOLS).forEach(([k, g]) => { triple(g.n, `símbolo ${k}`); triple(g.d, `símbolo ${k}`); triple(g.e, `símbolo ${k}`); });
Object.entries(EQUATIONS).forEach(([k, g]) => { triple(g.note, `fórmula ${k}`); if (!usedEq.has(k)) warn.push(`fórmula sem uso: ${k}`); });
Object.entries(SIMS).forEach(([k, s]) => { triple(s.title, `sim ${k}`); triple(s.about, `sim ${k}`); s.controls.forEach((c) => { triple(c.label, `sim ${k}.${c.id}`); triple(c.help, `sim ${k}.${c.id} ajuda`); triple(c.effect, `sim ${k}.${c.id} efeito`); }); (s.readouts || []).forEach((r) => { triple(r.label, `sim ${k} leitura`); triple(r.help, `sim ${k} leitura ajuda`); }); if (!usedSim.has(k)) warn.push(`simulação sem uso: ${k}`); });
Object.keys(REFS).forEach((k) => { if (!usedRefs.has(k)) warn.push(`fonte sem uso: ${k}`); });
Object.keys(GLOSSARY).forEach((k) => { if (!usedTerms.has(k)) warn.push(`termo sem uso no texto: ${k}`); });

const words = LANGS.map((l) => `${l} ${Object.values(shape).reduce((a, s) => a + (s[l]?.words || 0), 0)}`).join(', ');
console.log(`${readyCount}/${flat.length} capítulos; palavras: ${words}; ${usedEq.size} fórmulas; ${Object.keys(GLOSSARY).length} termos; ${usedSim.size} simulações; ${usedRefs.size} fontes`);
if (warn.length) console.log(`avisos:\n  ${warn.join('\n  ')}`);
if (problems.length) { console.error(`problemas:\n  ${[...new Set(problems)].join('\n  ')}`); process.exit(1); }
if (process.argv.includes('--check')) process.exit(0);

rmSync(DIST, { recursive: true, force: true });
mkdirSync(DIST, { recursive: true });
for (const d of ['js', 'css', 'fonts']) cpSync(join(ROOT, d), join(DIST, d), { recursive: true });
for (const f of readdirSync(join(ROOT, 'static'))) cpSync(join(ROOT, 'static', f), join(DIST, f));
for (const [f, s] of Object.entries(files)) { mkdirSync(dirname(join(DIST, f)), { recursive: true }); writeFileSync(join(DIST, f), s); }
const walk = (d, b = '') => readdirSync(join(DIST, d), { withFileTypes: true }).flatMap((e) => e.isDirectory() ? walk(join(d, e.name), `${b}${e.name}/`) : [`${b}${e.name}`]);
const all = walk('').filter((f) => f !== 'sw.js' && !f.includes('licencas/') && f !== 'LICENSE.txt');
const sw = readFileSync(join(ROOT, 'static', 'sw.js'), 'utf8').replace('__VERSION__', `${VERSION}-${all.reduce((h, f) => h.update(f).update(readFileSync(join(DIST, f))), createHash('sha256')).digest('hex').slice(0, 12)}`).replace('__ASSETS__', JSON.stringify(all.filter((f) => !/^(en|es)\//.test(f) && !/help-(en|es)/.test(f)).map((f) => `./${f}`)));
writeFileSync(join(DIST, 'sw.js'), sw);
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${all.filter((f) => /^(pt|en|es)\/.*html$/.test(f)).map((f) => `<url><loc>${SITE}${f.replace(/index\.html$/, '')}</loc></url>`).join('')}</urlset>\n`);
writeFileSync(join(DIST, '.nojekyll'), '');
console.log(`dist/: ${all.length + 3} arquivos`);
