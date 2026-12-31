// Cristais em 3D numa tela 2D: estruturas, rotação e esferas ordenadas pela distância.
export const rotX = (a) => [[1, 0, 0], [0, Math.cos(a), -Math.sin(a)], [0, Math.sin(a), Math.cos(a)]];
export const rotY = (a) => [[Math.cos(a), 0, Math.sin(a)], [0, 1, 0], [-Math.sin(a), 0, Math.cos(a)]];
export const mul = (A, B) => A.map((r) => B[0].map((_, j) => r.reduce((s, v, k) => s + v * B[k][j], 0)));
export const app = (M, v) => M.map((r) => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]);
const cub = [[1, 0, 0], [0, 1, 0], [0, 0, 1]];
const FCC = [[0, 0, 0], [0.5, 0.5, 0], [0.5, 0, 0.5], [0, 0.5, 0.5]];
const ca = Math.sqrt(8 / 3);
// base em coordenadas fracionárias da célula convencional; o último número é a espécie
export const STRUCT = {
  sc: { cell: cub, basis: [[0, 0, 0, 0]] },
  bcc: { cell: cub, basis: [[0, 0, 0, 0], [0.5, 0.5, 0.5, 0]] },
  fcc: { cell: cub, basis: FCC.map((p) => [...p, 0]) },
  hcp: { cell: [[1, 0, 0], [-0.5, Math.sqrt(3) / 2, 0], [0, 0, ca]], basis: [[0, 0, 0, 0], [1 / 3, 2 / 3, 0.5, 0]] },
  diamond: { cell: cub, basis: [...FCC.map((p) => [...p, 0]), ...FCC.map((p) => [p[0] + 0.25, p[1] + 0.25, p[2] + 0.25, 0])] },
  nacl: { cell: cub, basis: [...FCC.map((p) => [...p, 0]), ...FCC.map((p) => [(p[0] + 0.5) % 1, p[1], p[2], 1])] },
  cscl: { cell: cub, basis: [[0, 0, 0, 0], [0.5, 0.5, 0.5, 1]] },
  graphene: { cell: [[1, 0, 0], [-0.5, Math.sqrt(3) / 2, 0], [0, 0, 3]], basis: [[1 / 3, 2 / 3, 0, 0], [2 / 3, 1 / 3, 0, 0]], flat: true },
};
export const cart = (c, f) => [0, 1, 2].map((i) => f[0] * c[0][i] + f[1] * c[1][i] + f[2] * c[2][i]);
export const det = (c) => c[0][0] * (c[1][1] * c[2][2] - c[1][2] * c[2][1]) - c[0][1] * (c[1][0] * c[2][2] - c[1][2] * c[2][0]) + c[0][2] * (c[1][0] * c[2][1] - c[1][1] * c[2][0]);
// distância e número de vizinhos mais próximos do primeiro átomo, contados de verdade
export function neighbours(s) {
  const o = cart(s.cell, s.basis[0]); let dmin = 1e9; let n = 0;
  for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) for (let k = s.flat ? 0 : -2; k <= (s.flat ? 0 : 2); k++) for (const b of s.basis) {
    const p = cart(s.cell, [b[0] + i, b[1] + j, b[2] + k]); const d = Math.hypot(p[0] - o[0], p[1] - o[1], p[2] - o[2]);
    if (d < 1e-6) continue; if (d < dmin - 1e-6) { dmin = d; n = 1; } else if (d < dmin + 1e-6) n++;
  }
  return { d: dmin, n };
}
export function atoms(s, n) {
  const out = []; const e = 1e-6; const nz = s.flat ? 0 : n;
  for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) for (let k = 0; k <= nz; k++) for (const b of s.basis) {
    const f = [b[0] + i, b[1] + j, b[2] + k]; if (f[0] > n + e || f[1] > n + e || (!s.flat && f[2] > n + e)) continue;
    out.push({ p: cart(s.cell, f), k: b[3] });
  }
  return out;
}
export function ball(x, cx, cy, r, color, light) {
  const gr = x.createRadialGradient(cx - r * 0.35, cy - r * 0.4, r * 0.1, cx, cy, r); gr.addColorStop(0, light); gr.addColorStop(0.35, color); gr.addColorStop(1, color);
  x.beginPath(); x.arc(cx, cy, r, 0, 7); x.fillStyle = gr; x.fill(); x.lineWidth = 1; x.strokeStyle = '#0005'; x.stroke();
}
