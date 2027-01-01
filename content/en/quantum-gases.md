---
lead: The air in this room and the electrons in this wire are both gases. The first obeys the physics of 1870, and the second does not obey it at all. A single number separates the two worlds. And when that number grows in a gas of bosons, the atoms do something that no classical intuition predicts.
- decide with a one-line calculation whether a gas is classical or quantum
- explain why the electrons in metals are quantum at room temperature
- say what a Bose-Einstein condensate is and why it appears without attraction
- calculate the critical temperature in a trap
---
## The quantum size of a particle

A particle at temperature $T$ has a typical speed, and therefore a typical wavelength. It is the [[thermal-wavelength]]:

:::eq thermal-wavelength

Think of it as the size of the blur that each particle occupies. If the blurs are much smaller than the distance between them, each particle is a little ball with its own address, and classical physics is enough. If they touch, the question "which particle is which?" loses its meaning, and you have to count the quantum way.

The number that decides is $n\lambda_T^3$: how many particles fit in one blur.

:::steps Air, electrons and cold atoms
1. Nitrogen at 300 K and 1 atm: $\lambda_T = 1{,}9\times10^{-11}\ \mathrm{m}$, and the molecules are $3{,}4\times10^{-9}\ \mathrm{m}$ apart.
? The density comes from $n = P/k_BT = 2{,}45\times10^{25}\ \mathrm{m^{-3}}$. The typical distance is $n^{-1/3}$.
2. $n\lambda_T^3 = 1{,}7\times10^{-7}$. Air is classical with plenty to spare.
? That is why $PV = Nk_BT$ works so well with no quantum mechanics at all.
3. Electrons in copper at 300 K: $\lambda_T = 4{,}3\ \mathrm{nm}$, and the distance between them is $0{,}23\ \mathrm{nm}$. The result is $n\lambda_T^3 \approx 6750$.
? The electron is about 51 thousand times lighter than the nitrogen molecule, and the mass is under the root.
4. Rubidium-87 atoms at 100 nK: $\lambda_T = 0{,}59\ \mathrm{\mu m}$.
? That is comparable to the size of visible light. Whole atoms become waves that touch, provided you manage to cool them that far.
:::

## What each family does with the cold

When the blurs touch, the nature of the particle takes over. The two occupation formulas have already appeared in {ch:statistics}, and they differ by one sign.

**Fermions** do not share states. On cooling, they stack up, one per state, up to the Fermi energy. Even at absolute zero there are fast electrons, and that haste creates a pressure that does not depend on temperature. It helps to explain why metals resist compression and what holds up a white dwarf star [@tongstat].

**Bosons** do the opposite. The chance of a boson entering a state goes up with the number already there. With photons, this is the radiation of a hot body and the laser. With atoms, it leads to something stranger.

## A phase transition without forces

Take a gas of bosons with no interaction at all and cool it. The excited states can only hold a limited number of atoms: the sum of the occupations has a ceiling, because the chemical potential cannot exceed the energy of the lowest level. The ceiling comes down with temperature. When it falls below the number of atoms, the surplus has nowhere to go. All of it goes to the lowest level. This is the [[condensate]].

It is not that the atoms all sit nearly still for lack of energy. At 100 nK, in an ordinary trap, $k_BT$ is still more than ten times the spacing between levels. Even so, a huge fraction gathers in just one of them.

In experiments, the gas is held in a trap that behaves like a spring. For many atoms the calculation gives [@dalfovo1999]:

:::eq bec-trap

:::steps The temperature of a real experiment
1. In a trap with spacing $\hbar\omega/k_B = 9\ \mathrm{nK}$ there are 40 000 atoms. The numbers are from one of the first experiments in Boulder, quoted in the review by Dalfovo and colleagues [@dalfovo1999].
? Writing the energy in nanokelvin saves several powers of ten.
2. $(1/\zeta(3))^{1/3} = 0{,}9405$ and $40\,000^{1/3} = 34{,}2$.
? The constant $\zeta(3) = 1{,}202$ comes from adding up the number of atoms in all the excited levels.
3. $T_c = 0{,}9405\times9\times34{,}2 = 289\ \mathrm{nK}$.
? The review quotes about 300 nK for the same case. It is 32 times the level spacing.
4. At half that temperature, the condensed fraction is $1 - 0{,}5^3 = 0{,}875$.
? Seven out of every eight atoms in the same quantum state.
:::

:::sim bec

Start with 10 000 atoms and take the temperature below the critical one. Then reduce the gas to 100 atoms. The dashed line, the formula, has a corner. The dots, the exact sum, do not. This is the first time this appears in the book, and it will appear many more: **a phase transition is truly sudden only in an infinite system**. In a finite system it is a curve that gets ever tighter.

:::story Seventy years of waiting
The prediction is Albert Einstein's, building on an idea of Satyendra Nath Bose about photons, in the mid 1920s. The first observation in a dilute gas came in 1995, with rubidium [@anderson1995]. What was missing was the technique to get so cold without the gas turning solid.
:::

## And solids?

This chapter seems far from crystals, but it is the foundation of half the book. The electrons of a metal are a Fermi gas, the subject of {ch:sommerfeld}. The vibrations of a crystal are a gas of bosons, the phonons. The light inside a semiconductor laser is another. And a superconductor is, in a way, a condensate made of pairs of electrons, with the essential difference that there the interactions matter.

:::care The ideal gas and the real gas
The formula above neglects the interactions between atoms. In dilute gases they shift $T_c$ by a few per cent and change the size and shape of the cloud considerably. In liquid helium, where the atoms touch, the ideal calculation serves only as a guide. Saying in which limit a formula holds is part of the answer.
:::

## Test what stayed with you

:::quiz
? A gas has nλ³ much smaller than 1. What does that mean?
+ The particles are far apart compared with their quantum size | Right. Classical counting is enough.
- The gas is close to absolute zero | It is the other way round: cooling makes λ larger.
- The particles are fermions | The condition applies to any kind.
? Why are the electrons in copper quantum at 300 K, and air not?
- Because they are charged | Charge does not enter nλ³.
+ Because they are very light and very close together | Yes. Both factors raise nλ³.
- Because copper is a crystal | The argument also holds for a liquid metal.
? What causes Bose-Einstein condensation in an ideal gas?
- The attraction between atoms | The ideal gas has none.
- A complete lack of thermal energy | k_BT is still much larger than the level spacing.
+ The limit on how many atoms fit in the excited states | That is it. The surplus goes to the lowest level.
:::
