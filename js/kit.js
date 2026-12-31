// Peças comuns das simulações: controles com "?", tela, eixos e curvas.
// Uma simulação declara controles, leituras e uma função draw(g, s, extra); o resto é daqui.
export const css = (el, n) => getComputedStyle(el).getPropertyValue(n).trim();
export function palette() {
  const r = document.documentElement;
  const o = {};
  for (const [k, v] of Object.entries({ ink: '--ink', soft: '--soft', line: '--line', paper: '--paper', panel: '--panel', a: '--a', b: '--b', c: '--c', d: '--d', deep: '--deep', glow: '--glow' })) o[k] = css(r, v);
  return o;
}
const FONT = "'Hanken',system-ui,sans-serif";
export class G {
  constructor(ctx, w, h, col, lang) { this.x = ctx; this.w = w; this.h = h; this.col = col; this.lang = lang; this.small = w < 520; }
  t(a) { return Array.isArray(a) ? a[this.lang] : a; }
  text(s, x, y, { size = 14, color = this.col.soft, align = 'left', base = 'alphabetic', bold = false, halo = false } = {}) {
    const c = this.x; c.font = `${bold ? 650 : 450} ${size}px ${FONT}`; c.textAlign = align; c.textBaseline = base;
    if (halo) { c.lineWidth = 4; c.strokeStyle = this.col.paper; c.lineJoin = 'round'; c.strokeText(this.t(s), x, y); }
    c.fillStyle = color; c.fillText(this.t(s), x, y);
  }
  line(pts, color, width = 2, dash = []) { const c = this.x; c.beginPath(); let on = false; for (const p of pts) { if (!p || !Number.isFinite(p[1])) { on = false; continue; } if (on) c.lineTo(p[0], p[1]); else c.moveTo(p[0], p[1]); on = true; } c.setLineDash(dash); c.lineWidth = width; c.strokeStyle = color; c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke(); c.setLineDash([]); }
  dot(x, y, r, color, ring = true) { const c = this.x; c.beginPath(); c.arc(x, y, r, 0, 7); c.fillStyle = color; c.fill(); if (ring) { c.lineWidth = 2; c.strokeStyle = this.col.paper; c.stroke(); } }
  poly(pts, fill, stroke, width = 1.5) { const c = this.x; c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.lineWidth = width; c.strokeStyle = stroke; c.stroke(); } }
  arrow(x1, y1, x2, y2, color, width = 2.5) { const a = Math.atan2(y2 - y1, x2 - x1); const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return; const k = Math.min(11, L * 0.6); this.line([[x1, y1], [x2 - Math.cos(a) * k * 0.7, y2 - Math.sin(a) * k * 0.7]], color, width); this.poly([[x2, y2], [x2 - k * Math.cos(a - 0.42), y2 - k * Math.sin(a - 0.42)], [x2 - k * Math.cos(a + 0.42), y2 - k * Math.sin(a + 0.42)]], color); }
  // eixos: devolve px(x), py(y) e guarda a área para o cursor
  axes({ box = [0, 0, this.w, this.h], x, y, xl, yl, xt, yt, log = false, xlog = false, grid = true, xf, yf, right = 14 }) {
    const [bx, by, bw, bh] = box;
    const pad = { l: yl === undefined ? 14 : 52, r: right, t: 26, b: 44 };
    const X = bx + pad.l; const Y = by + pad.t; const W = bw - pad.l - pad.r; const H = bh - pad.t - pad.b;
    const fx = xlog ? Math.log10 : (v) => v; const fy = log ? Math.log10 : (v) => v;
    const px = (v) => X + W * (fx(v) - fx(x[0])) / (fx(x[1]) - fx(x[0]));
    const py = (v) => Y + H * (1 - (fy(v) - fy(y[0])) / (fy(y[1]) - fy(y[0])));
    const nice = (a, b, n) => { const s = (b - a) / n; const p = 10 ** Math.floor(Math.log10(s)); const st = [1, 2, 2.5, 5, 10].find((k) => k * p >= s * 0.999) * p; const o = []; for (let v = Math.ceil(a / st - 1e-9) * st; v <= b + st * 1e-6; v += st) o.push(Math.abs(v) < st * 1e-9 ? 0 : v); return o; };
    const dec = (a, b) => { const o = []; for (let e = Math.ceil(Math.log10(a) - 1e-9); e <= Math.log10(b) + 1e-9; e++) o.push(10 ** e); return o; };
    const c = this.x;
    let xs = xt || (xlog ? dec(...x) : nice(x[0], x[1], this.small ? 4 : 7)); let ys = yt || (log ? dec(...y) : nice(y[0], y[1], Math.max(3, Math.floor(H / 48))));
    if (log && !yt) while (ys.length > H / 34) ys = ys.filter((_, i) => i % 2 === 0);
    if (xlog && !xt) while (xs.length > W / 56) xs = xs.filter((_, i) => i % 2 === 0);
    const num = (v, all, lg) => { if (lg) { const e = Math.round(Math.log10(v)); return Math.abs(e) < 4 ? this.n(v, Math.max(0, -e)) : `10${sup(e)}`; } const step = all.length > 1 ? Math.abs(all[1] - all[0]) : 1; return this.n(v, Math.max(0, Math.min(6, -Math.floor(Math.log10(step) + 1e-9) + (String(+step.toPrecision(3)).replace(/^0\.0*|\.|0+$/g, '').length > 1 && step < 10 ? 1 : 0)))); };
    if (yl !== undefined) for (const v of ys) { const t = Array.isArray(v) ? v : [v, yf ? yf(v) : num(v, ys, log)]; const yy = py(t[0]); if (grid) this.line([[X, yy], [X + W, yy]], this.col.line, 1); this.text(t[1], X - 8, yy, { size: 13, align: 'right', base: 'middle' }); }
    for (const v of xs) { const t = Array.isArray(v) ? v : [v, xf ? xf(v) : num(v, xs, xlog)]; const xx = px(t[0]); this.line([[xx, Y + H], [xx, Y + H + 5]], this.col.soft, 1); this.text(t[1], xx, Y + H + 18, { size: 13, align: 'center' }); }
    this.line([[X, Y + H], [X + W, Y + H]], this.col.soft, 1);
    if (yl) this.text(yl, bx + 4, by + 15, { size: 13, color: this.col.ink });
    if (xl) this.text(xl, X + W, Y + H + 37, { size: 13, align: 'right', color: this.col.ink });
    const clip = (fn) => { c.save(); c.beginPath(); c.rect(X, Y - 2, W, H + 4); c.clip(); fn(); c.restore(); };
    return { px, py, X, Y, W, H, clip, inv: (p) => { const u = fx(x[0]) + (fx(x[1]) - fx(x[0])) * (p - X) / W; return xlog ? 10 ** u : u; } };
  }
  curve(ax, f, x, color, width = 2, dash = [], n = 320) { const p = []; for (let i = 0; i <= n; i++) { const v = x[0] + (x[1] - x[0]) * i / n; const y = f(v); p.push(y === null || !Number.isFinite(y) ? null : [ax.px(v), Math.max(-1e5, Math.min(1e5, ax.py(y)))]); } ax.clip(() => this.line(p, color, width, dash)); }
  legend(items, x, y) { this.x.font = `450 13px ${FONT}`; const total = items.reduce((w, [n]) => w + 40 + this.x.measureText(this.t(n)).width, -16); let xx = Math.max(4, Math.min(x, this.w - total - 4)); for (const [name, color, dash] of items) { const s = this.t(name); this.line([[xx, y - 4], [xx + 18, y - 4]], color, 3, dash || []); this.text(s, xx + 24, y, { size: 13, color: this.col.ink }); xx += 40 + this.x.measureText(s).width; } }
  n(v, d) { return fmt(v, d, this.lang); }
}
const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹' };
export const sup = (e) => String(e).split('').map((c) => SUP[c]).join('');
export function fmt(v, d, lang = 0) {
  if (!Number.isFinite(v)) return '∞';
  const a = Math.abs(v);
  if (d === undefined) {
    if (a !== 0 && (a >= 1e5 || a < 1e-3)) { let e = Math.floor(Math.log10(a)); let m = v / 10 ** e; if (Math.abs(m).toFixed(2) === '10.00') { m /= 10; e++; } return `${m.toFixed(2).replace('.', lang === 1 ? '.' : ',')} × 10${sup(e)}`; }
    d = a >= 100 ? 0 : a >= 10 ? 1 : a >= 1 ? 2 : 3;
  }
  const s = v.toFixed(d).replace(/^-(0(\.0*)?)$/, '$1');
  return (lang === 1 ? s : s.replace('.', ',')).replace('-', '−');
}

