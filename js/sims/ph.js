// Física das vibrações: corrente de massas e molas, Einstein e Debye, poço anarmônico e condução de calor.
export const KB = 1.380649e-23; export const HB = 1.054571817e-34; export const R0 = 8.314462618;
// corrente com duas massas (m1, m2) e duas molas (c1 dentro da célula, c2 entre células), k em unidades de π/a (a = célula)
export function chain2(q, { m1 = 1, m2 = 1, c1 = 1, c2 = 1 } = {}) {
  const k = q * Math.PI; const a = (c1 + c2) / m1; const d = (c1 + c2) / m2; const re = -(c1 + c2 * Math.cos(k)) / Math.sqrt(m1 * m2); const im = c2 * Math.sin(k) / Math.sqrt(m1 * m2); const b2 = re * re + im * im; const s = Math.sqrt(((a - d) / 2) ** 2 + b2); const w2 = [Math.max(0, (a + d) / 2 - s), (a + d) / 2 + s];
  return w2.map((w) => { let u; if (b2 < 1e-24) { const lo = Math.abs(w - a) < Math.abs(w - d); u = Math.abs(a - d) < 1e-12 ? [[1, 0], [w === w2[0] ? 1 : -1, 0]] : lo ? [[1, 0], [0, 0]] : [[0, 0], [1, 0]]; } else { const f = (w - a) / b2; u = [[1, 0], [f * re, -f * im]]; } // D u = w² u, com D12 = re + i·im
    const x = [u[0].map((v) => v / Math.sqrt(m1)), u[1].map((v) => v / Math.sqrt(m2))]; const n = Math.max(Math.hypot(...x[0]), Math.hypot(...x[1])) || 1; return { w: Math.sqrt(w), u: x.map((z) => z.map((v) => v / n)) }; });
}
// pulso gaussiano em uma corrente infinita, deslocamento inicial de largura s, com velocidade nula: soma exata nos modos
export function pulse(n, t, s, K = 120) { let u = 0; let z = 0; for (let j = 0; j <= K; j++) { const k = Math.PI * j / K; const g = Math.exp(-((k * s) ** 2) / 2) * (j === 0 || j === K ? 0.5 : 1); z += g; u += g * Math.cos(k * n) * Math.cos(2 * Math.sin(k / 2) * t); } return u / z; }
export function pulseR(n, t, s, k0, K = 160) { let u = 0; let z = 0; for (let j = 0; j <= K; j++) { const k = Math.PI * j / K; const g = Math.exp(-(((k - k0) * s) ** 2) / 2); z += g; u += g * Math.cos(k * n - 2 * Math.sin(k / 2) * t); } return u / z; }
export const einstein = (T, th) => { const x = th / T; return x > 500 ? 0 : 3 * R0 * x * x * Math.exp(-x) / (1 - Math.exp(-x)) ** 2; };
export function debye(T, th, N = 400) { const X = Math.min(th / T, 60); let s = 0; for (let i = 1; i <= N; i++) { const x = X * i / N; const f = x ** 4 * Math.exp(-x) / (1 - Math.exp(-x)) ** 2; s += f * (i === N ? 1 : i % 2 ? 4 : 2); } return 9 * R0 * (T / th) ** 3 * s * X / (3 * N); }
export function cvDos(T, dos) { let s = 0; let n = 0; for (const [f, g] of dos) { const x = 47.99243073 * f / T; s += g * (x > 500 ? 0 : x * x * Math.exp(-x) / (1 - Math.exp(-x)) ** 2); n += g; } return 3 * R0 * s / n; }
// distância média em um poço de Morse, com ponto zero, em estatística clássica: <x> e largura
export const morse = (x, D, a) => D * (1 - Math.exp(-a * x)) ** 2;
export function morseMean(kT, D, a, on = true) { const V = (x) => (on ? morse(x, D, a) : D * a * a * x * x); let z = 0; let m = 0; const h = 0.002; for (let x = -1.2 / a; x < 3 / a; x += h / a) { const e = V(x); if (on && x > 0 && e > 0.9 * D) break; const p = Math.exp(-e / kT); z += p; m += p * x; } return m / z; }
// condutividade de rede pelo modelo de Callaway sem o termo de processos normais
export function kappa(T, { L = 2.4e-3, G = 2.01e-4, U = 1, v = 6400, th = 645, V0 = 2.0024e-29, parts = false } = {}) {
  const A = V0 * G / (4 * Math.PI * v ** 3); const X = Math.min(th / T, 60); const N = 700; let s = 0; for (let i = 1; i <= N; i++) { const x = X * i / N; const w = x * KB * T / HB; const r = v / L + A * w ** 4 + U * 3.143e-19 * w * w * T * Math.exp(-167.07 / T); s += (i === N ? 0.5 : 1) * x ** 4 * Math.exp(-x) / (1 - Math.exp(-x)) ** 2 / r; } const k = KB / (2 * Math.PI ** 2 * v) * (KB * T / HB) ** 3 * s * X / N; return parts ? { k, A } : k; }
