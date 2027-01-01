---
lead: A magnet, a liquid about to boil and a metal alloy have nothing in common. Near the critical point they obey the same numbers, to four decimal places. This chapter shows which numbers these are, how to get them from a small simulation and how research reached the eighth place.
- read and use critical exponents
- explain what universality means, and what it does not
- extract T_c and exponents from finite lattices
- say why cluster algorithms beat critical slowing down
---
## Power laws

Far from the transition, each system has a typical patch size, $\xi$. On approaching it, $\xi$ grows without limit, and the system loses its ruler. A picture without a ruler looks the same as an enlargement of itself. The only functions with that property are powers:

:::eq exponents

The numbers $\beta$, $\gamma$ and $\nu$ are the [[critical-exponent|critical exponents]]. There are a few more, for the heat capacity, for the response to a field and for the correlations, but they are not free. Two are enough to know them all [@tongsft]:

:::eq scaling-relations

| | Mean field | 2D Ising (exact) | 3D Ising |
|---|---|---|---|
| $\alpha$ | 0 | 0 (logarithm) | 0.1101 |
| $\beta$ | 1/2 | 1/8 | 0.3264 |
| $\gamma$ | 1 | 7/4 | 1.2371 |
| $\nu$ | 1/2 | 1 | 0.6300 |
| $\eta$ | 0 | 1/4 | 0.0363 |

## Universality

The last column is not only about magnets. The same numbers describe the difference in density between liquid and vapour at the critical point, the separation of two liquids that stop mixing, and the ordering of atoms in certain alloys. This is [[universality]]. Only the dimension of space, the symmetry of the order parameter and the range of the interactions count. Everything else, the lattice, the chemistry, the strength of the coupling, changes $T_c$ and the constants in front of the powers, not the exponents.

:::idea Why this is excellent news
If the exponents do not depend on the details, I can calculate them in the simplest model of the class and apply them to a complicated material. Choosing the Ising model stops being a crude simplification. For this question, it is exact. The reason appears in {ch:renormalization}.
:::

## Getting infinity out of a small lattice

A simulation always has a size $L$. Near the transition, $\xi$ wants to be larger than $L$ and cannot. The peak of the susceptibility comes out rounded and out of place. It looks like a dead end, and it is the opposite. Since there are only two rulers, $L$ and $\xi$, everything depends on their ratio:

:::eq finite-size

This is [[finite-size-scaling|finite-size scaling]]. It says that, with the axes multiplied by the right powers of $L$, the curves of all sizes fall on a single one. And that requirement fixes the exponents.

In 1981 Kurt Binder found a quantity for which you do not even need the second exponent [@binder1981]:

:::eq binder

At $T_c$ it has almost the same value for any size. You only have to draw the curves and see where they cross.

:::sim fss

The data were calculated for this book, with the Wolff algorithm, and are in the code of the site. First look at the raw cumulant: the four curves cross near 2.27. Then choose "Rescaled" and try to join the curves using only the controls, without peeking at the button with the exact values. A mismatch of a few per cent is already a good fit for lattices of this size.

:::steps Two exponents from four lattices
1. At $T = 2{,}269$, the susceptibility in our data is 1.23, 4.12, 13.4 and 48.5 for $L = 8, 16, 32, 64$.
? At $T_c$ the argument of the scaling function is zero, and only the power of $L$ is left.
2. On a log-log scale, the slope of the best line is $\gamma/\nu = 1{,}76$.
? The exact value is $7/4 = 1{,}75$.
3. The same with $\langle|m|\rangle$, which falls from 0.775 to 0.599, gives $\beta/\nu = 0{,}123$.
? The exact value is $1/8 = 0{,}125$.
4. Check the relation between the exponents: $2\beta/\nu + \gamma/\nu = 2{,}01$, and the prediction is the dimension, $d = 2$.
? A test that does not use the exact answer is worth more than one that does. In a new problem, it is the only one you will have.
:::

