---
lead: Tungsten only melts above 3000 degrees. Solid neon is gone 25 degrees above absolute zero. The force behind both is the same, the electric one. This chapter shows in how many ways it manages to hold atoms together.
- define cohesive energy and compare materials with it
- recognise the five types of bond and what each does to the solid
- add up the electric energy of an ionic crystal
- explain why an equilibrium distance exists
---
## What it costs to take a solid apart

The [[cohesive-energy]] is the energy needed to separate a solid into neutral atoms, at rest and far apart, divided by the number of atoms. It is the most direct measure of "how bound" the material is.

| Solid | Energy per atom (eV) | What holds it |
|---|---|---|
| Neon | 0.020 | van der Waals |
| Argon | 0.080 | van der Waals |
| Sodium | 1.11 | metallic |
| Aluminium | 3.39 | metallic |
| Copper | 3.49 | metallic |
| Silicon | 4.63 | covalent |
| Carbon (graphite) | 7.37 | covalent |
| Tungsten | 8.90 | metallic, with a d shell |

The values are measured, extrapolated to zero temperature [@brewer1977]. They go from 0.02 to almost 9 eV, a factor of 400. Remember the ruler of the previous chapter: at room temperature, $k_BT = 0.026\ \mathrm{eV}$. Neon does not stand a chance. Tungsten does not even notice.

A second number helps: the [[energy-ev|energy per atom in electron-volts]] times 96.5 gives kilojoules per mole, the unit of chemists. Copper has $3.49\times96.5 = 337\ \mathrm{kJ/mol}$.

## Attraction and repulsion

Every solid is a deal between two forces. Something attracts the atoms, and something stops them from crushing each other. The repulsion is almost always the same: when the electron clouds start to overlap, the [[pauli-principle]] forces some of the electrons up in energy. It grows very fast as the atoms approach.

The simplest case is that of the noble gases. Their atoms have full shells and want no bond at all. Even so, they attract each other a little. The fluctuations of one atom's cloud create a dipole for an instant, which induces another in the neighbour, and the two pull on each other. This is the [[van-der-waals]] force, which falls as the sixth power of the distance. The classic model for a pair joins the two parts:

:::eq lennard-jones

For a crystal, add over all the neighbours. In the face-centred cubic structure, the sums are $L_{12} = 12.132$ and $L_6 = 14.454$ [@schwerdt2020]:

:::eq lj-crystal

:::sim pair

Change the distance and find the bottom. For argon, with the parameters of Bernardes [@bernardes1958], it lies at $3.71\ \mathrm{\AA}$, with an energy of $-89.5\ \mathrm{meV}$ per atom. The measured value for pulling out an atom is 80 meV [@brewer1977]. The model is off by 12%, and always on the same side.

:::idea What the model is missing
The atoms in the calculation are at rest at the bottom of the well. According to quantum mechanics, a confined particle is never at rest: it has a minimum energy of vibration, which is taken off the bond. For neon, which is lighter, the discount weighs more in proportion: the model predicts 27 meV against 20 measured, a quarter less. The difference between model and measurement, here, is the zero-point energy of the crystal.
:::

## Ionic: give and take

Sodium loses an electron easily. Chlorine takes it gladly. The result is two opposite charges, $\mathrm{Na}^+$ and $\mathrm{Cl}^-$, which arrange themselves so that each is surrounded by those of the other sign. The electric energy of one pair is that of two charges at a distance $R$, multiplied by a number that sums up all the rest of the crystal:

:::eq madelung

That number is the [[madelung-constant]]. For table salt it is $1.7476$ [@galbally2021]. Finding it is not trivial, because the sum has positive and negative terms that almost cancel.

:::sim madelung

Add over larger and larger spheres, and the result never stops jumping. Add over cubes with the borders counted in fractions, and it settles in a few steps. The two sums have the same terms. What changes is the order, and a sum of this kind depends on the order. It is a useful warning for life: in simulations with charges, the way you add is part of the physics.

:::steps Table salt
1. The cell of salt has an edge of $5.640\ \mathrm{\AA}$ [@halite], and neighbouring sodium and chlorine are half of that apart: $R = 2.820\ \mathrm{\AA}$.
? In the NaCl structure, the two types of ion alternate along the edge.
2. The useful number is $e^2/4\pi\varepsilon_0 = 14.40\ \mathrm{eV\,\AA}$. The electric energy is $1.7476\times14.40/2.820 = 8.92\ \mathrm{eV}$ per pair.
? With it, electric energies between ions come out directly in electron-volts, with distances in angstroms.
3. The repulsion takes off a fraction $1/n$, with $n \approx 8$: what is left is $8.92\times\frac78 = 7.81\ \mathrm{eV}$.
? This is the formula of Born and Landé. The exponent $n$ measures how abrupt the repulsion is. We use the average of 7 (an ion with the neon shell) and 9 (argon shell).
4. The laboratory value is $787\ \mathrm{kJ/mol} = 8.16\ \mathrm{eV}$ [@weuler].
? The difference is 4%. A model of point charges and a simple repulsion already explains almost everything.
:::

