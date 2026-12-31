---
lead: In 1925 a doctoral student solved the model of a magnet that his supervisor had given him and reached a disappointing result: it does not work as a magnet. The student was Ernst Ising. The disappointment became the most studied model in statistical physics, and its solution fits in a matrix with two rows.
- write the energy of the Ising model
- calculate the partition function with the transfer matrix
- explain, with energy and entropy, why the chain does not order
- measure the correlation length and say what it means
---
## The model

Put a spin on each point of a lattice. Each one is $+1$ or $-1$. Equal neighbours save energy, and an external field may favour one side:

:::eq ising

That is all. The [[ising]] looks too simple to be useful, and it is useful because it is simple. The "spin" may be a magnetic moment tied to an axis, but it may also be a full or empty site in a crystal, an A or B atom in an alloy, an active or silent neuron. What matters is that there are two options and a preference for agreeing with the neighbour.

This chapter solves the case of a single row. Two dimensions are left for {ch:ising-2d}.

## Adding two to the power N terms

The partition function adds $e^{-E/k_BT}$ over all the arrangements. For 100 spins there are $2^{100} \approx 10^{30}$. No computer does that term by term. But the row has a structure: each spin only talks to its right and left neighbours. The sum can be done one spin at a time.

Call $K = J/k_BT$ and $H = h/k_BT$. The contribution of one bond depends on only two spins, and fits in a 2 × 2 table:

| | right $+1$ | right $-1$ |
|---|---|---|
| left $+1$ | $e^{K+H}$ | $e^{-K}$ |
| left $-1$ | $e^{-K}$ | $e^{K-H}$ |

This is the [[transfer-matrix]]. Summing over the middle spin of two bonds is exactly multiplying the two matrices. Close the row into a ring and the whole sum becomes the trace of the matrix raised to the power $N$. And the trace of a power is the sum of the powers of the eigenvalues:

:::eq transfer

In a long row, $\lambda_-^N$ vanishes next to $\lambda_+^N$, and the free energy per spin is $-k_BT\ln\lambda_+$. A problem with $10^{30}$ terms has become a quadratic equation [@tongstat].

:::idea Eigenvalues, again
The chapter on {ch:matrices} promised that almost every question in this book ends in a matrix. Here is one with no quantum mechanics at all. The link runs deep: the transfer matrix of a classical system in $d$ dimensions is a relative of the operator that moves a quantum system of $d - 1$ dimensions through time.
:::

## The chain does not order

Differentiate the free energy with respect to the field and the exact magnetization comes out. With $h = 0$, it is zero at any temperature above zero. There is no transition.

The reason is a contest you already know. Start from the fully aligned row and flip everything to the right of one point. That creates a [[domain-wall]]. What does it cost and what does it earn?

:::steps Energy against entropy, per wall
1. The wall trades a satisfied bond for an unsatisfied one: it costs $2J$.
? The cost does not depend on how many spins were flipped. Only the boundary pays.
2. It can sit on any of the $N$ bonds. The entropy gained is $k_B\ln N$.
? There are $N$ arrangements with the same energy.
3. The free energy of the wall is $\Delta F = 2J - k_BT\ln N$.
? For large $N$ the second term always wins, however low the temperature. Walls appear until they destroy the order.
4. In two dimensions, a wall surrounding a region of side $L$ costs about $2J$ per bond along the whole contour.
? The cost now grows with the size of the region, and the entropy of the contour grows with it, in the same proportion. At low temperature energy can win. That is why there is order in two dimensions.
:::

The same argument, in other cases, is the quickest tool for finding out whether an order survives. It shows why dimension matters so much.

## How far one spin sees

Without long-range order there is still short-range order. The question is how much one spin knows about another at distance $r$. The answer also comes from the matrix:

:::eq corr-1d

The letter $\xi$ is the [[correlation-length]], the most important quantity in this module. In terms of the eigenvalues, $\xi = 1/\ln(\lambda_+/\lambda_-)$. When the two eigenvalues approach each other, the range shoots up. Here they only become equal at $T = 0$.

:::sim spinchain

At temperature $T = 1$ the equal stretches hold only a few spins. Go to $T = 0{,}3$ and they fill the whole screen. Now give the field the slightest push: $h = 0{,}01$. The magnetization, which was zero, jumps to almost 1. Long stretches behave like one giant spin, and a tiny field is enough to convince them.

:::steps Three temperatures
1. At $k_BT = J$, $\tanh 1 = 0{,}762$ and $\xi = -1/\ln 0{,}762 = 3{,}67$ spins.
? The unsatisfied bonds are $(1 - \tanh K)/2 = 12\%$ of the total, one in every 8 or 9.
2. At $k_BT = 0{,}5J$, $\xi = 27{,}3$.
? The approximation $\xi \approx \tfrac12 e^{2K}$ already gives the same 27.3.
3. At $k_BT = 0{,}2J$, $\xi = 11\,013$.
? A wire a thousand atoms long at that temperature looks like a perfect magnet. The correlation length has become larger than the sample. It is not an ordered phase; it is a small sample.
:::

:::care Size deceives
This last step is one of the most common misunderstandings in nanoscience. "We observed order at low temperature" may only mean that $\xi$ outgrew the sample. The way to tell is to change the size and see whether the order holds.
:::

:::story A name almost by chance
The model was proposed by Wilhelm Lenz, who gave it to Ising as a thesis topic. Ising published the one-dimensional solution in 1925 [@ising1925] and believed that the answer would be the same in higher dimensions. It was not. In 1944 Lars Onsager solved the two-dimensional case and found the transition [@onsager1944].
:::

## Test what stayed with you

:::quiz
? Why does the transfer matrix simplify the problem so much?
- Because it neglects the interactions | It is exact and includes them all.
+ Because each spin only interacts with its neighbours, so the sum can be done one at a time | Right. It is a matrix multiplication.
- Because the temperature is low | It holds at any temperature.
? What keeps the Ising chain from ordering above absolute zero?
- Walls cost too much energy | If they cost too much, there would be order.
+ A wall costs a fixed amount and has many places to sit | Yes. The entropy k_B ln N beats the cost 2J.
- The spins do not interact | They do, with energy J.
? A row of 500 atoms has ξ = 11 000 atoms. What is seen?
+ Almost always all the spins aligned | That is it, even without a true ordered phase.
- Completely mixed spins | That would need ξ much smaller than 500.
- A phase transition | The system is small, and the chain has no transition.
:::
