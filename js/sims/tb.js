// Física de elétrons em cristais, sem tela: diagonalização, Kronig-Penney, tight binding, tubos, fitas e campo magnético.
// Unidades: eV, nm, ps. Os testes em tests/run.mjs comparam cada parte com um resultado exato ou publicado.
export const HB2M = 0.0380998212; // ħ²/2m, eV nm²
export const HBAR = 6.582119569e-4; // eV ps
// ---- matriz simétrica real, por linhas: reflexões de Householder e QL. Devolve autovalores em ordem e, se pedido, vetores
export function eighReal(A, n, want = false) {
  const V = Array.from({ length: n }, (_, i) => Float64Array.from({ length: n }, (_, j) => A[i * n + j])); const d = new Float64Array(n); const e = new Float64Array(n); for (let j = 0; j < n; j++) d[j] = V[n - 1][j];
  for (let i = n - 1; i > 0; i--) {
    let scale = 0; let h = 0; for (let k = 0; k < i; k++) scale += Math.abs(d[k]);
    if (scale === 0) { e[i] = d[i - 1]; for (let j = 0; j < i; j++) { d[j] = V[i - 1][j]; V[i][j] = 0; V[j][i] = 0; } } else {
      for (let k = 0; k < i; k++) { d[k] /= scale; h += d[k] * d[k]; } let f = d[i - 1]; let g = f > 0 ? -Math.sqrt(h) : Math.sqrt(h); e[i] = scale * g; h -= f * g; d[i - 1] = f - g; for (let j = 0; j < i; j++) e[j] = 0;
      for (let j = 0; j < i; j++) { f = d[j]; V[j][i] = f; g = e[j] + V[j][j] * f; for (let k = j + 1; k <= i - 1; k++) { g += V[k][j] * d[k]; e[k] += V[k][j] * f; } e[j] = g; }
      f = 0; for (let j = 0; j < i; j++) { e[j] /= h; f += e[j] * d[j]; } const hh = f / (h + h); for (let j = 0; j < i; j++) e[j] -= hh * d[j];
      for (let j = 0; j < i; j++) { f = d[j]; g = e[j]; for (let k = j; k <= i - 1; k++) V[k][j] -= f * e[k] + g * d[k]; d[j] = V[i - 1][j]; V[i][j] = 0; }
    } d[i] = h;
  }
  if (want) { for (let i = 0; i < n - 1; i++) { V[n - 1][i] = V[i][i]; V[i][i] = 1; const h = d[i + 1]; if (h !== 0) { for (let k = 0; k <= i; k++) d[k] = V[k][i + 1] / h; for (let j = 0; j <= i; j++) { let g = 0; for (let k = 0; k <= i; k++) g += V[k][i + 1] * V[k][j]; for (let k = 0; k <= i; k++) V[k][j] -= g * d[k]; } } for (let k = 0; k <= i; k++) V[k][i + 1] = 0; } for (let j = 0; j < n; j++) { d[j] = V[n - 1][j]; V[n - 1][j] = 0; } V[n - 1][n - 1] = 1; } else for (let j = 0; j < n; j++) d[j] = j === n - 1 ? V[n - 1][j] : V[j][j];
  e[0] = 0; for (let i = 1; i < n; i++) e[i - 1] = e[i]; e[n - 1] = 0; let f = 0; let t1 = 0;
  for (let l = 0; l < n; l++) {
    t1 = Math.max(t1, Math.abs(d[l]) + Math.abs(e[l])); let m = l; while (m < n - 1 && Math.abs(e[m]) > 2.2e-16 * t1) m++;
    if (m > l) { let it = 0; do {
      let g = d[l]; let p = (d[l + 1] - g) / (2 * e[l]); let r = Math.hypot(p, 1); if (p < 0) r = -r; d[l] = e[l] / (p + r); d[l + 1] = e[l] * (p + r); const dl1 = d[l + 1]; let h = g - d[l]; for (let i = l + 2; i < n; i++) d[i] -= h; f += h;
      p = d[m]; let c = 1; let c2 = c; let c3 = c; const el1 = e[l + 1]; let s = 0; let s2 = 0;
      for (let i = m - 1; i >= l; i--) { c3 = c2; c2 = c; s2 = s; g = c * e[i]; h = c * p; r = Math.hypot(p, e[i]); e[i + 1] = s * r; s = e[i] / r; c = p / r; p = c * d[i] - s * g; d[i + 1] = h + s * (c * g + s * d[i]); if (want) for (let k = 0; k < n; k++) { h = V[k][i + 1]; V[k][i + 1] = s * V[k][i] + c * h; V[k][i] = c * V[k][i] - s * h; } }
      p = -s * s2 * c3 * el1 * e[l] / dl1; e[l] = s * p; d[l] = c * p;
    } while (Math.abs(e[l]) > 2.2e-16 * t1 && ++it < 60); } d[l] += f; e[l] = 0;
  }
  const o = [...d.keys()].sort((a, b) => d[a] - d[b]); return { vals: o.map((i) => d[i]), vecs: want ? o.map((i) => Float64Array.from({ length: n }, (_, k) => V[k][i])) : null };
}
// matriz hermitiana H = A + iB: vira uma simétrica do dobro do tamanho, com cada autovalor repetido
export function eigh(A, B, n) { const M = new Float64Array(4 * n * n); for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { M[i * 2 * n + j] = A[i * n + j]; M[(i + n) * 2 * n + j + n] = A[i * n + j]; M[i * 2 * n + j + n] = -B[i * n + j]; M[(i + n) * 2 * n + j] = B[i * n + j]; } return eighReal(M, 2 * n).vals.filter((_, i) => i % 2 === 0); }