Ionic crystals are hard but brittle. Push one plane of atoms a step to the side and equal charges face each other: the crystal splits. They are also insulators, because each electron is well bound to its ion.

## Covalent: share

Carbon and silicon have nobody to give electrons to. They share. Two neighbouring atoms each put one electron into a common orbital, which has more density between the two. It is the lower state of the two wells in the chapter {ch:quantum}. Each [[covalent-bond|covalent]] bond takes two electrons and points in one direction.

The direction is what is new. Carbon with four sp³ hybrids makes four bonds at 109.5°, and the crystal that results is diamond: full of empty space, because the bonds matter more than the packing, and extremely hard, because bending a bond is expensive.

Between ionic and covalent there is no border, there is a scale. Linus Pauling measured it with [[electronegativity]], built from bond energies [@pauling1932]. The larger the difference between the two atoms, the more the pair of electrons lives on one side only. Silicon is purely covalent. Gallium arsenide is slightly ionic. Salt is almost entirely ionic.

## Metallic: let go

In a metal, the valence electrons belong to nobody. They spread over the whole crystal, and spreading a wave reduces its bending and its kinetic energy. It is the lesson of the wide well. The positive ions are immersed in a cloud that glues them.

Since the glue has no direction, the atoms can pack like oranges on a market stall, and the planes can slide without anything breaking. That is why metals bend instead of snapping. In the metals in the middle of the table, such as tungsten, the d electrons add a covalent character, and the cohesion shoots up.

## Hydrogen, and everything mixed

When a hydrogen atom is bonded to a very electronegative atom, such as oxygen, it is left almost bare, with a positive charge, and it attracts the oxygen of the molecule next door. This is the [[hydrogen-bond]], defined today by IUPAC as an attractive interaction with evidence of bond formation [@iupachb]. In liquid water it costs about $23\ \mathrm{kJ/mol}$ ($0.24\ \mathrm{eV}$), a twentieth of the O–H bond inside the molecule [@lsbu]. It is little, but enough for ice to have its hexagons and for the strands of DNA to stay together.

Most materials mix types. Graphite is the best example. Within each sheet, the bonds are covalent, with several electron-volts per atom. Between one sheet and the next there is only van der Waals: the measured energy to separate them is $0.19\ \mathrm{J/m^2}$, about 31 meV per atom [@liu2012]. That difference is why a pencil writes, and it is what made it possible to isolate a single sheet, graphene.

:::vello Which bond the model sees
Tight binding describes well the bonds in which electrons are shared: covalent and metallic. On its own it knows nothing about van der Waals. If you build two sheets of graphene in VelloTB, the program calculates the bands for the distance you give, but it does not choose that distance. It has to come from measurement or from a DFT calculation with a dispersion correction, the subject of the chapter on functionals.
:::

:::check
An infinite row of alternating charges, $+-+-$, has the Madelung constant $2\left(1 - \frac12 + \frac13 - \frac14 + \dots\right) = 2\ln2 = 1.386$. Compare with $1.748$ for salt in three dimensions: more neighbours of the right sign, more bonding.
:::

## Test what stayed

:::quiz
? Why is diamond full of empty space, while copper is compact?
- Because the carbon atom is small | Size does not decide how atoms arrange themselves.
+ Because the covalent bond has a direction and the metallic one does not | Right. Carbon only accepts four neighbours, at the corners of the tetrahedron.
- Because copper is heavier | The mass of the atom plays no part in the choice of structure.
? In the Lennard-Jones model, the energy calculated for neon is larger than the measured one. What is the main reason?
- The parameters were measured with a large error | Errors in the parameters do not explain a deviation that is always on the same side.
+ The calculation ignores the quantum vibration of the atoms | Yes. The light atom vibrates a lot, even at absolute zero.
- Neon forms covalent bonds | The full shell prevents that.
? Adding the energy of NaCl over spheres gives a result that never settles. Why?
+ Because each sphere has a total charge different from zero, and that charge jumps from one sphere to the next | Yes. Cubes with fractional borders are always neutral.
- Because the electric force is infinite | Every term is finite. The problem is the order of the sum.
- Because the computer's calculation is rounded | The rounding is much smaller than the jumps.
:::
