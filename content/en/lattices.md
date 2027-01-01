---
lead: Three vectors and a short list of atoms are enough to describe a whole crystal. This chapter teaches you to read and write that description, which is the first line of every electronic structure calculation.
- separate lattice and basis in any crystal
- tell a primitive cell from a conventional cell
- calculate the density of a material from its cell
- count neighbours and the fraction of space filled
---
## Lattice plus basis

Look at a wallpaper. There is a motif, a flower for example, and there is a rule that says where to repeat the flower. A crystal is the same. The rule of repetition is the [[lattice]]: an infinite set of points, all with the same surroundings. The motif is the [[basis]]: the atom or group of atoms placed at each point.

The whole lattice comes from three vectors:

:::eq lattice-vectors

The numbers $n_1, n_2, n_3$ are any whole numbers. Walk a whole step along one of the vectors and the landscape is identical.

:::care The atoms are not the lattice
In graphene, the atoms form a honeycomb. But the honeycomb is not a lattice. Stand on one atom and look at its three neighbours. Move to the atom next door and look again: the three neighbours now point the opposite way. The surroundings are different. Graphene is a triangular lattice with a basis of two atoms [@castroneto2009]. That "two" is the reason for everything special about graphene.
:::

## The cell

The box formed by the three vectors is a [[unit-cell|cell]]. Stacked, it fills space without leaving gaps. Its volume is

:::eq cell-volume

When the cell contains exactly one lattice point, it is [[primitive-cell|primitive]]: it is the smallest possible. There are many ways of choosing it, all with the same volume [@delftcryst]. One of them is special. Take a lattice point and keep all the region that is closer to it than to any other. This is the [[wigner-seitz]], which always shows the full symmetry of the lattice. In reciprocal space it will change its name to Brillouin zone.

The primitive cell is often skewed and hides the symmetry. So people also use the [[conventional-cell]], larger and more handsome. That of copper is a cube with 4 lattice points, and the primitive one has a quarter of that volume.

:::idea Which one to use in a calculation
Use the primitive one to calculate, because fewer atoms means a smaller matrix. Use the conventional one to draw, to talk about planes and to build surfaces. Confusing the two is one of the most common beginner's mistakes, and the symptom is having four times more bands than the paper.
:::

## The structures that show up all the time

:::sim lattice

- **Face-centred cubic (fcc):** copper, aluminium, silver, gold. Each atom has 12 neighbours. It is the stacking of oranges.
- **Body-centred cubic (bcc):** iron, tungsten, sodium. There are 8 neighbours, plus 6 only 15% farther away.
- **Hexagonal close-packed (hcp):** magnesium, zinc. Also 12 neighbours, if the spheres are perfect; in zinc, 6 of them are 9% farther away. The difference from fcc is the order of the layers: ABAB instead of ABCABC.
- **Diamond:** carbon, silicon, germanium. An fcc lattice with a basis of two atoms, at $(0,0,0)$ and $(\frac14,\frac14,\frac14)$. Only 4 neighbours.
- **Rock salt:** NaCl and many oxides. An fcc lattice with a basis of two ions.
- **Caesium chloride:** a *simple* cubic lattice with a basis of two ions. It looks like bcc, but it is not, because the centre and the corner are different atoms.

How many different lattices are there? In three dimensions, Auguste Bravais showed that there are only 14, grouped in 7 systems [@iucrbravais; @itahist]. Every crystal that repeats uses one of them. What varies without limit is the basis.

## How much of the space the atoms fill

Imagine equal spheres that touch. The fraction of the volume inside them is the [[packing-fraction]]. For fcc:

:::steps The packing of fcc
1. On the face of the cube, the atoms touch along the diagonal. It measures $a\sqrt2$ and contains four radii: $r = a\sqrt2/4$.
? One radius from the corner atom, two from the atom at the centre of the face, one from the other corner.
2. The cube contains 4 atoms: 8 corners that count $\frac18$ each, and 6 faces that count $\frac12$.
? A corner atom is shared among 8 cubes. One at the centre of a face, between 2.
3. The volume of the spheres is $4\times\frac43\pi r^3 = \frac{16}{3}\pi\frac{2\sqrt2a^3}{64} = \frac{\pi\sqrt2}{6}a^3$.
? The $a^3$ cancels with the volume of the cube, and that is why the result does not depend on the material.
4. The fraction is $\pi\sqrt2/6 = 0.7405$: 74% of the space.
? bcc gives 0.680, simple cubic gives 0.524, and diamond gives only 0.340.
:::

