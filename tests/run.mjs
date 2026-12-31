// Testes sem navegador: o livro monta, os links existem e a física das simulações bate com valores conhecidos.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tridiag, radial } from '../js/sims/quantum.js';
import { STRUCT, atoms, neighbours } from '../js/sims/lib3d.js';
import { lines } from '../js/sims/powder.js';
import { cubeSum } from '../js/sims/crystals.js';
import { cellOf } from '../js/sims/crystals.js';
import * as S from '../js/sims/spins.js';
import { FSS } from '../js/sims/fss-data.js';
import { ou } from '../js/sims/stat3.js';
let ok = 0; const bad = [];
const is = (name, got, want, tol) => { if (Math.abs(got - want) <= tol) ok++; else bad.push(`${name}: ${got}, esperado ${want} ± ${tol}`); };
const yes = (name, v) => { if (v) ok++; else bad.push(name); };

// ---- montagem
const out = execFileSync('node', ['scripts/build.mjs'], { encoding: 'utf8' }); console.log(out.split('\n')[0]);
// ---- links internos e âncoras
const pages = {}; for (const l of ['pt', 'en', 'es']) for (const f of readdirSync(`dist/${l}`)) if (f.endsWith('.html')) pages[`${l}/${f}`] = readFileSync(`dist/${l}/${f}`, 'utf8');
yes('mesmo número de páginas por idioma', new Set(['pt', 'en', 'es'].map((l) => Object.keys(pages).filter((p) => p.startsWith(l)).length)).size === 1);
for (const [p, html] of Object.entries(pages)) {
  const ids = new Set([...html.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])); yes(`${p}: um h1`, (html.match(/<h1/g) || []).length === 1); yes(`${p}: ids repetidos`, ids.size === [...html.matchAll(/ id="([^"]+)"/g)].length);
  for (const [, h] of html.matchAll(/href="([^"]+)"/g)) { if (/^(https?:|mailto:|data:)/.test(h)) continue; const [f, a] = h.split('#'); const dir = p.split('/')[0]; const full = f ? new URL(f, `http://x/${dir}/`).pathname.slice(1) : p; yes(`${p}: link ${h}`, existsSync(`dist/${full}`)); if (a && pages[full]) yes(`${p}: âncora ${h}`, new RegExp(` id="${a}"`).test(pages[full])); }
}
// ---- mecânica quântica
const HB = 0.0380998212; const solve = (V, L, N, k) => { const h = L / (N + 1); return tridiag(Array.from({ length: N }, (_, i) => 2 * HB / h ** 2 + V(-L / 2 + (i + 1) * h, h)), -HB / h ** 2, k).vals; };
solve(() => 0, 1, 500, 4).forEach((e, i) => is(`poço infinito, nível ${i + 1}`, e, HB * Math.PI ** 2 * (i + 1) ** 2, 0.001 * (i + 1) ** 4));
const soft = (x, h) => { let m = 0; for (let q = 0; q < 8; q++) m += Math.abs(x + h * ((q + 0.5) / 8 - 0.5)) < 0.5 ? 0 : 5; return m / 8; };
// raízes exatas de k tan(kL/2) = κ e -k cot(kL/2) = κ, por bissecção em programa separado
[0.27180, 1.07740, 2.37921, 4.05934].forEach((e, i) => is(`poço finito, nível ${i + 1}`, solve(soft, 6, 500, 4)[i], e, 0.004));
for (const [n, l] of [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [3, 2]]) { let s = 0; const d = 0.002; for (let r = d / 2; r < 60; r += d) s += (r * radial(n, l, r)) ** 2 * d; is(`hidrogênio ${n},${l} normalizado`, s, 1, 1e-4); }
// ---- cristais
const near = { sc: 6, bcc: 8, fcc: 12, hcp: 12, diamond: 4, nacl: 6, cscl: 8, graphene: 3 };
for (const [k, n] of Object.entries(near)) is(`vizinhos em ${k}`, neighbours(STRUCT[k]).n, n, 0); yes('átomos na célula cfc desenhada', atoms(STRUCT.fcc, 1).length === 14);
is('Madelung do NaCl', cubeSum(10), 1.747565, 2e-4);
const area = (p) => Math.abs(p.reduce((s, a, i) => { const b = p[(i + 1) % p.length]; return s + a[0] * b[1] - a[1] * b[0]; }, 0)) / 2;
for (const [q, g] of [[1, 60], [1, 90], [1.4, 75], [0.8, 110]]) { const a = [2.46, 0]; const b = [2.46 * q * Math.cos(g * Math.PI / 180), 2.46 * q * Math.sin(g * Math.PI / 180)]; is(`Wigner-Seitz ${q} ${g}`, area(cellOf(a, b)), Math.abs(a[0] * b[1]), 1e-6); }
// silício em pó: ângulos pela lei de Bragg e intensidades medidas (NBS Circular 539, v. 2)
const si = lines('Si', 1.5406, 0.5); const pk = (h) => si.find((o) => o.hkl.join('') === h);
for (const [h, tt, I] of [['111', 28.44, 100], ['220', 47.30, 60], ['311', 56.12, 35], ['400', 69.13, 8], ['331', 76.37, 13], ['422', 88.03, 17], ['511', 94.95, 9]]) { is(`Si ${h}, ângulo`, pk(h).tt, tt, 0.03); is(`Si ${h}, intensidade`, pk(h).I, I, 5); }
yes('Si não tem 200 nem 222', !si.some((o) => ['200', '222'].includes(o.hkl.join('')) && o.I > 0.5));
// ---- física estatística: cada simulação contra um resultado exato ou uma contagem completa
const mean = (a) => a.reduce((x, y) => x + y, 0) / a.length;
{ // Ising 4 × 4: todos os 65 536 estados, contra os três algoritmos
  const T = 2.5; const N = 16; const sp = new S.Ising(4, S.rng(1)); let z = 0; let e = 0; let m = 0; for (let c = 0; c < 65536; c++) { for (let i = 0; i < N; i++) sp.s[i] = c >> i & 1 ? 1 : -1; const E = sp.e() * N; const w = Math.exp(-E / T); z += w; e += w * E / N; m += w * Math.abs(sp.m); } e /= z; m /= z;
  for (const [name, go] of [['Metropolis', (g) => g.sweep(T)], ['Glauber', (g) => g.sweep(T, 0, true)], ['Wolff', (g) => g.wolff(T)]]) { const g = new S.Ising(4, S.rng(7)); let a = 0; let b = 0; const n = 60000; for (let k = 0; k < n; k++) { go(g); a += g.e(); b += Math.abs(g.m); } is(`Ising 4×4 ${name}, energia`, a / n, e, 0.012); is(`Ising 4×4 ${name}, |m|`, b / n, m, 0.01); }
}
for (const T of [1.8, 2.1]) { const g = new S.Ising(32, S.rng(3), 'cold'); let a = 0; let b = 0; for (let k = 0; k < 1200; k++) { g.sweep(T); if (k >= 200) { a += g.e() / 1000; b += Math.abs(g.m) / 1000; } } is(`Ising T=${T}, energia de Onsager`, a, S.onsagerE(T), 0.012); is(`Ising T=${T}, magnetização de Yang`, b, S.onsagerM(T), 0.012); }
is('temperatura crítica da rede quadrada', S.TC2, 2.269185, 1e-6); is('energia em T_c', S.onsagerE(S.TC2), -Math.SQRT2, 1e-6);
for (const [T, h] of [[1, 0.1], [0.5, 0.05], [2, 0.5]]) { const c = S.chain(T, h); const F = (H) => T * Math.log(S.chain(T, H).l1); is(`cadeia T=${T}, m = −dF/dh`, (F(h + 1e-4) - F(h - 1e-4)) / 2e-4, c.m, 1e-5); is(`cadeia T=${T}, amostra`, mean([...S.chainSample(400000, T, h, S.rng(5))]), c.m, 0.02); }
is('cadeia, alcance em T=1', S.chain(1, 0).xi, 3.6727, 1e-3);
{ const run = (q, T) => { const g = new S.Potts(32, q, S.rng(2), 'cold'); let a = 0; for (let k = 0; k < 900; k++) { g.sweep(T); if (k >= 150) a += g.e() / 750; } return a; }; is('Potts q=2 é o Ising disfarçado', run(2, 0.9), (S.onsagerE(1.8) - 2) / 2, 0.01); is('Potts, T_c de q=2', 2 * S.TCP(2), S.TC2, 1e-9); is('Potts, T_c de q=10', S.TCP(10), 0.7012, 1e-4); }
{ const g = new S.XY(24, S.rng(4), false); let a = 0; for (let k = 0; k < 500; k++) { g.sweep(0.2); if (k >= 100) a += g.e() / 400; } is('XY frio: ondas de rotação, −2 + T/2 + …', a, -1.895, 0.012); const h = new S.XY(24, S.rng(4)); for (let k = 0; k < 30; k++) h.sweep(1.5); const v = h.vortices(); yes('XY quente tem vórtices', v.length > 20); is('XY: as voltas somam zero', v.reduce((t, o) => t + o[2], 0), 0, 0); }
{ const L = 8; const s = new Int8Array(L * L); const R = S.rng(9); const o = Array.from({ length: L * L }, () => (R() < 0.6 ? 1 : 0)); const c = S.clusters(o, L); const seen = new Int8Array(L * L); let n = 0; let big = 0; for (let i = 0; i < L * L; i++) { if (!o[i] || seen[i]) continue; n++; let sz = 0; const st = [i]; seen[i] = 1; while (st.length) { const k = st.pop(); sz++; const x = k % L; for (const j of [x ? k - 1 : -1, x < L - 1 ? k + 1 : -1, k - L, k + L]) if (j >= 0 && j < L * L && o[j] && !seen[j]) { seen[j] = 1; st.push(j); } } big = Math.max(big, sz); } void s; is('ilhas contadas de dois jeitos', c.size.size, n, 0); is('maior ilha', c.bs, big, 0); }
{ const f = (p) => { const R = S.rng(11); let n = 0; for (let k = 0; k < 60; k++) if (S.clusters(Array.from({ length: 6400 }, () => R() < p), 80).span >= 0) n++; return n / 60; }; is('percolação abaixo do limiar', f(0.5), 0, 0.03); is('percolação no limiar', f(0.592746), 0.5, 0.2); is('percolação acima do limiar', f(0.7), 1, 0.03); }
{ const R = S.rng(6); const d = Array.from({ length: 4 }, () => S.directed(S.PDP, 6000, 600, R).den); const at = (t) => mean(d.map((x) => mean(x.slice(t - 5, t + 5)))); is('percolação dirigida, expoente δ', Math.log(at(40) / at(500)) / Math.log(500 / 40), 0.1595, 0.025); }
{ const p = S.oneStep(() => 20, (n) => n, 80); is('nascer e morrer: média', p.reduce((t, v, n) => t + n * v, 0), 20, 1e-6); is('nascer e morrer: variância', p.reduce((t, v, n) => t + (n - 20) ** 2 * v, 0), 20, 1e-4); const g = S.gillespie(() => 20, (n) => n, 20, 1500, S.rng(8), 1e6); let a = 0; for (let k = 1; k < g.length; k++) a += g[k - 1][1] * (g[k][0] - g[k - 1][0]); is('Gillespie: média no tempo', a / (g.at(-1)[0] - g[0][0]), 20, 0.5); }
{ const R = S.rng(10); let a = 0; const n = 20000; for (let k = 0; k < n; k++) { let q = [0, S.gauss(R)]; for (let j = 0; j < 6; j++) q = ou(q[0], q[1], 0.5, 2, 1, R); a += q[0] ** 2 / n; } is('Langevin: deslocamento quadrático', a, S.msd1(3, 1, 2), 0.06); }
for (const tau of [0.05, 1, 4]) is(`Jarzynski, aperto em ${tau}`, -Math.log(mean(S.trapWork(1, 5, tau, 6000, S.rng(12), 0.01).map((w) => Math.exp(-w)))), 0.5 * Math.log(5), 0.05);
{ // vidro 4 × 4: energia mínima por contagem completa, contra o recozimento
  const g = new S.Glass(4, S.rng(13)); let lo = 9; for (let c = 0; c < 65536; c++) { for (let i = 0; i < 16; i++) g.s[i] = c >> i & 1 ? 1 : -1; lo = Math.min(lo, g.e()); } let hi = 9; for (let r = 0; r < 5; r++) { for (let k = 0; k < 400; k++) g.sweep(2 * (1 - k / 400)); hi = Math.min(hi, g.e()); } is('vidro: o recozimento acha o mínimo', hi, lo, 1e-9); is('vidro: número par de quadrados frustrados', g.frustrated().length % 2, 0, 0);
}
{ const R = S.rng(14); const rec = (load) => { const n = 300; const P = Array.from({ length: Math.round(load * n) }, () => Array.from({ length: n }, () => (R() < 0.5 ? 1 : -1))); const W = S.hebb(P); let t = 0; for (let k = 0; k < 6; k++) { const s = P[k].map((v) => (R() < 0.1 ? -v : v)); for (let j = 0; j < 15 && S.recall(W, s, R); j++); t += S.overlap(s, P[k]) / 6; } return t; }; yes('memória abaixo da capacidade', rec(0.06) > 0.98); yes('memória acima da capacidade', rec(0.35) < 0.8); }
{ const N = 200000; const tc = S.tcTrap(N); is('condensado a meia T_c', S.trap(N, tc / 2), 0.875, 0.03); yes('quase nada condensado acima de T_c', S.trap(N, 1.1 * tc) < 0.001); }
{ const at = (L, i) => FSS[L].reduce((a, b) => (Math.abs(b[0] - S.TC2) < Math.abs(a[0] - S.TC2) ? b : a))[i]; const xs = [8, 16, 32, 64]; const slope = (i) => { const y = xs.map((L) => Math.log(at(L, i))); const x = xs.map(Math.log); const mx = mean(x); const my = mean(y); return x.reduce((t, v, k) => t + (v - mx) * (y[k] - my), 0) / x.reduce((t, v) => t + (v - mx) ** 2, 0); }; is('escala finita, γ/ν', slope(4), 1.75, 0.05); is('escala finita, −β/ν', slope(1), -0.125, 0.015); }
console.log(`${ok} verificações certas, ${bad.length} erradas`); bad.slice(0, 40).forEach((b) => console.log(`  ${b}`)); process.exit(bad.length ? 1 : 0);
