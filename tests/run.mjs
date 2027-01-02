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
import * as B from '../js/sims/tb.js';
import { fitError, fitbands } from '../js/sims/tbs.js';
import * as LA from '../js/sims/la.js';
import * as QM from '../js/sims/qm.js';
import * as DF from '../js/sims/dft.js';
import { tbError } from '../js/sims/dfts.js';
import { EOS, SIB } from '../js/sims/dft-data.js';
import * as PH from '../js/sims/ph.js';
import * as MT from '../js/sims/mat.js';
import * as RS from '../js/sims/res.js';
import * as EM from '../js/sims/em.js';
import { MOTT, MAGIC } from '../js/sims/mat-data.js';
import { SIDOS, QHA } from '../js/sims/ph-data.js';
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
// ---- álgebra linear
{ const g = LA.gauss([[2, 1, -1, 8], [-3, -1, 2, -11], [-2, 1, 2, -3]]); [2, 3, -1].forEach((v, i) => is(`Gauss, incógnita ${i + 1}`, g.R[i][3][0] / g.R[i][3][1], v, 0)); yes('Gauss: uma solução', g.kind === 'one' && g.rank === 3); yes('Gauss: sem solução', LA.gauss([[1, 1, 1], [2, 2, 3]]).kind === 'none'); yes('Gauss: infinitas', LA.gauss([[1, 1, 1], [2, 2, 2]]).kind === 'many'); }
{ const R = LA.expm2([[0, -1], [1, 0]], 1); is('exponencial de matriz: cosseno', R[0][0], Math.cos(1), 1e-12); is('exponencial de matriz: seno', R[1][0], Math.sin(1), 1e-12); }
{ const A = [[3, 0], [4, 5]]; const s = LA.svd(A); is('SVD, maior', s[0].s, 3 * Math.sqrt(5), 1e-8); is('SVD, menor', s[1].s, Math.sqrt(5), 1e-8); is('SVD refaz a matriz', s.reduce((t, o) => t + o.s * o.u[1] * o.v[0], 0), 4, 1e-8); }
{ const x = LA.lsq([[1, 1], [1, 2], [1, 3]], [6, 0, 0]); is('mínimos quadrados: altura', x[0], 8, 1e-10); is('mínimos quadrados: inclinação', x[1], -3, 1e-10); }
{ const v = LA.lanczos(LA.chainApply(200, new Array(200).fill(0)), 200, 200); is('Lanczos completo: menor autovalor da cadeia', Math.min(...v), -2 * Math.cos(Math.PI / 201), 1e-9); const o = new Array(200).fill(0); o[100] = -3; is('Lanczos: nível fora da banda', Math.min(...LA.lanczos(LA.chainApply(200, o), 200, 20, 3)), -Math.sqrt(13), 5e-6); }
{ const m = LA.modesOf(LA.SHAPES.tri, LA.BASES.sin, 30); is('Parseval', m.c.reduce((t, c) => t + c * c, 0) / m.norm, 1, 1e-3); is('norma do triângulo', m.norm, 2 / 3, 1e-5); }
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
{ // elétrons e tight binding: resultados exatos ou publicados
  const [n, e, m, rho] = [8.47e28, 1.602176634e-19, 9.1093837139e-31, 1.678e-8]; is('tempo entre colisões do cobre (fs)', m / (n * e * e * rho) * 1e15, 25, 0.1); for (const [k, ef, g] of [['Na', 3.24, 1.094], ['K', 2.12, 1.668], ['Cu', 7.03, 0.505], ['Al', 11.67, 0.912], ['Be', 14.35, 0.5]]) { const M = B.METALS[k]; is(`energia de Fermi ${k}`, B.fermiE(M[2]), ef, 0.02); is(`gama livre ${k}`, B.gammaFree(M[1], B.fermiE(M[2])), g, 0.012); }
  for (const V of [1, 3, 12]) { const b = B.kpBands(V, 0.1, 0.5, 14, 40); yes(`Kronig-Penney ${V} eV: gaps abertos e crescentes`, Math.min(...b[1]) > Math.max(...b[0])); } is('duas ondas: gap 2U', B.planeWaves(1, 0.05).vals[1] - B.planeWaves(1, 0.05).vals[0], 0.1, 1e-3); yes('estado de baixo é seno em x', Math.sign(B.planeWaves(1, 0.05).vecs[0][3]) !== Math.sign(B.planeWaves(1, 0.05).vecs[0][4]));
  for (const N of [2, 5, 12]) { const v = B.huckel(N, -1, false); v.forEach((x, j) => is(`fila de ${N}, nível ${j + 1}`, x, -2 * Math.cos(Math.PI * (j + 1) / (N + 1)), 1e-9)); } B.huckel(6, -1, true).forEach((x, j) => is(`benzeno ${j}`, x, [-2, -1, -1, 1, 1, 2][j], 1e-9));
  yes('SSH: estado de ponta só se v < w', Math.abs(B.sshChain(16, 0.6, 1).vals[16]) < 1e-3 && Math.abs(B.sshChain(16, 1, 0.6).vals[16]) > 0.39); is('SSH: gap', 2 * B.sshE(Math.PI, 0.6, 1), 0.8, 1e-9); yes('SSH: voltas', Math.abs(B.winding(0.6, 1)) === 1 && B.winding(1, 0.6) === 0);
  is('grafeno em Γ', B.grapheneE(0, 0, { t1: -2.7 })[1], 8.1, 1e-9); is('grafeno em M', B.grapheneE(...B.GPTS.M, { t1: -2.7 })[1], 2.7, 1e-9); is('grafeno em K', B.grapheneE(...B.GPTS.K, { t1: -2.7 })[1], 0, 1e-6); is('grafeno: gap da massa', B.grapheneE(...B.GPTS.K, { t1: -2.7, mass: 0.5 })[1], 0.5, 1e-9); is('velocidade no cone (km/s)', B.fermiV(2.7), 873.9, 0.5);
  for (const [k, g, x, d] of [['Si', 1.171, 0.73, 0], ['Ge', 0.765, 0.5, 0.5], ['GaAs', 1.55, 0, 0]]) { const b = B.voglBands(k, true, 60); is(`gap de Vogl ${k}`, b.bot - b.top, g, 0.006); is(`posição do mínimo ${k}`, b.at[0], x, 0.02); is(`posição do mínimo ${k}, y`, b.at[1], d, 1e-6); } { const e = B.voglE('Si', [1, 0, 0], true); is('silício em X com os parâmetros publicados', e[4], 1.63, 0.01); }
  for (const [N, g] of [[7, 1.267], [8, 0], [9, 0.948], [12, 0.735], [13, 0.714]]) is(`fita armchair ${N}`, B.armGap(N, 2.7), g, 1e-3); for (const [a, b, g] of [[10, 0, 0.948], [13, 0, 0.735], [6, 5, 1.016], [9, 0, 0], [5, 5, 0]]) is(`tubo (${a},${b})`, B.tube(a, b, 2.7, 121).gap, g, 4e-3);
  is('Harper 1/2', B.harperBands(1, 2)[0][0], -2 * Math.SQRT2, 1e-6); is('Harper 1/3', B.harperBands(1, 3)[0][0], -1 - Math.sqrt(3), 1e-6); yes('Harper p/q dá q bandas', [3, 5, 7, 11].every((q) => B.harperBands(2, q).length === q)); is('período de Bloch (ps)', B.blochPeriod(1e-3, 10), 0.41357, 1e-4);
  const z = { t: 2.4, u: 0, s: 0, w: 0 }; fitbands.actions[0].run(z); is('ajuste na zona inteira (meV)', fitError(z).r * 1000, 187, 2); const c = { t: 2.4, u: 0, s: 0, w: 1 }; fitbands.actions[0].run(c); is('ajuste no cone (meV)', fitError(c).r * 1000, 22, 1); is('ajuste no cone visto na zona inteira', fitError({ ...c, w: 0 }).r * 1000, 629, 5);
}
// ---- mecânica quântica em matrizes
{ const e = QM.quartic(0.1, 40); is('oscilador quártico, λ = 0,1', Array.isArray(e) || ArrayBuffer.isView(e) ? e[0] : e.E ? e.E[0] : e.vals ? e.vals[0] : e, 0.5591463, 1e-6); is('série quártica, ordem 3', QM.quarticSeries(0.01, 3), 0.5 + 0.0075 - 0.0002625 + 333 / 16 * 1e-6, 1e-12);
  const h = QM.hubbard2(4); is('Hubbard de dois átomos', h.E[0], 2 - Math.sqrt(8), 1e-12); is('Hubbard: J → 4t²/U', QM.hubbard2(200).J * 200 / 4, 1, 1e-3); is('Hubbard: dupla ocupação sem U', QM.hubbard2(0).dbl, 0.5, 1e-12);
  is('Bell quântico', QM.chsh(Math.PI / 4, 1), 2 * Math.SQRT2, 1e-12); is('Werner puro', QM.werner(1).S, 0, 1e-12); is('Werner ruído', QM.werner(0).S, 2, 1e-12); is('Werner: emaranhado acima de 1/3', QM.werner(1 / 3).C, 0, 1e-12);
  is('fase de Berry a 60°', QM.berryCone(Math.PI / 3, 400).ph, -Math.PI / 2, 1e-3); is('estrutura fina do hidrogênio (μeV)', (QM.diracE(2, 1.5, 1) - QM.diracE(2, 0.5, 1)) * 1e6, 45.28, 0.02); is('1s de Dirac (eV)', QM.diracE(1, 0.5, 1), -13.6059, 2e-3);
  const v = QM.rabiVec(1, 0, Math.PI); is('pulso π vira o spin', v[2], -1, 1e-12); is('barreira fina', QM.planeT(0.6, 0.8, 0.5), 0.273, 1e-3); is('Poisson soma 1', QM.poisson(4, 40).reduce((a, b) => a + b, 0), 1, 1e-12);
  const d = ['dist', 'sym', 'anti'].map((k) => QM.twoStats(1, 2, k).d); [0.3215, 0.196, 0.4101].forEach((w, i) => is(`distância de duas partículas, ${i}`, d[i], w, 2e-3));
  const w = QM.twoSpins(1, 0, 0); is('singleto', w[0].e, -0.75, 1e-12); is('tripleto', w[3].e, 0.25, 1e-12); const p = QM.decay(0.07, 0.1); is('regra de ouro: P(1/Γ)', p.P(1 / p.gam), Math.exp(-1), 0.02); }
