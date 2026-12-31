---
lead: Close the bonds of a network at random, one by one. For a long time nothing happens. Then, suddenly, there is a path from end to end. Percolation is the simplest phase transition there is, and its version with time describes epidemics, fires and the onset of turbulence.
- define the percolation threshold and the order parameter
- use the exact exponents of two dimensions
- explain what an absorbing state is
- say what the directed percolation class is and where it was measured
---
## When a path appears

Paint each square of a sheet black with probability $p$. Neighbouring black squares form islands. For small $p$ there are only small islands. For large $p$, one island takes almost everything. On an infinite sheet there is an exact value at which it appears: the threshold $p_c$. This is the problem of [[percolation]].

There is no energy, temperature or force. Even so, there is a complete [[phase-transition|phase transition]]. The [[order-parameter]] is $P_\infty$, the chance that a square belongs to the infinite island. The typical size of the finite islands plays the role of the [[correlation-length]].

:::sim perc

Drag $p$ slowly between 0.55 and 0.65 on the largest lattice. The highlighted island grows in jumps, swallowing its neighbours, and changes colour when it joins top to bottom. Draw again several times at $p = 0{,}593$: about half of the lattices have a path, and half do not.

:::steps Where the threshold is
1. In a row, a single hole cuts the path. The chance of there being none in $N$ sites is $p^N$. So $p_c = 1$.
? It is the same fate as the Ising chain: in one dimension there is no transition.
2. On a tree where each point has $z$ neighbours, each point reached opens $z - 1$ new paths, and $p(z-1)$ go on, on average. The threshold is $p_c = 1/(z - 1)$.
? With fewer than 1 descendant on average, the family dies out. It is the calculation of the reproduction number of an epidemic.
3. Joining the edges of the grid, and not its squares, $p_c = 1/2$ exactly.
? It comes from a duality: either there is a path of open bonds from top to bottom, or there is a barrier of closed ones from left to right.
4. For the squares of the grid, no formula is known. The best value is $0{,}592\,746\,050\,792\,10(2)$ [@jacobsen2015].
? Fourteen places, from an exact method applied to ever wider strips. A problem a child can state, with no closed solution.
:::

## Exponents that can be proved

The threshold depends on the lattice. The exponents do not. In two dimensions they are fractions:

:::eq percolation

In 2001 Stanislav Smirnov and Wendelin Werner proved them for the triangular lattice [@smirnov2001], starting from random curves that describe the edges of the islands. The value $\beta = 5/36 = 0{,}139$ is so small that the infinite island, as soon as it appears, already fills a good part of the sheet.

:::idea Percolation and Potts
Percolation is the Potts model in the limit $q \to 1$. The link looks like a trick, but it is useful: the clusters that Wolff and Swendsen-Wang flip are exactly islands of a percolation built on top of the spins. The Potts transition is the percolation of those clusters.
:::

In materials this is practical. Mix graphite into plastic. Below a certain share, the mixture insulates. A little above it, it conducts. Whoever designs a conducting paint, a battery electrode or a film of nanotubes is looking for a percolation threshold.

## When the path only goes forward

Now give the bonds a direction, and call that direction time. Each active point tries to activate its neighbours at the next instant. This is *directed percolation*. It serves as a model for a rumour, a fire, a virus.

:::sim contagion

One detail changes everything. If at some instant no point is active, none ever becomes active again. It is an [[absorbing-state]]: you go in and do not come out. No system at thermal equilibrium has such a state, because detailed balance demands that every door open both ways. So this is a phase transition **genuinely out of equilibrium** [@hinrichsen2000].

Exactly at the threshold, the activity neither disappears quickly nor settles. It falls as a power:

:::eq directed-decay

:::check Does our program get the exponent right?
We ran 12 draws of a lattice with 8000 points, at the known threshold $p_c = 0{,}644\,700\,185(5)$. The fall between times 50 and 1000 gave $\delta = 0{,}158$. Iwan Jensen's value, from series expansions, is $0{,}159\,464(6)$ [@jensen1999]. Directed percolation in $1+1$ dimensions has no exact solution, although it looks simpler than 2D Ising.
:::

| | Islands in 2D | Directed in 1 + 1 |
|---|---|---|
| Threshold (bonds, square grid) | 1/2 | 0.6447 |
| $\beta$ | 5/36 | 0.2765 |
| Length in space | 4/3 | 1.0969 |
| Length in time | none | 1.7338 |
| Exponents proved | yes | no |

## A class waiting for an experiment

In the 1980s Hans-Karl Janssen and Peter Grassberger suggested that almost every continuous transition into a single absorbing state, with short-range interactions and no special symmetry, falls in this same class. It should then be the commonest thing in the world. And for more than twenty years nobody managed to measure it clearly [@hinrichsen2000].

In 2007 Kazumasa Takeuchi and colleagues found it in a liquid crystal stirred by a voltage. Two forms of turbulence compete, and one never arises spontaneously inside the other: an almost perfect absorbing state. The set of exponents matched the prediction in $2+1$ dimensions [@takeuchi2007].

Then came a problem 150 years old: how does water in a pipe go from smooth flow to turbulent flow? Near the change, turbulence exists in patches, which split or die. The smooth flow is the absorbing state. The link with directed percolation was built little by little, with experiments and models [@hof2023]. In 2024 a study measured the interaction between the patches in a pipe and concluded that the transition belongs to this class, with a phase just above it in which the patches jam, like cars [@lemoult2024].

:::care A model of an epidemic is not an epidemic
The model above puts people in a row and infects only neighbours. Real contact networks have shortcuts, and people with thousands of contacts, and this changes the threshold and the exponents [@pastor2015]. In some very unequal networks the threshold tends to zero. Use the model to understand what a threshold is, not to predict an outbreak.
:::

## Test what stayed with you

:::quiz
? What is the order parameter of percolation?
- The probability p | That is the control knob, like temperature.
+ The chance that a site belongs to the infinite island | Right. It is zero below p_c.
- The number of islands | It does not vanish in either phase.
? What is an absorbing state?
+ A state that the system cannot leave | Yes. That is why the transition is out of equilibrium.
- The state of lowest energy | Here there is not even an energy.
- A state that absorbs heat | The name has nothing to do with heat.
? Two different 2D lattices have percolation thresholds of 0.5 and 0.593. Their exponents are...
- proportional to the thresholds | There is no such relation.
- different, because the lattices are different | The threshold changes, the exponents do not.
+ equal | That is it. Universality once more.
:::
