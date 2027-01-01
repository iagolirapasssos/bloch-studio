---
lead: What if half of the bonds wanted agreement and the other half wanted discord? No arrangement pleases them all. Out of that frustration came one of the hardest problems in statistical physics, a Nobel prize in 2021 and another in 2024, this one for machines that learn.
- explain what frustration is with four spins
- say why the magnetization is no use for a spin glass
- tell annealing from sudden cooling
- build an associative memory and estimate its capacity
---
## Nobody is satisfied

Some metal alloys, such as gold with a little iron, have magnetic atoms at randomly drawn sites. The interaction between two of them changes sign with distance. The result is an [[ising|Ising model]] with random couplings, drawn once and frozen forever:

:::steps The smallest possible frustration
1. Put four spins on a square. Three bonds want equal spins, and one wants opposite ones.
? The number of "contrary" bonds is odd. That is what matters, not where the bond is.
2. Try to satisfy them all. Start with the first one up and go round: the three positive bonds leave everyone up, and the last one is unsatisfied.
? Change the order or the starting point, and one is always left over.
3. The lowest energy is $-2J$, not $-4J$. Of the 16 arrangements, **eight** reach it.
? Count: one bond is left unsatisfied, any of the four, and each case has its flipped image.
4. On a square without frustration, only two arrangements have the lowest energy.
? [[frustration|Frustration]] trades a few best states for many. On a large lattice their number grows exponentially.
:::

Sam Edwards and Philip Anderson wrote the model down in 1975 [@edwards1975]:

:::eq edwards-anderson

## An order you cannot see

Cool a [[spin-glass]]. The spins freeze: each one stops in some direction and stays there. But the directions have no pattern, and the magnetization is zero. How can you tell that something happened?

The idea of Edwards and Anderson was to compare the system with itself. Take two [[replica|replicas]], with the same couplings, and let them evolve separately. When hot they are unrelated, and the overlap $q_{ab}$ is zero. When cold they freeze into similar arrangements, and $q_{ab}$ is not zero.

:::sim glass

Compare 1 sweep with 10 000. Sudden cooling stops at a high energy: each spin is satisfied with its neighbours, but the whole is far from the best. Slow cooling, called *annealing*, goes lower. Then look at the overlap between the two replicas. They reach almost equal energies through different arrangements. Leave it at 10 000 sweeps and set the share of opposite bonds to zero: the two come to agree. With few sweeps, one of them may get stuck in two stripes.

:::care Finding the minimum is truly hard
In two dimensions there are fast algorithms for the state of lowest energy. In three the problem is NP-hard: no efficient method is known, and many practical problems, from routes to timetables, can be translated into it. Annealing gives a good answer, with no guarantee that it is the best. Whoever reports "the ground state" of such a system must say how they know.
:::

## What is known and what is not

In two dimensions, with short-range interactions, there is no glass phase above zero kelvin. In three there is. The best simulation, made with computers built for the purpose, gave $T_c = 1{,}1019(29)\,J/k_B$ and $\nu = 2{,}56(4)$ [@janus2013]. Compare with 0.63 for 3D Ising: it is another universality class.

At the other extreme, David Sherrington and Scott Kirkpatrick proposed in 1975 a model in which every spin interacts with every other [@sk1975]. It looked easy and held out for years. Giorgio Parisi found the solution in 1979 [@parisi1979]: the order parameter is not a number, it is a **whole function**. There are infinitely many equilibrium states, arranged in families within families, like a family tree. This earned half of the 2021 Nobel prize [@aps2021].

:::deep A question still open
Is the real spin glass, in three dimensions, like Parisi's model, with infinitely many states, or does it have only two, linked by a flip, as the droplet theory proposes? After more than forty years there is no consensus. Larger simulations help in small steps, because the time to reach equilibrium grows very fast with size. When you read a paper on this, first see which side the group is on.
:::

## A memory made of valleys

A spin glass has many valleys, in places that nobody chose. What if we could choose? In 1982 John Hopfield did just that [@hopfield1982]. Given a set of patterns, choose the couplings like this:

:::eq hebb

Each pattern becomes the bottom of a valley. Show the network a damaged pattern and let the energy fall: it rolls to the bottom, and the pattern comes back whole. It is a memory reached by its content and not by an address, just as a snatch of music brings back the whole song.

:::sim memory

Damage 20% of the letter, and it returns. Damage 45%, and the network falls into another valley. Now keep the damage at 20% and add random drawings. For a while, nothing. Suddenly, the whole memory is lost.

:::steps How many patterns fit
1. With $N$ spins and $M$ random patterns, the load is $\alpha = M/N$.
? It is the only number that matters when $N$ is large.
2. The other patterns act as a noise of size $\sqrt\alpha$ on top of the signal, which is 1.
? There are $M$ random terms of size $1/\sqrt N$. Variances add up, as in the first chapter of the module.
3. The spin-glass theory of Amit, Gutfreund and Sompolinsky gives the limit, $\alpha_c \approx 0{,}14$ [@amit1985].
? The loss is abrupt: a first-order transition. In a network of 400 spins, our code recovers 99.6% at a load of 0.12 and only 66% at 0.20.
4. For 100 spins, that is about 14 patterns.
? The letters resemble each other, and that hurts more than random patterns do. The real limit here varies with the draw.
:::

## From magnets to neural networks

Geoffrey Hinton gave this network a temperature and hidden units, and let it **learn** the couplings from examples. It is the Boltzmann machine, which carries the name of the rule in the chapter {ch:ensembles}. Hopfield and Hinton shared the 2024 Nobel prize in Physics [@nobel2024].

The link is alive in both directions. A modern version of the Hopfield network, with much larger capacity, has an update rule equal to the attention mechanism used in large language models [@ramsauer2020]. In the other direction, networks trained on arrangements of spins recognize phases and transitions without anyone telling them what the order parameter is [@carrasquilla2017].

And the spin glass returned to the front page by another road. In 2025 a group used superconducting quantum processors to simulate the dynamics of spin glasses, and reported that the classical methods tested could not reach the same accuracy in a reasonable time [@king2025]. Claims of this kind are often challenged by new classical algorithms, and it is worth following the discussion before drawing a conclusion.

## The end of the module

You began with a coin and reached the frontier. The tools of this module return in the rest of the book: the free energy in the stability of crystals, Monte Carlo in {ch:magnetism}, the renormalization group in interacting electrons, and the question "what is the error of this?" in everything you calculate from here on.

## Test what stayed with you

:::quiz
? A square of four spins has two bonds that want opposite spins. Is it frustrated?
- Yes | Count the contrary bonds: it is an even number.
+ No | Right. Only an odd number of them causes frustration.
- It depends on the temperature | Frustration lies in the couplings, not in the temperature.
? Why compare two replicas?
- To have more statistics | It helps, but it is not the main reason.
+ Because the freezing has no visible pattern, and only shows in the likeness of the system to itself | Yes. It is the order parameter of Edwards and Anderson.
- Because one of them is the exact solution | Neither is.
? About how many random patterns can a Hopfield network with 1000 spins store?
- 1000 | The noise of the other patterns would wipe everything out long before.
+ 140 | That is it: the critical load is close to 0.14.
- 2 to the power 1000 | That is the number of arrangements, not of memories.
:::
