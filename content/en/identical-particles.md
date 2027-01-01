---
lead: All the electrons in the universe are exactly alike. Not similar: alike. From that sentence come the periodic table, the hardness of the table you lean on and the fridge magnet.
- write symmetric and antisymmetric states
- use a Slater determinant
- calculate the direct and exchange integrals
- explain why exchange looks like a magnetic force
---
## Swapping without changing anything

Two identical billiard balls can still be followed by eye. Two electrons that cross paths cannot: there is no trajectory, no mark and no test that says which is which. If you swap them, no measurement can notice. The swap operator $\hat P_{12}$ commutes with everything measurable, and applying it twice does nothing: $\hat P_{12}^2 = 1$. The eigenvalues are $+1$ and $-1$.

Nature uses both, and each kind of particle always keeps the same one [@zw806c8]:

:::eq exchange-sym

[[boson|Bosons]] have whole spin: photons, phonons, helium-4 atoms. [[fermion|Fermions]] have half-integer spin: electrons, protons, neutrons. The link between spin and symmetry can only be proved with relativity. Here it is a fact.

With two occupied states, $a$ and $b$, the allowed state is $\tfrac{1}{\sqrt2}\left(|a\rangle|b\rangle \pm |b\rangle|a\rangle\right)$. With the minus sign and $a = b$, zero is left: two electrons do not fit in the same state. That is the [[pauli-principle]].

## Distance without force

:::sim exchange

In this box the particles **do not interact**. Even so, compare the three options. Different: a typical distance of 32% of the box. Symmetric: 20%. Antisymmetric: 41%, with the diagonal empty. Symmetry alone pushes some apart and brings others together. The empty space around each electron, made by the others of the same spin, is called the exchange hole.

## Many electrons: the determinant

For $N$ electrons, all swaps must be antisymmetrized. The determinant does it by itself [@slater1929]:

:::eq slater-n

Each $\phi$ includes spin. A single determinant is the best possible description of electrons that avoid each other **only** through Pauli. Choosing the orbitals that give the lowest energy is the Hartree-Fock method. The exact state of electrons that repel each other is a sum of many determinants, and what a single one lacks is, by definition, the correlation energy.

:::check
How many determinants? With 10 electrons in 20 spin orbitals, $\binom{20}{10} = 184\,756$. With 20 in 80, $3.5\times10^{18}$. The exponential wall again.
:::

## The repulsion has two pieces

Two electrons, orbitals $a$ and $b$, repulsion $e^2/4\pi\varepsilon_0r_{12}$. Calculate the average energy in the symmetric or antisymmetric spatial part. Of the four terms of the product, two are alike and two are crossed:

:::eq direct-exchange

$J_{ab}$, the **direct** integral, is the repulsion between two clouds of charge: classical physics. $K_{ab}$, the **exchange** integral, has no classical relative. It comes from the terms in which the labels appear swapped.

:::steps From symmetry to magnetism
1. The complete state, space times spin, is antisymmetric. So a symmetric spatial part goes with the antisymmetric spin, the [[singlet]], and an antisymmetric one with the [[triplet]].
? Spin decides the shape of the spatial part, with no force acting on it at all.
2. $E_{\text{singlet}} = E_0 + J_{ab} + K_{ab}$ and $E_{\text{triplet}} = E_0 + J_{ab} - K_{ab}$, with $K_{ab} > 0$.
? With the same orbitals, the electrons of the triplet avoid each other and repel less. In the real atom the orbitals readjust, and the gain shows up as more attraction from the nucleus.
3. The difference $2K_{ab}$ can be written as an energy between spins: $-2K_{ab}\,\mathbf{S}_1\cdot\mathbf{S}_2/\hbar^2$, plus a constant.
? $\mathbf{S}_1\cdot\mathbf{S}_2$ equals $\hbar^2/4$ and $-3\hbar^2/4$: the distance is 1.
4. In excited helium, $1s2s$, the triplet lies 0.80 eV below the singlet [@nisthe].
? The magnetic force between the two spins would be ten thousand times smaller. The alignment is electricity in disguise.
:::

It is the origin of Hund’s rule, which says to occupy different orbitals with parallel spins, and of the ferromagnetism of iron. But mind the sign: between neighbouring atoms that exchange electrons by hopping, the opposite effect wins, the antiferromagnetic one, which the chapter {ch:second-quantization} calculates.

:::care "Exchange force" is a way of speaking
There is no fifth force in nature. There is the usual electric repulsion, calculated in states with the right symmetry. In DFT, the "exchange" term of the functional tries to get precisely this $K$ right, and almost all of its famous defects come from not quite succeeding.
:::

## Exercises

1. Three bosons and three states: how many states of the whole are there? And for fermions?
2. Show that two proportional rows in a Slater determinant give zero, and say what this means for equal positions with the same spin.
3. A helium-3 atom has 2 protons, 1 neutron and 2 electrons. Is it a boson or a fermion?

:::deep Answers
1. Bosons: 10. Fermions: 1. Distinguishable particles would have 27.
2. A determinant with dependent rows vanishes. Two electrons with the same spin are never at the same point.
3. Five fermions: half-integer total spin, so a fermion. Helium-4, with six, is a boson, and that is why the two liquids behave so differently.
:::

## Test what stayed

:::quiz
? Two electrons in the same spatial orbital. What can be said of the spins?
+ They form a singlet | Right. Space is symmetric, so spin is antisymmetric.
- They form a triplet | Then the spatial part would be antisymmetric, and zero.
- Anything | Symmetry leaves no choice.
? Why does the triplet of excited helium have a lower energy?
- Because the spins attract magnetically | That effect is ten thousand times smaller.
+ Because exchange changes the shape of the clouds and, in it, the electrons are held more tightly by the nucleus | Exactly. With fixed orbitals it seems that only the repulsion falls; in the real atom, what counts most is the attraction of the nucleus.
- Because it has fewer electrons | There are two in both cases.
? What does a single Slater determinant leave out?
- The Pauli principle | It is built into the determinant.
- The exchange energy | It is there too, exactly.
+ The correlation between the motions of the electrons | Yes. Several determinants must be added.
:::
