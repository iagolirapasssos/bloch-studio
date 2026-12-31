// Cristal girando e o padrão de difração de elétrons desta orientação (teoria cinemática).
import { palette } from '../kit.js';
import { STRUCT, atoms, rotX, rotY, mul, app, ball } from './lib3d.js';
const LAMBDA = 0.0251; // angstrom, elétrons de 200 keV
const MAT = { si: ['diamond', 5.431, 14, 14], nacl: ['nacl', 5.64, 11, 17], cu: ['fcc', 3.615, 29, 29], w: ['bcc', 3.165, 74, 74] };
const cache = {};
// nós da rede recíproca com o quadrado do fator de estrutura; f(g) aproximado por Z/(1+(g/gs)^2)^2
function nodes(m) {
  if (cache[m]) return cache[m];
  const [st, a, z0, z1] = MAT[m]; const s = STRUCT[st]; const out = []; const M = Math.floor(2.2 * a / 1.0);
  for (let h = -M; h <= M; h++) for (let k = -M; k <= M; k++) for (let l = -M; l <= M; l++) {
    const g = Math.sqrt(h * h + k * k + l * l) / a; if (!g || g > 1.55) continue; let re = 0; let im = 0;
    for (const b of s.basis) { const f = (b[3] ? z1 : z0) / (1 + (g / 0.75) ** 2) ** 2; const p = 2 * Math.PI * (h * b[0] + k * b[1] + l * b[2]); re += f * Math.cos(p); im += f * Math.sin(p); }
    const I = re * re + im * im; if (I > 1e-6) out.push([h / a, k / a, l / a, I]);
  }
  const top = Math.max(...out.map((o) => o[3])); out.forEach((o) => { o[3] /= top; }); return (cache[m] = out);
}
export function paint(x, box, m, R, thick, col, dark) {
  const [bx, by, bw, bh] = box; const c = Math.min(bw, bh) / 2; const cx = bx + bw / 2; const cy = by + bh / 2; const scale = c * 0.94 / 1.55; let seen = 0;
  x.save(); x.beginPath(); x.arc(cx, cy, c, 0, 7); x.clip(); const bg = x.createRadialGradient(cx, cy, 0, cx, cy, c); bg.addColorStop(0, '#2a5a3a'); bg.addColorStop(0.35, '#123a35'); bg.addColorStop(1, '#0a262c'); x.fillStyle = bg; x.fillRect(bx, by, bw, bh);
  x.globalCompositeOperation = 'lighter';
  const spot = (sx, sy, I) => { const r = 3 + 12 * Math.sqrt(I); const g = x.createRadialGradient(sx, sy, 0, sx, sy, r); g.addColorStop(0, `rgba(240,255,200,${Math.min(1, I * 1.4 + 0.15)})`); g.addColorStop(0.3, `rgba(190,240,95,${Math.min(0.9, I + 0.08)})`); g.addColorStop(1, 'rgba(120,200,80,0)'); x.fillStyle = g; x.fillRect(sx - r, sy - r, 2 * r, 2 * r); };
  spot(cx, cy, 1);
  for (const [a, b, d, I] of nodes(m)) { const g = app(R, [a, b, d]); const err = g[2] + (LAMBDA / 2) * (a * a + b * b + d * d); const u = Math.PI * thick * err; const w = Math.abs(u) < 1e-4 ? 1 : (Math.sin(u) / u) ** 2; const J = I * w; if (J > 0.0006) { spot(cx + g[0] * scale, cy - g[1] * scale, Math.min(1, J ** 0.55)); seen++; } }
  x.restore(); x.beginPath(); x.arc(cx, cy, c, 0, 7); x.lineWidth = 2; x.strokeStyle = dark ? '#ffffff30' : col.line; x.stroke(); return seen;
}
export function crystal(x, box, m, R, colors) {
  const [bx, by, bw, bh] = box; const s = STRUCT[MAT[m][0]]; const n = 2; const at = atoms(s, n); const mid = n / 2; const sc = Math.min(bw, bh) / (n * 1.95);
  const P = (p) => { const q = app(R, [p[0] - mid, p[1] - mid, p[2] - mid]); return [bx + bw / 2 + q[0] * sc, by + bh / 2 - q[1] * sc, q[2]]; };
  const E = []; const C = [0, n]; for (const a of C) for (const b of C) { E.push([[a, b, 0], [a, b, n]], [[a, 0, b], [a, n, b]], [[0, a, b], [n, a, b]]); }
  x.lineWidth = 1.2; x.strokeStyle = colors.edge; for (const [p, q] of E) { const A = P(p); const B = P(q); x.beginPath(); x.moveTo(A[0], A[1]); x.lineTo(B[0], B[1]); x.stroke(); }
  at.map((a) => ({ q: P(a.p), k: a.k })).sort((u, v) => u.q[2] - v.q[2]).forEach(({ q, k }) => { x.globalAlpha = 0.62 + 0.38 * (q[2] / (n * 0.87) + 1) / 2; ball(x, q[0], q[1], sc * (k ? 0.17 : 0.125), k ? colors.b : colors.a, '#ffffff'); }); x.globalAlpha = 1;
}
const orient = (s) => mul(rotX(s.tilt * Math.PI / 180), rotY(s.turn * Math.PI / 180));
export const laue = {
  id: 'laue',
  title: ['Difração de elétrons de um cristal', 'Electron diffraction from a crystal', 'Difracción de electrones de un cristal'],
  about: ['O feixe entra na direção do seu olhar. Arraste o cristal: só brilham os pontos cuja rede recíproca toca a esfera de Ewald. O brilho está comprimido, como em uma foto superexposta.', 'The beam travels along your line of sight. Drag the crystal: only the points whose reciprocal lattice touches the Ewald sphere light up. The brightness is compressed, as in an overexposed photograph.', 'El haz entra en la dirección de tu mirada. Arrastra el cristal: solo brillan los puntos cuya red recíproca toca la esfera de Ewald. El brillo está comprimido, como en una foto sobreexpuesta.'],
  controls: [
    { id: 'm', value: 'si', options: [['si', ['Silício', 'Silicon', 'Silicio']], ['nacl', 'NaCl'], ['cu', ['Cobre', 'Copper', 'Cobre']], ['w', ['Tungstênio', 'Tungsten', 'Wolframio']]], label: ['Material', 'Material', 'Material'], help: ['O cristal colocado no feixe, com o parâmetro de rede medido.', 'The crystal placed in the beam, with its measured lattice constant.', 'El cristal colocado en el haz, con su parámetro de red medido.'], effect: ['a posição dos pontos segue a rede; os pontos que somem seguem a base (fator de estrutura).', 'spot positions follow the lattice; missing spots follow the basis (structure factor).', 'la posición de los puntos sigue la red; los puntos que faltan siguen la base (factor de estructura).'] },
    { id: 'turn', value: 0, min: -90, max: 90, step: 1, unit: '°', label: ['Giro', 'Turn', 'Giro'], help: ['Rotação do cristal em torno do eixo vertical.', 'Rotation of the crystal around the vertical axis.', 'Rotación del cristal alrededor del eje vertical.'], effect: ['sair de um eixo de simetria apaga a maior parte dos pontos; voltar a 0° ou ±45° mostra eixos simples.', 'leaving a symmetry axis switches most spots off; 0° and ±45° show simple axes.', 'salir de un eje de simetría apaga la mayor parte de los puntos; 0° y ±45° muestran ejes simples.'] },
    { id: 'tilt', value: 0, min: -90, max: 90, step: 1, unit: '°', label: ['Inclinação', 'Tilt', 'Inclinación'], help: ['Rotação do cristal em torno do eixo horizontal.', 'Rotation of the crystal around the horizontal axis.', 'Rotación del cristal alrededor del eje horizontal.'], effect: ['igual ao giro: escolhe que plano da rede recíproca o feixe corta.', 'like the turn: it chooses which plane of the reciprocal lattice the beam cuts.', 'igual que el giro: elige qué plano de la red recíproca corta el haz.'] },
    { id: 'thick', value: 30, min: 10, max: 300, step: 10, unit: 'Å', label: ['Espessura da amostra', 'Sample thickness', 'Espesor de la muestra'], help: ['Caminho do feixe dentro do cristal.', 'Path of the beam inside the crystal.', 'Camino del haz dentro del cristal.'], effect: ['quanto mais fina, mais tolerante fica a condição de difração e mais pontos aparecem; mais grossa, menos pontos.', 'the thinner it is, the more tolerant the diffraction condition and the more spots appear; thicker, fewer spots.', 'cuanto más fina, más tolerante es la condición de difracción y más puntos aparecen; más gruesa, menos puntos.'] },
  ],
  readouts: [{ id: 'n', label: ['Pontos visíveis', 'Visible spots', 'Puntos visibles'], help: ['Quantos nós da rede recíproca passam o limite de brilho nesta orientação.', 'How many reciprocal lattice nodes pass the brightness threshold in this orientation.', 'Cuántos nodos de la red recíproca superan el umbral de brillo en esta orientación.'] }],
  height: (w) => (w > 560 ? w * 0.5 : w * 1.9),
  draw(g, s) { const R = orient(s); const wide = g.w > 560; const a = wide ? [0, 0, g.w / 2, g.h] : [0, 0, g.w, g.h / 2]; const b = wide ? [g.w / 2 + 6, 10, g.w / 2 - 20, g.h - 20] : [10, g.h / 2, g.w - 20, g.h / 2 - 10]; crystal(g.x, a, s.m, R, { a: g.col.a, b: g.col.b, edge: g.col.soft }); const n = paint(g.x, b, s.m, R, s.thick, g.col); return { n: g.n(n, 0) }; },
  pointer(k, p, d, s) { if (k !== 'move') return; s.turn = Math.max(-90, Math.min(90, Math.round(s.turn + d[0] * 0.45))); s.tilt = Math.max(-90, Math.min(90, Math.round(s.tilt + d[1] * 0.45))); },
};
// versão da capa: gira sozinha até alguém pegar
export function hero(el, lang) {
  const cv = document.createElement('canvas'); el.replaceChildren(cv); cv.setAttribute('role', 'img'); const s = { turn: 3.1, tilt: 2.9 }; let held = false; let on = true; let raf = 0; let t0 = 0; const still = matchMedia('(prefers-reduced-motion: reduce)').matches; let phase = 0;
  const draw = () => { const w = el.clientWidth; if (!w) return; const h = Math.round(w * 0.52); const r = Math.min(2, devicePixelRatio || 1); if (cv.width !== Math.round(w * r)) { cv.width = Math.round(w * r); cv.height = Math.round(h * r); } const x = cv.getContext('2d'); x.setTransform(r, 0, 0, r, 0, 0); x.clearRect(0, 0, w, h); const R = orient(s); crystal(x, [0, 0, w * 0.5, h], 'nacl', R, { a: '#c9f26b', b: '#e5673a', edge: '#ffffff55' }); paint(x, [w * 0.52, 4, w * 0.47, h - 8], 'nacl', R, 22, palette(), true); };
  const loop = (t) => { if (!cv.isConnected) return; if (!held && !still) { phase += Math.min(0.05, (t - (t0 || t)) / 1000); s.turn = 9 * Math.sin(phase * 0.17 + 0.35); s.tilt = 6 * Math.sin(phase * 0.23 + 0.5); draw(); } t0 = t; if (on) raf = requestAnimationFrame(loop); };
  let last; cv.addEventListener('pointerdown', (e) => { held = true; last = [e.clientX, e.clientY]; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', (e) => { if (!last) return; s.turn += (e.clientX - last[0]) * 0.4; s.tilt += (e.clientY - last[1]) * 0.4; last = [e.clientX, e.clientY]; draw(); }); for (const n of ['pointerup', 'pointercancel']) cv.addEventListener(n, () => { last = null; });
  const ro = new ResizeObserver(draw); ro.observe(el); const io = new IntersectionObserver((e) => { cancelAnimationFrame(raf); on = e[0].isIntersecting; t0 = 0; if (on) raf = requestAnimationFrame(loop); }); io.observe(cv); draw();
  return { redraw: draw, destroy() { on = false; cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); } };
}
