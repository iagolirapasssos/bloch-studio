---
lead: A fridge magnet holds a sheet of paper because trillions of trillions of electrons spin the same way, with nobody giving orders. The reason is not magnetic. It is electric repulsion added to the Pauli principle.
- tell a diamagnet, a paramagnet and a ferromagnet apart
- use the Curie law and the Brillouin curve
- explain why exchange aligns the spins
- read a hysteresis loop
---
## Almost everything responds, but weakly

Apply a field $H$ to a material and measure the magnetization $M$. The ratio is the [[susceptibility]] $\chi$. There are three behaviours:

- **Diamagnet**, small and negative $\chi$: the material moves away from the magnet. Water, copper, silicon, you.
- **Paramagnet**, small and positive $\chi$: there are free spins, which the field aligns a little and heat disorders.
- **Ferromagnet**, magnetization even **without** a field: iron, cobalt, nickel.

:::care Without quantum mechanics, nothing
By classical physics, the magnetization of any material in equilibrium is **zero**, always. The magnetic field does no work, and drops out of the energy count. Niels Bohr and Hendrika van Leeuwen proved it separately. Every magnet is a quantum object.
:::

## Free spins

An ion with spin $S$ has $2S+1$ levels in a field, separated by $g\mu_BB$. The Boltzmann distribution decides how many ions are in each. The result depends only on $B/T$.

:::eq curie-law

In 1952, Warren Henry measured salts of chromium, iron and gadolinium near liquid helium, in fields of up to 5 tesla [@henry1952]. All the points of each ion fell on a single curve, with the ceiling at 3, 5 and 7 Bohr magnetons: the number of unpaired electrons.

:::sim paramag

## What aligns the spins

:::steps It is not the force between magnets
1. Two magnets of one magneton, 2.5 Å apart, interact with $\mu_0\mu_B^2/4\pi r^3 = 5.5\times10^{-25}$ J.
? Divided by $k_B$, that is 0.04 K. Any heat above that disorders them.
2. Iron stays ordered up to 1043 K [@wikicurie].
? A factor of twenty thousand is missing. The force must be another.
3. In 1928, Werner Heisenberg saw that it was **exchange** [@heisenberg1928]: two electrons with the same spin avoid each other, and so repel less.
? It is the calculation of the chapter {ch:identical-particles}. The energy is electric, of the order of electronvolts.
:::

:::eq heisenberg-h

With $J > 0$ neighbours are parallel. With $J < 0$, opposite: this is the [[antiferromagnet]], whose total magnetization is zero. In oxides this is the usual sign, because electrons gain energy by hopping over the oxygen, and they hop only where there is room for their spin. This is **superexchange**, proposed by Hendrik Kramers in 1934 and developed by Philip Anderson in 1950 [@anderson1950]. The alternating order was seen in 1949, with neutrons, in manganese oxide: new Bragg peaks appeared, from a cell twice as large [@shull1949].

In iron the magnetic electrons also conduct, and the calculation is done with bands. Flipping spins costs kinetic energy, because higher states must be occupied, and saves repulsion. It pays when there are many states at the Fermi level. This is the Stoner criterion, $I\,g(E_F) > 1$, and it explains why the magnets are precisely the metals with a narrow peak of $3d$ electrons there.

The loss of order when hot is the phase transition of the chapters {ch:phase-transitions} and {ch:ising-2d}.

## Why a nail is not a magnet

If iron orders itself, why does a nail not attract another? Because it divides into **domains**, each fully aligned, pointing in different directions. That way the field does not leave the material, and saves energy. An external field makes the favourable domains grow. For the nail to remember, they must not go back.

The simplest model of this memory is that of Edmund Stoner and Peter Wohlfarth, of 1948 [@stoner1948]: a grain too small to divide, with a preferred direction, the **anisotropy**. Turning the magnetization requires going over a barrier.

:::sim hyst

A **soft** material, for transformers, wants a thin loop. A **hard** one, for motors, wants a wide and tall loop. The champions join iron, which gives the moment, with rare earths, which give the anisotropy, such as Nd₂Fe₁₄B [@coey2011].

## Spin waves

Flipping one spin alone is expensive: it fights with all its neighbours. It is cheaper to spread the deviation over many, each turned a little. It is a wave, and its quantum is the [[magnon]].

:::eq magnon-eq

:::sim magnon

Since long waves cost almost nothing, heat always creates some, and the magnetization falls as $T^{3/2}$ already in the cold. In two dimensions there are so many that they would destroy the order at any temperature, if all directions were equal. CrI₃ has a single layer and is a magnet up to 45 K, because its anisotropy imposes a minimum cost on the waves [@huang2017].

## Magnetism today

- **Giant magnetoresistance.** In 1988, Albert Fert's group stacked thin layers of iron and chromium and saw the resistance fall by almost half when a field aligned the iron layers [@baibich1988]. Peter Grünberg found the same. By 1997 it was reading hard disks [@nobel2007].
- **Skyrmions.** Whirls of spin that a smooth deformation cannot undo. In 2009 they were seen forming a lattice in MnSi [@muhlbauer2009].
- **Altermagnets.** A third kind of order: zero total magnetization, as in the antiferromagnet, but with bands split by spin, as in the ferromagnet [@smejkal2022]. In 2024 this splitting was measured by photoemission in MnTe [@krempasky2024].

## Exercises

1. What fraction of saturation does a Gd³⁺ salt reach at 300 K in 5 tesla? Use the Curie law, with $J = 7/2$ and $g = 2$.
2. In a powder of Stoner-Wohlfarth grains, with axes in all directions, why is the remanence 1/2?
3. You calculate MnO by DFT with a two-atom cell and get a ferromagnet. What is wrong?

:::deep Answers
1. $M/M_s = g(J+1)\mu_BB/3k_BT = 2\times4.5\times0.672\times(5/300)/3 = 3.4\%$.
2. Without a field, each grain returns to its axis, on the side of the field. The average of $\cos\theta$ over half a sphere is $\int_0^{\pi/2}\cos\theta\sin\theta\,d\theta = 1/2$.
3. The cell has a single manganese, and when repeated it can only give equal spins. Use a cell with at least two, and compare the energies.
:::

## Test what stayed

:::quiz
? Which energy keeps the spins of iron aligned?
- The force between tiny magnets | It loses to heat above 0.04 K.
+ Electric repulsion, reduced when the spins are equal | Right: it is exchange.
- Gravity | It is negligible between electrons.
? Does a perfect antiferromagnet stick to the fridge?
+ No: the moments cancel, although there is order | Exactly.
- Yes, more strongly than iron | No moment is left.
- Only when hot | When hot the order vanishes.
? For the core of a transformer, you want a hysteresis loop that is...
- wide | Each turn would spend the area of the loop as heat.
- nonexistent | Without ferromagnetism the core does not help.
+ thin and tall | Yes: much magnetization, little loss.
:::