// ---- eletromagnetismo: resultados exatos e o caso de referência de Bohren e Huffman
{ const f = EM.loop(EM.PLANE.line, 0, 0, 0.5, 4000); is('Gauss no plano: fio dentro', f.flux, 2 * Math.PI, 1e-5); is('Gauss no plano: fio fora', EM.loop(EM.PLANE.line, 2, 0, 0.5, 4000).flux, 0, 1e-6); is('Ampère no plano', EM.loop(EM.PLANE.wire, 0, 0, 0.7, 4000).circ, 2 * Math.PI, 1e-5); is('rotacional do deslizamento', EM.loop(EM.PLANE.shear, 1, 1, 0.5).circ, -1, 1e-9);
  const W = 41; const b = new Float64Array(W * W).fill(NaN); for (let i = 0; i < W; i++) { b[(W - 1) * W + i] = 0; b[i * W] = 0; b[i * W + W - 1] = 0; } for (let i = 0; i < W; i++) b[i] = 100; is('Laplace: uma face a 100, centro a 25', EM.laplace(W, W, b)[20 * W + 20], 25, 1e-6);
  const e = [0.4, 1.1, 1.9]; for (const z of e) { const y = EM.fluxLine(4, z, 0.3); is(`linha de D em z = ${z}`, EM.fluxFn(4, z, y), 0.3, 1e-9); } is('fluxo de D contínuo na esfera', EM.fluxFn(7, 0.6, 0.8 - 1e-9), EM.fluxFn(7, 0.6, 0.8 + 1e-9), 1e-7);
  is('par de Helmholtz', 2 * EM.coilB(0.05, 0.1, 100), 0.8 ** 1.5 * EM.MU0 * 1000, 1e-12); is('Helmholtz: curvatura nula', (() => { const B = (z) => EM.coilB(z - 0.05, 0.1, 100) + EM.coilB(z + 0.05, 0.1, 100); return (B(1e-3) + B(-1e-3) - 2 * B(0)) / B(0); })(), 0, 1e-7);
  const o = EM.rlc(10, 250e-6, 100e-12); is('RLC: frequência (MHz)', o.w0 / 2 / Math.PI / 1e6, 1.0066, 1e-4); is('RLC: Q', o.Q, 158.1, 0.1); is('RLC: meia potência', o.I(o.w0 * (1 + 0.5 / o.Q)) * 10, Math.SQRT1_2, 2e-3);
  is('Fresnel de frente', EM.fresnel(1, 1.5, 0).Rs, 0.04, 1e-12); is('Brewster', EM.fresnel(1, 1.5, Math.atan(1.5)).Rp, 0, 1e-12); yes('reflexão total', EM.fresnel(1.5, 1, 0.8).tir && !EM.fresnel(1.5, 1, 0.7).tir); is('guia WR-90 (GHz)', EM.cutoff(1, 0, 0.02286, 0.01016) / 1e9, 6.557, 1e-3);
  for (const b1 of [0.5, 0.9]) { const g = EM.gammaOf(b1); let p = 0; let s = 0; let q = 0; const N = 2000; for (let i = 0; i < N; i++) { const t = Math.PI * (i + 0.5) / N; const w = Math.sin(t) * Math.PI / N; p += EM.radPar(b1, t) * w * 2 * Math.PI; q += EM.boostE(b1, t) * w / 2; for (let j = 0; j < 40; j++) s += EM.radPerp(b1, t, Math.PI * j / 20) * w * Math.PI / 20; } const L = 8 * Math.PI / 3; is(`freada a ${b1}c: γ⁶`, p / L / g ** 6, 1, 1e-4); is(`curva a ${b1}c: γ⁴`, s / L / g ** 4, 1, 1e-4); is(`carga a ${b1}c ainda obedece a Gauss`, q, 1, 1e-4); }
  for (const w of [0.5, 1.3, 3]) is(`Kramers-Kronig em ${w}`, EM.kkReal((u) => EM.lorentz(u, 1, 1.2, 0.2)[1], w, 400, 200000), EM.lorentz(w, 1, 1.2, 0.2)[0], 1e-4);
  is('Mie, caso de Bohren e Huffman', EM.mie(1.55, 2 * Math.PI * 0.525 / 0.6328).Q, 3.10543, 2e-4); is('Mie pequeno é Rayleigh', EM.mie(1.33, 0.05).Q / EM.rayleighQ(1.33, 0.05), 1, 1e-3); is('Mie grande tende a 2', EM.mie(1.33, 200).Q, 2, 0.12);
  for (const S of [0.5, 1]) { const F = new EM.Fdtd(800, S, 2, true); for (let i = 0; i < 450 / S; i++) F.step(); is(`FDTD S=${S}: reflexão`, F.energy(0, F.mid) / F.e0, 1 / 9, 5e-4); is(`FDTD S=${S}: transmissão`, F.energy(F.mid, 800) / F.e0, 8 / 9, 2e-3); for (let i = 0; i < 2000 / S; i++) F.step(); yes(`FDTD S=${S}: a borda absorve`, F.energy(0, 800) / F.e0 < 1e-10); } { const F = new EM.Fdtd(800, 1.02, 1, true); for (let i = 0; i < 600; i++) F.step(); yes('FDTD explode acima do limite', F.max() > 1e6); }
  const [a, z] = EM.phcGaps(3.5, 1.5, 0.3)[0]; is('espelho de quarto de onda', 2 * (z - a) / (z + a), 4 / Math.PI * Math.asin(0.4), 1e-3); is('sem contraste, sem gap', EM.phcGaps(2, 2, 0.4).length, 0, 0);
  is('cavidade vazia transmite tudo', EM.cavityT(0, 0, 1, 1, 0), 1, 1e-12); is('átomo bloqueia: 1/(1 + C)²', EM.cavityT(0, 3, 1, 1, 0), 1 / 37 ** 2, 1e-12); is('Casimir a 1 μm (mPa)', EM.casimir(1e-6) * 1e3, 1.300, 1e-3); }
