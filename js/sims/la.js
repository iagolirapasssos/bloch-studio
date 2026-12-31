// Álgebra linear dos capítulos: frações exatas, eliminação, mínimos quadrados, exponencial, SVD, Lanczos e projeção em funções.
import { eighReal } from './tb.js';
export { eighReal };
// ---------- frações ----------
const gcd = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a || 1; };
export const Q = (n, d = 1) => { const g = gcd(n, d) * (d < 0 ? -1 : 1); return [n / g + 0, d / g]; };
const qmul = (a, b) => Q(a[0] * b[0], a[1] * b[1]); const qsub = (a, b) => Q(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); const qdiv = (a, b) => Q(a[0] * b[1], a[1] * b[0]);
export const qstr = (a) => `${a[0] < 0 ? '−' : ''}${Math.abs(a[0])}${a[1] === 1 ? '' : `/${a[1]}`}`;
// eliminação de Gauss até a forma escalonada reduzida, guardando cada passo: {op, M}
export function gauss(A) {
  const M = A.map((r) => r.map((v) => (Array.isArray(v) ? v : Q(v)))); const m = M.length; const n = M[0].length; const steps = [{ op: null, M: M.map((r) => r.slice()) }]; const piv = [];
  const snap = (op) => steps.push({ op, M: M.map((r) => r.slice()) }); let r = 0;
  for (let c = 0; c < n - 1 && r < m; c++) {
    let p = r; while (p < m && !M[p][c][0]) p++; if (p === m) continue;
    if (p !== r) { [M[p], M[r]] = [M[r], M[p]]; snap(['swap', r, p]); }
    for (let i = r + 1; i < m; i++) if (M[i][c][0]) { const f = qdiv(M[i][c], M[r][c]); M[i] = M[i].map((v, j) => qsub(v, qmul(f, M[r][j]))); snap(['sub', i, r, f]); }
    piv.push(c); r++;
  }
  for (let k = piv.length - 1; k >= 0; k--) { const c = piv[k]; const f = M[k][c]; if (f[0] !== 1 || f[1] !== 1) { M[k] = M[k].map((v) => qdiv(v, f)); snap(['div', k, k, f]); } for (let i = 0; i < k; i++) if (M[i][c][0]) { const h = M[i][c]; M[i] = M[i].map((v, j) => qsub(v, qmul(h, M[k][j]))); snap(['sub', i, k, h]); } }
  const bad = M.some((q) => q.slice(0, -1).every((v) => !v[0]) && q.at(-1)[0]); return { steps, rank: piv.length, piv, kind: bad ? 'none' : piv.length < n - 1 ? 'many' : 'one', R: M };
}
// ---------- vetores e matrizes comuns (listas de linhas) ----------
export const dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
export const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
export const tr = (A) => A[0].map((_, j) => A.map((r) => r[j]));
export const det2 = (m) => m[0][0] * m[1][1] - m[0][1] * m[1][0];
// QR de Gram-Schmidt modificado, com as colunas de A
export function qr(A) { const V = tr(A); const n = V.length; const R = Array.from({ length: n }, () => new Array(n).fill(0)); const E = []; for (let j = 0; j < n; j++) { let v = V[j].slice(); for (let i = 0; i < j; i++) { R[i][j] = dot(E[i], v); v = v.map((x, k) => x - R[i][j] * E[i][k]); } R[j][j] = Math.sqrt(dot(v, v)); E.push(v.map((x) => x / R[j][j])); } return { E, R }; }
export function lsq(A, b) { const { E, R } = qr(A); const y = E.map((e) => dot(e, b)); const n = y.length; const x = new Array(n).fill(0); for (let i = n - 1; i >= 0; i--) { let s = y[i]; for (let j = i + 1; j < n; j++) s -= R[i][j] * x[j]; x[i] = s / R[i][i]; } return x; }
export const cheb = (x, n) => { const o = [1, x]; for (let k = 2; k <= n; k++) o.push(2 * x * o[k - 1] - o[k - 2]); return o.slice(0, n + 1); };
// e^{At} de uma 2 × 2, pela fórmula fechada com traço e determinante
export function expm2(A, t) { const [[a, b], [c, d]] = A; const h = (a + d) / 2; const D = h * h - det2(A); const e = Math.exp(h * t); let C; let S; if (Math.abs(D) < 1e-12) { C = 1; S = t; } else if (D > 0) { const w = Math.sqrt(D); C = Math.cosh(w * t); S = Math.sinh(w * t) / w; } else { const w = Math.sqrt(-D); C = Math.cos(w * t); S = Math.sin(w * t) / w; } return [[e * (C + (a - h) * S), e * b * S], [e * c * S, e * (C + (d - h) * S)]]; }
export function eig2(A) { const h = (A[0][0] + A[1][1]) / 2; const D = h * h - det2(A); return D >= 0 ? { re: [h + Math.sqrt(D), h - Math.sqrt(D)], im: 0 } : { re: [h, h], im: Math.sqrt(-D) }; }
// ---------- SVD por autovalores de AᵀA (basta para figuras pequenas) ----------
export function svd(A) { const m = A.length; const n = A[0].length; const G = new Float64Array(n * n); for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { let s = 0; for (let k = 0; k < m; k++) s += A[k][i] * A[k][j]; G[i * n + j] = G[j * n + i] = s; } const { vals, vecs } = eighReal(G, n, true); const o = []; for (let q = n - 1; q >= 0; q--) { const s = Math.sqrt(Math.max(0, vals[q])); const v = Array.from(vecs[q]); if (s < 1e-7 * Math.sqrt(vals[n - 1])) break; o.push({ s, v, u: A.map((r) => dot(r, v) / s) }); } return o; }
// figura de teste: rede quadrada com uma vacância e um grão girado (n × n, valores de 0 a 1)
export function picture(n = 48) { const o = []; for (let i = 0; i < n; i++) { const r = []; for (let j = 0; j < n; j++) { const x = (j + 0.5) / n; const y = (i + 0.5) / n; let v = 0; const spot = (a, b) => Math.exp(-((x - a) ** 2 + (y - b) ** 2) / (2 * 0.022 ** 2)); const grain = x + 0.35 * y > 0.82; for (let p = -2; p < 10; p++) for (let q = -2; q < 10; q++) { let a = (p + 0.5) / 7; let b = (q + 0.5) / 7; if (grain) { const c = Math.cos(0.42); const s = Math.sin(0.42); const da = a - 0.7; const db = b - 0.5; a = 0.7 + c * da - s * db; b = 0.5 + s * da + c * db; } else if (p === 2 && q === 3) continue; v += spot(a, b); } r.push(Math.min(1, v)); } o.push(r); } return o; }
// ---------- Lanczos com reortogonalização completa ----------
export function lanczos(apply, n, m, seed = 1) { let s = seed; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647 - 0.5; }; let v = Array.from({ length: n }, rnd); const nm = Math.sqrt(dot(v, v)); v = v.map((x) => x / nm); const V = [v]; const a = []; const b = []; for (let j = 0; j < m; j++) { let w = apply(V[j]); a.push(dot(w, V[j])); for (let q = 0; q < 2; q++) for (const u of V) { const c = dot(w, u); w = w.map((x, i) => x - c * u[i]); } const bb = Math.sqrt(dot(w, w)); if (j === m - 1 || bb < 1e-10) break; b.push(bb); V.push(w.map((x) => x / bb)); } const k = a.length; const M = new Float64Array(k * k); a.forEach((x, i) => { M[i * k + i] = x; if (i < k - 1) M[i * k + i + 1] = M[(i + 1) * k + i] = b[i]; }); return Array.from(eighReal(M, k).vals ?? eighReal(M, k)); }
export const chainApply = (n, onsite) => (v) => v.map((x, i) => onsite[i] * x - (i ? v[i - 1] : 0) - (i < n - 1 ? v[i + 1] : 0));
// ---------- funções como vetores: bases ortonormais em [−1, 1] ----------
export const BASES = {
  leg: (x, n) => { const o = [1, x]; for (let k = 2; k <= n; k++) o.push(((2 * k - 1) * x * o[k - 1] - (k - 1) * o[k - 2]) / k); return o.slice(0, n + 1).map((v, k) => v * Math.sqrt(k + 0.5)); },
  sin: (x, n) => Array.from({ length: n + 1 }, (_, k) => Math.sin((k + 1) * Math.PI * (x + 1) / 2)),
  four: (x, n) => Array.from({ length: n + 1 }, (_, k) => (k === 0 ? Math.SQRT1_2 : k % 2 ? Math.sin((k + 1) / 2 * Math.PI * x) : Math.cos(k / 2 * Math.PI * x))),
};
export const SHAPES = { step: (x) => (Math.abs(x) < 0.4 ? 1 : 0), tri: (x) => 1 - Math.abs(x), bell: (x) => Math.exp(-((x - 0.2) ** 2) / 0.08), saw: (x) => x };
export function modesOf(f, base, nmax, N = 2000) { const c = new Array(nmax + 1).fill(0); let norm = 0; const h = 2 / N; for (let i = 0; i < N; i++) { const x = -1 + (i + 0.5) * h; const v = f(x); norm += v * v * h; const b = base(x, nmax); for (let k = 0; k <= nmax; k++) c[k] += v * b[k] * h; } return { c, norm }; }
