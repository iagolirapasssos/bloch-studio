---
lead: A chain with one atom per cell and one electron per atom should be a metal. Alternate the bonds, short, long, short, long, and a gap opens. Nothing new so far. The surprise is at the ends, and it only shows if you count carefully how many turns an arrow makes.
- build the matrix of a cell with two atoms
- calculate the gap of the SSH model
- recognize an end state and its reach
- explain why the winding number only changes if the gap closes
---
## Two atoms per cell

Polyacetylene is a row of carbons with one $\pi$ electron per atom. With equal bonds it would be the chain of the previous chapter, with its band half full. In 1979, Su, Schrieffer and Heeger proposed the model in which the bonds alternate [@ssh1979]. It became known by the initials, SSH.

Now the cell has two atoms, A and B. The hopping inside the cell is $v$, and the hopping to the neighbouring cell, $w$. Bloch’s theorem turns the infinite chain into a $2\times2$ matrix for each $k$:

:::eq ssh

:::steps Building the matrix without memorizing
1. A is linked to the B of the same cell, with $v$. This term has no phase.
? The phase counts how many cells the hop crosses. Here, none.
2. A is also linked to the B of the cell on the **left**, with $w$. The phase is $e^{-ika}$.
? In the previous cell the wave lags by $ka$.
3. The element from A to B is the sum, $v + we^{-ika}$. The one from B to A is its conjugate.
? The Hamiltonian is always [[hermitian]]. If your matrix is not, there is a mistake in the list of neighbours.
4. With zeros on the diagonal, $E = \pm|v + we^{ika}|$.
? The eigenvalues of such a matrix are plus and minus the size of the off-diagonal element.
:::

The smallest value of $|v + we^{ika}|$ is $|v - w|$, at $k = \pi/a$. That gives the gap, and the other formula that we will use below:

:::eq ssh-gap

## Why the chain deforms

Alternating the bonds costs elastic energy, because the atoms have to be pushed. In exchange, it opens a gap exactly at the Fermi level, and all the electrons close to it go down. In one dimension the gain always wins for small deformations. This is the Peierls instability: a metallic chain with one electron per atom prefers to form pairs. Its name is [[dimerization]].

## The ends

Cut the chain somewhere. There are two possibilities, and the gap is the same in both.

:::sim ssh

With $v = 1{,}0$ and $w = 0{,}6$, the atoms form pairs inside the cells and nobody is left over. The levels stay out of the gap. Swap them: $v = 0{,}6$, $w = 1{,}0$. Now the pairs are **between** cells, and an unpaired atom is left at each end. Two levels appear in the middle of the gap, with almost zero energy. It is an [[edge-state]].

Look at the drawing below. The amplitude lives on a single [[sublattice]] at each end, and falls by a factor $v/w$ at each cell. With 0.6, the reach is two cells. The two ends hardly see each other, and the energy is not exactly zero because of that “hardly”: 0.00018 with 16 cells, 0.011 with 8 and 0.086 with 4.

## Counting turns

The two infinite chains have the same energies. What tells them apart? The function $h(k) = v + we^{ika}$ is an arrow in the plane. As $k$ crosses the zone, its tip draws a circle of radius $w$ centred on $v$. If $w > v$, the circle encloses the origin. If not, it passes beside it.

The number of turns around the origin is the [[winding-number]]: 1 or 0. It is a whole number, and a whole number does not change little by little. To go from one case to the other, the circle has to pass **over** the origin, where $h = 0$ and the gap closes.

:::idea The first topological phase
A whole number calculated in the **interior** of the crystal, from the bands, predicts how many states there are at the **end**. This is the correspondence between bulk and boundary. You may disorder the hoppings at will: as long as the gap does not close and the symmetry between A and B holds, the states remain. A course that starts from this example is [@asboth].
:::

:::care What protects, and what does not
The protection requires that hoppings link only A to B. Add a hopping between atoms of the same sublattice, or a different energy at the end, and the state leaves zero. “Topological” states always have a condition in small print. Ask what it is.
:::

## In the laboratory

The SSH chain is no longer only a model. In 2018, two groups assembled, from molecules, graphene ribbons with atomic precision, with stretches of different widths. Each junction holds a state, and neighbouring states couple through alternating hoppings. It is an SSH built on purpose [@rizzo2018; @groning2018]. Polyacetylene, for its part, opened the field of conducting polymers, reviewed by the authors themselves in [@heeger1988].

:::vello Redo the calculation in the IDE
In VelloTB, under **Structure**, choose the lattice **Chain with two bonds (SSH)**. Under **Model**, use one orbital per atom and the **Exponential** law, so that the short bond has a larger hopping than the long one. Turn on **Bands** and **States on the atoms**, and compare the gap with $2|v-w|$. Then sweep the distance between the two atoms with **Sweep of the gap**: it closes when the bonds become equal.
:::

## Test what stayed

:::quiz
? A chain has $v = 0{,}5$ and $w = 1{,}2$ eV. What is the gap of the infinite crystal?
- 0.7 eV | The factor 2 is missing: there is a band above and another below zero.
+ 1.4 eV | Right. $2|v - w|$.
- 3.4 eV | That is the distance between the extremes, $2(v + w)$.
? You want to take a chain with end states to one without them, changing the hoppings little by little. What happens on the way?
+ The gap closes at some point | Yes. It is the only way for the whole number to change.
- The states fade slowly, with the gap open | The winding number is a whole number: it does not fade slowly.
- Nothing special | The circle has to cross the origin.
? Why do the two end states of a short chain not have zero energy?
- Because the short chain has no gap | The gap is still there.
- Because of numerical error | The effect is real and has a formula.
+ Because the amplitudes of the two ends touch in the middle | Yes. It is the splitting of two coupled levels.
:::