// ---- DFT
for (const [Z, E, tol] of [[1, -0.445671, 5e-5], [2, -2.834836, 2e-4], [3, -7.335195, 1e-3], [6, -37.425749, 2e-3], [10, -128.233481, 5e-3]]) is(`átomo LDA Z=${Z} contra o NIST`, DF.atom(Z).E, E, tol);
{ const e = (n) => DF.atom(2, n, { mix: 0.5, max: 60, tol: 1e-7, N: 501 }); const [a, b, c] = [1, 1.5, 2].map(e); is('teorema de Janak no hélio', (e(1.55).E - e(1.45).E) / 0.1, b.lev[0].E, 2e-3); is('LDA do hélio abaixo da corda em N = 1,5', ((a.E + c.E) / 2 - b.E) * DF.HA, 2.9, 0.1); is('ionização do hélio por diferença', (a.E - c.E) * DF.HA, 26.5, 0.1); is('nível 1s do hélio', c.lev[0].E * DF.HA, -15.5, 0.05); }
is('PBE em s = 1', DF.FX.pbe(1), 1.172, 1e-3); is('PBEsol em s = 1', DF.FX.pbesol(1), 1.107, 1e-3);
{ const [L, P] = ['lda', 'pbe'].map((f) => { const b = DF.birch(EOS[f].map(([a, e]) => [(a * 0.529177210903) ** 3 / 4, e * 13.605693])); return { a: Math.cbrt(4 * b.V0), B: b.B }; }); is('rede do silício, LDA', L.a, 5.402, 2e-3); is('rede do silício, PBE', P.a, 5.476, 2e-3); is('módulo do silício, LDA', L.B, 94, 1); is('módulo do silício, PBE', P.B, 87, 1); }
for (const [f, g] of [['lda', 0.499], ['pbe', 0.64]]) is(`gap do silício, ${f}`, Math.min(...SIB[f].map((q) => q[4])), g, 0.01);
is('grafeno, um salto', tbError({ t: 2.57 }), 0.29, 2e-3); is('grafeno, um salto perto de K', tbError({ t: 2.35, z: 1 }), 0.107, 2e-3); is('grafeno, três saltos perto de K', tbError({ t: 3.36, u: 0.22, w: 0.42, z: 1 }), 0.024, 1e-3); is('os mesmos três na faixa inteira', tbError({ t: 3.36, u: 0.22, w: 0.42 }), 2.5, 0.01);
is('fônon congelado do silício', Math.sqrt(((2.384 + 2.296) * 1e-3 / 0.01871 ** 2) * 16.0218 / (28.0855 / 2 * 1.66053907e-27)) / (2 * Math.PI * 2.99792458e10), 508.8, 1);
// ---- vibrações e calor
{ const w = (q, o) => PH.chain2(q, o).map((m) => m.w); is('corrente: acústico em k = 0', w(0, { m2: 3 })[0], 0, 1e-7); is('corrente: óptico em k = 0', w(0, { m2: 3 })[1], Math.sqrt(2 * (1 + 1 / 3)), 1e-9); is('corrente: borda, pesado', w(1, { m2: 3 })[0], Math.sqrt(2 / 3), 1e-7); is('corrente: borda, leve', w(1, { m2: 3 })[1], Math.SQRT2, 1e-7); is('corrente de massas iguais, dobrada', w(0.6, {})[0], 2 * Math.sin(0.6 * Math.PI / 4), 1e-9);
  for (const q of [0.13, 0.5, 0.87]) { const s = Math.sin(q * Math.PI / 2) ** 2; const b = 1 + 1 / 3; const r = Math.sqrt(b * b - 4 / 3 * s); is(`fórmula do livro, q = ${q}`, w(q, { m2: 3 })[0], Math.sqrt(b - r), 1e-9); is(`fórmula do livro, óptico, q = ${q}`, w(q, { m2: 3 })[1], Math.sqrt(b + r), 1e-9); } }
