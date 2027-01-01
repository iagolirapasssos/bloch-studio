---
lead: Why do a magnet and a liquid obey the same exponents? Because, seen from afar, they are the same system. The renormalization group turns "looking from afar" into a calculation that can be repeated. It is the most abstract idea in this module, and also the one that most changed the physics of the last century.
- describe one renormalization step in words
- do the exact calculation in one dimension
- calculate a critical exponent from a fixed point
- explain why microscopic details disappear
---
## Stepping back from the picture

Imagine a photograph of a magnet, with one spin at each point. Now step back until you can no longer tell the points apart. You see patches, and each small piece of the image is the average of several spins. The blurred picture also looks like a magnet, with other, larger spins and another coupling between them.

In 1966 Leo Kadanoff proposed taking this seriously: replace each block of spins by a single one, rescale the picture and ask which coupling describes the new system [@kadanoff1966]. Kenneth Wilson turned the idea into a method of calculation, summed up in his 1975 review [@wilson1975], and received the 1982 Nobel prize. One step has three parts:

1. **Gather:** sum over the details smaller than a size $b$.
2. **Shrink:** reduce the distances by $b$, so that the lattice returns to its original spacing.
3. **Compare:** write the result in the same form as before, with new parameters.

The step takes one set of parameters to another. Repeated, it draws a path in the space of all possible models. That path is what matters, and it is called the *flow*.

:::sim blocks

Choose $T = 2{,}10$ and look from left to right. At each step the system looks colder, more ordered. At $T = 2{,}50$ it looks hotter. At $2{,}27$ the pictures have the same look: patches inside patches. The last readout turns this into numbers and should be read with care, because the last picture has few blocks. A single draw can also deceive: draw again a few times.

## The exact calculation, in one dimension

In the Ising chain the step can be done on paper. Sum over every other spin. The one in the middle is linked to two neighbours, and the sum over it gives a direct coupling between those that remain:

:::eq decimation

:::steps Following the flow
1. Start with $K = J/k_BT = 1$. The first step gives $K' = \tanh^{-1}(\tanh^2 1) = 0{,}6625$.
? Since the hyperbolic tangent is smaller than 1, its square is smaller still.
2. Go on: 0.3501, 0.1137, 0.0128, 0.000164.
? Each step doubles the scale. After five, each spin stands for 32 of the originals.
3. The coupling goes to zero. Seen from afar, the system is infinitely hot.
? This holds for any finite starting $K$. It is another proof that the chain does not order.
4. Check with the correlation length: $\xi' = \xi/2$.
? From $e^{-1/\xi} = \tanh K$ it follows that squaring means halving $\xi$. Shrinking the picture shrinks the length, as it should.
:::

## Fixed points

There are values that the step does not change. They are the [[fixed-point|fixed points]]. Two of them are dull: zero coupling, total disorder; and infinite coupling, total order. In two or more dimensions there is a third one in between, unstable. A system placed exactly there stays the same each time you step back. Since $\xi' = \xi/b$ and $\xi' = \xi$, there are only two possibilities: $\xi = 0$ or $\xi = \infty$. The point in the middle is the transition.

And what happens very close to it? The distance to the fixed point is multiplied by a factor $\Lambda$ at each step. That factor gives an exponent:

:::eq rg-nu

:::steps An exponent with pencil and paper
1. On the triangular lattice, gather the spins in threes and decide each block by majority. In 1973 Niemeijer and van Leeuwen did this calculation in successive approximations [@niemeijer1973]. The first one gives $K' = 2K\left(\frac{e^{3K} + e^{-K}}{e^{3K} + 3e^{-K}}\right)^2$.
? The 2 counts the bonds between neighbouring blocks. The fraction is the mean agreement of one spin of the block with the majority of the block.
2. The fixed point is $K^* = \tfrac14\ln(1 + 2\sqrt2) = 0{,}3356$.
? Put $K' = K$ and call $x = e^{4K}$. What remains is $\frac{x+1}{x+3} = \frac{1}{\sqrt2}$. The exact value is $\tfrac14\ln 3 = 0{,}2747$.
3. The derivative there is $\Lambda = dK'/dK = 1{,}624$.
? You can get it from a numerical difference: calculate $K'$ at two points close to $K^*$.
4. Each block has 3 spins in a plane: $b = \sqrt3$. So $\nu = \ln\sqrt3/\ln 1{,}624 = 1{,}13$.
? The exact value is 1. Mean field gave 0.5. Half a page of work already gets within 13% of the truth.
:::

## Why the details disappear

A real model has many parameters besides $K$: couplings between second neighbours, interactions of four spins, impurities. At the fixed point, each direction in that space has its own factor. If it is larger than 1, the perturbation grows at each step, and it is called [[relevant]]. If it is smaller than 1, it shrinks and disappears.

At the Ising critical point only two directions are relevant: temperature and field. All the others are irrelevant. A material and a toy model start in very distant places, and the flow takes both to the same point [@tongsft]. **That is the explanation of [[universality]].** The chemistry is written in the directions that vanish.

:::idea The central limit theorem was this
Take variables of zero mean, add them in pairs and rescale by $\sqrt2$. Repeat. Almost every distribution of finite variance flows to the same fixed point: the bell curve. The details of the original draw are irrelevant, in the technical sense of the word. The chapter {ch:probability} already had a renormalization group hidden in it [@sethna].
:::

## Four minus epsilon

Doing the calculation in three dimensions is hard, because blocks create new interactions at each step. Wilson and Michael Fisher got around the problem with a bold move: treating dimension as a continuous number. At $d = 4$ mean field becomes correct. Just below, at $d = 4 - \epsilon$, the fixed point is close by, and one can expand in $\epsilon$. To first order [@tongsft]:

:::eq epsilon

Set $\epsilon = 1$ and get $\nu = 0{,}58$, $\beta = 0{,}33$ and $\gamma = 1{,}17$. The precise values are 0.630, 0.326 and 1.237.

:::care A series that does not converge
The good result at $\epsilon = 1$ is not guaranteed. The series does not converge, and from some point on extra terms make it worse, unless resummation techniques are used. It is a case in which people know how to use a tool better than they know how to justify it.
:::

## Today

The flow is not just a memory of the 1970s. It is the language used to decide whether an interaction matters in a metal, a topic that returns in {ch:correlation}. And it has gained a new question: can the good block be discovered without anyone choosing it? In 2018 Maciej Koch-Janusz and Zohar Ringel trained a neural network to keep, from each block, the information most useful about the rest of the system. Without knowing the physics, it rediscovered Kadanoff's blocks and the Ising exponent [@koch2018].

## Test what stayed with you

:::quiz
? What is a fixed point of the renormalization group?
- The lowest possible temperature | That is another idea.
+ A set of parameters that does not change when the system is seen from further away | Right. The critical one has infinite ξ.
- A spin that does not move | The name refers to the parameters, not to the spins.
? Why do different materials have the same exponents?
+ Because the differences between them lie along irrelevant directions, which shrink at each step | Yes. They all reach the same fixed point.
- Because they have the same critical temperature | They do not.
- Because they are made of the same electrons | The argument holds even for models without electrons.
? In the Ising chain, the flow takes every finite K to zero. What does that mean?
- That the chain is a magnet | The opposite.
- That there is a mistake in the calculation | It is exact.
+ That, seen from afar, the chain is always disordered | That is it. There is no transition in one dimension.
:::
