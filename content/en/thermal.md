---
lead: A crystal of perfect springs would not expand, and would conduct heat with no resistance. Everything interesting in this chapter comes from the imperfection of the springs. And silicon, in the cold, does the opposite of what is expected.
- explain expansion by the asymmetry of the well
- use the Grüneisen parameter, even when it is negative
- estimate the thermal conductivity of a crystal
- identify what slows phonons at each temperature
---
## The spring that is not symmetric

Pushing two atoms together is hard; pulling them apart gets easy after a certain point. The energy well is steep on one side and gentle on the other. A hot atom wanders more, and spends more time on the gentle side. The average distance grows.

:::sim anharm

:::steps How far the average moves
1. Near the bottom, $V(x) \approx \tfrac12Kx^2 - \tfrac13 g x^3$.
? The cubic term is the asymmetry. With $g > 0$, the outer side is softer.
2. The average force is zero: $\langle -Kx + gx^2\rangle = 0$.
? A bound atom does not leave, so the force cancels over time.
3. $\langle x\rangle = \dfrac{g}{K}\langle x^2\rangle \approx \dfrac{g\,k_BT}{K^2}$.
? Equipartition gives $K\langle x^2\rangle = k_BT$. The expansion grows with $T$, and vanishes if $g = 0$.
:::

This is [[anharmonicity]]: everything a parabola does not describe.

## One number for the whole crystal

In a crystal, the right question is: **how does the frequency of each mode change when the volume changes?** Eduard Grüneisen answered it in 1912 with a number without units [@gruneisen1912], the [[gruneisen]].

:::eq gruneisen-eq

The logic is economic. Stretching costs elastic energy, measured by $B$. But if stretching softens the modes ($\gamma > 0$), they become easier to fill with heat, and the entropy gains. The volume settles where the two balance.

:::check Silicon at 300 K
With $\alpha = 2.62\times10^{-6}$/K, $B = 98$ GPa, $V = 12.06\ \mathrm{cm^3/mol}$ and $C_V = 20.0$ J/(mol K), one gets $\gamma = 3BV\alpha/C_V = 0.46$. It is small: in many solids it lies between 1 and 3. Something in silicon pulls the other way.
:::

## The crystal that shrinks when heated

Between about 18 and 120 K, silicon **shrinks** when heated [@swenson1983]. Physicists of the German metrology institute measured this with interferometry in 2015, with an uncertainty of one part in a billion per kelvin [@middelmann2015].

:::sim siexpand

:::steps The explanation is in a previous chapter
1. We calculated the phonons at three lattices. The optical one at $\Gamma$ gives $\gamma = +0.96$: stretching softens it.
? It is the common behaviour, that of the asymmetric spring.
2. The transverse acoustic one at X gives $\gamma = -2.3$: stretching **hardens** it.
? It is like a guitar string: when stretched, it vibrates sideways faster.
3. In the cold, only these low-frequency modes are awake.
? The average of $\gamma$ becomes negative, and the crystal shrinks. When hot, the optical ones wake up and win.
:::

Our calculation gets the sign and the range right with no fitting, and overshoots at 300 K, with 3.3 against 2.6.

:::care Being right for the wrong reason
This method, the **quasi-harmonic** one, changes frequencies only through the volume. In 2018, Dennis Kim and colleagues measured the phonons of silicon from 100 to 1500 K and saw that the shifts of each mode contradict that idea, many with the wrong sign [@kim2018]. The quasi-harmonic method gets the total expansion right because the errors cancel in the sum. A right result does not prove the mechanism.
:::

There are materials that shrink over almost the whole range in which they exist. ZrW₂O₈ does so from 0.3 to 1050 K, equally in all directions [@mary1996].

## A gas of phonons

In an insulator, heat rides on the phonons. The calculation is that of a gas: capacity to carry, speed and distance between collisions.

:::eq kappa-gas

But why would they collide? With perfect springs waves pass through each other unseen. It is the cubic term that lets two phonons become one, or one become two. And not every collision gets in the way.

