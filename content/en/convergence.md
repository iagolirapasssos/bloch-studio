---
lead: The computer always returns a number with eight decimals. This chapter teaches you to find out how many of them are worth something. It is the difference between a result and an expensive guess.
- carry out a convergence test of the cutoff and the k-points
- converge the quantity of interest, not only the energy
- choose the kind and width of smearing in metals
- report the parameters so that someone else can redo it
---
## Two different errors

A DFT result is wrong for two reasons. The **error of the functional** does not go away with more computing: it belongs to the model. The **numerical error** does, and your duty is to make it smaller than the differences you want to discuss. This chapter deals with the second.

The recipe is always the same: change **one** parameter, repeat the calculation, make the graph, and stop when the quantity stops changing within the tolerance you chose **beforehand**.

:::sim converge

## The cutoff: going down the stairs

More plane waves are more freedom, and by the variational principle the energy can only go down. That is why the cutoff curve is always monotonic.

:::steps The difference converges before the total
1. We calculated silicon at two lattice parameters, 10.0 and 10.4 Bohr radii, and took the energy difference per atom.
? Quantum ESPRESSO, LDA, a $6\times6\times6$ grid.
2. With 12, 16, 20, 30 and 40 Ry: 32.8, 11.1, 8.8, 7.1 and 6.6 meV.
? Over the same range, the total energy changes by more than 300 meV per atom. Part of the error is the same at both, and cancels.
3. The pressure at 10.0 Bohr radii: 29, 48, 59, 66 and 66 kbar.
? It is a derivative, and demands more. At 20 Ry the energy looks ready and the pressure is still off by 11%.
:::

The moral: **converge the quantity you are going to publish**. Forces, stresses, elastic constants and frequencies demand more than energies.

## k-points: summing instead of integrating

The energy is an integral over the Brillouin zone. The computer replaces it with a sum over a regular grid, that of Hendrik Monkhorst and James Pack [@monkhorstpack1976]:

:::eq bz-sum

In an insulator, the occupied bands are smooth and periodic, and the sum converges exponentially. In silicon, $6\times6\times6$ is enough for about 12 meV per atom. Symmetry helps: of the 216 points, only 16 are different.

:::idea Density, not number
What matters is the spacing between points in reciprocal space. Double the cell in one direction, and half the points along it give the same accuracy. For a sheet, use **one** point along the vacuum. Graphene and metals need much denser grids than semiconductors.
:::

## Metals: the step that gets in the way

In a metal, bands cross the Fermi level. The occupation jumps from 1 to 0 in the middle of the zone, and summing a function with a step over a grid goes badly: depending on which side a point falls, the energy jumps. The cure is [[smearing]]: replacing the step with a ramp of width $\sigma$.

:::sim smearing

There is a price. The ramp heats the electrons, and the program minimizes a free energy, $F = E - TS$, instead of $E$. See the numbers for aluminium, with a width of 0.05 Ry:

| Function | final error (meV) | origin |
| --- | --- | --- |
| Fermi-Dirac | $-300$ | a real temperature, of 7900 K |
| Gaussian | $-46$ | a shorter ramp |
| Methfessel-Paxton | $-0.1$ | cancels the $\sigma^2$ term |
| cold | $-1.1$ | likewise, with no negative occupations |

Michael Methfessel and Anthony Paxton built in 1989 ramps that err much less [@methfessel1989]. Their occupations may become negative, a nuisance that Nicola Marzari and David Vanderbilt solved ten years later with cold smearing [@marzari1999]. For the other two a correction is possible: the average of $E$ and $F$ hardly depends on the width.

:::eq smear-corr

**Width and grid are tested together.** A large width converges with few points, to the wrong place. A small one needs many. With ramps that do not always go down, the Fermi level may not even be unique: Flaviano dos Santos and Nicola Marzari proposed how to find the right one, tested on some 20 thousand materials [@dossantos2023]. In insulators, use fixed occupations, with no smearing.

## The loop must converge too

There is a third knob: when to stop the self-consistent loop. The energy has a quadratic error in the density, so it arrives early. Forces have a linear error, and need a tighter criterion, such as $10^{-9}$ Ry. Metals with long cells suffer from "charge sloshing": a small excess on one side creates a huge potential. Kerker mixing damps precisely the long waves [@kerker1981].

:::try What to write in the paper
Program and version; functional; pseudopotentials, with name and origin; cutoffs of the wave and of the density; k grid; kind and width of smearing; stopping criteria for the loop and for the forces; and **the sentence almost nobody writes**: "with these parameters, the quantity X changes by less than Y when each of them is increased". The primer by Mattsson and colleagues has insisted on this since 2005 [@mattsson2005].
:::

## Exercises

1. A 2-atom silicon cell converges with $8\times8\times8$. What grid should be used in a $2\times2\times2$ supercell of it?
2. Two structures differ by 3 meV per atom. What tolerance do you ask for?
3. What temperature corresponds to a Fermi-Dirac smearing of 0.01 Ry?

:::deep Answers
1. $4\times4\times4$: the zone has shrunk to half in each direction.
2. Well below 3: around 0.5 meV per atom in the **difference**.
3. $0.136\ \mathrm{eV}/k_B = 1580\ \mathrm{K}$.
:::

## Test what stayed

:::quiz
? The total energy changed by 5 meV per atom when raising the cutoff, and the difference between two phases by 0.1 meV. Is it converged?
+ For comparing the phases, yes | Right. It is the difference that you will use.
- No, the total must stop | The total means nothing on its own.
- Yes, for any quantity | Pressures and frequencies may be far off.
? You increased the smearing and the energy now converges with few k-points. Great?
- Yes, it saved time | It may have converged to another value.
+ Only if the value has not changed from smaller widths | Exactly. Width and grid are tested together.
- No, smearing is never used | In metals it is necessary.
? Do more k-points fix the underestimated gap of LDA?
- Yes, with patience | The error belongs to the functional.
- Only with a higher cutoff as well | No numerical parameter fixes the model.
+ No: that error is of the model, not of the calculation | Yes. Converging means reaching the answer of the functional, right or wrong.
:::
