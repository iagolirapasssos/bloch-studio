---
lead: A crystal of atoms creates bands and gaps for electrons. A crystal of holes in silicon does the same to light. Everything you learned about solids returns here, with one advantage: now you choose the lattice.
- write Maxwell's equations as an eigenvalue problem
- calculate the gap of a layered mirror
- explain how a defect traps light
- say what metamaterials and topological guides are
---
## Light has a Hamiltonian

Eliminate $\mathbf{E}$ from Maxwell's equations in a lossless material, with any $\varepsilon_r(\mathbf{r})$ [@joannopoulos]:

:::eq master-h

The operator is Hermitian, and this brings everything from {ch:spectral} for free: real frequencies, modes perpendicular to each other and a variational principle. With periodic $\varepsilon_r$, Bloch's theorem comes too, $\mathbf{H}_{\mathbf{k}}(\mathbf{r}) = e^{i\mathbf{k}\cdot\mathbf{r}}\,\mathbf{u}_{\mathbf{k}}(\mathbf{r})$, with the same wavevector and the same Brillouin zone as in {ch:bloch}.

| | Electrons | Light |
|---|---|---|
| Field | $\psi$, a complex number | $\mathbf{H}$, a vector with no divergence |
| Eigenvalue | $E$ | $\omega^2/c^2$ |
| What shapes it | $V(\mathbf{r})$ | $\varepsilon_r(\mathbf{r})$ |
| Interaction | electrons repel | photons hardly see each other |
| Scale | fixed by $\hbar$ and $m_e$ | none |

The last row is precious. Shrink the pattern by half, and all frequencies double; nothing else changes. A prototype of centimetres, tested with microwaves, predicts one of micrometres for light.

The variational principle says where the field wants to be:

$$\omega_0^2 \;\le\; c^2\,\frac{\int|\nabla\times\mathbf{E}|^2\,dV}{\int\varepsilon_r|\mathbf{E}|^2\,dV}$$

Low frequencies put the electric field in the regions of high $\varepsilon_r$. The next band must be perpendicular to the first, and it is pushed into the regions of low $\varepsilon_r$. The difference between the two is the gap. It is the same argument as the two standing waves of {ch:nearly-free}.

## One dimension: the layered mirror

In a stack of two layers the calculation is exact:

:::eq phc-eq

This is the Kronig-Penney formula, under other names.

:::sim emphc

The gap is widest when each layer is a quarter wave:

:::eq qw-gap

:::steps A mirror for 1.55 μm
1. With silicon ($n_1 = 3.5$) and silica ($n_2 = 1.5$), the thicknesses are $d_1 = \dfrac{\lambda}{4n_1} = 111\ \mathrm{nm}, \quad d_2 = \dfrac{\lambda}{4n_2} = 258\ \mathrm{nm}$.
? A quarter wave in each, for the light at the centre.
2. The relative width of the gap is $\dfrac{4}{\pi}\arcsin\dfrac{3.5 - 1.5}{3.5 + 1.5} = 52\%$.
? It runs from 1.23 to 2.10 μm, for light head on.
3. With only $N = 4$ pairs in air, $R = \left[\dfrac{1 - (n_2/n_1)^{2N}}{1 + (n_2/n_1)^{2N}}\right]^2 = 99.5\%$.
? A silver mirror stays near 97% in the visible, and absorbs the rest. This one does not absorb.
:::

A tiny index contrast still opens a gap in one dimension, but it takes many layers. The mirrors of gravitational-wave detectors and of chip lasers are made this way.

## Two and three dimensions

In more dimensions, the gap must exist in all directions and for both polarizations at once, and this takes high contrast. In 1987, Eli Yablonovitch proposed using a complete gap to forbid an atom from emitting, and Sajeev John, to localize light through disorder [@yablonovitch1987; @john1987]. A design was missing. The answer of Kai-Ming Ho, Che Ting Chan and Costas Soukoulis, in 1990, was the diamond lattice [@ho1990].

In practice, a thin silicon slab with holes is used more often. The pattern confines light in the plane, and total reflection holds it vertically.

## Useful defects

Remove one hole. Like a dopant in {ch:semiconductors}, the defect creates a level inside the gap. Light at that frequency has nowhere to go: it is a cavity, with a volume near $(\lambda/n)^3$ and a $Q$ above a million. Remove a row of holes and you have a guide that takes sharp bends. The [[photonic-crystal]] becomes a circuit board for light.

## Metamaterials

If the details are much smaller than the wave, it does not see them: it feels an average material, with effective $\varepsilon$ and $\mu$. Split metal rings respond to the magnetic field like tiny RLC circuits, and just above the resonance $\mu$ turns negative. Victor Veselago had shown in 1968 that, with $\varepsilon$ and $\mu$ both negative, light refracts to the opposite side [@veselago1968]. In 2001, Richard Shelby, David Smith and Sheldon Schultz measured this with microwaves in a prism of wires and rings [@shelby2001].

The next step was to use a change of coordinates as a design. Maxwell's equations have the same form in any coordinate system, and a deformation of space is equivalent to a material. John Pendry, David Schurig and David Smith showed how to steer light around an object [@pendry2006].

:::care What a [[metamaterial]] does not do
It obeys Kramers-Kronig. A negative index exists only near a resonance, over a narrow range and with losses. In the visible, the losses of the metal are heavy. A cloak hiding a large object in all colours would violate causality.
:::

## Topology with light

The [[chern-number]] is a property of Bloch waves, not of electrons. Duncan Haldane and Srinivas Raghu noticed that bands of light can have it too, if a magnetic material breaks time reversal. At the edge a one-way guide appears, in which light cannot turn back on meeting an obstacle [@haldaneraghu]. In 2009, Zheng Wang and colleagues saw this with microwaves, going around a piece of metal [@wang2009].

In visible light, the magnetic response is too weak, and research follows other paths: chains of resonators, twisted guides and pseudospins. Not all of them are fully protected against turning back, and the review by Tomoki Ozawa and colleagues separates the cases [@ozawa2019].

## Exercises

1. Why is the operator $\hat\Theta$ written for $\mathbf{H}$, and not for $\mathbf{E}$?
2. Show that the first band starts at $\omega = 0$ with $\omega \approx ck/n_{\mathrm{ef}}$. What is $n_{\mathrm{ef}}$ in the stack?
3. What changes in the bands if $\varepsilon_r$ is multiplied by 4 everywhere?

:::deep Answers
1. With $\mathbf{E}$ the equation is $\nabla\times\nabla\times\mathbf{E} = (\omega/c)^2\varepsilon_r\mathbf{E}$, a generalized problem, with $\varepsilon_r$ in the role of the overlap matrix.
2. Expand the formula to second order: $n_{\mathrm{ef}}^2 = (d_1n_1^2 + d_2n_2^2)/a$, the average of $\varepsilon_r$.
3. All frequencies fall by half, and the shape of the bands stays the same.
:::

## Test what stayed

:::quiz
? You want a photonic crystal that works at half the wavelength. It is enough to
+ halve all dimensions, if the index is the same | Right. There is no scale of its own.
- double the index | That changes the frequency, but indices do not double at will.
- change the material | There is no need.
? Why does a layered mirror reflect better than a silver one?
- Because the layers are harder | Hardness does not enter.
+ Because it reflects through interference, without absorbing | That's it.
- Because glass is more reflective | Each surface reflects little.
? The one-way guide of Haldane and Raghu needs
- a negative index | That is unrelated.
+ a material that breaks time reversal | Right. Only then can the Chern number be different from zero.
- polarized light | The topology is in the bands.
:::
