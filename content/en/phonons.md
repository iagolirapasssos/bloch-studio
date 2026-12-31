---
lead: In three dimensions each atom can go three ways, and the curves multiply. This chapter teaches you to read them in silicon and shows how neutrons measure them, one point at a time.
- count the acoustic and optical branches of any crystal
- read a phonon dispersion diagram
- use energy and crystal momentum in a scattering
- get speeds of sound from the elastic constants
---
## Counting the branches

A cell with $p$ atoms has $3p$ coordinates. For each $\mathbf k$, the [[dynamical-matrix]] is $3p\times3p$ and has $3p$ frequencies:

:::eq dyn-matrix

- **3 are acoustic.** Moving the whole crystal costs nothing, and there are three directions to move it.
- **The other $3p-3$ are optical.** In them, the atoms of the cell move against each other.

Copper, with one atom, has 3 branches. Silicon, with two, has 6. A mineral with 30 atoms in the cell has 90.

Each branch also has a **polarization**. If the atoms move along the wave, it is longitudinal (L), like sound in air. If sideways, transverse (T), as on a string. Hence the labels LA, TA, LO and TO.

## Silicon in full

:::sim siphonon

We calculated these curves with DFT, measuring the response of the density to each displacement wave [@baroni2001]. The dots are measured frequencies, from the database of the Ioffe Institute [@ioffesim]. G. Nilsson and G. Nelin measured the whole of silicon with neutrons in 1972 and compared it with germanium [@nilsson1972].

:::steps What to read in the figure
1. Near $\Gamma$, three straight lines that leave zero.
? The slope is the speed of sound. The longitudinal one is the steepest: compressing costs more than shearing.
2. The three optical ones meet at $\Gamma$, at 15.3 THz.
? The two atoms are equal and have no charge. In an ionic crystal the LO would sit above the TO, because of the electric field it creates.
3. The TA ones flatten early, at 4 THz.
? They are modes in which the bonds almost only turn. The diamond lattice is open and resists that little. They return in the chapter {ch:thermal}, with a surprise.
4. Squeeze the lattice by 1%. The optical ones rise by 3%; the TA at X falls by 8%.
? The reversed sign is rare, and has a consequence that can be measured with a ruler.
:::

:::check The calculation against elasticity
Along [100], $v_L = \sqrt{C_{11}/\rho}$ and $v_T = \sqrt{C_{44}/\rho}$. With the measured values, 166 and 79.6 GPa and $\rho = 2329\ \mathrm{kg/m^3}$, this gives 8.44 and 5.85 km/s. The slopes of our curves give 8.5 and 5.1. The longitudinal one matches; the transverse one comes out 14% low. These soft modes are demanding, and ask for denser grids than ours.
:::

## The quantum of vibration

Each mode is an independent oscillator, and quantum mechanics allows it only energies in steps of $\hbar\omega$. One step is a [[phonon]]. The chapter {ch:oscillator} did this calculation. Phonons are [[boson|bosons]], have no fixed number, and the average amount in each mode is Planck's:

:::eq planck-n

The optical phonon of silicon has 64 meV. At room temperature $k_BT$ is 26 meV, and there are only 0.09 of them per mode, on average. The TA ones, of 18 meV, are present at about 1 per mode.

:::idea Momentum that is not quite momentum
A phonon carries $\hbar\mathbf k$ in collision calculations, but the crystal gains no motion from it. It is **crystal momentum**: it is conserved up to a vector $\hbar\mathbf G$, which the whole lattice absorbs.
:::

## Measuring with neutrons

To see a phonon one needs a probe with a **wavelength** of the order of the distance between atoms and an **energy** of the order of that of the phonon. Only then is the change noticeable.

:::steps Why neutrons, and not ordinary X-rays
1. A neutron with $\lambda = 1.5\ \mathrm{\AA}$ has $E = h^2/2m\lambda^2 = 36$ meV.
? Creating an 18 meV phonon takes half of its energy. That is easy to measure.
2. An X-ray with the same $\lambda$ has 8.3 keV.
? The change is two parts in a million. It is done today, at large synchrotrons, with great effort.
3. Measure the energy and the direction before and after.
? The two differences give $\hbar\omega$ and $\mathbf k$: one point of the curve.
:::

:::eq neutron-laws

Bertram Brockhouse and Alec Stewart did this for the first time in 1955, in an aluminium crystal [@brockhouse1955]. For it Brockhouse built the triple-axis spectrometer: one crystal chooses the energy that goes in, the sample scatters, and another crystal measures the one that comes out [@brockhousenobel]. The work earned him half of the 1994 Nobel Prize; the other half went to Clifford Shull, who used the same neutrons to see where the atoms are [@nobel1994].

There is a cheaper way for the modes at $\Gamma$: light. In **Raman scattering**, a visible laser loses the energy of one optical phonon. It is fast, fits on a table and even serves to count the layers of a graphene flake.

## The shopping list of a crystal

Often it is enough to know **how many** modes there are at each frequency: the [[phonon-dos]], $g(\omega)$. Near zero it grows as $\omega^2$, because the number of waves inside a sphere of radius $k$ grows as $k^3$. It is all that the next chapter needs.

:::vello Vibrations in VelloTB
In **Study**, the **Phonons** part moves the atoms one by one, measures the forces and builds the dynamical matrix [@vellotb]. In graphene, with the sp³ total-energy model that the program chooses by itself, the highest frequency comes out at 51 THz, or 1701 cm⁻¹. Replace carbon with boron and nitrogen and see which branches separate.
:::

## Exercises

1. How many acoustic and optical branches do graphene, NaCl and an ABO₃ perovskite have?
2. A 36 meV neutron leaves the crystal with 18 meV. What did it create, and at what frequency?
3. At what temperature is there, on average, one optical phonon per mode in silicon?

:::deep Answers
1. Graphene and NaCl have 2 atoms in the primitive cell: 3 acoustic and 3 optical. The perovskite has 5: 3 and 12.
2. One 18 meV phonon, or $18/4.136 = 4.4$ THz.
3. $e^{\hbar\omega/k_BT} = 2$, so $T = 64\ \mathrm{meV}/(k_B\ln 2) \approx 1070$ K.
:::

## Test what stayed

:::quiz
? A phonon calculation gave acoustic branches that do not reach zero at $\Gamma$. What happened?
+ A numerical error: moving the whole crystal cannot cost energy | Right. Programs have a correction for this, the acoustic sum rule.
- The crystal is unstable | Instability would give imaginary frequencies, not this shift.
- It is a material without sound | Every crystal has sound.
? Why do LO and TO separate at $\Gamma$ in GaAs and not in silicon?
- Because GaAs is heavier | The mass changes them all together.
- Because GaAs has more atoms per cell | Both have 2.
+ Because the atoms of GaAs have different charges, and the LO creates an electric field | Exactly. In silicon both are equal.
? What do neutrons measure in a collision with a phonon?
- The position of the atom hit | The phonon belongs to the whole crystal.
+ Its energy and wavevector, from the difference between before and after | Yes. Each collision gives one point of the curve.
- Only the temperature of the crystal | That comes from the intensity, with more work.
:::
