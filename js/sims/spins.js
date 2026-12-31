// Física das simulações de Física Estatística, sem desenho: os testes usam estas mesmas funções.
export function rng(seed = 1) { let a = seed >>> 0; return () => { a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }
export const gauss = (R) => Math.sqrt(-2 * Math.log(1 - R())) * Math.cos(2 * Math.PI * R());
export const lnGamma = (z) => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z; let t = z + 5.5; t -= (z + 0.5) * Math.log(t); let s = 1.000000000190015; for (const k of c) s += k / ++x; return -t + Math.log(2.5066282746310005 * s / z); };
export const lnChoose = (n, k) => lnGamma(n + 1) - lnGamma(k + 1) - lnGamma(n - k + 1);
// ---- Ising em duas dimensões, J = k_B = 1
export const TC2 = 2 / Math.log(1 + Math.SQRT2);
export const onsagerM = (T) => (T >= TC2 ? 0 : (1 - Math.sinh(2 / T) ** -4) ** 0.125);
const ellK = (k) => { let a = 1; let b = Math.sqrt(1 - k * k); while (Math.abs(a - b) > 1e-14) [a, b] = [(a + b) / 2, Math.sqrt(a * b)]; return Math.PI / (2 * a); };
export const onsagerE = (T) => { const K = 1 / T; const k = 2 * Math.sinh(2 * K) / Math.cosh(2 * K) ** 2; if (k >= 1 - 1e-12) return -Math.SQRT2; return -1 / Math.tanh(2 * K) * (1 + (2 / Math.PI) * (2 * Math.tanh(2 * K) ** 2 - 1) * ellK(k)); };
export class Ising {
  constructor(L, R, start = 'hot') { this.L = L; this.N = L * L; this.R = R; this.s = new Int8Array(this.N); this.fill(start); this.stack = new Int32Array(this.N); }
  fill(start) { for (let i = 0; i < this.N; i++) this.s[i] = start === 'hot' ? (this.R() < 0.5 ? 1 : -1) : 1; }
  nn(i) { const { L, N, s } = this; const x = i % L; return s[x ? i - 1 : i + L - 1] + s[x === L - 1 ? i - L + 1 : i + 1] + s[i < L ? i + N - L : i - L] + s[i >= N - L ? i - N + L : i + L]; }
  sweep(T, h = 0, glauber = false) { const { N, R, s } = this; let acc = 0; for (let k = 0; k < N; k++) { const i = (R() * N) | 0; const dE = 2 * s[i] * (this.nn(i) + h); if (glauber ? R() < 1 / (1 + Math.exp(dE / T)) : (dE <= 0 || R() < Math.exp(-dE / T))) { s[i] = -s[i]; acc++; } } return acc / N; }
  wolff(T) { const { L, N, R, s, stack } = this; const p = 1 - Math.exp(-2 / T); const i0 = (R() * N) | 0; const s0 = s[i0]; let n = 1; let top = 0; stack[top++] = i0; s[i0] = -s0; const go = (j) => { if (s[j] === s0 && R() < p) { s[j] = -s0; stack[top++] = j; n++; } }; while (top) { const i = stack[--top]; const x = i % L; go(x ? i - 1 : i + L - 1); go(x === L - 1 ? i - L + 1 : i + 1); go(i < L ? i + N - L : i - L); go(i >= N - L ? i - N + L : i + L); } return n; }
  get m() { let t = 0; for (const v of this.s) t += v; return t / this.N; }
  e(h = 0) { let t = 0; const { L, N, s } = this; for (let i = 0; i < N; i++) { const x = i % L; t -= s[i] * (s[x === L - 1 ? i - L + 1 : i + 1] + s[i >= N - L ? i - N + L : i + L] + h); } return t / N; }
}
// blocos b × b pela maioria; L precisa ser múltiplo de b
export function majority(s, L, b = 3) { const M = L / b; const o = new Int8Array(M * M); for (let y = 0; y < M; y++) for (let x = 0; x < M; x++) { let t = 0; for (let j = 0; j < b; j++) for (let i = 0; i < b; i++) t += s[(y * b + j) * L + x * b + i]; o[y * M + x] = t > 0 ? 1 : -1; } return o; }
export function bondE(s, L) { let t = 0; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) t -= s[y * L + x] * (s[y * L + (x + 1) % L] + s[((y + 1) % L) * L + x]); return t / (L * L); }
// ---- Ising em uma dimensão
export const chain = (T, h) => { const K = 1 / T; const H = h / T; const r = Math.sqrt(Math.exp(2 * K) * Math.sinh(H) ** 2 + Math.exp(-2 * K)); const l1 = Math.exp(K) * Math.cosh(H) + r; const l2 = Math.exp(K) * Math.cosh(H) - r; return { l1, l2, xi: 1 / Math.log(l1 / l2), m: Math.sinh(H) / Math.sqrt(Math.sinh(H) ** 2 + Math.exp(-4 * K)) }; };
export function chainSample(n, T, h, R) { const K = 1 / T; const H = h / T; const { l1, m } = chain(T, h); const up = Math.exp(K + H); const off = Math.exp(-K); const vu = off; const vd = l1 - up; /* autovetor (vu, vd) */ const puu = up / l1; const pdd = Math.exp(K - H) / l1; const o = new Int8Array(n); o[0] = R() < (1 + m) / 2 ? 1 : -1; for (let i = 1; i < n; i++) o[i] = o[i - 1] > 0 ? (R() < puu ? 1 : -1) : (R() < pdd ? -1 : 1); void vu; void vd; return o; }
// ---- Potts e relógio
export const TCP = (q) => 1 / Math.log(1 + Math.sqrt(q));
export class Potts {
  constructor(L, q, R, start = 'hot') { this.L = L; this.N = L * L; this.q = q; this.R = R; this.s = new Uint8Array(this.N); if (start === 'hot') for (let i = 0; i < this.N; i++) this.s[i] = (R() * q) | 0; }
  sweep(T) { const { L, N, q, R, s } = this; if (this.wT !== T) { this.wT = T; this.w = [0, 1, 2, 3, 4].map((k) => Math.exp(k / T)); } const c = new Uint8Array(q); for (let k = 0; k < N; k++) { const i = (R() * N) | 0; const x = i % L; const a = s[x ? i - 1 : i + L - 1]; const b = s[x === L - 1 ? i - L + 1 : i + 1]; const d = s[i < L ? i + N - L : i - L]; const e = s[i >= N - L ? i - N + L : i + L]; c.fill(0); c[a]++; c[b]++; c[d]++; c[e]++; let z = 0; for (let v = 0; v < q; v++) z += this.w[c[v]]; let u = R() * z; let v = 0; while (v < q - 1 && (u -= this.w[c[v]]) >= 0) v++; s[i] = v; } }
  e() { const { L, N, s } = this; let t = 0; for (let i = 0; i < N; i++) { const x = i % L; if (s[i] === s[x === L - 1 ? i - L + 1 : i + 1]) t--; if (s[i] === s[i >= N - L ? i - N + L : i + L]) t--; } return t / N; }
  m() { const c = new Array(this.q).fill(0); for (const v of this.s) c[v]++; return (this.q * Math.max(...c) / this.N - 1) / (this.q - 1); }
}
// ---- XY
export class XY {
  constructor(L, R, hot = true) { this.L = L; this.N = L * L; this.R = R; this.a = new Float64Array(this.N); if (hot) for (let i = 0; i < this.N; i++) this.a[i] = 2 * Math.PI * R(); }
  nb(i) { const { L, N } = this; const x = i % L; return [x ? i - 1 : i + L - 1, x === L - 1 ? i - L + 1 : i + 1, i < L ? i + N - L : i - L, i >= N - L ? i - N + L : i + L]; }
  sweep(T) { const { N, R, a } = this; for (let k = 0; k < N; k++) { const i = (R() * N) | 0; const n = this.nb(i); const old = a[i]; const nw = old + (R() - 0.5) * Math.min(2 * Math.PI, 3 * Math.sqrt(T)); let d = 0; for (const j of n) d += Math.cos(old - a[j]) - Math.cos(nw - a[j]); if (d <= 0 || R() < Math.exp(-d / T)) a[i] = nw; }
    // passo de super-relaxação: reflete no campo dos vizinhos, sem mudar a energia
    for (let i = 0; i < N; i++) { let cx = 0; let cy = 0; for (const j of this.nb(i)) { cx += Math.cos(a[j]); cy += Math.sin(a[j]); } if (cx || cy) a[i] = 2 * Math.atan2(cy, cx) - a[i]; } }
  e() { const { L, N, a } = this; let t = 0; for (let i = 0; i < N; i++) { const x = i % L; t -= Math.cos(a[i] - a[x === L - 1 ? i - L + 1 : i + 1]) + Math.cos(a[i] - a[i >= N - L ? i - N + L : i + L]); } return t / N; }
  vortices() { const { L, a } = this; const w = (d) => { d %= 2 * Math.PI; return d > Math.PI ? d - 2 * Math.PI : d <= -Math.PI ? d + 2 * Math.PI : d; }; const o = []; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) { const p = [a[y * L + x], a[y * L + (x + 1) % L], a[((y + 1) % L) * L + (x + 1) % L], a[((y + 1) % L) * L + x]]; const n = Math.round((w(p[1] - p[0]) + w(p[2] - p[1]) + w(p[3] - p[2]) + w(p[0] - p[3])) / (2 * Math.PI)); if (n) o.push([x + 0.5, y + 0.5, n]); } return o; }
  // parcelas da rigidez: ⟨cos⟩ − (1/T)⟨(Σ sen)²⟩/N, na direção x
  stiff() { const { L, N, a } = this; let c = 0; let s = 0; for (let i = 0; i < N; i++) { const x = i % L; const d = a[i] - a[x === L - 1 ? i - L + 1 : i + 1]; c += Math.cos(d); s += Math.sin(d); } return [c / N, s * s / N]; }
}
// ---- percolação
export function clusters(open, L) { const id = new Int32Array(L * L).fill(-1); const up = []; const find = (a) => { while (up[a] !== a) { up[a] = up[up[a]]; a = up[a]; } return a; }; for (let i = 0; i < L * L; i++) { if (!open[i]) continue; const l = i % L ? id[i - 1] : -1; const u = i >= L ? id[i - L] : -1; if (l < 0 && u < 0) { up.push(up.length); id[i] = up.length - 1; } else if (l >= 0 && u >= 0) { const a = find(l); const b = find(u); up[Math.max(a, b)] = Math.min(a, b); id[i] = Math.min(a, b); } else id[i] = Math.max(l, u); }
  const size = new Map(); for (let i = 0; i < L * L; i++) if (id[i] >= 0) { id[i] = find(id[i]); size.set(id[i], (size.get(id[i]) || 0) + 1); }
  const topRow = new Set(); for (let x = 0; x < L; x++) if (id[x] >= 0) topRow.add(id[x]); let span = -1; for (let x = 0; x < L; x++) { const k = id[(L - 1) * L + x]; if (k >= 0 && topRow.has(k)) span = k; } let big = -1; let bs = 0; for (const [k, n] of size) if (n > bs) { bs = n; big = k; } return { id, size, span, big, bs }; }
