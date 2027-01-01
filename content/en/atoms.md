---
lead: A solid is made of atoms, and almost everything it does is decided by the few outer electrons of each one. This chapter shows where those electrons are, why the periodic table has the shape it has, and which pieces we will use to build bands.
- use the quantum numbers to name an orbital and count its nodes
- calculate energies of hydrogen and of one-electron ions
- write the electron configuration of an atom and find its valence
- build an sp³ hybrid and say where it points
---
## One proton and one electron

Hydrogen is the only neutral atom that can be solved on paper. The electron feels the pull of the nucleus, which falls as $1/r$, and the Schrödinger equation gives back energies in steps:

:::eq hydrogen-levels

The negative sign means "bound": you must pay this energy to take the electron far away. With $Z = 1$ and $n = 1$, it is $13.6\ \mathrm{eV}$ [@zwiebachh]. The measured value for pulling the electron out of hydrogen is $13.5984\ \mathrm{eV}$ [@nisth].

:::steps Where the difference between 13.6057 and 13.5984 comes from
1. The formula with the nucleus at rest gives $13.6057\ \mathrm{eV}$, the Rydberg energy.
? It assumes an infinitely heavy proton. But the proton also moves a little, pulled by the electron.
2. The correction replaces the electron mass with $m/(1 + m/m_p)$, where $m/m_p = 1/1836$.
? This is the reduced mass, the same idea used for the Earth and the Moon turning about their common centre.
3. The result is $13.6057/(1 + 1/1836) = 13.5983\ \mathrm{eV}$, within a ten-thousandth of an eV of the measured value.
? What is left comes from relativity and finer effects. A one-line theory gets five digits right.
:::

The length scale also comes out of the calculation. It is the [[bohr-radius]], $a_0 = 0.529\ \mathrm{\AA}$. The wave of the lowest state is

:::eq hydrogen-1s

## Three numbers for each wave

Each solution has a name made of three numbers:

- **$n$, the principal number** ($1, 2, 3, \dots$): it fixes the energy in hydrogen and the approximate size.
- **$\ell$, the angular momentum** ($0$ to $n - 1$): it fixes the shape. The letters s, p, d, f mean $\ell = 0, 1, 2, 3$.
- **$m$, the orientation** ($-\ell$ to $\ell$): it fixes the direction. There are $2\ell + 1$ options.

Together they define an [[orbital]]. The electron also has [[spin]], with two values. For a given $n$ there are $n^2$ orbitals, and so room for $2n^2$ electrons: 2, 8, 18.

:::sim orbital

Use the simulation to check the rule of nodes. The orbital with number $n$ and momentum $\ell$ has $n - \ell - 1$ spheres where the wave vanishes, and $\ell$ planes or cones [@zwiebachh]. The 2s has one sphere, the 2p has one plane, the 3d xz has two planes, and the 3d z², two cones. The total is always $n - 1$, as in the well of {ch:quantum}.

Look at the graph on the right as well. In the 1s of hydrogen, the most likely distance is $53\ \mathrm{pm}$, exactly $a_0$. Raise the charge to $Z = 6$: the orbital shrinks six times. That is what happens to the inner electrons of a carbon atom, which stay glued to the nucleus and take part in nothing.

## Many electrons: the periodic table

With two electrons or more, the repulsion between them prevents an exact solution. The picture of orbitals survives as a good approximation, with two new features.

The first is [[screening]]. An outer electron does not see the full charge of the nucleus, because the inner ones hide part of it. An s electron spends more time near the nucleus than a p electron, sees more charge, and is more tightly bound. That is why, for the same $n$, the order of energy is s, p, d.

The second is the [[pauli-principle]]: each orbital takes at most two electrons, with opposite spins. Without this rule, all electrons would fall into the 1s and all of chemistry would vanish. With it, the floors fill up.