Can we do better than 74%? Johannes Kepler bet that we cannot, in 1611. The proof took almost four centuries, and was published by Thomas Hales in 2005, with the help of a computer [@hales2005]. fcc and hcp tie for the maximum.

In hcp there is a second parameter, the height $c$. Perfect spheres ask for $c/a = \sqrt{8/3} = 1.633$. Magnesium has $5.2103/3.2094 = 1.623$, almost spheres. Zinc has $4.947/2.665 = 1.856$, well stretched [@nbs539v1]. When the measurement departs from the sphere, it is a sign that the bonding has a direction.

## From the cell to the scales

With the cell in hand, the density comes from one division:

:::eq density

:::steps Silicon, from X-rays to the scales
1. The conventional cell has 8 atoms and an edge $a = 0.54311\ \mathrm{nm}$ [@srm640g].
? There are 4 points of the fcc lattice times 2 atoms of the basis.
2. The mass is $8\times28.0855\times1.6605\times10^{-27}\ \mathrm{kg} = 3.731\times10^{-25}\ \mathrm{kg}$.
? The atomic mass unit converts the periodic table into kilograms.
3. The volume is $a^3 = 1.6020\times10^{-28}\ \mathrm{m^3}$, and the density is $2329\ \mathrm{kg/m^3}$.
? An X-ray ruler predicts what a pair of scales measures. Turned around, this calculation was used to count atoms in silicon spheres and determine the Avogadro constant.
:::

## Writing a crystal in a file

Every program asks for the same thing: the three vectors, the elements and the positions. The positions are usually [[fractional-coordinates|fractional]], that is, measured in units of the cell vectors. This is the primitive cell of silicon, in angstroms, in the format that VASP calls POSCAR:

```text
Si primitive
1.0
0.00000 2.71555 2.71555
2.71555 0.00000 2.71555
2.71555 2.71555 0.00000
Si
2
Direct
0.00 0.00 0.00
0.25 0.25 0.25
```

Three lines of vectors, two atoms. Check the volume: $2\times2.71555^3 = 40.05\ \mathrm{\AA^3}$, a quarter of $5.4311^3 = 160.2\ \mathrm{\AA^3}$. It is a ten-second test that catches most typing errors.

:::vello In VelloTB
The structure panel asks for the same information: vectors, atoms and positions. The example project [graphene rolled into a tube](https://iagolirapasssos.github.io/vello-tb/#project=tube-zigzag) shows a cell with many atoms, generated from graphene's two-atom lattice.
:::

:::check
What is the distance between neighbours in copper? In fcc it is $a/\sqrt2 = 3.615/1.4142 = 2.556\ \mathrm{\AA}$. And in silicon? It is a quarter of the diagonal of the cube: $a\sqrt3/4 = 2.352\ \mathrm{\AA}$. Check the fractions in the simulation.
:::

## Test what stayed

:::quiz
? Caesium chloride has one atom at the corner of the cube and another, different one, at the centre. What is its lattice?
- Body-centred cubic | It would be, if the two atoms were equal.
+ Simple cubic, with a basis of two atoms | Right. Only equivalent points count for the lattice.
- Face-centred cubic | There are no atoms on the faces.
? How many atoms are there in the primitive cell of diamond?
- 8 | That is the number for the conventional cell.
+ 2 | Yes: one point of the fcc lattice, with a basis of two atoms.
- 4 | Four is the number of lattice points in the conventional cell.
? Someone calculated the bands of aluminium and found four times more bands than the paper. What probably happened?
+ They used the conventional cell instead of the primitive one | Yes. Four times more atoms gives four times more bands, folded into a smaller zone.
- They used the wrong lattice constant | That changes the energies, not the number of bands.
- They counted too many electrons | The number of electrons changes the Fermi level, not how many bands there are.
:::