is('Debye no quente', PH.debye(5000, 645), 3 * PH.R0, 0.03); is('Debye no frio: T³', PH.debye(5, 645) / (12 * Math.PI ** 4 / 5 * PH.R0 * (5 / 645) ** 3), 1, 1e-3); is('Einstein no quente', PH.einstein(5000, 500), 3 * PH.R0, 0.03);
[[100, 7.52], [200, 15.76], [300, 19.89]].forEach(([T, c]) => is(`calor específico do silício a ${T} K`, PH.cvDos(T, SIDOS), c, 0.03)); [[100, 5.71], [200, 15.6], [300, 20.01]].forEach(([T, c]) => is(`Debye 645 a ${T} K`, PH.debye(T, 645), c, 0.01));
is('condutividade do silício a 300 K', PH.kappa(300), 144, 3); is('parede manda no frio: T³', PH.kappa(1.5) / PH.kappa(0.75), 8, 0.4); is('poço parabólico não dilata', PH.morseMean(0.03, 1, 1, false), 0, 0.02); is('Morse: deslocamento médio', PH.morseMean(0.01, 1, 1) / (3 * 0.01 / 4), 1, 0.06);
// fenômenos
[['Si', 1.07e10], ['Ge', 1.97e13], ['GaAs', 2.3e6]].forEach(([m, v]) => is(`n_i de ${m} a 300 K`, MT.niT(m, 300) / v, 1, 0.03));
is('potencial interno da junção', MT.junction('Si', 1e17, 1e16, 0).Vbi, 0.770, 0.002); is('diodo: 60 mV por década', MT.diode(0.5 + 0.0595, 1) / MT.diode(0.5, 1), 10, 0.05);
is('a 37% em J: Brillouin no campo forte', MT.brillouinB(3.5, 60), 1, 1e-6); is('Brillouin, inclinação de Curie', MT.brillouinB(2.5, 1e-3) / 1e-3, 3.5 / 7.5, 1e-5); is('J = 1/2 é tanh', MT.brillouinB(0.5, 0.7), Math.tanh(0.7), 1e-9);
is('gap BCS em 0,5 Tc', MT.bcsGap(0.5), 0.957, 0.002); is('gap BCS em 0,9 Tc', MT.bcsGap(0.9), 0.5265, 0.003); is('mágnon na borda', MT.magnon(Math.PI, false), 2, 1e-9);
[[0.1, Math.PI / 2, 0, 1], [0.1, -Math.PI / 2, 0, 1], [0.1, Math.PI / 2, 1, 0], [0.1, 0, 0.3, 0]].forEach(([t2, f, M, c]) => is(`|Chern| t2=${t2} M=${M} fase=${f.toFixed(2)}`, Math.abs(MT.chern(t2, f, M)), c, 1e-6));
is('Chern troca de sinal com a fase', MT.chern(0.1, Math.PI / 2, 0) + MT.chern(0.1, -Math.PI / 2, 0), 0, 1e-6); is('transição em 3√3 t2', MT.haldaneGap(0.1, Math.PI / 2, 0.3 * Math.sqrt(3)), 0, 1e-9);
is('moiré do grafeno a 1,1°', MT.moireL(0.246, 1.1), 0.246 / (2 * Math.sin(0.55 * Math.PI / 180)), 1e-6); [[2, 0.1728], [4, 1.2867], [8, 4.6795]].forEach(([U, v]) => is(`Lieb-Wu U=${U}t`, MT.liebWu(U), v, 5e-4));
yes('silício calculado encolhe entre 30 e 100 K', QHA.filter(([T]) => T >= 30 && T <= 100).every((r) => r[1] < 0)); yes('e dilata a 300 K', QHA.find(([T]) => T === 300)[1] > 3);
// simuladores e pesquisa
is('Amdahl: teto de 20 com 95%', RS.amdahl(1e9, 0.95), 20, 1e-5); is('Amdahl com 1', RS.amdahl(1, 0.7), 1, 1e-12); is('Gustafson', RS.gustafson(100, 0.95), 95.05, 1e-9);
{ const h = RS.hull([[0, 0], [1, 0], [0.5, -1], [0.25, -0.2], [0.75, -0.8]]); is('casco convexo em 0,25', RS.onHull(h, 0.25), -0.5, 1e-12); is('casco convexo em 0,75', RS.onHull(h, 0.75), -0.8, 1e-12); }
{ const v = RS.series(1 << 16, 20, 3); const naive = RS.blockErr(v, 1); is('blocos: patamar perto do erro verdadeiro', RS.blockErr(v, 512) / RS.trueErr(1 << 16, 20), 1, 0.25); yes('erro ingênuo é seis vezes menor', RS.trueErr(1 << 16, 20) / naive > 5 && RS.trueErr(1 << 16, 20) / naive < 7.5); }
yes('viridis só clareia', Array.from({ length: 40 }, (_, i) => RS.lum(RS.viridis((i + 1) / 40)) - RS.lum(RS.viridis(i / 40))).every((d) => d > 0)); yes('arco-íris sobe e desce', RS.lum(RS.jet(0.5)) > RS.lum(RS.jet(1)) + 30 && RS.lum(RS.jet(0.5)) > RS.lum(RS.jet(0)) + 30);
// fitas esticadas: valores do VelloTB 1.10 (calculos/fitas-*.velo)
[[12, 0, 0, 0.735], [13, 5, 0, 0.023], [14, 0, 0, 0], [13, -8, 0, 0.131], [12, 0, 0.12, 0.607], [13, 0, 0.12, 0.858], [14, 0, 0.12, 0.123], [14, 8, 0.12, 0.991]].forEach(([N, e, edge, g]) => is(`fita ${N} a ${e}%, borda ${edge}`, RS.stretchGap(N, e / 100, { edge }), g, 1.2e-3));
console.log(`${ok} verificações certas, ${bad.length} erradas`); bad.slice(0, 40).forEach((b) => console.log(`  ${b}`)); process.exit(bad.length ? 1 : 0);
