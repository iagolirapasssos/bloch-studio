import { resist, packet, fourier, eigen, twolevel } from './basics.js';
import { well, orbital, fermi } from './quantum.js';
import { pair, madelung, lattice, miller, rotations, brillouin } from './crystals.js';
import { powder, vacancy, sheet } from './powder.js';
import { laue } from './laue.js';
import { walk, contact, bec, landau, spinchain, mcmc } from './stat1.js';
import { ising, fss, potts, xy, blocks } from './stat2.js';
import { jumps, brown, work, perc, contagion, glass, memory } from './stat3.js';
export const SIMS = Object.fromEntries([resist, packet, fourier, eigen, twolevel, well, orbital, fermi, pair, madelung, lattice, miller, rotations, brillouin, powder, laue, vacancy, sheet, walk, contact, bec, landau, spinchain, mcmc, ising, fss, potts, xy, blocks, jumps, brown, work, perc, contagion, glass, memory].map((s) => [s.id, s]));
