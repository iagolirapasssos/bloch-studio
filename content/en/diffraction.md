---
lead: An atom is smaller than the wavelength of light, and no ordinary lens shows it. Even so, we know where the atoms of silicon are to five digits. This chapter explains how, and ends with a calculated diffraction pattern compared with the measured one.
- derive and use Bragg's law
- predict which peaks appear and which vanish, with the structure factor
- find the lattice and the lattice constant from a diffraction pattern
- choose between X-rays, electrons and neutrons
---
## The spring of 1912

In 1912 nobody knew whether X-rays were waves, nor whether crystals were made of atoms in rows. Max von Laue put the two doubts together. If both ideas were right, a crystal should scatter X-rays in well-defined directions, as a CD scatters light. Walter Friedrich and Paul Knipping did the experiment in Munich, and on 4 May they put the result on record [@schmahl2012]. There were spots. Both ideas were right at the same time.

A few months later, Lawrence Bragg found a simpler way to read the spots. Think of planes of atoms as weak mirrors. Each reflects a little. The reflections only add up when the wave that goes down to the next plane comes back late by a whole number of wavelengths [@bragg1913]:

:::eq bragg

The angle $\theta$ is measured from the plane, not from the perpendicular. The detector moves by $2\theta$ from the beam, and that is why graphs have $2\theta$ on the axis.

:::check
The $(111)$ plane of silicon has $d = 3.136\ \mathrm{\AA}$. With the X-ray most used in laboratories, the copper K$\alpha_1$ line, $\lambda = 1.54059\ \mathrm{\AA}$ [@deutsch2004]: $\sin\theta = 1.54059/(2\times3.136) = 0.2456$, so $2\theta = 28.44°$. It is the first peak of silicon in any laboratory in the world.
:::

## The same law in reciprocal space

A wave comes in with vector $\mathbf{k}$ and goes out with $\mathbf{k}'$, of the same length. All the atoms of the lattice add in phase when the change $\mathbf{k}' - \mathbf{k}$ is a reciprocal lattice vector:

:::eq laue

This is the Laue condition. It says the same as Bragg's: $\mathbf{G}$ is perpendicular to the planes, and its size is $2\pi/d$. The geometric form of it is the Ewald sphere. Draw a sphere of radius $2\pi/\lambda$ that passes through the origin of the reciprocal lattice. Only the points its surface touches give a reflection.

:::sim laue

With electrons, the wavelength is so short that the sphere is almost a plane, and many points light up at once. The pattern becomes a direct photograph of a slice of the reciprocal lattice. Turn the crystal and watch the slice change.

## Why some peaks vanish

Bragg's law says *where* there can be peaks. Whether there is one, and how strong, is decided by the atoms inside the cell. Each scatters with its strength $f_j$ and its phase, which depends on its position:

:::eq structure-factor

This is the [[structure-factor]], and the intensity is proportional to $|F|^2$ [@delftxray]. The phases can cancel exactly. That is what is called a [[systematic-absence]].

:::steps The rules of bcc, fcc and diamond
1. **bcc:** atoms at $(0,0,0)$ and $(\frac12,\frac12,\frac12)$. $F = f\left[1 + e^{i\pi(h+k+l)}\right]$: it is $2f$ if $h+k+l$ is even, and zero if it is odd.
? The central atom lies exactly between two $(100)$ planes. Its wave arrives in opposition and wipes out the peak.
2. **fcc:** four atoms. $F = 4f$ if $h, k, l$ are all even or all odd, and zero if they are mixed.
? Both rules are in the international tables as reflection conditions [@iucrabs].
3. **Diamond:** fcc with a second atom at $(\frac14,\frac14,\frac14)$. One more factor comes in, $1 + e^{i\pi(h+k+l)/2}$, which also wipes out the cases with $h + k + l = 2, 6, 10, \dots$
? That is why silicon has $(111)$, $(220)$, $(311)$, $(400)$, and does not have $(200)$ or $(222)$.
:::

So a set of peaks is a fingerprint. For a cubic lattice, $\sin^2\theta$ is proportional to $h^2 + k^2 + l^2$. Body-centred cubic gives the sequence $2, 4, 6, 8, \dots$; face-centred, $3, 4, 8, 11, 12, \dots$; diamond, $3, 8, 11, 16, 19, \dots$

## The pattern of a powder

Grind the crystal. Each grain points a different way, and there is always one in the right position for each plane. Instead of spots, rings appear, and a scan in $2\theta$ shows all the peaks at once. It is the most common test in materials science.

