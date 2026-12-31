---
lead: In 1964, a one-page theorem showed that the electron density, a function of three coordinates, contains everything. The following year, a trick made it computable. It is the basis of tens of thousands of papers a year.
- state and prove the Hohenberg-Kohn theorem
- write the Kohn-Sham equations and explain each term
- follow the self-consistent loop of a real atom
- say what the eigenvalues are and what they are not
---
## The density knows everything

The density $n(\mathbf{r})$ says how many electrons there are, on average, at each point. Look at the density of a molecule. It has peaks at the nuclei, so you know where they are. The sharpness of each peak tells the charge of the nucleus. The sum tells the number of electrons. With that, you write the Hamiltonian, and the Hamiltonian determines everything.

Pierre Hohenberg and Walter Kohn proved that this holds for any potential, not only that of nuclei [@hohenbergkohn1964]: **two equal ground-state densities can only come from the same potential**.

:::deep The proof, in six lines
Suppose two potentials, $v_1$ and $v_2$, which differ by more than a constant and give the same density $n$. Let $\Psi_1$ and $\Psi_2$ be the ground states, with energies $E_1$ and $E_2$. By the variational principle,

$E_1 < \langle\Psi_2|\hat H_1|\Psi_2\rangle = E_2 + \int(v_1 - v_2)\,n\,d^3r$,

and, swapping the roles, $E_2 < E_1 + \int(v_2 - v_1)\,n\,d^3r$. Add the two: $E_1 + E_2 < E_1 + E_2$. Absurd. The proof assumes that the ground state is unique. Mel Levy redid it in 1979 without that requirement, with a two-step search: among all wave functions that give a density, take the one of lowest energy; then vary the density [@levy1979].
:::

It follows that there is a universal functional $F[n]$, the same for hydrogen, silicon and DNA, and that the energy is the minimum of

:::eq hk-functional

The theorem guarantees that $F[n]$ exists. It does not say what it is. Nobody knows.

## The trick of Kohn and Sham

The hardest part of $F$ is the kinetic energy. Kohn and Lu Sham had an idea: imagine fictitious electrons, **which do not repel each other**, in a potential invented so that their density equals the true one [@kohnsham1965]. Their kinetic energy is easy to calculate, and is almost all of the true one. Add the classical repulsion, and put everything else into a single term:

:::eq ks-energy

$E_{xc}$, the exchange-correlation energy, is the rug under which everything unknown has been swept. In the carbon atom it is only 13% of the total energy, but it is nature’s glue: without it, hardly any molecule would hold together.

Minimizing with respect to the orbitals gives equations for one electron at a time:

:::eq ks-eq

Compare with Hartree. The only difference is $v_{xc}(\mathbf{r})$. But Hartree was an approximation, and this, with the right $E_{xc}$, is **exact** for the density and for the total energy.

## A real calculation

:::sim scfatom

This is not a recorded animation. Your device is solving the equations above for an atom, with the LDA approximation of the next chapter.

:::steps What happens in each turn
1. From $n(r)$, calculate $v_H$ and $v_{xc}$.
? The first is an integral, and the second a formula point by point.
2. Solve the radial equation for 1s, 2s, 2p… and fill the levels from the bottom up.
? In a crystal, this step is diagonalizing a large matrix at each k-point, and takes almost all the time.
3. Add up $f_i|\phi_i|^2$ to get the new density.
? If it equals the one that went in, you are done.
4. If not, mix: $n \leftarrow (1 - \alpha)\,n + \alpha\,n_{\text{new}}$.
? With $\alpha = 1$, the electrons flee from where they were, overshoot, come back, overshoot again. Programs use cleverer mixing, which learns from the previous turns.
:::

:::check
NIST publishes reference LDA energies for all atoms [@nistatoms]. For carbon, $-37.4257$ hartree. The page gets $-37.4253$: the difference comes from the grid used, designed to be fast.
:::

## What the eigenvalues mean

The Kohn-Sham orbitals belong to electrons that do not exist. The $\varepsilon_i$ are not, in principle, energies for removing electrons. There is one exact exception: with the exact functional, the highest occupied one is minus the ionization energy.

Even so, the Kohn-Sham bands look so much like those measured by photoemission that everyone uses them as bands. It works well for the occupied ones and for the shapes. It fails for the gap, as {ch:gap-problem} shows.

:::care The sum of the eigenvalues is not the energy
It counts the repulsion of each pair twice. The total energy is $\sum f_i\varepsilon_i - E_H + E_{xc} - \int v_{xc}\,n$. And ground-state DFT does not give, without extensions, the excited states.
:::

:::story A chemist among physicists
Kohn received the 1998 Nobel Prize in Chemistry, not Physics, shared with John Pople, who made the quantum chemistry programs [@kohn1999]. Kieron Burke, who has taught the method for decades, looks at its successes and at what remains to be solved in a review that is worth reading [@burke2012].
:::

## Exercises

1. Does the Hohenberg-Kohn theorem allow the gap to be calculated from $n(\mathbf{r})$?
2. For a single electron, what should $E_H + E_{xc}$ be?
3. In the simulation, compare the 1s level of hydrogen with $-13.6\ \mathrm{eV}$. What do you conclude?

:::deep Answers
1. In principle, yes: the density determines the Hamiltonian, and that determines the gap. But nobody knows the formula.
2. Zero. An electron does not repel itself.
3. It comes out at $-6.4\ \mathrm{eV}$. LDA lets the electron partly repel itself, and the level ends up too high. The total energy, $-12.1\ \mathrm{eV}$, is off by much less.
:::

## Test what stayed

:::quiz
? Which of these parts of Kohn-Sham DFT is an approximation?
- The use of non-interacting electrons | It is an exact trick for the density.
+ The formula chosen for the exchange-correlation energy | Right. All the rest is exact in principle.
- The Hartree energy | It is the classical repulsion, calculated without approximating.
? The loop oscillates without converging. What should you try first?
- Change the functional | That changes the problem, not the stability of the loop.
+ Reduce the mixing | Exactly. Smaller steps avoid overshooting.
- Accept the last energy | An unconverged energy means nothing.
? Are Kohn-Sham eigenvalues the energies measured in photoemission?
- Yes, by construction | Only the highest occupied one, and only in the exact functional.
- No, and they never resemble them | They usually resemble them quite well.
+ Not in principle, but they are usually a good approximation | Yes. The gap is the weak point.
:::
