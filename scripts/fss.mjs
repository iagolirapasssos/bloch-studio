// Gera js/sims/fss-data.js: Ising 2D, algoritmo de Wolff, médias com erro por blocos. Uso: node scripts/fss.mjs
import { writeFileSync } from 'node:fs';
import { Worker, isMainThread, parentPort, workerData } from 'node:worker_threads';
import { Ising, rng } from '../js/sims/spins.js';
const TS = []; for (let t = 2.0; t < 2.601; t += 0.03) TS.push(+t.toFixed(3)); for (const t of [2.2692, 2.255, 2.285]) TS.push(t); TS.sort((a, b) => a - b);
const LS = [8, 16, 32, 64];
if (isMainThread) {
  const all = await Promise.all(LS.map((L) => new Promise((ok) => { const w = new Worker(new URL(import.meta.url), { workerData: L }); w.on('message', ok); })));
  writeFileSync(new URL('../js/sims/fss-data.js', import.meta.url), `// Gerado por scripts/fss.mjs (Wolff, sementes fixas). Cada linha: T, ⟨|m|⟩, cumulante de Binder, erro do cumulante, N(⟨m²⟩−⟨|m|⟩²)/T\nexport const FSS = ${JSON.stringify(Object.fromEntries(LS.map((L, i) => [L, all[i]])))};\n`);
} else {
  const L = workerData; const out = [];
  for (const T of TS) { const I = new Ising(L, rng(1000 * L + Math.round(T * 1e4)), T < 2.27 ? 'cold' : 'hot'); let f = 0; while (f < 60 * I.N) f += I.wolff(T); const every = Math.max(1, Math.round(I.N / (f / 60 / 1) / 1)); void every; const B = 20; const blocks = [];
    let per = 0; { let c = 0; let k = 0; while (k < 300) { c += I.wolff(T); k++; } per = Math.max(1, Math.round(0.6 * I.N / (c / k))); }
    for (let b = 0; b < B; b++) { let a = 0; let m2 = 0; let m4 = 0; const n = L < 64 ? 2500 : 700; for (let k = 0; k < n; k++) { for (let j = 0; j < per; j++) I.wolff(T); const m = Math.abs(I.m); a += m; m2 += m * m; m4 += m ** 4; } blocks.push([a / n, m2 / n, m4 / n]); }
    const av = [0, 1, 2].map((i) => blocks.reduce((s, x) => s + x[i], 0) / B); const U = 1 - av[2] / (3 * av[1] ** 2); const jk = blocks.map((x) => { const y = av.map((v, i) => (v * B - x[i]) / (B - 1)); return 1 - y[2] / (3 * y[1] ** 2); }); const err = Math.sqrt((B - 1) / B * jk.reduce((s, u) => s + (u - U) ** 2, 0));
    out.push([T, +av[0].toFixed(5), +U.toFixed(5), +err.toFixed(5), +(I.N * (av[1] - av[0] ** 2) / T).toFixed(4)]); }
  parentPort.postMessage(out);
}
