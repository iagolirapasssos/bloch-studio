import { resist, packet, fourier, eigen, twolevel } from './basics.js';
import { well, orbital, fermi } from './quantum.js';
import { pair, madelung, lattice, miller, rotations, brillouin } from './crystals.js';
import { powder, vacancy, sheet } from './powder.js';
import { laue } from './laue.js';
export const SIMS = Object.fromEntries([resist, packet, fourier, eigen, twolevel, well, orbital, fermi, pair, madelung, lattice, miller, rotations, brillouin, powder, laue, vacancy, sheet].map((s) => [s.id, s]));
