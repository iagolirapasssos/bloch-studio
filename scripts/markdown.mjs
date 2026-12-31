// Texto do livro -> HTML. Pequeno de propósito: só o que os capítulos usam.
// [[termo|texto]] vira botão de ajuda; [@fonte] vira citação; $...$ é KaTeX; ::: abre um bloco.
import katex from 'katex';

export const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const tex = (src, display = false) => katex.renderToString(src.replace(/\\AA/g, '\\text{\\AA}'), { displayMode: display, throwOnError: true, strict: 'error', output: 'htmlAndMathml', trust: false });
export const slugify = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/<[^>]+>/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);

export function inline(src, cx) {
  const keep = [];
  const hold = (html) => `\u0001${keep.push(html) - 1}\u0002`;
  let s = src
    .replace(/`([^`]+)`/g, (_, c) => hold(`<code>${esc(c)}</code>`))
    .replace(/\$([^$]+)\$/g, (_, t) => {
      try { return hold(`<span class="m${t.length > 34 ? ' long' : ''}">${tex(t)}</span>`); } catch (e) { cx.fail(`LaTeX: ${t} (${e.message})`); return ''; }
    })
    .replace(/\[\[([a-z0-9-]+)(?:\|([^\]]+))?\]\]/g, (_, id, text) => {
      const term = cx.term(id);
      return term ? hold(`<button type="button" class="term" data-term="${id}">${inline(text || term, cx)}<span class="q" aria-hidden="true">?</span></button>`) : '';
    })
    .replace(/\[@([^\]]+)\]/g, (_, list) => hold(`<span class="cite">[${list.split(';').map((k) => { const n = cx.cite(k.trim().replace(/^@/, '')); return `<a href="#ref-${n}" data-ref="${n}">${n}</a>`; }).join(', ')}]</span>`))
    .replace(/\{eq:([a-z0-9-]+)\}/g, (_, id) => { const n = cx.eqNumber(id); return hold(`<a href="#eq-${id}">(${n})</a>`); })
    .replace(/\{ch:([a-z0-9-]+)\}/g, (_, id) => hold(cx.chapterLink(id)));
  s = esc(s)
    .replace(/k_B/g, 'k<sub>B</sub>')
    .replace(/\[([^\]]+)\]\((https?:[^)\s]+|[a-z0-9-]+\.html(?:#[a-z0-9-]+)?)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`)
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/(^|[^*])\*([^*]+)\*/g, '$1<em>$2</em>');
  for (let i = 0; i < 3; i++) s = s.replace(/\u0001(\d+)\u0002/g, (_, n) => keep[n]);
  return s;
}

const ICON = { idea: 'lightbulb', care: 'warning', story: 'history_edu', vello: 'experiment', deep: 'function', check: 'fact_check', try: 'touch_app' };

