// Testes sem navegador: o livro monta, os links existem e a física das simulações bate com valores conhecidos.
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { tridiag, radial } from '../js/sims/quantum.js';
import { STRUCT, atoms, neighbours } from '../js/sims/lib3d.js';
import { lines } from '../js/sims/powder.js';
import { cubeSum } from '../js/sims/crystals.js';
import { cellOf } from '../js/sims/crystals.js';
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
console.log(`${ok} verificações certas, ${bad.length} erradas`); bad.slice(0, 40).forEach((b) => console.log(`  ${b}`)); process.exit(bad.length ? 1 : 0);
