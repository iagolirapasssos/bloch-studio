// Contas de mecânica quântica, sem tela: testadas em tests/run.mjs.
import { eighReal } from './tb.js';
export const HBAR = 0.6582119569; // eV fs
const HB2M = 0.0380998212; // ħ²/2m em eV nm²
// ---------- spin ½ ----------
export const spinor = (th, ph) => [[Math.cos(th / 2), 0], [Math.sin(th / 2) * Math.cos(ph), Math.sin(th / 2) * Math.sin(ph)]];
export const probs = (th, ph) => ({ x: (1 + Math.sin(th) * Math.cos(ph)) / 2, y: (1 + Math.sin(th) * Math.sin(ph)) / 2, z: (1 + Math.cos(th)) / 2 });
// vetor de Bloch em torno do eixo (Ω, 0, Δ), partindo do polo norte
export function rabiVec(W, D, t) { const w = Math.hypot(W, D); if (w < 1e-12) return [0, 0, 1]; const n = [W / w, 0, D / w]; const c = Math.cos(w * t); const s = Math.sin(w * t); const d = n[2]; const x = [n[1] * 1 - n[2] * 0, n[2] * 0 - n[0] * 1, 0]; const v = [0, 0, 1]; return v.map((a, i) => a * c + x[i] * s + n[i] * d * (1 - c)); }
// ---------- pacote contra barreira: Visscher, partes real e imaginária em tempos alternados ----------
export function packetRun({ E, V0, w, sig, N = 640, dx = 0.1, frames = 110 }) {
  const c = HB2M / dx ** 2; const k0 = Math.sqrt(E / HB2M); const xb = N * dx * 0.5; const x0 = xb - 3.2 * sig - 1.5; const V = new Float64Array(N); for (let i = 0; i < N; i++) { const x = i * dx; V[i] = x >= xb && x < xb + w - 1e-9 ? V0 : 0; }
  const dt = 0.9 * HBAR / (4 * c + Math.abs(V0)); const vel = 2 * HB2M * k0 / HBAR; const T = (3.2 * sig + 1.5 + w + 3.4 * sig + 2) / vel; const per = Math.max(1, Math.ceil(T / dt / frames)); const a = dt / HBAR; const R = new Float64Array(N); const I = new Float64Array(N); let s = 0;
  const k = Math.acos(1 - E / (2 * c)) / dx; // k da malha com a mesma energia
  for (let i = 1; i < N - 1; i++) { const x = i * dx - x0; const g = Math.exp(-x * x / (4 * sig * sig)); R[i] = g * Math.cos(k * x); I[i] = g * Math.sin(k * x); s += g * g * dx; } const q = 1 / Math.sqrt(s); for (let i = 0; i < N; i++) { R[i] *= q; I[i] *= q; }
  const H = (f, i) => (2 * c + V[i]) * f[i] - c * (f[i - 1] + f[i + 1]); for (let i = 1; i < N - 1; i++) I[i] += 0; const half = new Float64Array(N); for (let i = 1; i < N - 1; i++) half[i] = -0.5 * a * H(R, i); for (let i = 0; i < N; i++) I[i] += half[i];
  const out = []; const snap = () => { const p = new Float32Array(N); for (let i = 0; i < N; i++) p[i] = R[i] * R[i] + I[i] * I[i]; out.push(p); }; snap();
  for (let f = 1; f < frames; f++) { for (let m = 0; m < per; m++) { for (let i = 1; i < N - 1; i++) R[i] += a * H(I, i); for (let i = 1; i < N - 1; i++) I[i] -= a * H(R, i); } snap(); }
  const L = out[out.length - 1]; const ib = Math.round((xb + w) / dx); let tr = 0; let all = 0; L.forEach((p, i) => { all += p * dx; if (i >= ib) tr += p * dx; }); return { out, dx, xb, V, dt: per * dt, trans: tr / all, norm: all };
}
export function planeT(E, V0, w) { const k = Math.sqrt(E / HB2M); if (Math.abs(E - V0) < 1e-9) return 1 / (1 + (k * w) ** 2 / 4); if (E > V0) { const q = Math.sqrt((E - V0) / HB2M); return 1 / (1 + (V0 * Math.sin(q * w)) ** 2 / (4 * E * (E - V0))); } const q = Math.sqrt((V0 - E) / HB2M); return 1 / (1 + (V0 * Math.sinh(q * w)) ** 2 / (4 * E * (V0 - E))); }
// ---------- oscilador ----------
export function oscStates(x, n) { const o = [Math.PI ** -0.25 * Math.exp(-x * x / 2)]; o.push(Math.SQRT2 * x * o[0]); for (let k = 2; k <= n; k++) o.push(Math.sqrt(2 / k) * x * o[k - 1] - Math.sqrt((k - 1) / k) * o[k - 2]); return o.slice(0, n + 1); }
export function poisson(m, n) { const p = [Math.exp(-m)]; for (let k = 1; k <= n; k++) p.push(p[k - 1] * m / k); return p; }
// H = p²/2 + x²/2 + λ x⁴ (unidades ħω), na base de N estados do oscilador
export function quartic(lam, N) { const M = N + 6; const X = new Float64Array(M * M); for (let i = 0; i < M - 1; i++) X[i * M + i + 1] = X[(i + 1) * M + i] = Math.sqrt((i + 1) / 2); const mul = (A, B) => { const O = new Float64Array(M * M); for (let i = 0; i < M; i++) for (let k = Math.max(0, i - 3); k <= Math.min(M - 1, i + 3); k++) { const a = A[i * M + k]; if (a) for (let j = 0; j < M; j++) O[i * M + j] += a * B[k * M + j]; } return O; }; const X2 = mul(X, X); const X4 = mul(X2, X2); const H = new Float64Array(N * N); for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) H[i * N + j] = lam * X4[i * M + j] + (i === j ? i + 0.5 : 0); return eighReal(H, N, true).vals; }
export const quarticSeries = (l, order) => [0.5, 3 / 4, -21 / 8, 333 / 16].slice(0, order + 1).reduce((s, c, k) => s + c * l ** k, 0);
// ---------- nível ligado a 2M+1 níveis igualmente espaçados: P(t) (ħ = 1) ----------
export function decay(v, d, M = 60) { const n = 2 * M + 2; const H = new Float64Array(n * n); for (let j = 1; j < n; j++) { H[j * n + j] = (j - 1 - M) * d; H[j] = H[j * n] = v; } const { vals, vecs } = eighReal(H, n, true); const w = Array.from(vals, (_, k) => vecs[k][0] ** 2); const P = (t) => { let a = 0; let b = 0; for (let k = 0; k < n; k++) { a += w[k] * Math.cos(vals[k] * t); b -= w[k] * Math.sin(vals[k] * t); } return a * a + b * b; }; return { P, gam: 2 * Math.PI * v * v / d, back: 2 * Math.PI / d }; }
// ---------- duas partículas na caixa [0, 1] ----------
const bx = (n, x) => Math.SQRT2 * Math.sin(n * Math.PI * x);
export function two(n, m, kind, x, y) { const a = bx(n, x) * bx(m, y); if (kind === 'dist') return a; const b = bx(m, x) * bx(n, y); if (n === m) return kind === 'anti' ? 0 : a; return (a + (kind === 'anti' ? -b : b)) / Math.SQRT2; }
export function twoStats(n, m, kind, N = 80) { let s = 0; let r = 0; let near = 0; for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) { const x = (i + 0.5) / N; const y = (j + 0.5) / N; const p = two(n, m, kind, x, y) ** 2; s += p; r += p * (x - y) ** 2; if (Math.abs(x - y) < 0.1) near += p; } return { norm: s / N / N, d: s ? Math.sqrt(r / s) : NaN, near: s ? near / s : NaN }; }
// ---------- dímero de Hubbard com dois elétrons ----------
export function hubbard2(U, t = 1) { const r = Math.sqrt(U * U + 16 * t * t); const E = [(U - r) / 2, 0, U, (U + r) / 2]; const dbl = (1 - U / r) / 2; return { E, dbl, J: -E[0] }; }
// ---------- dois spins ½: J S1·S2 + campo B + diferença de campo dB, base ↑↑ ↑↓ ↓↑ ↓↓ ----------
export function twoSpins(J, B, dB) { const z = B; const H = new Float64Array(16); H[0] = J / 4 - z; H[5] = -J / 4 - dB / 2; H[10] = -J / 4 + dB / 2; H[15] = J / 4 + z; H[6] = H[9] = J / 2; const { vals, vecs } = eighReal(H, 4, true); return Array.from(vals, (e, k) => { const v = vecs[k]; return { e, s: (v[1] - v[2]) ** 2 / 2, m: v[0] ** 2 - v[3] ** 2 }; }); }
// ---------- Bell ----------
export const chsh = (th, v) => Math.abs(3 * Math.cos(th) - Math.cos(3 * th)) * v;
export function werner(v) { const l = [(1 + 3 * v) / 4, (1 - v) / 4, (1 - v) / 4, (1 - v) / 4]; return { S: -l.reduce((s, p) => s + (p > 1e-15 ? p * Math.log2(p) : 0), 0), C: Math.max(0, (3 * v - 1) / 2) }; }
// ---------- fase de Berry de um spin ½ em um cone, por produto de sobreposições ----------
export function berryCone(th, N) { let a = [1, 0]; const S = Array.from({ length: N }, (_, k) => spinor(th, 2 * Math.PI * k / N)); for (let k = 0; k < N; k++) { const u = S[k]; const v = S[(k + 1) % N]; let r = 0; let i = 0; for (let j = 0; j < 2; j++) { r += u[j][0] * v[j][0] + u[j][1] * v[j][1]; i += u[j][0] * v[j][1] - u[j][1] * v[j][0]; } a = [a[0] * r - a[1] * i, a[0] * i + a[1] * r]; } return { ph: -Math.atan2(a[1], a[0]), mod: Math.hypot(...a) }; }
// ---------- hidrogênio de Dirac: energia de ligação em eV ----------
const MC2 = 510998.95; const AL = 7.2973525643e-3;
export function diracE(n, j, Z) { const za = Z * AL; const k = j + 0.5; const g = Math.sqrt(k * k - za * za); const x = za / (n - k + g); const q = Math.sqrt(1 + x * x); return -MC2 * x * x / (q * (1 + q)); }
export const schrE = (n, Z) => -MC2 * (Z * AL) ** 2 / (2 * n * n);