- **Normal collision:** $\mathbf k_1 + \mathbf k_2 = \mathbf k_3$. The flow goes on in the same direction, only shared differently.
- **[[umklapp]] collision:** the sum leaves the Brillouin zone, and the lattice returns a $\mathbf G$. The resulting phonon moves **backwards**. This is the one that creates resistance, as Rudolf Peierls showed in 1929 [@peierls1929].

:::sim kappasi

:::steps The three regions of the curve
1. **Very cold:** $\kappa$ grows as $T^3$.
? The phonons stop only at the walls. The mean free path is the size of the sample, and what changes is the heat capacity.
2. **At the peak:** isotopes rule.
? An atom 4% heavier is a stone in the way. In almost pure ²⁸Si silicon, the peak, close to 26 K, measures about 8 times that of the natural one; at 300 K, only 10% more [@kremer2004].
3. **Hot:** $\kappa$ falls as $1/T$, approximately.
? The number of phonons grows with $T$, and with it that of umklapp collisions.
:::

The screen uses Joseph Callaway's model of 1959, without the term for normal collisions [@callaway1959]. The isotope brake came from theory, and the umklapp one was fitted to natural silicon near 300 K. Notice that it underestimates the gain from purity at the peak: 4 times, against 8. Simple models teach, and also tell where they stop.

## Conducting too much, conducting too little

**To cool a chip,** one wants a huge $\kappa$: light atoms, stiff bonds, a pure isotope. Diamond of 99.9% ¹²C reached 41,000 W/(m K) at 104 K [@wei1993].

**To make electricity from heat,** one wants the opposite: a material that conducts electrons and blocks phonons. In 2014, Li-Dong Zhao and colleagues showed that SnSe crystals have ultralow thermal conductivity, and perform very well as thermoelectrics [@zhao2014].

:::story A prediction that became a crystal
In 2007, David Broido and colleagues calculated the conductivity of silicon and germanium with no fitted parameter, within 5% [@broido2007]. In 2013, with the same method, Lucas Lindsay, Broido and Thomas Reinecke predicted that boron arsenide, a compound nobody was looking for, would rival diamond, above 2000 W/(m K) [@lindsay2013]. Five years later, Joon Sang Kang and colleagues grew crystals that were good enough and measured 1300 [@kang2018]. Less than predicted, and still more than any metal. That is how theory and laboratory push each other.
:::

## Exercises

1. A 20 m steel rail has $\alpha = 12\times10^{-6}$/K. How much does it grow between 10 and 45 °C?
2. With $\kappa = 144$ W/(m K), $C = 1.65\times10^6\ \mathrm{J/(m^3K)}$ and $v = 6400$ m/s, what is the mean free path in silicon? What happens in a 20 nm wire?
3. Why does an umklapp collision require at least one phonon with large $k$, and what does that do to the conductivity in the cold?

:::deep Answers
1. $20\times12\times10^{-6}\times35 = 8.4$ mm.
2. $\ell = 3\kappa/Cv = 41$ nm. In a 20 nm wire the phonons hit the wall first, and $\kappa$ plunges.
3. The sum must leave the zone, which does not happen with two short vectors. In the cold, modes of large $k$ are frozen, umklapp vanishes as $e^{-C/T}$, and the conductivity shoots up until the walls limit it.
:::

## Test what stayed

:::quiz
? A crystal with a perfectly parabolic well is heated. What happens to its size?
- It grows more than usual | The asymmetry that pushes outwards is missing.
+ Nothing: the atoms vibrate more, about the same point | Right.
- It shrinks | Shrinking also requires anharmonicity.
? Why does purifying the isotopes of silicon hardly help at 300 K?
+ Because there the main brake is collisions between phonons | Exactly. The smaller brake goes, and the larger one stays.
- Because the isotopes evaporate | They are ordinary atoms of the crystal.
- Because heat travels on the electrons | In pure silicon it travels on the phonons.
? The quasi-harmonic calculation reproduced the measured expansion. What can be concluded?
- That the mechanism is proven | In silicon, the modes measured one by one contradict it.
- That there is no need to measure more | It is the opposite.
+ That the sum of the effects came out right; the mechanism asks for a test of its own | Yes.
:::
