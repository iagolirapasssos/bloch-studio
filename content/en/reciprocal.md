---
lead: Every band diagram has mysterious letters on its horizontal axis, Γ, X, L, K. They are addresses on a map that is not the one of ordinary space. This chapter builds that map and teaches you to walk on it.
- build the reciprocal lattice vectors of any lattice
- draw the first Brillouin zone
- read the points and paths of a band diagram
- count how many states fit in a band
---
## The waves that match the lattice

In the chapter {ch:waves}, a function that repeats every $a$ only accepted waves with $k = 2\pi n/a$. In three dimensions the question is the same. Which plane waves $e^{i\mathbf{G}\cdot\mathbf{r}}$ have the same value at all the lattice points? Those that obey

:::eq bragg-g

The vectors $\mathbf{G}$ that satisfy this form a lattice themselves: the [[reciprocal-lattice]]. Its basic vectors come from a simple rule, "my product with my partner is $2\pi$, and with the others it is zero":

:::eq reciprocal

The first formula is the definition, and the second is the recipe [@tongssp]. Josiah Willard Gibbs was already using this construction in 1881, to calculate with vectors, and it was Paul Ewald, in 1913, who put it to work in crystallography [@iucrrec].

:::idea How to picture it
In real space, a vector says *where*. In reciprocal space, a vector says *with what rhythm*. Close to the origin are the slow, long-range variations. Far from the origin are the fast ones, the fine details. It is like the score of a piece of music: another drawing of the same thing, in which what repeats in time becomes a dot on paper.
:::

:::sim brillouin

Increase the length $a_1$, which stretches the whole lattice, and watch the two reciprocal vectors shrink. Change only the ratio of the lengths, and only $\mathbf{b}_2$ changes size. Compare the areas: the product is always $(2\pi)^2$. In three dimensions, the volume of the zone is $(2\pi)^3$ divided by the volume of the cell. Large cell, small zone.

## Each G is a family of planes

The vector $\mathbf{G} = h\mathbf{b}_1 + k\mathbf{b}_2 + l\mathbf{b}_3$ is perpendicular to the planes $(hkl)$, and its size gives the distance between them:

:::eq g-spacing

The Miller indices, which looked like an arbitrary recipe, are the coordinates of a point in the reciprocal lattice [@iucrrec; @authier]. Now it is clear why we invert: this is the space of inverses.

:::steps The reciprocal of fcc is bcc
1. The primitive vectors of fcc are $\mathbf{a}_1 = \frac a2(0,1,1)$, $\mathbf{a}_2 = \frac a2(1,0,1)$, $\mathbf{a}_3 = \frac a2(1,1,0)$. The volume is $a^3/4$.
? They are half the diagonals of the three faces that meet at a corner.
2. The cross product $\mathbf{a}_2\times\mathbf{a}_3$ is $\frac{a^2}{4}(-1, 1, 1)$.
? Component by component: $(0\cdot0 - 1\cdot1,\ 1\cdot1 - 1\cdot0,\ 1\cdot1 - 0\cdot1)$.
3. So $\mathbf{b}_1 = 2\pi\,\frac{a^2/4}{a^3/4}(-1,1,1) = \frac{2\pi}{a}(-1,1,1)$.
? Check: $\mathbf{b}_1\cdot\mathbf{a}_1 = \frac{2\pi}{a}\cdot\frac a2(0 + 1 + 1) = 2\pi$. And $\mathbf{b}_1\cdot\mathbf{a}_2 = \pi(-1 + 0 + 1) = 0$.
4. The three vectors are $\frac{2\pi}{a}(-1,1,1)$ and its permutations: a body-centred cubic lattice, with a cube of edge $4\pi/a$.
? By the same calculation in reverse, the reciprocal of bcc is fcc. The reciprocal of the reciprocal is the original lattice.
:::

## The first Brillouin zone

We saw that, for a row of atoms, $k$ and $k + 2\pi/a$ are the same thing. In three dimensions, $\mathbf{k}$ and $\mathbf{k} + \mathbf{G}$ are equivalent for any $\mathbf{G}$. So one cell of reciprocal space is enough. Everybody's choice is the Wigner-Seitz one: the points closer to the origin than to any other $\mathbf{G}$. This is the [[brillouin-zone]].

