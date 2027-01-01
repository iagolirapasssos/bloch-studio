---
lead: What if a spin could have three colours, or ten? What if it were an arrow that turns? Two small changes to the Ising model alter the kind of transition. In one of them, order jumps. In the other, the transition happens without any order existing at all, and it earned a Nobel prize.
- calculate the critical temperature of the Potts model for any q
- recognize a first-order transition in a histogram
- explain what a vortex is and why vortices break free
- say what is different about a topological transition
---
## More than two options

In the Potts model, each site has one of $q$ colours. Neighbours of the same colour save $J$, and different colours are all equally different:

:::eq potts

With $q = 2$ it is the Ising model in disguise. With $q = 3$ it describes, for example, atoms resting on graphite that can choose between three equivalent positions. The model received a long review by F. Y. Wu in 1982 [@wu1982], still the front door today. Outside physics, the same idea serves to simulate grains in a metal, cells in a tissue and regions in an image.

The exact critical temperature comes from duality, as in Ising. Watch the factor of 2: because of the definition, $T_c$ for $q = 2$ here is 1.1346, half the value 2.269.

## The fifth colour changes everything

With more colours there are more ways of being disordered, and only $q$ of being ordered. Entropy gains strength. For large $q$, the passage stops being continuous and the system jumps.

On the square lattice the border is known: continuous up to $q = 4$, first order from $q = 5$ on. Physicists have known this since the 1970s. The complete mathematical proofs are recent: Hugo Duminil-Copin and collaborators showed the continuity for $q$ from 1 to 4 [@duminil2017] and the jump for $q > 4$ [@duminil2016]. The first author received the Fields Medal in 2022.

:::sim potts

With $q = 3$ at $T_c$, the histogram of the energy is one broad hill. Change to $q = 10$ and press "Shuffle". The lattice stays disordered, and the hill sits to the right of the dashed line. Now press "One colour only" at the same temperature: the system stays ordered, and the hill appears on the left. At $T_c$ both situations are equally good, and each one is stable for a long time. The two hills are the two phases. With patience, you will see the lattice jump from one to the other.

:::steps How strong is the jump?
1. With $q = 10$, $T_c = 1/\ln(1 + \sqrt{10}) = 0{,}7012$.
? The logarithm grows slowly: five times more colours lower $T_c$ from 1.13 to 0.70.
2. The mean of the energies of the two phases at $T_c$ is exact: $-(1 + 1/\sqrt{q})J$. For $q = 10$, $-1{,}316J$.
? It also comes from duality. It is the dashed line in the plot.
3. The simulation with $q = 10$ stays on one side or the other of that line, and almost never on it.
? A mean value that never occurs is the clearest sign of first order.
4. For $q = 5$ the jump exists, but the correlation length reaches thousands of sites.
? It grows as $\exp(\pi^2/\sqrt{q-4})$ when $q$ approaches 4 [@duminil2016]. At $q = 5$ that is of the order of $e^{9{,}9} \approx 2\times10^4$, up to a constant in front. On any lattice that fits on your screen, the transition looks continuous. **Here, the computer deceives.**
:::

## Arrows that turn

Now let the spin be an arrow in the plane, at any angle. This is the XY model:

:::eq xy

It describes magnets in which the spins lie in a plane, films of superfluid helium and thin superconductors, because in all three the state is given by an angle.

If each arrow turns a tiny bit relative to its neighbour, the cost is minute. Long waves of rotation exist at any temperature and, in two dimensions, they are enough to destroy the order. The Mermin-Wagner theorem says that the magnetization is zero at any temperature above zero [@tongsft]. It looked like the end of the story: no order, no transition.

## Whirlpools

In 1973 John Michael Kosterlitz and David Thouless showed that there is a transition, and that it breaks no symmetry [@kosterlitz1973]. Similar work had been done earlier by Vadim Berezinskii, which is why it is called BKT. The main character is the [[vortex]]: a point around which the arrows make a full turn. It cannot be undone by turning arrows little by little, just as you cannot undo a knot simply by pulling the rope.

:::steps The calculation that fits on a napkin
1. At a distance $r$ from the centre, the arrows turn by $2\pi$ along a circle of length $2\pi r$. The cost of a vortex in a system of side $L$ is $\pi J\ln(L/a)$.
? The energy per area falls as $1/r^2$, and its integral over the plane gives a logarithm. $a$ is the lattice spacing.
2. It can be in $(L/a)^2$ places: the entropy is $2k_B\ln(L/a)$.
? It is the argument of the domain walls, now with a point in two dimensions.
3. $\Delta F = (\pi J - 2k_BT)\ln(L/a)$.
? Energy and entropy grow with the **same** logarithm. The sign of the bracket decides everything.
4. Free vortices appear above $k_BT = \pi J/2 = 1{,}57J$.
? The value measured in simulations is $J/1{,}1199 = 0{,}893J$ [@hasenbusch2005]. The estimate is off because the pairs of vortices already present soften the system.
:::

Below the transition, vortices only exist in pairs of opposite senses, close together, which cancel when seen from afar. Above it, the pairs separate and scramble everything.

:::sim xy

Press "Shuffle" at $T = 0{,}3$ and watch. Vortices are born by the dozen, meet their partners and vanish. The last pair sometimes takes very long. Then take the temperature to 1.2: the pairs break apart and never stop being born.

## The fingerprint

Which quantity should be measured, if the magnetization is zero on both sides? The [[stiffness]] $\Upsilon$, the cost of twisting the whole system. It is positive in the cold phase and zero in the hot one, and it does not reach zero gradually. It jumps, from a value fixed by the temperature itself:

:::eq kt

No constant of the material appears in the ratio. In a film of helium, $\Upsilon$ is proportional to the density of the superfluid, and the jump was measured in the 1970s. In the simulation, compare the last two readouts: at 0.85 the stiffness is still above the universal line, and at 1.0 it is already below it. In an infinite lattice it would be exactly zero.

The cold phase is strange too. The correlations neither stay constant, as in an ordered phase, nor fall as an exponential, as in a disordered one. They fall as a power, across the whole range below the transition. It is as if the entire system stood still at a critical point. And the correlation length, approached from above, diverges faster than any power, as $\exp(c/\sqrt{T - T_{KT}})$ [@tongsft].

:::story From a film of helium to a magnet
Kosterlitz and Thouless shared the 2016 Nobel prize with Duncan Haldane, for topological phases and transitions. The idea of counting turns instead of measuring order is the same one that organizes the materials of the chapter {ch:topology}. In 2021 a group grew a single layer of CrCl₃ in which the spins lie in the plane, and observed the behaviour of an XY magnet, with signs of a finite-size BKT transition [@bedoya2021].
:::

## Test what stayed with you

:::quiz
? The histogram of the energy has two separate hills, and the lattice spends a long time in each. What does that indicate?
+ A first-order transition | Right. They are the two phases coexisting.
- A continuous transition | There the histogram is a single broad hill.
- Too few samples | More samples would make the two hills sharper.
? In the XY model in two dimensions, below the transition, the magnetization of an infinite system is...
- 1 | Only at absolute zero.
- 1/8 | That number is an Ising exponent.
+ zero | That is it. Long waves destroy the order, and even so there is a transition.
? What happens at the BKT transition?
- The spins all come to point the same way | Never, at finite temperature.
+ Pairs of vortices separate | Yes. The energy and entropy of a vortex grow with the same logarithm.
- The number of colours goes above four | That belongs to the Potts model.
:::