// k_B vira k com B subscrito, sem abrir espaço para HTML vindo do texto
export const rich = (t) => { const f = document.createDocumentFragment(); String(t).split('k_B').forEach((x, i) => { if (i) { const b = document.createElement('sub'); b.textContent = 'B'; f.append('k', b); } f.append(x); }); return f; };
export function mount(root, sim, lang, ui, showHelp) {
  const body = root.querySelector('.sim-body') || root;
  const key = sim.controls.map((c) => [c.id, c.value]);
  const s = Object.fromEntries(key);
  body.replaceChildren();
  const cv = document.createElement('canvas');
  cv.setAttribute('role', 'img');
  cv.setAttribute('aria-label', sim.about[lang]);
  body.append(cv);
  const mem = sim.create ? sim.create(s) : {};
  const outs = document.createElement('div'); outs.className = 'sim-out'; const outEl = {};
  const q = (label, help, effect) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'hq'; b.setAttribute('aria-label', `${ui.help}: ${label}`); b.innerHTML = '<span class="q" aria-hidden="true">?</span>'; b.addEventListener('click', () => showHelp(b, { title: label, text: help, effect })); return b; };
  for (const r of sim.readouts || []) { const d = document.createElement('div'); const l = document.createElement('span'); l.className = 'lab'; l.append(rich(r.label[lang]), q(r.label[lang], r.help[lang], '')); const o = document.createElement('output'); d.append(l, o); outs.append(d); outEl[r.id] = o; }
  if (sim.readouts?.length) body.append(outs);
  const ctl = document.createElement('div'); ctl.className = 'sim-ctl';
  const sync = [];
  sim.controls.forEach((c, i) => {
    const d = document.createElement('div'); d.className = c.options?.length > 4 ? 'ctl wide' : 'ctl'; const head = document.createElement('div'); head.className = 'lab';
    const id = `${sim.id}-${c.id}-${i}-${Math.random().toString(36).slice(2, 6)}`; const name = c.label[lang];
    if (c.options) {
      const n = document.createElement('span'); n.className = 'name'; n.id = id; n.textContent = name; head.append(n, q(name, c.help[lang], c.effect[lang]));
      const seg = document.createElement('div'); seg.className = 'seg'; seg.setAttribute('role', 'group'); seg.setAttribute('aria-labelledby', id);
      c.options.forEach(([v, t]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = Array.isArray(t) ? t[lang] : t; b.addEventListener('click', () => { s[c.id] = v; changed(c.id); }); seg.append(b); sync.push(() => b.setAttribute('aria-pressed', String(s[c.id] === v))); });
      d.append(head, seg);
    } else {
      const l = document.createElement('label'); l.htmlFor = id; l.textContent = name; const o = document.createElement('output'); o.htmlFor = id; head.append(l, q(name, c.help[lang], c.effect[lang]), o);
      const r = document.createElement('input'); r.type = 'range'; r.id = id; r.min = c.min; r.max = c.max; r.step = c.step; r.addEventListener('input', () => { s[c.id] = Number(r.value); changed(c.id); }); d.append(head, r);
      sync.push(() => { r.value = s[c.id]; const t = c.show ? c.show(s[c.id], lang) : `${fmt(s[c.id], c.dec ?? (String(c.step).split('.')[1] || '').length, lang)}${c.unit ? `${/^[°%]/.test(c.unit) ? '' : '\u00a0'}${c.unit}` : ''}`; o.textContent = t; r.setAttribute('aria-valuetext', t); });
    }
    ctl.append(d);
  });
  body.append(ctl);
  const foot = document.createElement('div'); foot.className = 'sim-foot'; body.append(foot);
  let play = false; let raf = 0; let t0 = 0; let time = 0; let visible = true;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let pb;
  if (sim.animate) { pb = document.createElement('button'); pb.type = 'button'; pb.dataset.play = ''; pb.addEventListener('click', () => { play = !play; label(); loop(); }); foot.append(pb); }
  const label = () => { if (pb) pb.innerHTML = `<span class="ms" aria-hidden="true">${play ? 'pause' : 'play_arrow'}</span>${play ? ui.pause : ui.play}`; };
  for (const a of sim.actions || []) { const b = document.createElement('button'); b.type = 'button'; b.textContent = a.label[lang]; b.addEventListener('click', () => { a.run(s, mem); draw(); }); foot.append(b); }
  const rb = document.createElement('button'); rb.type = 'button'; rb.innerHTML = `<span class="ms" aria-hidden="true">restart_alt</span>${ui.reset}`; rb.addEventListener('click', () => { Object.assign(s, Object.fromEntries(key)); time = 0; if (sim.create) { Object.keys(mem).forEach((k) => delete mem[k]); Object.assign(mem, sim.create(s)); } changed('*'); }); foot.append(rb);
  let ax = 0;
  function draw() {
    const w = cv.clientWidth || body.clientWidth; if (!w) return;
    const h = Math.round(sim.height ? sim.height(w) : Math.max(280, Math.min(400, w * 0.6))); const dpr = Math.min(2, devicePixelRatio || 1);
    if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) { cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr); cv.style.height = `${h}px`; }
    const c = cv.getContext('2d'); c.setTransform(dpr, 0, 0, dpr, 0, 0); c.clearRect(0, 0, w, h);
    const g = new G(c, w, h, palette(), lang);
    const r = sim.draw(g, s, { time, mem, hover: ax }) || {};
    for (const k in r) if (outEl[k]) outEl[k].textContent = r[k];
  }
  function changed(id) { sim.change?.(s, mem, id); sync.forEach((f) => f()); draw(); }
  function loop() { cancelAnimationFrame(raf); t0 = 0; if (!play || !visible) return; const step = (t) => { if (!cv.isConnected) return; if (t0) time += Math.min(0.05, (t - t0) / 1000); t0 = t; sim.step?.(s, mem); draw(); raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); }
  if (sim.pointer) {
    cv.classList.add('drag'); let down = false; let last;
    const at = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
    cv.addEventListener('pointerdown', (e) => { down = true; last = at(e); cv.setPointerCapture(e.pointerId); sim.pointer('down', last, [0, 0], s, mem, cv.clientWidth, cv.clientHeight); draw(); });
    cv.addEventListener('pointermove', (e) => { if (!down) return; const p = at(e); sim.pointer('move', p, [p[0] - last[0], p[1] - last[1]], s, mem, cv.clientWidth, cv.clientHeight); last = p; sync.forEach((f) => f()); draw(); });
    for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { down = false; sim.pointer('up', last, [0, 0], s, mem, cv.clientWidth, cv.clientHeight); });
  } else if (sim.hover) {
    const mv = (e) => { ax = e.clientX - cv.getBoundingClientRect().left; draw(); };
    cv.addEventListener('pointermove', mv); cv.addEventListener('pointerdown', mv); cv.addEventListener('pointerleave', () => { ax = 0; draw(); });
  }
  const ro = new ResizeObserver(() => draw()); ro.observe(body);
  const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; loop(); }); io.observe(cv);
  label(); sync.forEach((f) => f()); draw();
  if (sim.animate && sim.autoplay && !still) { play = true; label(); loop(); }
  document.fonts?.ready.then(draw);
  return { redraw: draw, destroy() { play = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); } };
}