// percolação dirigida de ligações em 1+1; devolve a densidade de sítios ativos em cada instante
export const PDP = 0.644700185;
export function directed(p, W, H, R, seed = false) { const rows = []; let r = new Uint8Array(W); if (seed) r[W >> 1] = 1; else r.fill(1); const den = []; for (let t = 0; t < H; t++) { rows.push(r); let n = 0; for (const v of r) n += v; den.push(n / W); const nx = new Uint8Array(W); if (n) for (let x = 0; x < W; x++) { const l = r[x]; const q = t % 2 ? (x + 1) % W : (x ? x - 1 : W - 1); nx[x] = (l && R() < p) || (r[q] && R() < p) ? 1 : 0; } r = nx; } return { rows, den }; }
// ---- nascimento e morte, estado estacionário exato por razões sucessivas
export function oneStep(birth, death, nmax) { const l = [0]; for (let n = 1; n <= nmax; n++) l.push(l[n - 1] + Math.log(birth(n - 1)) - Math.log(death(n))); const top = Math.max(...l); const w = l.map((v) => Math.exp(v - top)); const z = w.reduce((a, b) => a + b, 0); return w.map((v) => v / z); }
export function gillespie(birth, death, n, tmax, R, cap = 20000) { let t = 0; const o = [[0, n]]; while (o.length < cap) { const b = birth(n); const d = death(n); const w = b + d; if (!w) break; t += -Math.log(1 - R()) / w; if (t > tmax) break; n += R() * w < b ? 1 : -1; o.push([t, n]); } return o; }
// ---- Langevin subamortecido e sobreamortecido
export const msd1 = (t, T, g) => 2 * T / g * (t - (1 - Math.exp(-g * t)) / g); // por dimensão, m = 1
export function trapWork(k0, k1, tau, n, R, dt = 0.002) { const N = Math.max(1, Math.round(tau / dt)); const h = tau / N; const w = []; for (let j = 0; j < n; j++) { let x = gauss(R) / Math.sqrt(k0); let W = 0; let k = k0; for (let i = 0; i < N; i++) { const kn = k0 + (k1 - k0) * (i + 1) / N; W += 0.5 * (kn - k) * x * x; k = kn; const e = Math.exp(-k * h); x = x * e + Math.sqrt((1 - e * e) / k) * gauss(R); } w.push(W); } return w; }
// ---- vidro de spin ±J em 2D
export class Glass { constructor(L, R, anti = 0.5) { this.L = L; this.N = L * L; this.R = R; this.s = new Int8Array(this.N); this.jx = new Int8Array(this.N); this.jy = new Int8Array(this.N); for (let i = 0; i < this.N; i++) { this.s[i] = R() < 0.5 ? 1 : -1; this.jx[i] = R() < anti ? -1 : 1; this.jy[i] = R() < anti ? -1 : 1; } }
  f(i) { const { L, N, s, jx, jy } = this; const x = i % L; const r = x === L - 1 ? i - L + 1 : i + 1; const l = x ? i - 1 : i + L - 1; const d = i >= N - L ? i - N + L : i + L; const u = i < L ? i + N - L : i - L; return jx[i] * s[r] + jx[l] * s[l] + jy[i] * s[d] + jy[u] * s[u]; }
  sweep(T) { const { N, R, s } = this; for (let k = 0; k < N; k++) { const i = (R() * N) | 0; const dE = 2 * s[i] * this.f(i); if (dE <= 0 || (T > 0 && R() < Math.exp(-dE / T))) s[i] = -s[i]; } }
  e() { let t = 0; for (let i = 0; i < this.N; i++) t -= this.s[i] * this.f(i); return t / 2 / this.N; }
  frustrated() { const { L, jx, jy } = this; const o = []; for (let y = 0; y < L; y++) for (let x = 0; x < L; x++) { const i = y * L + x; if (jx[i] * jy[y * L + (x + 1) % L] * jx[((y + 1) % L) * L + x] * jy[i] < 0) o.push([x, y]); } return o; } }
