---
lead: Take a free electron and switch on a tiny potential with the period of the lattice. Almost nothing happens, except at a few values of k. There the wave reflects from each atom, the reflections add up, and a range of energies vanishes. It is Bragg diffraction, seen from the inside.
- draw the free parabola folded into the first zone
- calculate the gap from one component of the potential
- explain the gap with two standing waves
- say when the approximation fails
---
## Folding the parabola

A free electron has energy $\hbar^2k^2/2m$. By Bloch’s theorem, $\mathbf{k}$ and $\mathbf{k}+\mathbf{G}$ are the same label. So each piece of the parabola that leaves the first zone can be brought back, shifted by some $\mathbf{G}$. The result is a zigzag of branches that cross at the edges and at the centre. There is no crystal yet, only another way of drawing.

Now switch on the potential. It has the period of the lattice, and therefore contains only waves of vector $\mathbf{G}$. The one with vector $\mathbf{G}$ has strength $V_{\mathbf{G}}$ and links the state $\mathbf{k}$ to $\mathbf{k}-\mathbf{G}$. It is the same two-level problem of the chapter {ch:spectral}:

:::eq two-waves

Far from the edge, the two free energies are very different, and the coupling has almost no effect. Where the branches cross, they are equal, and **any** coupling separates them. The crossing becomes an [[avoided-crossing]], with an opening of

$E_g = 2|V_{\mathbf{G}}|$ [@tongssp].

:::sim nearfree

Raise $U$ slowly. The parabola hardly changes in the middle of the zone and breaks at the edge. With $U = 0{,}15$, the calculation with nine waves gives a gap of 0.300, and the two-wave formula, 0.300 too.

:::steps A gap in electronvolts
1. A lattice with $a = 0{,}3\ \mathrm{nm}$. The edge is at $k = \pi/a$, and there $E_1 = \hbar^2\pi^2/2ma^2 = 4{,}18\ \mathrm{eV}$.
? It is the natural scale of energy: a few electronvolts, as in metals.
2. A potential $V(x) = 2U\cos(2\pi x/a)$ with $U = 0{,}5\ \mathrm{eV}$ has a single component, $V_G = U$.
? The cosine is the sum of two exponentials, each with half the amplitude.
3. The gap is $2U = 1\ \mathrm{eV}$, between 3.68 and 4.68 eV.
? A weak potential, one eighth of the energy of the electron, already forbids a range almost the size of the gap of silicon.
4. The next gap, at $k = 0$ and $4E_1$, is much smaller: the component $V_{2G}$ is zero.
? It only appears at second order. Each gap is the fingerprint of one component of the potential.
:::

## Why the gap exists

At the edge, the wave of $k = \pi/a$ has length $2a$. The reflection from each atom comes back in phase with that of its neighbour: it is the Bragg condition of the chapter {ch:diffraction} [@bragg1913]. The wave cannot go on. It and its reflection, in equal parts, form standing waves, and there are only two ways to combine them.

In one, the density piles up **on** the atoms, where the electron is attracted. In the other, **between** them. The two have the same kinetic energy and different potential energies. The difference is the gap. The lower plot of the simulation shows both: the lower state has its maxima at the dots, which are the atoms, and the upper one has its zeros there.

:::care The sign of the potential
If you change the sign of $V_{\mathbf{G}}$, the gap does not change, but the two states swap places: the one that piles up between the atoms moves down. The energies alone do not say which is which. To know, you have to look at the wavefunctions.
:::

## In three dimensions

The edge of the zone is a surface, and each face corresponds to a $\mathbf{G}$ with its gap. An electron may meet a gap in one direction and, with the same energy, pass freely in another. That is why not every crystal with gaps at the edges is an insulator: **there is a true gap only if the forbidden ranges of all directions have a piece in common.**

Sodium and aluminium are the classic examples in which all this works. The measured bands are almost perfect parabolas, with small steps at the edges. This is puzzling: near the nucleus the attraction is enormous. How can the potential be weak? The inner electrons already occupy that region, and the Pauli principle keeps the others out of it. The net effect, called a pseudopotential, is smooth. The chapter {ch:plane-waves} uses this idea to do DFT with few waves.

:::deep Seeing the band with light
A photon of known energy pulls an electron out of the crystal. Measuring the energy and the angle at which it leaves reveals the energy and the $\mathbf{k}$ it had inside. This is angle-resolved photoemission, or ARPES, today the most direct way of photographing bands [@sobota2021]. The steps at the edge of the zone show in the picture.
:::

## When the sum fails

The two-wave approximation holds if $|V_{\mathbf{G}}|$ is small next to the distance to the next branch. In the simulation, with $U = 0{,}40$, the gap still follows the formula, but the whole lower band has sunk, even at the centre of the zone, far from any edge. With stronger potentials, not even the gap obeys. The way out is to include more waves: the matrix grows, and the computer solves it. Done with care, this is the plane-wave method, used in DFT programs.

On the opposite side, $d$ and $f$ electrons live so close to the nuclei that plane waves are a terrible starting point. For them it is better to start from the atoms. That is the subject of the next part.

:::check
A one-dimensional crystal with $a = 0{,}4\ \mathrm{nm}$ has a gap of 0.8 eV at the edge of the first zone. What is the component of the potential? $V_G = 0{,}4\ \mathrm{eV}$, with $G = 2\pi/a = 15{,}7\ \mathrm{nm^{-1}}$. The free energy there is $2{,}35\ \mathrm{eV}$, and so the bands end near 1.95 and start near 2.75 eV.
:::

## Test what stayed

:::quiz
? Why does a weak potential change the energy a lot at the edge of the zone and almost nothing in the middle?
+ Because at the edge two free states have the same energy | Right. Equal states mix with any coupling.
- Because the potential is larger at the edge | The potential lives in space, not in $k$. It is the same.
- Because the electron is still at the edge | That is a consequence, not the cause.
? What sets the size of the gap at one face of the zone?
- The mass of the electron | It fixes the position in energy, not the opening.
+ The component of the potential with that vector $\mathbf{G}$ | Yes. The gap is twice as large.
- The number of electrons | It decides who is occupied, not the structure of the bands.
? A crystal has gaps at every face of the zone. Is it an insulator?
- Yes, always | Forbidden ranges at different energies do not form a common gap.
- No, never | It may be, if the ranges overlap and the number of electrons is right.
+ Only if the forbidden ranges have energies in common, and the electrons fill whole bands | Right. There are two conditions.
:::