// ---- metais como gás de elétrons. n em 10²⁸ m⁻³; ρ a 20 °C em 10⁻⁸ Ω m; γ em mJ/(mol K²)
export const METALS = { Na: ['Na', 1, 2.65, 1.38], K: ['K', 1, 1.40, 2.08], Cu: ['Cu', 1, 8.47, 0.695], Ag: ['Ag', 1, 5.86, 0.646], Au: ['Au', 1, 5.90, 0.729], Al: ['Al', 3, 18.1, 1.35], Be: ['Be', 2, 24.7, 0.17] };
export const fermiE = (n28) => HB2M * (3 * Math.PI ** 2 * n28 * 10) ** (2 / 3); // n em nm⁻³ = 10·n28
export const gammaFree = (Z, EF) => Math.PI ** 2 / 2 * Z * 8.314462618 * 8.617333262e-5 / EF * 1000; // mJ/(mol K²)
export const drude = (n28, tau14) => 1.602176634e-19 ** 2 * n28 * 1e28 * tau14 * 1e-14 / 9.1093837139e-31; // S/m

// ---- Kronig-Penney: barreiras de altura V0 e largura b, período a. Permitido quando |F(E)| ≤ 1, com cos(ka) = F(E)
export function kpF(E, V0, b, a) { const w = a - b; const K = Math.sqrt(Math.max(E, 1e-12) / HB2M); const d = V0 - E; if (Math.abs(d) < 1e-9) return Math.cos(K * w) - K * b / 2 * Math.sin(K * w); const q = Math.sqrt(Math.abs(d) / HB2M); return d > 0 ? Math.cos(K * w) * Math.cosh(q * b) + (q * q - K * K) / (2 * K * q) * Math.sin(K * w) * Math.sinh(q * b) : Math.cos(K * w) * Math.cos(q * b) - (q * q + K * K) / (2 * K * q) * Math.sin(K * w) * Math.sin(q * b); }
// energias em cada k, bandas de baixo para cima até Emax
export function kpBands(V0, b, a, Emax, nk = 60) { const N = 4000; const F = Array.from({ length: N + 1 }, (_, i) => kpF(1e-6 + Emax * i / N, V0, b, a)); const bands = []; for (let q = 0; q <= nk; q++) { const c = Math.cos(Math.PI * q / nk); let j = 0; for (let i = 0; i < N; i++) { const u = F[i] - c; const v = F[i + 1] - c; if (u * v <= 0 && u !== v) { (bands[j] ||= [])[q] = Emax * (i + u / (u - v)) / N; j++; } } } return bands; }
// ---- ondas planas em um potencial 2U cos(2πx/a): energias em unidades de E1 = ħ²(π/a)²/2m; k em π/a
export function planeWaves(k, U, nG = 4) { const n = 2 * nG + 1; const A = new Float64Array(n * n); for (let i = 0; i < n; i++) { A[i * n + i] = (k + 2 * (i - nG)) ** 2; if (i) A[i * n + i - 1] = A[(i - 1) * n + i] = U; } return eighReal(A, n, true); }

