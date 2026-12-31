// Contas de DFT que cabem no navegador: átomo LDA radial, número fracionário de elétrons, realce da troca, pseudopotencial empírico e equação de estado.
import { eighReal } from './tb.js';
export const HA = 27.211386246;
// ---------- LDA: troca de Slater e correlação VWN5, sem polarização; devolve [ε_xc, v_xc] em hartree ----------
const VA = 0.0310907; const VB = 3.72744; const VC = 12.9352; const VX = -0.10498; const VQ = Math.sqrt(4 * VC - VB * VB); const X0 = VX * VX + VB * VX + VC;
const ec = (x) => { const X = x * x + VB * x + VC; const a = Math.atan(VQ / (2 * x + VB)); return VA * (Math.log(x * x / X) + 2 * VB / VQ * a - VB * VX / X0 * (Math.log((x - VX) ** 2 / X) + 2 * (VB + 2 * VX) / VQ * a)); };
const dec = (x) => { const X = x * x + VB * x + VC; const q = 4 / (VQ * VQ + (2 * x + VB) ** 2); return VA * (2 / x - (2 * x + VB) / X - VB * q - VB * VX / X0 * (2 / (x - VX) - (2 * x + VB) / X - (VB + 2 * VX) * q)); };
export function lda(n) { if (n < 1e-18) return [0, 0]; const rs = (3 / (4 * Math.PI * n)) ** (1 / 3); const x = Math.sqrt(rs); const ex = -0.75 * (3 * n / Math.PI) ** (1 / 3); const c = ec(x); return [ex + c, ex * 4 / 3 + c - x / 6 * dec(x)]; }
// ---------- átomo radial em malha logarítmica ----------
export const mesh = (Z, N = 900) => { const a = Math.log(1e-6 / Z); const b = Math.log(45); const h = (b - a) / (N - 1); const r = Float64Array.from({ length: N }, (_, i) => Math.exp(a + i * h)); return { r, h, N }; };
// integral de f(r) dr na malha (Simpson em ln r)
export function quad(m, f) { let s = 0; const { r, h, N } = m; const n = N % 2 ? N : N - 1; for (let i = 0; i < n; i++) s += (i === 0 || i === n - 1 ? 1 : i % 2 ? 4 : 2) * f(i) * r[i]; return s * h / 3; }
// u = √r y, y'' = [(l+½)² + 2r²(V−E)] y ; Numerov
export function level(m, V, l, nodes) {
  const { r, h, N } = m; const f = new Float64Array(N); const y = new Float64Array(N); const h12 = h * h / 12; const L = (l + 0.5) ** 2; let lo = -1e5; let hi = 0; let E = -1; let best;
  for (let it = 0; it < 90; it++) {
    if (!it) { lo = Math.min(...V.map((v, i) => v + L / (2 * r[i] * r[i]))); E = lo / 2; }
    let k = N - 1; for (let i = 0; i < N; i++) f[i] = 1 - h12 * (L + 2 * r[i] * r[i] * (V[i] - E)); // f = 1 − h²g/12
    let tp = N - 1; while (tp > 2 && V[tp] + L / (2 * r[tp] * r[tp]) > E) tp--; tp = Math.min(Math.max(tp, 20), N - 12);
    y[0] = r[0] ** (l + 0.5); y[1] = r[1] ** (l + 0.5); let nd = 0; for (let i = 1; i < tp; i++) { y[i + 1] = ((12 - 10 * f[i]) * y[i] - f[i - 1] * y[i - 1]) / f[i + 1]; if (y[i + 1] * y[i] < 0) nd++; }
    if (nd > nodes) { hi = E; E = (lo + hi) / 2; continue; } if (nd < nodes) { lo = E; E = (lo + hi) / 2; continue; }
    const yt = y[tp]; k = tp + 1; while (k < N - 1 && h * Math.sqrt(Math.max(0, L + 2 * r[k] * r[k] * (V[k] - E))) * 1 < 1.2 && r[k] * Math.sqrt(Math.max(0, 2 * (V[k] - E))) < 60) k++;
    for (let i = k; i < N; i++) y[i] = 0; y[k] = 1e-20; y[k - 1] = 1e-20 * Math.exp(Math.sqrt(Math.max(0, 12 * (1 - f[k]) / 1)));
    for (let i = k - 1; i > tp; i--) y[i - 1] = ((12 - 10 * f[i]) * y[i] - f[i + 1] * y[i + 1]) / f[i - 1];
    const q = yt / y[tp]; for (let i = tp; i <= k; i++) y[i] *= q; y[tp] = yt;
    let s = 0; for (let i = 0; i <= k; i++) s += y[i] * y[i] * r[i] * r[i]; s *= h; // ∫u²dr = ∫ y² r² dx
    const res = ((12 - 10 * f[tp]) * y[tp] - f[tp - 1] * y[tp - 1] - f[tp + 1] * y[tp + 1]) * y[tp]; const dE = res / (2 * h * s); // correção de primeira ordem
    const c = 1 / Math.sqrt(s); best = { E, c, k }; if (Math.abs(dE) < 1e-11 * Math.max(1, Math.abs(E))) break; if (dE > 0) lo = E; else hi = E; const En = E + dE; E = En > lo && En < hi && En < 0 ? En : (lo + hi) / 2; if (hi - lo < 1e-13) break;
  }
  const u = new Float64Array(N); const s = best ? best.c : 0; for (let i = 0; i < N; i++) u[i] = y[i] * s * Math.sqrt(r[i]); return { E, u };
}
export function hartree(m, rho) { // rho(r) = densidade radial 4πr²n ; V(r) = Q(r)/r + ∫_r ρ/r'
  const { r, h, N } = m; const V = new Float64Array(N); const q = new Float64Array(N); const p = new Float64Array(N); q[0] = rho[0] * r[0] / 3; for (let i = 1; i < N; i++) { const a = rho[i - 1] * r[i - 1]; const b = rho[i] * r[i]; q[i] = q[i - 1] + h * (a + b) / 2; } for (let i = N - 2; i >= 0; i--) p[i] = p[i + 1] + h * (rho[i] + rho[i + 1]) / 2; for (let i = 0; i < N; i++) V[i] = q[i] / r[i] + p[i]; return V;
}
const ORB = [[1, 0], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [3, 2]];
export const fill = (ne) => { let q = ne; const o = []; for (const [n, l] of ORB) { if (q <= 1e-12) break; const f = Math.min(q, 2 * (2 * l + 1)); o.push({ n, l, f }); q -= f; } return o; };
// um passo do ciclo: potencial da densidade → orbitais → densidade nova e energia
export function step(m, Z, occ, rho) {
  const { r, N } = m; const VH = hartree(m, rho); const xc = Array.from({ length: N }, (_, i) => lda(rho[i] / (4 * Math.PI * r[i] * r[i]))); const V = Array.from({ length: N }, (_, i) => -Z / r[i] + VH[i] + xc[i][1]);
  const out = new Float64Array(N); let eb = 0; const lev = occ.map((o) => { const s = level(m, V, o.l, o.n - o.l - 1); eb += o.f * s.E; for (let i = 0; i < N; i++) out[i] += o.f * s.u[i] * s.u[i]; return { ...o, E: s.E, u: s.u }; });
  // funcional de Harris-Foulkes na densidade de entrada
  const Eh = quad(m, (i) => rho[i] * VH[i]) / 2; const E = eb - Eh + quad(m, (i) => rho[i] * (xc[i][0] - xc[i][1])); return { E, lev, out, V, parts: { eb, Eh, Exc: quad(m, (i) => rho[i] * xc[i][0]) } };
}
// ponto de partida: densidade exponencial com a carga certa
export const guess = (m, Z, ne) => { const a = 2 * Math.max(0.6, Z ** (1 / 3)); return Float64Array.from(m.r, (r) => ne * a ** 3 / 2 * r * r * Math.exp(-a * r)); };
export function atom(Z, ne = Z, { mix = 0.35, max = 90, tol = 1e-8, N = 900 } = {}) {
  const m = mesh(Z, N); const occ = fill(ne); let rho = guess(m, Z, ne); const hist = []; let s; for (let it = 0; it < max; it++) { s = step(m, Z, occ, rho); let d = 0; d = Math.sqrt(quad(m, (i) => (s.out[i] - rho[i]) ** 2)); hist.push({ E: s.E, d }); if (!Number.isFinite(s.E) || d < tol) break; for (let i = 0; i < m.N; i++) rho[i] += mix * (s.out[i] - rho[i]); } return { E: s.E, lev: s.lev, rho, hist, m };
}
// ---------- realce da troca F_x(s) ----------
export const FX = { lda: () => 1, pbe: (s) => 1.804 - 0.804 / (1 + 0.2195149727645171 * s * s / 0.804), pbesol: (s) => 1.804 - 0.804 / (1 + 10 / 81 * s * s / 0.804), revpbe: (s) => 2.245 - 1.245 / (1 + 0.2195149727645171 * s * s / 1.245), b88: (s) => { const x = 2 * (6 * Math.PI * Math.PI) ** (1 / 3) * s; const b = 0.0042; const Cx = 1.5 * (3 / (4 * Math.PI)) ** (1 / 3); return 1 + b * x * x / (1 + 6 * b * x * Math.asinh(x)) / Cx; } };
// ---------- pseudopotencial empírico do silício (Cohen-Bergstresser), energias em Ry ----------
const FF = { 3: -0.21, 8: 0.04, 11: 0.08 }; const PT = []; for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) for (let k = -5; k <= 5; k++) { const G = [-i + j + k, i - j + k, i + j - k]; const n = G[0] ** 2 + G[1] ** 2 + G[2] ** 2; if (n <= 60) PT.push(G); }
export function epm(k, Ecut, a = 5.43, ff = FF) { // k em 2π/a, Ecut em Ry
  const u = (2 * Math.PI * 0.529177210903 / a) ** 2; const B = PT.filter((G) => u * ((k[0] + G[0]) ** 2 + (k[1] + G[1]) ** 2 + (k[2] + G[2]) ** 2) <= Ecut); const n = B.length; const H = new Float64Array(n * n);
  for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) { const d = [B[i][0] - B[j][0], B[i][1] - B[j][1], B[i][2] - B[j][2]]; const g = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; const v = i === j ? u * ((k[0] + B[i][0]) ** 2 + (k[1] + B[i][1]) ** 2 + (k[2] + B[i][2]) ** 2) : ff[g] ? ff[g] * Math.cos(Math.PI / 4 * (d[0] + d[1] + d[2])) : 0; H[i * n + j] = H[j * n + i] = v; }
  return { vals: Array.from(eighReal(H, n, false).vals).sort((x, y) => x - y), n };
}
export const SIPATH = (N = 16) => { const P = [['L', [0.5, 0.5, 0.5]], ['Γ', [0, 0, 0]], ['X', [1, 0, 0]], ['K', [0.75, 0.75, 0]], ['Γ', [0, 0, 0]]]; const S = [[0, 1], [1, 2], ['U', 3], [3, 4]]; const k = []; let x = 0; const tick = [[0, 'L']]; let prev; S.forEach(([a, b]) => { const p = a === 'U' ? [1, 0.25, 0.25] : P[a][1]; const q = P[b][1]; if (a === 'U') { // trecho X–U
      for (let i = 1; i <= 4; i++) { const c = [1, i / 16, i / 16]; x += Math.hypot(0, 1 / 16, 1 / 16); k.push([c, x]); } tick.push([x, 'U|K']); return; } const L = Math.hypot(...p.map((v, i) => q[i] - v)); const n = Math.max(4, Math.round(N * L)); for (let i = prev ? 1 : 0; i <= n; i++) k.push([p.map((v, j) => v + (q[j] - v) * i / n), x + L * i / n]); x += L; tick.push([x, P[b][0]]); prev = 1; }); return { k, tick, len: x }; };
