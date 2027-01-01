---
lead: An electron goes past a hundred atoms without hitting any. In 1928, a 22-year-old student found out why. His result fits in one line, holds for any crystal and is the basis of everything that follows. It is also where the name of this book comes from.
- state Bloch’s theorem and say where it comes from
- explain why a perfect crystal does not hinder the electron
- tell momentum from crystal momentum
- find bands and gaps with the Kronig-Penney model
---
## The student’s question

Felix Bloch arrived in Leipzig in 1927 and became Werner Heisenberg’s first doctoral student. The thesis, *On the quantum mechanics of electrons in crystal lattices*, was finished in 1928 [@leipzig; @bloch1929]. The question was the one we left open: how does an electron cross a forest of ions without being scattered?

The answer uses symmetry alone. The crystal repeats. Whoever sits in one cell sees exactly what they would see in the next. So we can choose states in which the *probability* of finding the electron also repeats. The wave, however, need not be equal: it may change phase, because the phase disappears in the square.

:::steps The theorem in four steps
1. Shift the wave by a lattice vector $\mathbf{R}$. The crystal stays the same, and therefore so does the energy.
? The shift commutes with the [[hamiltonian]]. States can be chosen that are eigenvectors of both at once.
2. For those states, shifting only multiplies by a number: $\psi(\mathbf{r}+\mathbf{R}) = c(\mathbf{R})\,\psi(\mathbf{r})$, with $|c| = 1$.
? If $|c|$ were larger than 1, the wave would blow up as you walk along the crystal.
3. Two shifts in a row equal a single one: $c(\mathbf{R}_1)\,c(\mathbf{R}_2) = c(\mathbf{R}_1+\mathbf{R}_2)$.
? Only an exponential turns a sum into a product. So $c = e^{i\mathbf{k}\cdot\mathbf{R}}$, and $\mathbf{k}$ is the name of the state.
4. Define $u(\mathbf{r}) = e^{-i\mathbf{k}\cdot\mathbf{r}}\psi(\mathbf{r})$. On shifting by $\mathbf{R}$, the two phases cancel, and $u$ repeats.
? It is the best-known form of the theorem, in the formula below.
:::

:::eq bloch

Nothing was said about the size of the potential, the shape of the atoms or the kind of crystal. **If the structure repeats, the states are Bloch waves.**

## Three consequences

**A perfect crystal does not resist.** A [[bloch-wave]] is a stationary state, spread over the whole crystal. An electron that is in it stays in it. Resistance comes from what breaks the repetition: vibrations, impurities, boundaries. Bloch himself spent most of the thesis calculating the part of the vibrations [@leipzig].

**The infinite problem fits in one cell.** It is enough to find $u$ in one cell, for each $\mathbf{k}$. In a crystal with $10^{23}$ atoms, you solve a problem the size of the cell many times over. Every electronic structure program, from tight binding to DFT, starts here.

**$\mathbf{k}$ only matters up to a vector $\mathbf{G}$.** Swapping $\mathbf{k}$ for $\mathbf{k}+\mathbf{G}$ does not change the phase of any cell. That is why all the states fit in the Brillouin zone, and for each $\mathbf{k}$ there is a ladder of energies $E_1(\mathbf{k}), E_2(\mathbf{k}), \dots$ Each rung, seen as a function of $\mathbf{k}$, is a [[band]].

:::care ħk is not the momentum
The product $\hbar\mathbf{k}$ is called [[crystal-momentum]]. For a free electron it is the momentum. In the crystal it is not: the Bloch wave mixes $\mathbf{k}, \mathbf{k}+\mathbf{G}, \dots$, and the lattice can absorb any $\hbar\mathbf{G}$. It is conserved in collisions **up to** an $\hbar\mathbf{G}$, the same rule as the diffraction of the chapter {ch:reciprocal}.
:::

## Watching the bands being born

In 1931, Kronig and Penney solved the simplest possible crystal: a row of rectangular barriers [@kronig1931]. Inside each cell the wave is a sine or an exponential, and we know how to join one to the other. Imposing Bloch’s theorem from one cell to the next leaves one condition:

:::eq kp

The right side is a number that can be calculated for each energy. When it falls between −1 and 1, there is a $k$ and the wave gets through. When it goes beyond 1, no real $k$ will do. That energy is forbidden.

:::sim kronig

With the barriers of the start, the first band goes from 0.49 to 1.54 eV, and the first gap measures 1.02 eV. Raise the height to 12 eV: the band shrinks to a width of 0.44 eV, and we are close to the levels of an isolated well. Lower it to 0.1 eV: the gaps almost vanish, and the solid curve touches the dashed one, of the free electron.

:::idea Two roads to the same place
On one side, nearly free electrons with a weak potential. On the other, almost isolated atoms with a little tunnelling. The next chapter starts from the first side. The tight-binding part starts from the second. The real crystal is in the middle, and the two descriptions meet.
:::

## How many states a band holds

In a crystal of $N$ cells, only the $\mathbf{k}$ for which a whole number of waves fits along the length will do. There are exactly $N$ inside the zone. With two spins, each band takes $2N$ electrons, two per cell. This is the number that separates metals from insulators, in the chapter {ch:bands}.

:::check
One centimetre of a chain with $a = 0{,}5\ \mathrm{nm}$ has $2\times10^7$ cells. The values of $k$ are $2\pi/L = 628\ \mathrm{m^{-1}}$ apart, in a zone of width $1{,}26\times10^{10}\ \mathrm{m^{-1}}$. The band is made of points, but nobody sees them apart.
:::

:::story What the author did not see
Bloch later said that, at first, he did not grasp the importance of the forbidden ranges for telling metals from insulators [@leipzig]. Others took that step soon after. A good lesson about research: whoever opens the door does not always see the whole room.
:::

## Test what stayed

:::quiz
? What does Bloch’s theorem demand of the crystal?
- That the potential be weak | It holds for potentials of any size.
+ That the structure repeat | Only that. The proof uses nothing but translation symmetry.
- That the atoms be equal | The cell may have different atoms, as long as it repeats.
? Why would a perfect crystal, without vibrations, have no electrical resistance?
- Because the electrons pass far from the atoms | They pass over them all the time.
- Because the atoms are small | Their size does not enter.
+ Because Bloch waves are stationary states of the whole crystal | Right. Only what breaks the repetition scatters.
? In the Kronig-Penney model, an energy at which the right side is 1.3 lies...
+ in a gap | Yes. No cosine of a real $k$ reaches 1.3.
- at the top of a band | At the top or at the bottom, it is exactly 1 or −1.
- in a band | In the bands it stays between −1 and 1.
:::