// ---- cadeias
export const huckel = (N, t, ring) => { const A = new Float64Array(N * N); for (let i = 0; i < N - 1; i++) A[i * N + i + 1] = A[(i + 1) * N + i] = t; if (ring && N > 2) { A[N - 1] += t; A[(N - 1) * N] += t; } return eighReal(A, N).vals; };
export function sshChain(cells, v, w) { const n = 2 * cells; const A = new Float64Array(n * n); for (let i = 0; i < n - 1; i++) A[i * n + i + 1] = A[(i + 1) * n + i] = i % 2 ? w : v; return eighReal(A, n, true); }
export const sshE = (k, v, w) => Math.sqrt(v * v + w * w + 2 * v * w * Math.cos(k));
export const winding = (v, w, n = 400) => { let s = 0; let p = null; for (let i = 0; i <= n; i++) { const k = 2 * Math.PI * i / n; const a = Math.atan2(w * Math.sin(k), v + w * Math.cos(k)); if (p !== null) { let d = a - p; if (d > Math.PI) d -= 2 * Math.PI; if (d < -Math.PI) d += 2 * Math.PI; s += d; } p = a; } return Math.round(s / (2 * Math.PI)); };

// ---- grafeno; a em nm, kx e ky em nm⁻¹. f(k) soma os três vizinhos
export const AG = 0.246;
export function fk(kx, ky, a = AG) { const c = a / Math.sqrt(3); let r = 0; let i = 0; for (const [x, y] of [[0, c], [a / 2, -c / 2], [-a / 2, -c / 2]]) { const p = kx * x + ky * y; r += Math.cos(p); i += Math.sin(p); } return [r, i]; }
const shell = (kx, ky, list) => { let r = 0; let i = 0; for (const [x, y] of list) { const p = kx * x + ky * y; r += Math.cos(p); i += Math.sin(p); } return [r, i]; };
const N2 = [0, 60, 120, 180, 240, 300].map((g) => [AG * Math.cos(g * Math.PI / 180), AG * Math.sin(g * Math.PI / 180)]);
const N3 = [90, 210, 330].map((g) => [-2 * AG / Math.sqrt(3) * Math.cos(g * Math.PI / 180), -2 * AG / Math.sqrt(3) * Math.sin(g * Math.PI / 180)]);
// p = { t1, t2, t3, s1, s2, s3, e, mass }: devolve [E−, E+] de (H − E S) c = 0
export function grapheneE(kx, ky, p) { const f1 = fk(kx, ky); const f3 = p.t3 || p.s3 ? shell(kx, ky, N3) : [0, 0]; const g = p.t2 || p.s2 ? shell(kx, ky, N2)[0] : 0; const h = [(p.t1 || 0) * f1[0] + (p.t3 || 0) * f3[0], (p.t1 || 0) * f1[1] + (p.t3 || 0) * f3[1]]; const o = [(p.s1 || 0) * f1[0] + (p.s3 || 0) * f3[0], (p.s1 || 0) * f1[1] + (p.s3 || 0) * f3[1]]; const d = (p.e || 0) + (p.t2 || 0) * g; const sd = 1 + (p.s2 || 0) * g; const m = p.mass || 0;
  // determinante: (d+m−E sd)(d−m−E sd) − |h − E o|² = 0
  const A = sd * sd - (o[0] ** 2 + o[1] ** 2); const B = -2 * d * sd + 2 * (h[0] * o[0] + h[1] * o[1]); const C = d * d - m * m - (h[0] ** 2 + h[1] ** 2); const q = Math.sqrt(Math.max(0, B * B - 4 * A * C)); return [(-B - q) / (2 * A), (-B + q) / (2 * A)]; }
const kp = 2 * Math.PI / AG; export const GPTS = { G: [0, 0], M: [0, kp / Math.sqrt(3)], K: [kp / 3, kp / Math.sqrt(3)] };
export function pathG(n = 60) { const P = GPTS; const o = []; let x = 0; const marks = [[0, 'Γ']]; const seg = [[P.G, P.M, 'M'], [P.M, P.K, 'K'], [P.K, P.G, 'Γ']]; for (const [a, b, l] of seg) { const L = Math.hypot(b[0] - a[0], b[1] - a[1]); for (let i = 0; i < n; i++) { const u = i / n; o.push([x + L * u, a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u]); } x += L; marks.push([x, l]); } o.push([x, 0, 0]); return { pts: o, marks, L: x }; }
export const fermiV = (t) => Math.sqrt(3) * AG * Math.abs(t) / (2 * HBAR); // nm/ps = km/s
export const KUNDU = { e: -0.45, t1: -2.78, t2: -0.15, t3: -0.095, s1: 0.117, s2: 0.004, s3: 0.002 };

