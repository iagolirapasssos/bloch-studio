---
lead: Now by the other road. Start with separate atoms, each with its levels, and bring them together. Two atoms give two levels, ten give ten, and a crystal gives a band. The whole calculation fits in a small matrix, and you already know how to solve it.
- build the matrix of a molecule with one orbital per atom
- explain bonding and antibonding
- see a band appear as the row grows
- calculate the energy gained when the electrons spread out
---
## Two atoms

Two equal atoms, each with one orbital of energy $\varepsilon$. Far apart, there are two states with the same energy. As they come together, an electron becomes able to hop, and the coupling $t$ enters off the diagonal of the matrix. The chapter {ch:spectral} already solved this case: the energies become $\varepsilon - |t|$ and $\varepsilon + |t|$.

In the lower state the two waves add up between the nuclei. It is the [[bonding-state]]: the electron sits where both attract it. In the upper one they cancel in the middle, the [[antibonding-state]]. With two electrons, both go to the lower one, and the molecule gains $2|t|$. With four, the two levels fill up, and the gain is zero. It is a version of the reason why hydrogen forms molecules and helium does not.

:::idea What the approximation is
We write the state of the molecule as a sum of atomic orbitals, with weights to be found. Chemists call this LCAO, linear combination of atomic orbitals. Physicists, when they replace the integrals with a few numbers, call it [[tight-binding]]. **The idea is the same: the unknowns are the weights, and the equation is a matrix.**
:::

## A row

With $N$ atoms in a row and hopping only between neighbours, the matrix has $\varepsilon$ on the diagonal, $t$ next to it and zero elsewhere. The eigenvectors are standing waves, like those of a string held at both ends:

:::eq row-levels

:::sim molband

Go from 1 to 60 atoms and watch three things. The levels multiply. Their range does **not** grow without end: it approaches $4|t|$ and stays there. And they crowd at the edges, where the band is flat. In the limit, the levels form a [[band]], and the histogram becomes the [[density-of-states]].

Why is the limit $4|t|$? Each atom has two neighbours, and each can lower or raise the energy by at most $|t|$. On a square lattice, with four neighbours, the width would be $8|t|$. **In these lattices, the width of the band is the number of neighbours times twice the hopping.** In lattices with triangles of neighbours, it is smaller.

:::steps Spreading electrons pays off
1. Butadiene has four carbons in a row, with one $\pi$ electron each. The levels are $\pm1{,}618|t|$ and $\pm0{,}618|t|$.
? It is the formula with $N = 4$: $2\cos36° = 1{,}618$ and $2\cos72° = 0{,}618$.
2. Four electrons fill the two lower ones: a gain of $2(1{,}618 + 0{,}618) = 4{,}472|t|$.
? Two per level, because of spin.
3. If the electrons stayed locked in two isolated pairs, the gain would be $4|t|$.
? Two electrons in each bond, with $|t|$ each.
4. In benzene, six carbons in a ring, the levels are $-2, -1, -1, 1, 1, 2$ in units of $|t|$, and the gain is $8|t|$ against $6|t|$ for three pairs.
? That is $2|t|$ more. It is the special stability of aromatic rings. Switch the simulation to “Ring” with 6 atoms and check.
:::

This model with a single orbital per atom and a single number is the [[huckel]]. It was made for the flat molecules of carbon, and is the same one we will use for graphene. In 1963, Roald Hoffmann extended it to all the valence orbitals, calculating the couplings from the overlap [@hoffmann1963]. The chapter {ch:wannier} returns to this.

## From the row to the crystal

Close the row into a ring, and Bloch’s theorem solves everything at once: the states are waves $e^{ikna}$, and the energy is the one you already know.

:::eq ring

Compare with the road of the chapter {ch:nearly-free}. There the band was born wide, and the potential opened gaps. Here it is born from a point, the atomic level, and the hopping widens it. Both describe the same crystal. You choose the more convenient: plane waves for sodium, orbitals for diamond and for the $d$ electrons of iron.

The general recipe for any crystal was organized by Slater and Koster in 1954 [@slater1954] and became a family of methods, reviewed in [@goringe1997]:

1. Choose the orbitals of each atom of the cell.
2. List the neighbours and give a number to each coupling.
3. For each $\mathbf{k}$, add the neighbours with their phases.
4. Find the eigenvalues.

:::care What was neglected
The model of this page assumes orthogonal orbitals, although neighbours overlap a little. It ignores hopping to second neighbours. And it treats each electron alone, with the others hidden inside the parameters. Each assumption can be dropped, at the price of more numbers. The chapter {ch:tb-beyond} says when it is worth it.
:::

:::check
A polymer has 20 atoms in a row, with $|t| = 2{,}5\ \mathrm{eV}$ and one electron per atom. The gap is $0{,}299\,|t| = 0{,}75\ \mathrm{eV}$, and with 60 atoms it falls to 0.26 eV. Longer molecules absorb light of lower energy. That is why organic dyes change colour with the length of the chain.
:::

## Test what stayed

:::quiz
? A molecule has 8 equal orbitals, one per atom. How many levels does it have?
+ 8, counting the repeated ones | Yes. The number of states is conserved.
- 2 | There are two only with two atoms.
- Infinitely many | That would be an infinite crystal.
? A row of a thousand atoms has $|t| = 1\ \mathrm{eV}$. What is the width of the band?
- A thousand electronvolts | The width does not grow with the number of atoms.
- 2 eV | That is the case of two atoms.
+ Almost 4 eV | Right. Two neighbours, each with $|t|$ up or down.
? Why do four electrons on two atoms not bind the molecule, in this model?
- Because the repulsion is too large | The model has no repulsion at all.
+ Because what is gained in the lower level is lost in the upper one | Yes. The two energies cancel.
- Because only two electrons fit | Four fit, two in each level.
:::