export function blocks(src, cx) {
  const lines = src.replace(/\r/g, '').split('\n');
  const out = [];
  let i = 0;
  const grab = () => { const body = []; let depth = 1; i++; while (i < lines.length) { if (/^:::\s*$/.test(lines[i])) { depth--; if (!depth) break; } else if (/^:::\w/.test(lines[i])) depth++; body.push(lines[i]); i++; } i++; return body.join('\n'); };
  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) { i++; continue; }
    let m;
    if ((m = /^(#{2,3}) (.+?)(?:\s*\{#([a-z0-9-]+)\})?$/.exec(line))) {
      const id = m[3] || slugify(m[2]);
      if (m[1].length === 2) cx.heads.push({ id, text: m[2].replace(/\$[^$]+\$/g, '').replace(/[*`]/g, '') });
      out.push(`<h${m[1].length} id="${id}">${inline(m[2], cx)}</h${m[1].length}>`);
      i++;
    } else if ((m = /^:::eq ([a-z0-9-]+)\s*$/.exec(line))) { out.push(cx.equation(m[1])); i++; } else if ((m = /^:::sim ([a-z0-9-]+)\s*$/.exec(line))) { out.push(cx.sim(m[1])); i++; } else if ((m = /^:::(idea|care|story|vello|deep|check|try)(?: (.+))?$/.exec(line))) {
      const [, kind, title] = m;
      const body = blocks(grab(), cx);
      const head = `<span class="ms" aria-hidden="true">${ICON[kind]}</span><span>${inline(title || cx.ui[kind], cx)}</span>`;
      out.push(kind === 'deep'
        ? `<details class="box deep"><summary>${head}</summary><div>${body}</div></details>`
        : `<aside class="box ${kind}"><p class="box-title">${head}</p>${body}</aside>`);
    } else if ((m = /^:::steps(?: (.+))?$/.exec(line))) {
      const steps = grab().split(/\n(?=\d+\. )/).map((x) => x.replace(/^\d+\. /, '').trim()).filter(Boolean);
      out.push(`<section class="steps"><p class="box-title"><span class="ms" aria-hidden="true">calculate</span><span>${inline(m[1] || cx.ui.steps, cx)}</span></p><ol>${steps.map((s) => {
        const [body, why] = s.split(/\n\? /);
        return `<li><div>${blocks(body, cx)}</div>${why ? `<details class="why"><summary><span class="q" aria-hidden="true">?</span>${cx.ui.why}</summary>${blocks(why, cx)}</details>` : ''}</li>`;
      }).join('')}</ol></section>`);
    } else if (/^:::quiz\s*$/.test(line)) {
      const qs = grab().split(/\n(?=\? )/).map((x) => x.trim()).filter(Boolean);
      out.push(`<section class="quiz" data-quiz>${qs.map((q, n) => {
        const rows = q.split('\n');
        const opts = rows.slice(1).filter((r) => /^[-+] /.test(r)).map((r) => { const [t, e = ''] = r.slice(2).split(' | '); return { ok: r[0] === '+', t, e }; });
        if (opts.filter((o) => o.ok).length !== 1) cx.fail(`quiz sem uma resposta certa: ${rows[0]}`);
        if (opts.some((o) => !o.e)) cx.fail(`quiz sem explicação: ${rows[0]}`);
        return `<fieldset data-q="${n}"><legend>${inline(rows[0].slice(2), cx)}</legend>${opts.map((o) => `<button type="button" class="opt" data-ok="${o.ok ? 1 : 0}"><span class="ms" aria-hidden="true"></span><span><span class="opt-t">${inline(o.t, cx)}</span><span class="opt-e" hidden>${inline(o.e, cx)}</span></span></button>`).join('')}</fieldset>`;
      }).join('')}</section>`);
    } else if ((m = /^\$\$(.+)\$\$\s*$/.exec(line))) {
      try { out.push(`<div class="math" tabindex="0">${tex(m[1], true)}</div>`); } catch (e) { cx.fail(`LaTeX: ${m[1]} (${e.message})`); }
      i++;
    } else if (/^```/.test(line)) {
      const lang = line.slice(3).trim();
      const code = [];
      i++;
      while (i < lines.length && !/^```/.test(lines[i])) code.push(lines[i++]);
      i++;
      out.push(`<div class="code"><button type="button" class="copy" data-copy><span class="ms" aria-hidden="true">content_copy</span>${cx.ui.copy}</button><pre tabindex="0"><code data-lang="${esc(lang)}">${esc(code.join('\n'))}</code></pre></div>`);
    } else if (/^\|/.test(line)) {
      const rows = [];
      while (i < lines.length && /^\|/.test(lines[i])) rows.push(lines[i++].slice(1, -1).split('|').map((c) => c.trim()));
      const [head, , ...body] = rows;
      out.push(`<div class="table"><table><thead><tr>${head.map((c) => `<th scope="col">${inline(c, cx)}</th>`).join('')}</tr></thead><tbody>${body.map((r) => `<tr>${r.map((c, k) => (k ? `<td>${inline(c, cx)}</td>` : `<th scope="row">${inline(c, cx)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`);
    } else if (/^(- |\d+\. )/.test(line)) {
      const ol = /^\d/.test(line);
      const items = [];
      while (i < lines.length && /^(- |\d+\. |  )/.test(lines[i])) { if (/^ {2}/.test(lines[i])) items[items.length - 1] += ` ${lines[i].trim()}`; else items.push(lines[i].replace(/^(- |\d+\. )/, '')); i++; }
      out.push(`<${ol ? 'ol' : 'ul'}>${items.map((t) => `<li>${inline(t, cx)}</li>`).join('')}</${ol ? 'ol' : 'ul'}>`);
    } else {
      const para = [];
      while (i < lines.length && lines[i].trim() && !/^(#{2,3} |:::|```|\$\$|\||- |\d+\. )/.test(lines[i])) para.push(lines[i++]);
      if (!para.length) { cx.fail(`linha não entendida: ${line}`); i++; continue; }
      out.push(`<p>${inline(para.join(' '), cx)}</p>`);
    }
  }
  return out.join('\n');
}