The walls of the zone are the planes that cut each $\mathbf{G}$ in half, midway from the origin. A wave that reaches the wall has a special property: it and its partner $\mathbf{k} - \mathbf{G}$ have the same length, and so the same energy, if the electron were free. Two waves of equal energy, linked by the lattice. You already know what happens: an avoided crossing. It is at the walls of the zone that [[gap|gaps]] are born.

## Reading the letters

Some points of the zone have high symmetry, and they were given names. The centre is always $\Gamma$.

| Lattice | Point | Where it is |
|---|---|---|
| fcc | X | centre of the square face, $\frac{2\pi}{a}(1, 0, 0)$ |
| fcc | L | centre of the hexagonal face, $\frac{\pi}{a}(1, 1, 1)$ |
| fcc | W, K, U | corners and edges |
| bcc | H, N, P | a vertex, the centre of a face, another vertex |
| triangular | M | middle of a side of the hexagon |
| triangular | K | corner of the hexagon |

A [[band-diagram]] is a walk through these points. It follows straight lines between them, for example $\Gamma$–X–W–K–$\Gamma$–L, and draws the energies at each step. The paths used today in most programs were standardised by Setyawan and Curtarolo for all the lattices [@setyawan2010].

:::care The diagram does not show everything
A walk along high-symmetry lines visits a tiny part of the zone. The true gap may lie outside it. For most common materials the extremes fall on the lines, but that is a habit of nature, not a theorem. To state the value of a gap, check it also with the density of states, calculated over the whole zone.
:::

:::steps The numbers of graphene
1. The triangular lattice has side $a = 2.46\ \mathrm{\AA}$, which is $\sqrt3$ times the bond of $1.42\ \mathrm{\AA}$ [@castroneto2009].
? The distance between atoms and the lattice constant are different things. Confusing them is a classic mistake.
2. The reciprocal vectors measure $4\pi/(\sqrt3a) = 2.95\ \mathrm{\AA^{-1}}$, and the zone is a hexagon.
? The factor $2/\sqrt3$ comes from the 60° angle between the lattice vectors.
3. The distance from $\Gamma$ to M is half of that: $1.47\ \mathrm{\AA^{-1}}$. From $\Gamma$ to K it is $4\pi/(3a) = 1.70\ \mathrm{\AA^{-1}}$.
? K is the corner, farther from the centre than the middle of the side, by a factor $2/\sqrt3$.
4. At K, the two bands of graphene meet.
? That is where the Dirac cones live, in the chapter on graphene.
:::

## How many states fit

A real crystal is finite. With $N$ cells, the waves must fit the total size, as in the ring of the chapter {ch:eigenvalues}, and that allows exactly $N$ values of $\mathbf{k}$ inside the zone. So each band has $N$ states, and each state takes two electrons:

:::eq states-per-band

This sentence decides half of this book. If each cell contributes an odd number of electrons, the last band is half full, and the material tends to be a metal. With an even number, there is a chance that the bands fill completely and the material is an insulator. The word is "tends": bands can overlap, and the repulsion between electrons can change everything.

:::check
Sodium has one valence electron and one atom per primitive cell: its band is half full, and it is a metal. Silicon has $2\times4 = 8$ valence electrons per cell, which fill 4 bands: it can have a gap, and it does.
:::

:::vello The path in VelloTB
When you ask for a band diagram, the program will ask for the path and how many points to use in each stretch. The path must be the one for *your* cell. If the cell is twice as large along one direction, the zone is half as large, and the letters change place.
:::

## Test what stayed

:::quiz
? You double the size of the cell along one direction. What happens to the Brillouin zone?
- It doubles along that direction | Reciprocal space works the other way around.
+ It halves along that direction | Right. And that is why the bands fold and seem twice as many.
- It does not change | The zone depends on the vectors of the cell.
? Why do gaps appear at the walls of the Brillouin zone?
+ Because there two waves of equal energy are linked by the lattice | Yes. It is the avoided crossing of two levels.
- Because waves cannot leave the zone | Nothing holds them in. The points outside are copies of those inside.
- Because there are atoms there | The zone is in reciprocal space, where there are no atoms.
? A cell has 3 valence electrons. What does the material tend to be, according to band theory?
+ A metal, because one band is half full | Yes. Each band takes two electrons per cell, and one is left over.
- An insulator, because 3 is few | What matters is whether the number is even or odd.
- A semiconductor | That would need an even number and a small gap.
:::