// ---- fitas de grafeno. N linhas de dímeros (armchair) ou de zigue-zagues
export function armchair(N, ka, t = 1) { const o = []; for (let p = 1; p <= N; p++) { const c = Math.cos(p * Math.PI / (N + 1)); const e = t * Math.sqrt(Math.max(0, 1 + 4 * c * Math.cos(ka / 2) + 4 * c * c)); o.push(e, -e); } return o.sort((a, b) => a - b); }
export const armGap = (N, t = 1) => { let g = 9; for (let p = 1; p <= N; p++) g = Math.min(g, Math.abs(1 + 2 * Math.cos(p * Math.PI / (N + 1)))); return 2 * t * g; };
export function zigzag(N, ka, t = 1, want = false) { const n = 2 * N; const A = new Float64Array(n * n); for (let i = 0; i < n - 1; i++) A[i * n + i + 1] = A[(i + 1) * n + i] = i % 2 ? t : 2 * t * Math.cos(ka / 2); return eighReal(A, n, want); }
// ---- nanotubos por dobra da zona: linhas k·C = 2πq
export const tubeD = (n, m) => AG * Math.sqrt(n * n + n * m + m * m) / Math.PI;
const gcd = (a, b) => (b ? gcd(b, a % b) : a);
export function tube(n, m, t = 1, nk = 121) { const s3 = Math.sqrt(3); const C = [AG * (n + m / 2), AG * m * s3 / 2]; const L2 = C[0] ** 2 + C[1] ** 2; const dR = gcd(2 * n + m, 2 * m + n); const Nh = 2 * (n * n + n * m + m * m) / dR; const T = s3 * Math.sqrt(L2) / dR; const u = [-C[1] / Math.sqrt(L2), C[0] / Math.sqrt(L2)]; const bands = []; let gap = 1e9; for (let q = 0; q < Nh; q++) { const b = []; for (let i = 0; i < nk; i++) { const k = Math.PI / T * i / (nk - 1); const f = fk(2 * Math.PI * q * C[0] / L2 + k * u[0], 2 * Math.PI * q * C[1] / L2 + k * u[1]); const e = t * Math.hypot(f[0], f[1]); b.push(e); gap = Math.min(gap, 2 * e); } bands.push(b); } return { bands, gap: (n - m) % 3 === 0 ? 0 : gap, T, Nh, C, u, L2 }; }

