---
lead: The equation that describes any material fits on one line. Solving it for a grain of sand is impossible, and will remain so. This chapter shows the size of the problem and the first two ways around it.
- write the complete Hamiltonian of a material
- explain why the nuclei can be held still
- derive the ideas of Hartree and of Hartree-Fock
- say what correlation is, with numbers
---
## Everything on one line

A material is made of nuclei and electrons that attract and repel by Coulomb’s law. Nothing else enters, apart from the relativity of heavy atoms. In atomic units ($\hbar = m_e = e = 4\pi\varepsilon_0 = 1$, energy in hartree, distance in Bohr radii), the electronic part is

:::eq electron-h

The first two terms are easy: each electron on its own. The third links everyone to everyone, and it is the one that spoils the party.

:::check
The wave function of $N$ electrons depends on $3N$ coordinates. Store it on a coarse grid, with 10 points per axis. A silicon atom has 14 electrons: $10^{42}$ numbers. The Earth has about $10^{50}$ atoms. Walter Kohn, in his Nobel lecture, called this the exponential wall [@kohn1999].
:::

## The nuclei hardly move

A proton weighs 1836 times as much as an electron. While the nucleus takes one step, the electrons have already rearranged themselves. The [[born-oppenheimer]] splits the problem in two: freeze the nuclei at positions $\mathbf{R}$, find the energy of the electrons $E(\mathbf{R})$, and then use $E(\mathbf{R})$ as the landscape on which the nuclei move.

That landscape gives almost everything one wants from a crystal. The bottom of the valley is the structure, the slope is the forces, the curvature is the vibrations.

:::care When the nuclei do not obey
The separation fails when two electronic levels almost touch, as in many reactions with light. And hydrogen is so light that its zero-point energy, of tenths of an eV, can change results.
:::

## Hartree: each in the average of the others

In 1928, Douglas Hartree proposed replacing the exact repulsion with an average. Each electron feels the cloud of the others, as if it were still. DFT uses the simplest version, with the cloud $n(\mathbf{r})$ of all of them, the electron itself included:

:::eq hartree-pot

But the cloud is made by the very electrons one wants to find. The way out is to go round: guess a density, calculate the potential, solve, get another density and repeat until it stops changing. This is the [[self-consistency|self-consistent loop]], and every DFT program still does exactly that.

## Hartree-Fock: one determinant

Hartree forgot Pauli. Vladimir Fock and John Slater fixed it: use a Slater determinant and look, with the variational principle, for the orbitals that give the lowest energy. A new term appears, exchange, which keeps electrons of the same spin apart, as you saw in {ch:identical-particles}.

:::eq hf-energy

Notice a detail that will matter a great deal. In the sums, the $a = b$ term of $J$ is an electron repelling itself, an absurdity. But $J_{aa} = K_{aa}$, and the two cancel. Hartree-Fock has no [[self-interaction]]. The common functionals of DFT do.

## What is left is called correlation

$E_c = E_{\text{exact}} - E_{HF}$. In the helium atom: Hartree-Fock gives $-2.862$ hartree, the exact value is $-2.904$, and the correlation is $-0.042$ hartree [@burkeabc]. It is 1.4% of the total. It looks negligible. It is 1.1 eV, a quarter of a chemical bond.

:::steps What it costs to get correlation wrong
1. We calculated with PySCF the energy needed to split molecules into atoms. In Hartree-Fock: H₂, 3.63 eV; N₂, 4.97 eV; O₂, 1.41 eV; F₂, $-1.61$ eV.
? def2-TZVPP basis, experimental geometries.
2. The reference values are 4.75, 9.91, 5.22 and 1.66 eV [@mgae109].
? Hartree-Fock loses half of the nitrogen bond and says that fluorine does not exist.
3. The lesson: correlation is small in the total and enormous in the differences, and only the differences matter.
? The total energies of N₂, O₂ and F₂ run to thousands of eV. A bond is a few.
:::

:::sim h2curve

Stretch H₂. Near the minimum, Hartree-Fock is off by 1 eV. Far away, by more than 6. A single determinant with two electrons in the same orbital insists that, half of the time, both are on the same atom, even at an enormous distance. That is strong correlation, the same as in the Hubbard model with $U \gg t$. PBE does better, but also ends 2.2 eV too high. Keep this figure in mind.

:::idea Two roads
From here there are two roads. One improves the wave function, adding determinants: it is quantum chemistry, accurate and expensive. The other abandons the wave function and works with the density. That is DFT, the subject of the next chapters.
:::

## Exercises

1. How many coordinates does the wave function of the electrons in one silicon cell, with 2 atoms, have?
2. Write the Hartree-Fock energy of helium in terms of $h_1$ and $J_{11}$.
3. Why is Hartree-Fock exact for the hydrogen atom?

:::deep Answers
1. 28 electrons, 84 coordinates, plus 28 spins.
2. $E = 2h_1 + J_{11}$: the sum gives $\tfrac12(4J_{11} - 2K_{11})$, with $K_{11} = J_{11}$.
3. With a single electron there is no correlation, and exchange cancels the self-interaction completely.
:::

## Test what stayed

:::quiz
? What does the self-consistent loop look for?
+ A density that generates the potential that generates that same density | Right. It is a fixed point.
- The positions of the nuclei | They are held still during the loop.
- The exact functional | The functional is chosen beforehand.
? What is the correlation energy?
- The repulsion between the electrons | Most of it is in Hartree.
- The exchange energy | Hartree-Fock already includes exact exchange.
+ What the best single determinant lacks | Exactly. It is always negative or zero.
? Why can the nuclei be treated as still?
- Because the temperature is zero | It also holds when hot.
+ Because they are thousands of times heavier than the electrons | Yes. The electrons adjust long before.
- Because they have positive charge | Charge does not explain the slowness.
:::
