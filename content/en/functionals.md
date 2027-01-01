---
lead: Only one piece is missing, and nobody knows it in full. More than 400 approximations have been published. This chapter explains the families, what each gets right and how to choose without giving in to the temptation of choosing the one that gives the desired result.
- explain LDA, GGA, meta-GGA and hybrids
- predict the sign of the error of each family for lattices and bonds
- recognize the self-interaction error
- choose a functional and justify it in writing
---
## LDA: each point on its own

The open library Libxc gathers these hundreds of formulas in a single place [@libxc]. Let us start with the simplest.

There is one system for which $E_{xc}$ is known almost exactly: an electron gas of uniform density. David Ceperley and Berni Alder calculated it in 1980, with Monte Carlo simulations [@ceperley1980]. The local density approximation, [[lda]], does the obvious: at each point of the material, use the value of the uniform gas with that density.

:::eq lda-eq

:::deep Where the exponent 4/3 comes from
In the uniform gas, the only distance is the spacing between electrons, $r_s \propto n^{-1/3}$. Exchange is a Coulomb energy, and goes as $1/r_s \propto n^{1/3}$ per electron. There are $n$ electrons per volume, so the energy per volume goes as $n^{4/3}$. The constant, $\tfrac34(3/\pi)^{1/3}$, comes from the exchange integral of plane waves. The potential is the derivative: $v_x = -(3n/\pi)^{1/3}$.
:::

An atom is nothing like uniform, and one would expect a disaster. It is not. For silicon, LDA gives the lattice with an error of 0.5%. It works better than it deserves to because it obeys exact rules: the hole around each electron removes exactly one electron.

## GGA: look at the slope

The next step is to look also at how fast the density varies. The [[gga]] most used in solids is PBE, by John Perdew, Kieron Burke and Matthias Ernzerhof, from 1996. All of its parameters come from exact conditions, and none from fitting to experiments [@pbe1996]:

:::eq pbe-eq

:::sim enhance

PBE makes it cheaper to have edges in the density. Separate atoms have more edges than a molecule or a crystal, so it weakens the bonds that LDA exaggerates. Sometimes it weakens them too much. PBEsol reduces $\mu$ and gets the lattices of solids better, at the expense of the energies of molecules [@pbesol2008].

| Silicon, calculated here | LDA | PBE | measured |
| --- | --- | --- | --- |
| $a$ (Å) | 5.402 | 5.476 | 5.431 |
| $B$ (GPa) | 94 | 87 | 98 |
| gap (eV) | 0.50 | 0.64 | 1.17 |

## More ingredients

Perdew compared the road to Jacob’s ladder: each rung uses more information, costs more and comes closer to the heaven of accuracy.

| Rung | Uses | Examples | Cost |
| --- | --- | --- | --- |
| 1. LDA | $n$ | LDA | 1 |
| 2. GGA | $n, \nabla n$ | PBE, PBEsol | 1 |
| 3. meta-GGA | and the kinetic-energy density | SCAN, r²SCAN | a few |
| hybrids | and the occupied orbitals | PBE0, HSE06 | tens or more |

SCAN obeys all 17 known exact conditions that a functional of that rung can obey [@scan2015], and r²SCAN makes it easier to converge [@r2scan2020]. [[hybrid-functional|Hybrids]] replace part of the approximate exchange with that of Hartree-Fock. In PBE0, a quarter [@pbe0]. In HSE, that quarter applies only at short range, which makes the calculation feasible in solids [@hse2003]:

:::eq hybrid-eq

:::steps Seven molecules, seven methods
1. We calculated with PySCF the energy of splitting H₂, N₂, O₂, F₂, H₂O, CH₄ and CO into atoms.
? The same geometries and the same basis for all, so that only the method changes.
2. Mean error, without sign, against reference values [@mgae109]: Hartree-Fock 3.5 eV; LDA 1.5; PBEsol 0.80; PBE 0.42; SCAN 0.19; PBE0 0.18; B3LYP 0.09.
? The ladder shows. But B3LYP was fitted to molecules like these, and that does not prove it is the best for a metal.
3. The sign matters: Hartree-Fock underbinds all of them; LDA overbinds all of them.
? That is why mixing the two works.
:::

## Three known illnesses

**Self-interaction.** In the H₂⁺ simulator of {ch:many-body}, there is a single electron. Even so, PBE is off by 2.2 eV, too low, when the molecule separates: with half an electron on each side, the approximate exchange discounts more than the repulsion of the electron with itself, and the split comes out too cheap. Perdew and Alex Zunger proposed in 1981 a correction that subtracts this orbital by orbital [@perdewzunger1981]. Common functionals spread electrons too much, and the flaw matters for d and f states, defects and charge transfer [@cohen2008].

**Strong correlation.** The separation of H₂. It returns in {ch:gap-problem}.

**Dispersion.** Two layers of graphite attract because the fluctuations of one respond to those of the other. No local functional sees this, since the clouds hardly touch. The ways out are adding a term $-C_6/R^6$, such as Stefan Grimme’s D3 [@grimme2010], or using non-local functionals such as vdW-DF [@vdwdf2004].

## How to choose

- **Lattice and stability of an ordinary solid:** PBEsol or r²SCAN. PBE, if you need to compare with the literature.
- **Layers, molecules on surfaces:** always add dispersion.
- **Gap and defect levels:** HSE06 or GW.
- **Transition-metal oxides:** DFT+U or a hybrid, and state which U and why.

:::care Choose before seeing the result
Running ten functionals and publishing the one that matched experiment is not predicting, it is cherry-picking. Decide from what is known of similar materials, test a second functional and report both. The difference between them is your best estimate of the uncertainty.
:::

:::story Right energy, wrong density
In 2017, a group tested 128 functionals on atoms and saw that the densities improved until the early 2000s and then got worse, when the fashion became fitting many parameters to the energy alone [@medvedev2017]. In 2021, DeepMind trained a neural network, DM21, with systems of fractional charge, to attack precisely self-interaction and strong correlation [@dm21]. The search is still open, and a discussion among many specialists sums up the directions [@teale2022].
:::

## Exercises

1. From the silicon table, what will be the sign of the error of LDA and PBE for the lattice of aluminium?
2. Calculate the PBE $F_x$ at $s = 1$ and the limit for large $s$.
3. Why does mixing in Hartree-Fock exchange increase the gap?

:::deep Answers
1. LDA usually gives small lattices, and PBE slightly large ones. It is a tendency, not a law.
2. $1 + 0.804 - 0.804/(1 + 0.2195/0.804) = 1.172$. The limit is $1.804$.
3. The occupied electrons stop repelling themselves, and their energies go down. The empty states get no such discount.
:::

## Test what stayed

:::quiz
? A colleague says that PBE has "no empirical parameters". What does that mean?
- That it is exact | It misses the silicon gap by almost half.
+ That its numbers come from theoretical conditions, not from fitting to measurements | Right. That does not guarantee success.
- That it has no numbers | It does: μ and κ, for example.
? You calculate the distance between graphite layers with plain PBE, and they hardly bind. What is missing?
- More k-points | That does not change the missing physics.
- Spin-orbit coupling | It is tiny in carbon.
+ The dispersion forces | Exactly. Add D3 or use a non-local functional.
? Two functionals give 5.40 and 5.48 Å. What do you report?
+ Both, with the name of each, and the difference as the uncertainty | Yes. It is honest and useful.
- Only the one closer to the measurement | That hides the error of the method.
- The average | The average of two errors is not a theory.
:::
