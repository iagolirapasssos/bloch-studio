// Contas de eletromagnetismo usadas nas simulações. Sem tela: os testes chamam estas funções direto.
export const MU0 = 1.25663706127e-6; export const EP0 = 8.8541878188e-12; export const CL = 299792458;
// ---------- campos no plano: fluxo que sai de um quadrado e circulação em volta dele ----------
export const PLANE = { source: (x, y) => [x / 2, y / 2], swirl: (x, y) => [-y / 2, x / 2], shear: (x, y) => [y, 0], line: (x, y) => { const r = x * x + y * y + 1e-9; return [x / r, y / r]; }, wire: (x, y) => { const r = x * x + y * y + 1e-9; return [-y / r, x / r]; } };
export function loop(f, cx, cy, h, n = 400) { let fl = 0; let ci = 0; const d = 2 * h / n; for (let i = 0; i < n; i++) { const u = -h + (i + 0.5) * d; const r = f(cx + h, cy + u); const l = f(cx - h, cy + u); const t = f(cx + u, cy + h); const b = f(cx + u, cy - h); fl += (r[0] - l[0] + t[1] - b[1]) * d; ci += (r[1] - l[1] - t[0] + b[0]) * d; } return { flux: fl, circ: ci }; }
// ---------- cargas pontuais: q em [x, y, q] ----------
export function efield(Q, x, y) { let a = 0; let b = 0; for (const [u, v, q] of Q) { const dx = x - u; const dy = y - v; const r = Math.hypot(dx, dy) ** 3 + 1e-12; a += q * dx / r; b += q * dy / r; } return [a, b]; }
export const epot = (Q, x, y) => Q.reduce((s, [u, v, q]) => s + q / Math.max(0.05, Math.hypot(x - u, y - v)), 0);
export function trace(Q, x, y, sg, R, ds = 0.04) { const p = [[x, y]]; for (let k = 0; k < 900; k++) { const f = efield(Q, x, y); const m = Math.hypot(...f); if (m < 1e-6) break; const g = efield(Q, x + sg * f[0] / m * ds / 2, y + sg * f[1] / m * ds / 2); const n = Math.hypot(...g) || 1; x += sg * g[0] / n * ds; y += sg * g[1] / n * ds; p.push([x, y]); if (Math.abs(x) > R || Math.abs(y) > R || Q.some(([u, v, q]) => q * sg < 0 && Math.hypot(x - u, y - v) < 0.1)) break; } return p; }
// ---------- equação de Laplace em uma grade, por sobrerrelaxação. fix: NaN onde é livre ----------
export function laplace(W, H, fix, sweeps = 400) { const v = Float64Array.from(fix, (q) => (Number.isNaN(q) ? 0 : q)); const om = 2 / (1 + Math.sin(Math.PI / Math.max(W, H))); for (let s = 0; s < sweeps; s++) for (let j = 1; j < H - 1; j++) for (let i = 1; i < W - 1; i++) { const k = j * W + i; if (Number.isNaN(fix[k])) v[k] += om * ((v[k - 1] + v[k + 1] + v[k - W] + v[k + W]) / 4 - v[k]); } return v; }
// ---------- esfera dielétrica em campo uniforme ----------
export const sphereIn = (e) => 3 / (e + 2);
export const fluxFn = (e, z, rho, R = 1) => { const r = Math.hypot(z, rho); return r < R ? rho * rho / 2 * 3 * e / (e + 2) : rho * rho / 2 * (1 + 2 * (e - 1) / (e + 2) * (R / r) ** 3); };
export function fluxLine(e, z, psi) { let a = 0; let b = 12; for (let k = 0; k < 44; k++) { const m = (a + b) / 2; if (fluxFn(e, z, m) < psi) a = m; else b = m; } return (a + b) / 2; }
// ---------- bobinas ----------
export const coilB = (z, R, NI) => MU0 * NI * R * R / (2 * (R * R + z * z) ** 1.5);
// ---------- circuito RLC em série ----------
export function rlc(R, L, C) { const w0 = 1 / Math.sqrt(L * C); return { w0, Q: w0 * L / R, I: (w) => 1 / Math.hypot(R, w * L - 1 / (w * C)) }; }
// ---------- Fresnel: n1 → n2, ângulo em radianos ----------
export function fresnel(n1, n2, th) { const c = Math.cos(th); const s = n1 * Math.sin(th) / n2; if (s >= 1) return { Rs: 1, Rp: 1, tir: true, t: NaN }; const d = Math.sqrt(1 - s * s); return { Rs: ((n1 * c - n2 * d) / (n1 * c + n2 * d)) ** 2, Rp: ((n2 * c - n1 * d) / (n2 * c + n1 * d)) ** 2, tir: false, t: Math.asin(s) }; }
// ---------- guia retangular: lados em m, frequência em Hz ----------
export const cutoff = (m, n, a, b) => CL / 2 * Math.hypot(m / a, n / b);
// ---------- carga em movimento ----------
export const gammaOf = (b) => 1 / Math.sqrt(1 - b * b);
export const boostE = (b, th) => (1 - b * b) / (1 - (b * Math.sin(th)) ** 2) ** 1.5;
export const radPar = (b, th) => Math.sin(th) ** 2 / (1 - b * Math.cos(th)) ** 5;
export const radPerp = (b, th, ph = 0) => { const k = 1 - b * Math.cos(th); return (1 - (Math.sin(th) * Math.cos(ph)) ** 2 * (1 - b * b) / (k * k)) / k ** 3; };
// ---------- oscilador de Lorentz (convenção e^{−iωt}) e Kramers-Kronig ----------
export function lorentz(w, w0, wp, g) { const a = w0 * w0 - w * w; const b = g * w; const d = a * a + b * b; return [1 + wp * wp * a / d, wp * wp * b / d]; }
export function kkReal(im, w, top, n = 4000) { const d = top / n; let s = 0; for (let i = 0; i < n; i++) { const u = (i + 0.5) * d; s += (u * im(u) - w * im(w)) / (u * u - w * w) * d; } return 1 + 2 / Math.PI * (s + w * im(w) * Math.log(Math.abs((top - w) / (top + w))) / (2 * w)); }
// ---------- Mie: esfera de índice m (real), parâmetro de tamanho x ----------
export function mie(m, x) { const N = Math.ceil(x + 4 * Math.cbrt(x) + 3); const mx = m * x; const M = Math.max(N, Math.ceil(mx)) + 16; const D = new Float64Array(M + 1); for (let n = M; n > 0; n--) D[n - 1] = n / mx - 1 / (D[n] + n / mx);
  // ψ por recorrência para baixo (estável), χ para cima
  const P = new Float64Array(M + 2); P[M] = 1e-280; for (let n = M; n > 0; n--) { P[n - 1] = (2 * n + 1) / x * P[n] - P[n + 1]; if (Math.abs(P[n - 1]) > 1e200) for (let k = n - 1; k <= M; k++) P[k] *= 1e-200; }
  const r0 = Math.abs(Math.sin(x)) > 0.1 ? Math.sin(x) / P[0] : (Math.sin(x) / x - Math.cos(x)) / P[1]; let c0 = -Math.sin(x); let c1 = Math.cos(x); let sca = 0; let asy = 0; let pa = null;
  for (let n = 1; n <= N; n++) { const ps = P[n] * r0; const p1 = P[n - 1] * r0; const c2 = (2 * n - 1) / x * c1 - c0; const co = (k) => { const A = k * ps - p1; const B = k * c2 - c1; const d = A * A + B * B; return [A * A / d, -A * B / d]; }; const a = co(D[n] / m + n / x); const b = co(m * D[n] + n / x); sca += (2 * n + 1) * (a[0] ** 2 + a[1] ** 2 + b[0] ** 2 + b[1] ** 2); if (pa) asy += (n - 1) * (n + 1) / n * (pa[0] * a[0] + pa[1] * a[1] + pa[2] * b[0] + pa[3] * b[1]); asy += (2 * n + 1) / (n * (n + 1)) * (a[0] * b[0] + a[1] * b[1]); pa = [...a, ...b]; c0 = c1; c1 = c2; }
  const Q = 2 / (x * x) * sca; return { Q, g: 4 / (x * x) * asy / Q }; }
