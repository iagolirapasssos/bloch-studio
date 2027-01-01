---
lead: In a row of spins there is no order. In a plane there is. Between the two lies the most famous exact solution of statistical physics, and the best chance there is of watching a phase transition happen, because it fits on your screen.
- locate the exact critical temperature of the square lattice
- explain the duality argument
- compare a simulation with the exact solution
- recognize the model in materials one atomic layer thick
---
## What changes with one more dimension

The model is the same as in {ch:ising-1d}. Only the lattice changed: now each spin has four neighbours on a grid. The argument about walls already warned that this is enough. To flip an island of side $L$, you pay for a whole boundary and not for two points. When it is cold that is too expensive, and order survives.

So there is a temperature at which it is lost. Which one?

## Duality: guessing without solving

In 1941 Hendrik Kramers and Gregory Wannier found the answer without calculating the partition function [@kramers1941]. The argument is beautiful and short.

When it is cold, the important arrangements are a few islands in an ordered sea, and the sum is organized by the outlines of the islands. When it is hot, the sum is organized by closed loops of bonds. Drawn on paper, the two sets are the same figures, one on the grid and the other on the grid shifted by half a square. So a hot system equals a cold one, with the couplings exchanged by $\sinh 2K\,\sinh 2K^* = 1$. This is [[duality]].

:::steps From symmetry to the number
1. If there is a single critical temperature, it must be its own image: $K^* = K$.
? If there were a singularity at $K$ and its image were somewhere else, there would be two transitions and not one.
2. Then $\sinh^2 2K_c = 1$, or $\sinh 2K_c = 1$.
? Just put $K^* = K$ in the relation.
3. $2K_c = \ln(1 + \sqrt2) = 0{,}8814$.
? It is the inverse hyperbolic sine of 1.
4. $k_BT_c/J = 1/K_c = 2{,}269$.
? Mean field gave 4. The truth is little more than half.
:::

:::eq onsager-tc

Step 1 assumes that there is only one transition. The person who proved that it exists, and calculated the whole free energy, was Lars Onsager, in 1944 [@onsager1944]. The solution goes through a transfer matrix of size $2^L$, which he managed to diagonalize.

## What the exact solution says

The energy does not jump at $T_c$: the transition is continuous. The heat capacity grows without limit, but very slowly, as a logarithm. And the magnetization below $T_c$, published by Chen Ning Yang in 1952 [@yang1952], is:

:::eq yang-m

The exponent $1/8$ is small, and it does something surprising. At $T = 2{,}2$, only 3% below the critical value, the magnetization is still 0.785. It only collapses at the very end.

| $T$ | exact $m$ |
|---|---|
| 1.5 | 0.986 |
| 2.0 | 0.911 |
| 2.2 | 0.785 |
| 2.26 | 0.613 |
| 2.269 | 0.377 |
| $T_c = 2.26919$ | 0 |

## On your screen

:::sim ising

Follow this script, without hurrying:

1. At $T = 1{,}5$, press "Shuffle". Patches appear, grow and swallow each other. Sometimes the system stops in two stripes, and stays like that for a long time. That is not equilibrium; it is the road to it.
2. Go up to $T = 3{,}5$. The picture becomes a drizzle. The measured energy matches the exact one, in brackets, within a few seconds. The magnetization stays slightly above zero, because the lattice is finite.
3. Set $T = 2{,}27$ and wait. There are patches of every size, inside other patches. The magnetization wanders without making up its mind, and the measured mean does not match the exact one. It is not a fault: the lattice is finite, and the simulation has become slow.
4. Still there, switch from Metropolis to Wolff. The whole picture changes at every frame. The difference between the two algorithms is the subject of {ch:criticality}.
5. At $T = 1{,}8$, with everything aligned upwards, take the field to $-0{,}1$. The system resists. Suddenly a downward patch passes a certain size and takes everything. This is how a droplet forms in a vapour, and how a magnetic disk loses a bit.

:::check Is the program right?
This code was compared with the exact solution. On a lattice of $48\times48$, with 1500 sweeps, we obtained at $T = 1{,}8$ energy $-1{,}8586$ (exact: $-1{,}8593$) and magnetization 0.9564 (exact: 0.9569). At $T = 2{,}1$, energy $-1{,}663$ (exact: $-1{,}662$). The test runs again at every change of the site.
:::

:::care A small lattice has no corner
On a finite lattice, the mean magnetization with its sign is zero at any temperature, because, given time, the whole system switches sides. That is why we measure $|m|$. And $|m|$ never reaches zero above $T_c$: it stays around $1/L$. Whoever reads the plot without knowing this finds order where there is none.
:::

## The model left the page

For decades, magnets of a single layer existed only on paper or stuck to the surface of another crystal. In a plane, spins free to turn in any direction cannot order above absolute zero, a result known as the Mermin-Wagner theorem [@tongsft]. With short-range interactions, the way out is for the crystal to prefer an axis. Two directions are then left, and the transition becomes of the Ising type.

In 2016 a Korean group showed that FePS₃ keeps its magnetic order down to one layer, with a temperature of about 118 K, almost the same as in the thick crystal, and compared the data with Onsager's solution [@lee2016]. In 2017 came CrI₃: a single layer is an Ising magnet up to 45 K, against 61 K in the crystal [@huang2017]. Today these materials are candidates for memories and for devices in which a voltage controls magnetism, a topic of {ch:two-d}.

:::care A model is not a material
CrI₃ is not a square lattice, and its spins are not literally $\pm1$. What carries over from the model to the material is the general behaviour, such as the kind of transition. The critical temperature does not. It depends on the real couplings, which today are calculated with density functional theory and fed into a simulation like the one above.
:::

## Test what stayed with you

:::quiz
? Duality links...
- up spins and down spins | That is the flip symmetry, which is another one.
+ the system at high temperature and the system at low temperature | Right. The point that is its own image is the critical one.
- lattices of different sizes | That is the business of finite-size scaling.
? At T = 2.2, only 3% below the critical value, the exact magnetization is...
+ 0.785 | Yes. With exponent 1/8 it only collapses at the end.
- about 0.17 | It would be something like that with exponent 1/2.
- zero | Only at T_c and above.
? Why does a one-layer magnet need a preferred axis?
- To become stronger | Strength is not the question.
- Because one layer has few atoms | A large layer has plenty of atoms.
+ Because in two dimensions spins free to turn do not order above zero kelvin | That is it. The axis turns the continuous case into the Ising one.
:::