// ---- memória de Hopfield
export function hebb(P) { const n = P[0].length; const W = new Float64Array(n * n); for (const p of P) for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (i !== j) W[i * n + j] += p[i] * p[j] / n; return W; }
export function recall(W, s, R) { const n = s.length; let ch = 0; for (let k = 0; k < n; k++) { const i = (R() * n) | 0; let f = 0; for (let j = 0; j < n; j++) f += W[i * n + j] * s[j]; const v = f > 0 ? 1 : f < 0 ? -1 : s[i]; if (v !== s[i]) { s[i] = v; ch++; } } return ch; }
export const overlap = (a, b) => { let t = 0; for (let i = 0; i < a.length; i++) t += a[i] * b[i]; return t / a.length; };
// ---- condensação de Bose: armadilha harmônica isotrópica, níveis n com (n+1)(n+2)/2 estados; energia em ħω
export function trap(N, t) { const num = (a) => { let s = 0; for (let n = 1; n < 40 * t + 200; n++) { const v = Math.exp(-(n / t) - a); s += (n + 1) * (n + 2) / 2 * v / (1 - v); } return s; }; let lo = -30; let hi = 12; const tot = (la) => { const a = Math.exp(la); return 1 / Math.expm1(a) + num(a); }; for (let i = 0; i < 60; i++) { const m = (lo + hi) / 2; if (tot(m) > N) lo = m; else hi = m; } return 1 / Math.expm1(Math.exp((lo + hi) / 2)) / N; }
export const ZETA3 = 1.2020569031595942; export const tcTrap = (N) => (N / ZETA3) ** (1 / 3);
// ---- Metropolis em uma dimensão e tempo de autocorrelação integrado (janela automática)
export function tauInt(x, c = 6) { const n = x.length; const mu = x.reduce((a, b) => a + b, 0) / n; let v = 0; for (const y of x) v += (y - mu) ** 2; v /= n; let t = 0.5; for (let k = 1; k < n / 3; k++) { let r = 0; for (let i = 0; i < n - k; i++) r += (x[i] - mu) * (x[i + k] - mu); t += r / (n - k) / v; if (k > c * t) break; } return { mu, v, tau: Math.max(0.5, t) }; }