export const rayleighQ = (m, x) => 8 / 3 * x ** 4 * ((m * m - 1) / (m * m + 2)) ** 2;
// ---------- FDTD em uma dimensão (E e H em nós alternados, c = Δx = 1) ----------
export class Fdtd {
  constructor(N, S, n, layer) { this.N = N; this.S = S; this.E = new Float64Array(N + 1); this.H = new Float64Array(N); this.er = new Float64Array(N + 1); this.a = new Float64Array(N + 1); this.b = new Float64Array(N + 1); this.c = new Float64Array(N); this.d = new Float64Array(N); this.mid = Math.round(N / 2); const L = 40; const sg = (x) => { const u = Math.max(0, L - x, x - (N - L)) / L; return layer ? 0.5 * u * u : 0; };
    for (let i = 0; i <= N; i++) { const er = i > this.mid ? n * n : i === this.mid ? (1 + n * n) / 2 : 1; this.er[i] = er; const q = sg(i) * S / 2; this.a[i] = (1 - q) / (1 + q); this.b[i] = S / er / (1 + q); } for (let i = 0; i < N; i++) { const q = sg(i + 0.5) * S / 2; this.c[i] = (1 - q) / (1 + q); this.d[i] = S / (1 + q); }
    const x0 = N * 0.25; const w = N / 40; const G = (x) => Math.exp(-(((x - x0) / w) ** 2)); for (let i = 0; i <= N; i++) this.E[i] = G(i); for (let i = 0; i < N; i++) this.H[i] = G(i + 0.5 + S / 2); this.t = 0; this.e0 = this.energy(0, this.mid); }
  step() { const { E, H, N, a, b, c, d } = this; for (let i = 1; i < N; i++) E[i] = a[i] * E[i] - b[i] * (H[i] - H[i - 1]); for (let i = 0; i < N; i++) H[i] = c[i] * H[i] - d[i] * (E[i + 1] - E[i]); this.t++; }
  energy(i, j) { let s = 0; for (let k = i; k < j; k++) s += this.er[k] * this.E[k] ** 2 + this.H[k] ** 2; return s / 2; }
  max() { let m = 0; for (const e of this.E) m = Math.max(m, Math.abs(e)); return m; }
}
// ---------- cristal fotônico em uma dimensão: período 1, fração f com índice n1; u = ωa/2πc ----------
export function phc(u, n1, n2, f) { const a = 2 * Math.PI * u * n1 * f; const b = 2 * Math.PI * u * n2 * (1 - f); return Math.cos(a) * Math.cos(b) - (n1 / n2 + n2 / n1) / 2 * Math.sin(a) * Math.sin(b); }
export function phcGaps(n1, n2, f, top = 1, N = 8000) { const o = []; let on = null; for (let i = 1; i <= N; i++) { const u = top * i / N; const c = Math.abs(phc(u, n1, n2, f)) > 1 + 1e-12; if (c && on === null) on = u; if (!c && on !== null) { if (u - on > 2.5 * top / N) o.push([on, u]); on = null; } } return o; }
// ---------- átomo e cavidade, com pouca luz ----------
export function cavityT(d, g, k, y, D) { const a = y / 2; const b = -(d - D); const m = a * a + b * b; const re = k / 2 + g * g * a / m; const im = -d - g * g * b / m; return (k / 2) ** 2 / (re * re + im * im); }
// ---------- força de Casimir entre placas ideais, em Pa ----------
export const casimir = (d) => Math.PI ** 2 * 1.054571817e-34 * CL / (240 * d ** 4);