// ---------- equação de estado de Birch-Murnaghan, pares [volume Å3, energia eV] ----------
export function birch(pts) { // cúbica em V^(−2/3), mínimos quadrados
  const X = pts.map(([v]) => v ** (-2 / 3)); const m = X.reduce((a, b) => a + b, 0) / X.length; const s = Math.max(...X.map((x) => Math.abs(x - m))); const n = Math.min(4, pts.length); const A = Array.from({ length: n }, () => new Array(n + 1).fill(0)); pts.forEach(([, e], i) => { const t = (X[i] - m) / s; for (let a = 0; a < n; a++) { for (let b = 0; b < n; b++) A[a][b] += t ** (a + b); A[a][n] += e * t ** a; } });
  for (let c = 0; c < n; c++) { let p = c; for (let r = c; r < n; r++) if (Math.abs(A[r][c]) > Math.abs(A[p][c])) p = r; [A[c], A[p]] = [A[p], A[c]]; for (let r = 0; r < n; r++) if (r !== c) { const f = A[r][c] / A[c][c]; for (let q = c; q <= n; q++) A[r][q] -= f * A[c][q]; } }
  const c = A.map((r, i) => r[n] / r[i]); while (c.length < 4) c.push(0); const e = (t) => c[0] + t * (c[1] + t * (c[2] + t * c[3])); const d1 = (t) => c[1] + t * (2 * c[2] + t * 3 * c[3]); const d2 = (t) => 2 * c[2] + 6 * c[3] * t; let t = 0; for (let i = 0; i < 60; i++) t -= d1(t) / d2(t);
  const E = (v) => e((v ** (-2 / 3) - m) / s); const V0 = (m + s * t) ** (-1.5); const B = (v) => { const h = v * 1e-4; return v * (E(v + h) - 2 * E(v) + E(v - h)) / (h * h); }; const xp = -2 / 3 * V0 ** (-5 / 3) / s; const xpp = 10 / 9 * V0 ** (-8 / 3) / s; const xppp = -80 / 27 * V0 ** (-11 / 3) / s; const D2 = d2(t) * xp * xp; const D3 = 6 * c[3] * xp ** 3 + 3 * d2(t) * xp * xpp; return { V0, E0: e(t), B: V0 * D2 * 160.21766, Bp: -1 - V0 * D3 / D2, E, xppp, bAt: (v) => B(v) * 160.21766 };
}