| Atom | Outer configuration | Valence electrons |
|---|---|---|
| C ($Z = 6$) | 2s² 2p² | 4 |
| Na ($Z = 11$) | 3s¹ | 1 |
| Al ($Z = 13$) | 3s² 3p¹ | 3 |
| Si ($Z = 14$) | 3s² 3p² | 4 |
| Cr ($Z = 24$) | 3d⁵ 4s¹ | 6 |
| Fe ($Z = 26$) | 3d⁶ 4s² | 8 |
| Cu ($Z = 29$) | 3d¹⁰ 4s¹ | 11, with 1 outside the full d shell |

The configurations come from the NIST database [@nistconf]. Compare carbon and silicon: same outer shell, same crystal structure. The periodic table groups in columns the atoms with the same [[valence]], and that is why the solids of one column resemble each other.

:::care Careful with the filling rule
The school rule "fill 4s before 3d" fails for chromium and copper. The energies of 3d and 4s are so close that details of the repulsion between electrons decide. When the configuration matters, look it up in a measured table instead of trusting the rule.
:::

## Orbitals as building pieces

In a solid, the inner electrons stay bound to their atoms. Only the valence ones mix with the neighbours. Two things decide by how much:

- **The reach.** A 4s orbital extends well beyond the atom and overlaps strongly with the neighbours. A 3d one is withdrawn, overlaps little and keeps much of its atomic character. That difference is what makes iron a magnet.
- **The direction.** s orbitals are round. p orbitals point along an axis. This forces certain crystals to have bonds at definite angles.

In silicon, the bonds point to the corners of a tetrahedron. No s or p orbital does that alone, but a combination does. It is the sp³ [[hybrid]]:

:::eq sp3

:::deep Derivation: where the hybrid points
In each direction, a $p_x$ orbital has a value proportional to the cosine of the angle with the x axis. So the sum $p_x + p_y + p_z$ is proportional to the cosine of the angle with the direction $(1, 1, 1)$: it is a tilted p orbital. Adding the s makes the positive lobe larger and the negative one smaller, and the result points to one side only.

The other three hybrids flip two signs: $(1, -1, -1)$, $(-1, 1, -1)$, $(-1, -1, 1)$. The angle between two of them comes from the dot product: $\cos\theta = (1 - 1 - 1)/3 = -1/3$, that is, $\theta = 109.5°$. This is the angle of the tetrahedron, and it is the angle measured in diamond.

Check as well that they are perpendicular as states: the product of the first with the second is $\frac14(1 + 1 - 1 - 1) = 0$.
:::

:::vello This is already tight binding
When you choose "s and p orbitals" in a tight-binding project, you will be choosing these pieces. Each silicon atom comes in with four orbitals, 3s, 3p$_x$, 3p$_y$ and 3p$_z$, and the inner electrons are hidden in the parameters. VelloTB has an example that draws the resulting orbitals on each atom of a nanotube: open the project [orbitals on a nanotube](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals).
:::

:::check
What is the energy of the electron left in the $\mathrm{He}^+$ ion? It has $Z = 2$ and $n = 1$: $-13.6\times4 = -54.4\ \mathrm{eV}$. And in the $n = 2$ state of the same ion? $-54.4/4 = -13.6\ \mathrm{eV}$, equal to the ground state of hydrogen. Check it in the simulation, with $Z = 2$ and the 2s orbital.
:::

## Test what stayed

:::quiz
? How many electrons fit in the 3d subshell in total?
- 6 | That would be three orbitals, the case of the p subshell.
+ 10 | Right. With ℓ = 2 there are 2ℓ + 1 = 5 orbitals, with two electrons in each.
- 18 | That is the total for the whole n = 3 shell.
? Why do carbon and silicon form crystals with the same structure?
- Because they have the same number of electrons | Carbon has 6 and silicon has 14.
+ Because they have the same valence configuration, s²p² | Yes. The outer electrons make the bonds.
- Because they are the same size | The silicon atom is much larger.
? A 3d orbital overlaps its neighbours less than a 4s one. What does that change in the solid?
+ The 3d electron keeps more of its atomic character | Yes. d bands are narrow, and magnetism comes from them.
- The 3d electron conducts better | Less overlap makes it harder to hop from one atom to another.
- Nothing, because only the number of electrons matters | The shape and reach of the orbitals decide the coupling.
:::
