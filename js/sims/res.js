// Contas das telas de simuladores e de pesquisa: dinâmica molecular, casco convexo, paralelismo, médias correlacionadas, cores, fita esticada.
import { eighReal } from './tb.js';
import { rng, gauss } from './spins.js';
// ---------- Lennard-Jones em duas dimensões, unidades reduzidas ----------
export const ARGON = { eps: 120, sigma: 0.34, tau: 2.151 }; // K, nm, ps
export class LJ {
  constructor(n, rho, T, seed = 3) {
    const N = n * n; this.N = N; const a = Math.sqrt(2 / (Math.sqrt(3) * rho)); this.L = [n * a, n * a * Math.sqrt(3) / 2]; this.x = new Float64Array(2 * N); this.v = new Float64Array(2 * N); this.f = new Float64Array(2 * N); this.t = 0;
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) { const k = j * n + i; this.x[2 * k] = (i + 0.25 + (j % 2) * 0.5) * a; this.x[2 * k + 1] = (j + 0.5) * a * Math.sqrt(3) / 2; }
    const r = rng(seed); for (let k = 0; k < 2 * N; k++) this.v[k] = Math.sqrt(T) * gauss(r);
    for (const c of [0, 1]) { let m = 0; for (let k = 0; k < N; k++) m += this.v[2 * k + c]; for (let k = 0; k < N; k++) this.v[2 * k + c] -= m / N; }
    const s = Math.sqrt(T / this.temp()); if (Number.isFinite(s)) for (let k = 0; k < 2 * N; k++) this.v[k] *= s; this.force(); this.E0 = this.energy();
  }
  // potencial cortado em 2,5 σ, com energia e força deslocadas para irem a zero ali
  force() {
    const { N, x, f, L } = this; const rc = 2.5; const ic6 = rc ** -6; const uc = 4 * (ic6 * ic6 - ic6); const fc = (48 * ic6 * ic6 - 24 * ic6) / rc; f.fill(0); let U = 0;
    for (let i = 0; i < N; i++) for (let j = i + 1; j < N; j++) { let dx = x[2 * i] - x[2 * j]; let dy = x[2 * i + 1] - x[2 * j + 1]; dx -= L[0] * Math.round(dx / L[0]); dy -= L[1] * Math.round(dy / L[1]); const r2 = dx * dx + dy * dy; if (r2 < rc * rc) { const i2 = 1 / r2; const i6 = i2 * i2 * i2; const r = Math.sqrt(r2); const F = (48 * i6 * i6 - 24 * i6) * i2 - fc / r; U += 4 * (i6 * i6 - i6) - uc + fc * (r - rc); f[2 * i] += F * dx; f[2 * i + 1] += F * dy; f[2 * j] -= F * dx; f[2 * j + 1] -= F * dy; } }
    this.U = U;
  }
  kin() { let k = 0; for (const v of this.v) k += v * v; return k / 2; }
  temp() { return this.kin() / (this.N - 1); }
  energy() { return this.kin() + this.U; }
  step(dt) { const { x, v, f } = this; for (let k = 0; k < x.length; k++) { v[k] += f[k] * dt / 2; x[k] += v[k] * dt; } this.force(); for (let k = 0; k < x.length; k++) v[k] += f[k] * dt / 2; this.t += dt; }
  // termostato simples: reescala suavemente
  rescale(T, c = 0.05) { const s = Math.sqrt(1 + c * (T / Math.max(1e-9, this.temp()) - 1)); for (let k = 0; k < this.v.length; k++) this.v[k] *= s; }
  order() { const { N, x, L } = this; let s = 0; for (let i = 0; i < N; i++) { const q = []; for (let j = 0; j < N; j++) if (j !== i) { let dx = x[2 * j] - x[2 * i]; let dy = x[2 * j + 1] - x[2 * i + 1]; dx -= L[0] * Math.round(dx / L[0]); dy -= L[1] * Math.round(dy / L[1]); q.push([dx * dx + dy * dy, Math.atan2(dy, dx)]); } q.sort((a, b) => a[0] - b[0]); let c = 0; let d = 0; for (let k = 0; k < 6; k++) { c += Math.cos(6 * q[k][1]); d += Math.sin(6 * q[k][1]); } s += Math.hypot(c, d) / 6; } return s / N; }
}
// ---------- casco convexo de uma liga A(1−x)B(x) ----------
export function hull(pts) { const p = [...pts].sort((a, b) => a[0] - b[0] || a[1] - b[1]); const h = []; for (const q of p) { while (h.length > 1) { const [a, b] = [h[h.length - 2], h[h.length - 1]]; if ((b[0] - a[0]) * (q[1] - a[1]) - (b[1] - a[1]) * (q[0] - a[0]) <= 0) h.pop(); else break; } if (!h.length || q[0] > h[h.length - 1][0]) h.push(q); } return h; }
export const onHull = (h, x) => { for (let i = 1; i < h.length; i++) if (x <= h[i][0]) { const [a, b] = [h[i - 1], h[i]]; return a[1] + (b[1] - a[1]) * (x - a[0]) / (b[0] - a[0]); } return 0; };
// ---------- paralelismo ----------
export const amdahl = (p, f) => 1 / (1 - f + f / p);
export const gustafson = (p, f) => 1 - f + f * p;
export const withTalk = (p, f, c) => 1 / (1 - f + f / p + c * Math.log2(Math.max(1, p))); // c: custo de comunicação, em fração do tempo de um núcleo
// ---------- série correlacionada e médias por bloco ----------
export function series(n, tau, seed) { const r = rng(seed); const a = tau > 0 ? Math.exp(-1 / tau) : 0; const o = new Float64Array(n); let x = gauss(r); for (let i = 0; i < n; i++) { o[i] = x; x = a * x + Math.sqrt(1 - a * a) * gauss(r); } return o; }
export const mean = (v) => { let s = 0; for (const x of v) s += x; return s / v.length; };
export function blockErr(v, b) { const m = Math.floor(v.length / b); const q = Array.from({ length: m }, (_, i) => { let s = 0; for (let k = 0; k < b; k++) s += v[i * b + k]; return s / b; }); const u = mean(q); return Math.sqrt(q.reduce((s, x) => s + (x - u) ** 2, 0) / (m - 1) / m); }
export const trueErr = (n, tau) => { const a = tau > 0 ? Math.exp(-1 / tau) : 0; let s = 1; for (let k = 1; k < n && a ** k > 1e-9; k++) s += 2 * (1 - k / n) * a ** k; return Math.sqrt(s / n); };
// ---------- mapas de cor ----------
const VIR = ['440154', '482878', '3e4989', '31688e', '26828e', '1f9e89', '35b779', '6ece58', 'b5de2b', 'fde725'].map((h) => [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)));
export const viridis = (u) => { const t = Math.max(0, Math.min(0.99999, u)) * 9; const i = Math.floor(t); return VIR[i].map((c, k) => c + (VIR[i + 1][k] - c) * (t - i)); };
export const jet = (u) => [1.5 - Math.abs(4 * u - 3), 1.5 - Math.abs(4 * u - 2), 1.5 - Math.abs(4 * u - 1)].map((v) => 255 * Math.max(0, Math.min(1, v)));
const lin = (v) => { const q = v / 255; return q <= 0.04045 ? q / 12.92 : ((q + 0.055) / 1.055) ** 2.4; }; const gam = (v) => { const q = Math.max(0, Math.min(1, v)); return 255 * (q <= 0.0031308 ? 12.92 * q : 1.055 * q ** (1 / 2.4) - 0.055); };
export const lum = (c) => { const [r, g, b] = c.map(lin); const Y = 0.2126 * r + 0.7152 * g + 0.0722 * b; return Y > 0.008856 ? 116 * Math.cbrt(Y) - 16 : 903.3 * Y; }; // L* de 0 a 100
const DEUT = [[0.367322, 0.860646, -0.227968], [0.280085, 0.672501, 0.047413], [-0.01182, 0.04294, 0.968881]]; // Machado, Oliveira e Fernandes, 2009
export const deuter = (c) => { const q = c.map(lin); return DEUT.map((r) => gam(r[0] * q[0] + r[1] * q[1] + r[2] * q[2])); };
export const grey = (c) => { const v = gam(0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2])); return [v, v, v]; };
// ---------- fita armchair esticada ----------
// em k = 0 a fita é uma escada: N degraus de t1 (ao longo do eixo) ligados por t2
export function stretchGap(N, e, { nu = 0.17, edge = 0, beta = 3.37, t = 2.7 } = {}) {
  const t1 = t * Math.exp(-beta * e); const t2 = t * Math.exp(-beta * (Math.hypot(0.5 * (1 + e), Math.sqrt(3) / 2 * (1 - nu * e)) - 1));
  // simétrico e antissimétrico em cada degrau: energias ±|ε| de uma corrente de N sítios, com t1 na diagonal
  const A = new Float64Array(N * N); for (let i = 0; i < N; i++) { A[i * N + i] = t1 * (i === 0 || i === N - 1 ? 1 + edge : 1); if (i < N - 1) A[i * N + i + 1] = A[(i + 1) * N + i] = t2; }
  const w = eighReal(A, N).vals; let m = 1e9; for (let i = 0; i < N; i++) m = Math.min(m, Math.abs(w[i])); return 2 * m;
}