// ---- sp3s* de Vogl, Hjalmarson e Dow (1983), Tabela 1: Esa, Epa, Esc, Epc, Es*a, Es*c, V(s,s), V(x,x), V(x,y), V(sa,pc), V(sc,pa), V(s*a,pc), V(pa,s*c)
export const VOGL = { C: [-4.5450, 3.8400, -4.5450, 3.8400, 11.3700, 11.3700, -22.7250, 3.8400, 11.6700, 15.2206, 15.2206, 8.2109, 8.2109], Si: [-4.2, 1.715, -4.2, 1.715, 6.685, 6.685, -8.3, 1.715, 4.575, 5.7292, 5.7292, 5.3749, 5.3749], Ge: [-5.88, 1.61, -5.88, 1.61, 6.39, 6.39, -6.78, 1.61, 4.9, 5.4649, 5.4649, 5.2191, 5.2191], GaAs: [-8.3431, 1.0414, -2.6569, 3.6686, 8.5914, 6.7386, -6.4513, 1.9546, 5.0779, 4.48, 5.7839, 4.8422, 4.8077], GaP: [-8.1124, 1.1250, -2.1976, 4.1150, 8.5150, 7.1850, -7.4709, 2.1516, 5.1369, 4.2771, 6.3190, 4.6541, 5.0950] };
// Slater-Koster entre dois átomos: d é o vetor unitário de A para B; devolve o bloco [orbital de A][orbital de B] em s, px, py, pz, s*
export function skBlock(d, v) { const o = Array.from({ length: 5 }, () => new Float64Array(5)); o[0][0] = v.ss; for (let i = 0; i < 3; i++) { o[0][i + 1] = d[i] * v.sp; o[i + 1][0] = -d[i] * v.ps; o[4][i + 1] = d[i] * v.zp; o[i + 1][4] = -d[i] * v.pz; for (let j = 0; j < 3; j++) o[i + 1][j + 1] = d[i] * d[j] * (v.pps - v.ppp) + (i === j ? v.ppp : 0); } return o; }
const r3 = 1 / Math.sqrt(3); const TET = [[1, 1, 1], [1, -1, -1], [-1, 1, -1], [-1, -1, 1]].map((d) => d.map((x) => x * r3));
export function voglE(name, k, star = true) { // k em 2π/a
  const p = VOGL[name]; const c = Math.sqrt(3) / 4; const v = { ss: p[6] / 4, sp: p[9] * c, ps: p[10] * c, zp: star ? p[11] * c : 0, pz: star ? p[12] * c : 0, pps: (p[7] + 2 * p[8]) / 4, ppp: (p[7] - p[8]) / 4 }; const n = 10; const A = new Float64Array(100); const B = new Float64Array(100);
  const on = [p[0], p[1], p[1], p[1], star ? p[4] : 60, p[2], p[3], p[3], p[3], star ? p[5] : 60]; on.forEach((e, i) => { A[i * 11] = e; });
  for (const d of TET) { const ph = 2 * Math.PI * (k[0] * d[0] + k[1] * d[1] + k[2] * d[2]) * Math.sqrt(3) / 4; const cs = Math.cos(ph); const sn = Math.sin(ph); const b = skBlock(d, v); for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { A[i * n + 5 + j] += b[i][j] * cs; B[i * n + 5 + j] += b[i][j] * sn; } }
  for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { A[(5 + j) * n + i] = A[i * n + 5 + j]; B[(5 + j) * n + i] = -B[i * n + 5 + j]; } return eigh(A, B, n).slice(0, star ? 10 : 8);
}
export const FCC = [['L', [0.5, 0.5, 0.5]], ['Γ', [0, 0, 0]], ['X', [1, 0, 0]], ['K', [1, 0.25, 0.25]], ['Γ', [0, 0, 0]]];
export function voglBands(name, star, n = 26) { const pts = []; const marks = [[0, 'L']]; let x = 0; for (let s = 0; s < 4; s++) { let a = FCC[s][1]; const b = s === 2 ? [1, 0.25, 0.25] : FCC[s + 1][1]; if (s === 3) a = [0.75, 0.75, 0]; const L = Math.hypot(...b.map((v, i) => v - a[i])); for (let i = s ? 1 : 0; i <= n; i++) { const u = i / n; pts.push([x + L * u, voglE(name, a.map((v, j) => v + (b[j] - v) * u), star), a.map((v, j) => v + (b[j] - v) * u)]); } x += L; marks.push([x, FCC[s + 1][0]]); } const top = Math.max(...pts.map((p) => p[1][3])); let bot = 1e9; let at = null; for (const p of pts) if (p[1][4] < bot) { bot = p[1][4]; at = p; } return { pts, marks, L: x, top, bot, at: at[2], atx: at[0], gapG: voglE(name, [0, 0, 0], star)[4] - top }; }

// ---- rede quadrada em campo magnético: fluxo p/q por célula, matriz de Harper q × q
export function harper(p, q, kx, ky) { if (q === 1) return [2 * Math.cos(kx) + 2 * Math.cos(ky)]; const A = new Float64Array(q * q); const B = new Float64Array(q * q); for (let j = 0; j < q; j++) { A[j * q + j] = 2 * Math.cos(ky + 2 * Math.PI * p * j / q); const l = (j + 1) % q; const c = Math.cos(l === 0 ? kx * q : 0); const s = Math.sin(l === 0 ? kx * q : 0); A[j * q + l] += c; B[j * q + l] += s; A[l * q + j] += c; B[l * q + j] -= s; } return eigh(A, B, q); }
// bordas de cada sub-banda: extremos em (0,0) e (π/q,π/q)
export const harperBands = (p, q) => { const a = harper(p, q, 0, 0); const b = harper(p, q, Math.PI / q, Math.PI / q); return a.map((v, i) => [Math.min(v, b[i]), Math.max(v, b[i])]); };

// ---- oscilações de Bloch: banda −2t cos(ka) sob força constante F (eV/nm), com colisões de tempo médio tau (ps)
export const blochPeriod = (F, a) => 2 * Math.PI * HBAR / (F * a); // ps
export const esakiTsu = (F, a, t, tau) => { const w = F * a / HBAR; return 2 * t * a / HBAR * w * tau / (1 + (w * tau) ** 2); }; // nm/ps, a frio