:::care A straight line in log-log convinces too easily
Almost any set of four points looks like a straight line on a log-log scale. A serious fit covers more sizes, gives error bars, tests whether the result changes when the smallest lattices are removed, and looks for corrections to the power law. Without that, a published exponent is not worth much.
:::

## Critical slowing down and its cure

There is a price. For an algorithm that changes one spin at a time, a patch of size $\xi$ only dissolves from its edges. The autocorrelation time grows as $\tau \sim L^z$, with $z = 2{,}1665(12)$ in 2D Ising [@walter2015]. Doubling the side multiplies the total work by 18. This is [[critical-slowing]].

The way out was to stop fighting the patches and flip them in one go. Robert Swendsen and Jian-Sheng Wang opened the road in 1987 [@swendsen1987], and Ulli Wolff simplified the idea in 1989 [@wolff1989]:

:::steps The Wolff algorithm
1. Pick a spin at random. It starts the cluster.
? It is the seed. Larger regions are picked more often, which helps.
2. For each neighbour equal to it, add it to the cluster with probability $P = 1 - e^{-2J/k_BT}$.
? With exactly this value of $P$, the weights on the two sides of detailed balance cancel. No refusal is needed.
3. Repeat for the neighbours of the new members, until nobody else joins.
? At 1.5 the cluster is almost the whole lattice. At 5, just a few spins. At $T_c$ it has the size of the patches.
4. Flip them all at once.
? The exponent $z$ drops to nearly zero in 2D Ising [@walter2015]. A calculation of months becomes one of minutes.
:::

## The state of the art

The 3D Ising model has no known exact solution, and it became the testing ground of very different methods. In 2018 Ferrenberg, Xu and Landau used lattices of up to $1024^3$ and obtained $K_c = 0{,}221\,654\,626(5)$ and $\nu = 0{,}629\,912(86)$ [@ferrenberg2018]. The other road uses no lattice at all: the conformal *bootstrap* starts from the symmetry at the critical point and demands consistency. In 2016 it already beat simulation for the exponents [@kos2016]. In 2025 a new calculation reached $\Delta_\sigma = 0{,}518\,148\,806(24)$ and $\Delta_\varepsilon = 1{,}412\,625\,28(29)$ [@chang2025].

:::steps Translating the 2025 result
1. The relation between the two languages is $\nu = 1/(3 - \Delta_\varepsilon)$ and $\eta = 2\Delta_\sigma - 1$, in three dimensions.
? $\Delta$ measures how the fluctuation of each quantity falls with distance at the critical point.
2. $\nu = 1/1{,}58737472 = 0{,}629\,971$.
? The 2018 simulation gave 0.629 912 with an error of 0.000 086. The difference is 0.7 sigma: the two agree.
3. $\eta = 0{,}036\,298$, and from there $\beta = 0{,}326\,419$ and $\gamma = 1{,}237\,08$.
? These are the numbers in the table above, worked out again by you.
:::

Two methods with nothing in common, the same answer to four places. That is how confidence is built in science.

## Test what stayed with you

:::quiz
? Two magnets have critical temperatures of 45 K and 1000 K and belong to the same universality class. What do they have in common?
- The critical temperature | We have just said they do not.
+ The critical exponents | Right. T_c depends on the details; the exponents do not.
- The magnetization at 40 K | It depends on how far each one is from its T_c.
? Why is the Binder cumulant so useful?
- Because it is easy to differentiate | The reason is another.
+ Because at T_c it hardly depends on size, and the curves cross there | Yes. The crossing marks T_c without knowing any exponent.
- Because it is zero at T_c | It is zero only well above it, in large lattices.
? With z ≈ 2.17, doubling the side of a 2D lattice multiplies the work of a one-spin-at-a-time simulation by about...
- 4 | That only counts the number of spins.
- 8 | The growth of the autocorrelation time is missing.
+ 18 | That is it: 2² from the spins times 2^2.17 from the time.
:::