:::sim powder

Three factors multiply to give the height of each peak: $|F|^2$, the [[multiplicity]] (how many equivalent planes exist) and a geometric factor of Lorentz and polarisation [@beaucage]. The scattering strength $f$ of each atom falls with the angle, because the electron cloud is not a point, and the values are tabulated [@hadleyff].

The simulation does this calculation atom by atom. Compare with the intensities measured by the United States bureau of standards in 1953 [@nbs539v2]:

| Silicon peak | Calculated $2\theta$ | Calculated intensity | Measured intensity |
|---|---|---|---|
| (111) | 28.44° | 100 | 100 |
| (220) | 47.30° | 64 | 60 |
| (311) | 56.12° | 37 | 35 |
| (400) | 69.13° | 10 | 8 |
| (331) | 76.37° | 14 | 13 |
| (422) | 88.03° | 19 | 17 |
| (511) | 94.95° | 11 | 9 |

The agreement is good, with a pattern: the calculation is a little too high at large angles. The atoms vibrate, the average position is blurred, and that weakens the distant peaks more. It is the Debye-Waller factor, which will appear in the part on vibrations. The calculation already includes it, with an average value; without it, $(511)$ would rise from 11 to 14. The small excess may come from that average value or from the measurement itself, of 1953.

## Going the other way

In practice the problem comes in reverse: you have the peaks and want the lattice.

:::steps Identifying a metal
1. A cubic powder gives peaks at $2\theta = 38.47°$, $44.72°$, $65.10°$ and $78.23°$, with copper X-rays. Calculate $\sin^2\theta$: $0.1085$, $0.1447$, $0.2895$, $0.3980$.
? Use $\theta$, which is half the angle on the graph. Forgetting the half is the most frequent mistake.
2. Divide all by the first: $1$, $1.334$, $2.67$, $3.67$. Multiply by 3: $3$, $4$, $8$, $11$.
? These are the ratios between values of $h^2+k^2+l^2$. Look for the multiplier that makes them all whole.
3. The sequence $3, 4, 8, 11$ is that of fcc: $(111)$, $(200)$, $(220)$, $(311)$.
? bcc would give $1 : 2 : 3 : 4$, that is, $2, 4, 6, 8$.
4. The lattice constant comes from any peak: $a = \frac{\lambda\sqrt{3}}{2\sin 19.235°} = 4.050\ \mathrm{\AA}$.
? The tabulated value for aluminium is $4.0494\ \mathrm{\AA}$ [@nbs539v1]. Copper would have $3.615$, silver $4.086$. Silver is close, and only careful data tells the two apart.
:::

:::care What diffraction does not see on its own
The detector records $|F|^2$, not $F$. The phase is lost. So we cannot invert the Fourier transform and read the positions directly. This is the famous phase problem. In practice, one proposes a structure, calculates the pattern and adjusts until it matches, which works very well but needs a good starting point.
:::

## Three probes

- **X-rays** see electrons. They are cheap and precise, but a hydrogen atom, with one electron, almost vanishes next to gold.
- **Neutrons** see nuclei. The strength does not grow with atomic number, and hydrogen shows up well. Since the neutron is a tiny magnet, it also reveals magnetic order. A 25 meV neutron has $\lambda = 1.81\ \mathrm{\AA}$. Clifford Shull and Bertram Brockhouse shared the 1994 Nobel Prize for these techniques [@nobel1994].
- **Electrons** interact strongly. Thin layers and tiny beams are enough, and so they suit a single grain or a surface. At 200 kV, $\lambda = 0.025\ \mathrm{\AA}$.

## Test what stayed

:::quiz
? Why is there no (100) peak in the pattern of iron, which is bcc?
- Because the angle is too large | The angle is small and would be on the graph.
+ Because the atom at the centre of the cell scatters in opposition to those at the corners | Right. With h + k + l odd, the structure factor is zero.
- Because iron is magnetic | Magnetism hardly affects X-rays.
? A sample is heated and all the peaks move to smaller angles. What happened?
+ The lattice expanded | Yes. A larger d asks for a smaller θ in Bragg's law.
- The lattice shrank | It would be the opposite.
- The atoms vibrate more | Vibration weakens the peaks, but does not move them.
? You need to locate the hydrogen atoms in a crystal with heavy metals. Which probe do you choose?
- X-rays | They see electrons, and hydrogen has only one.
+ Neutrons | Yes. The strength of nuclear scattering does not grow with the number of electrons.
- Visible light | The wavelength is thousands of times larger than the distance between atoms.
:::
