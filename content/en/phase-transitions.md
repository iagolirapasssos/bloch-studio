---
lead: A heated fridge magnet loses its pull faster and faster, until it vanishes at an exact temperature. Nothing changed in the atoms. What changed was the agreement between them. This chapter shows how billions of parts take a joint decision, with a theory that fits on half a page and works from magnets to superconductors.
- tell continuous from first-order transitions
- choose an order parameter and say which symmetry is broken
- derive the mean-field critical temperature
- use Landau's free energy and know where it fails
---
## A yes or no question

Between water and ice there is no halfway house. That is strange, because Boltzmann's rule is smooth: each weight $e^{-E/k_BT}$ changes gradually with temperature, and a finite sum of smooth functions is smooth. The way out is in the word *finite*. Only in the limit of infinitely many particles can the sum acquire a corner. A [[phase-transition]] is, strictly speaking, a phenomenon of the infinite. With $10^{22}$ atoms you cannot tell the difference. In a simulation with a thousand you certainly can, and the chapter {ch:criticality} turns that difficulty into a tool.

There are two kinds of transition:

- **[[first-order|First order]].** A quantity jumps, there is latent heat, and the two phases live side by side, like ice floating on water.
- **[[continuous-transition|Continuous]].** Nothing jumps. Order is born from zero, and fluctuations grow until they fill the whole system. This is the case of iron losing its magnetism.

## Order parameter and symmetry

To describe a transition, look for a quantity that is zero on one side and non-zero on the other. It is the [[order-parameter]]. In a magnet it is the [[magnetization]] $m$, the mean of the spins. In a condensate it is the share of atoms in the lowest level.

Now look at the rules of the magnet. Without an external field, changing the sign of every spin does not change the energy. The rules prefer neither up nor down. The cold magnet, however, points one way. The laws are symmetric and the state is not. This is [[broken-symmetry]], one of the most fertile ideas in physics [@anderson1972]. A crystal breaks the symmetry of translation. A magnet breaks that of rotation.

## Mean field: each one follows the average

Let us build the simplest model of a magnet. Each atom has a spin worth $+1$ or $-1$, and each pair of equal neighbours saves an energy $J$. The hard part is that each spin depends on its neighbours, which depend on their own neighbours.

The trick of Pierre Weiss, in 1907, was to replace the real neighbours by the average of all. This is [[mean-field]]. A spin with $z$ neighbours now feels a field $zJm$, and its mean, by Boltzmann's rule, is a hyperbolic tangent. But that mean has to be $m$ itself:

:::eq mean-field

The equation is solved by looking at the picture. The straight line $m$ and the curve $\tanh$ always cross at zero. If the curve leaves the origin steeper than the line, there are two more crossings, and that is where the system settles. This happens when $zJ/k_BT > 1$.

:::steps The magnetization at 90% of the critical temperature
1. With $h = 0$ and $T = 0{,}9\,T_c$, solve $m = \tanh(m/0{,}9)$. Start with the guess $m = 0{,}9$.
? Dividing everything by $T_c$ leaves the calculation without units and valid for any material.
2. $\tanh(0{,}9/0{,}9) = 0{,}76$; $\tanh(0{,}76/0{,}9) = 0{,}69$; and so on.
? Feeding the result back into the equation and repeating is the fixed-point method. Density functional theory uses the same idea, with a density in place of $m$.
3. The values stop at $m = 0{,}525$.
? Convergence becomes slow near $T_c$. It is the first appearance of a slowness that will haunt our simulations.
4. Landau's approximation, below, would give $\sqrt{3(T_c-T)/T} = 0{,}577$.
? It is good only when $m$ is small. Closer to $T_c$ the two agree.
:::

## Landau's landscape

Lev Landau realized that the details do not matter near the transition. There $m$ is small, and the free energy can be written as a polynomial. Symmetry chooses which terms enter: without a field, $m$ and $-m$ must give the same, so the odd powers vanish [@tongsft].

:::eq landau

When $T > T_c$, the coefficient of $m^2$ is positive and there is a single valley, at $m = 0$. When $T < T_c$, it changes sign, and the centre becomes a hill with a valley on each side. Minimizing, $m = \pm\sqrt{a(T_c - T)/b}$: order is born as a square root.

:::sim landau

Leave the field at zero and lower the temperature slowly. Then fix $T = 0{,}8$ and take the field from negative to positive. On crossing zero, the ball jumps from one valley to the other. The same magnet has a continuous transition in temperature and a first-order one in field. The line of first-order transitions ends exactly at the critical point, just as the line between liquid and vapour ends at the critical point of water.

:::idea Why so little serves for so much
The derivation did not use spins. It used only an order parameter and a symmetry. Replace $m$ by the difference in density between liquid and vapour, or by a complex number describing pairs of electrons, and the same calculation describes water at its critical point and a superconductor. This is a first sign of [[universality]].
:::

## Where mean field goes wrong

Replacing the neighbours by the average ignores fluctuations, that is, the patches where the spins disagree with the mean. The error depends on the dimension of space, because it decides how many paths carry an influence from one place to another.

| Lattice | $k_BT_c/J$ in mean field | Better value | Ratio |
|---|---|---|---|
| Chain, $z = 2$ | 2 | 0 (exact) | 0 |
| Square, $z = 4$ | 4 | 2.269 (exact) [@onsager1944] | 0.57 |
| Cubic, $z = 6$ | 6 | 4.5115 (simulation) [@ferrenberg2018] | 0.75 |

In one dimension, mean field gets even the kind of answer wrong: it predicts a transition that does not exist. In three, it gives a temperature 33% too high and misses the exponents too. The real magnetization is not born as a square root, with exponent $1/2$, but with exponent $0{,}326$ in three dimensions and $1/8$ in two [@tongsft]. Only from four dimensions up are the mean-field exponents correct.

:::care So what is it good for
Mean field is the first calculation to do, always. It shows which phases exist, gives a temperature of the right order and tells you where to look. What it does not do is give final numbers in low-dimensional systems. In materials one layer thick, distrust any $T_c$ calculated this way: it tends to be too high.
:::

To do better we need a model that can truly be solved. That is the next chapter.

## Test what stayed with you

:::quiz
? Can a system of a thousand atoms have a strictly sudden phase transition?
- Yes, if it is cold enough | Temperature does not change the argument.
+ No, because a finite sum of smooth functions is smooth | Right. The corner only appears in the infinite limit.
- Only if it is a perfect crystal | Perfection does not help: what is missing is size.
? In Landau's free energy without field, why is there no term in m³?
- Because m is small | Then m³ would be larger than m⁴ and should come first.
+ Because changing m into −m cannot change the free energy | Yes. Symmetry forbids it.
- Because it is hard to measure | The reason is not experimental.
? Mean field tends to go most wrong in...
+ low-dimensional lattices, with few neighbours | That is it. With few neighbours, the average is a poor substitute.
- lattices with many neighbours | There it improves.
- very large crystals | Size is not the problem.
:::
