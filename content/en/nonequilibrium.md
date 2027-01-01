---
lead: The second law forbids an egg from unfrying itself. But for a single molecule the film sometimes runs backwards, and this has been measured. Since the 1990s these violations have been found to follow exact equalities, valid however violent the process. It is one of the most active areas of physics today.
- define work and heat along a single trajectory
- use the Jarzynski equality and know its weak point
- calculate the minimum cost of erasing a bit
- explain why precision costs energy
---
## The thermodynamics of a single film

In a car engine the work of each cycle is almost always the same. In a molecule it is not: at every repetition, the collisions of the liquid change the result. Stochastic thermodynamics accepts this and gives each trajectory its work $W$, its heat and its entropy. The old laws return as averages [@seifert2012].

Work is the energy that comes in when someone outside changes the system, for example by stiffening a spring. Heat is what goes out to the liquid. The first law holds at every repetition, without exception. The second, $\langle W\rangle \ge \Delta F$, holds only for the mean.

## An equality in place of an inequality

In 1997 Christopher Jarzynski showed that the second law is the shadow of something more precise [@jarzynski1997]:

:::eq jarzynski

Read it slowly. On the right, an equilibrium quantity. On the left, measurements made in a process as fast as you like. The mean is of an exponential, and it gives enormous weight to the rare repetitions in which the work was small. By the convexity of the exponential, $\langle W\rangle \ge \Delta F$ follows in one line.

There is a single condition: the system must **start** at equilibrium. It does not have to end there.

:::sim work

For a spring that becomes 5 times stiffer, $\Delta F = \tfrac12\ln5 = 0{,}805\,k_BT$. In the slow process, all the works gather at that value. In the fast one, the mean goes close to 2, and the histogram spreads. The Jarzynski estimate stays at 0.8. Look also at the last readout: when the squeeze lasts 1 relaxation time, about half of the repetitions cost **less** than $\Delta F$. Each of them, on its own, seems to violate the second law. The mean does not.

:::steps When the equality does not help
1. Squeeze the spring in a very short time. The work is $W = \tfrac12(k_1 - k_0)x^2$, with $x$ drawn from the initial equilibrium. The mean is $\tfrac12(5 - 1) = 2\,k_BT$.
? The particle has no time to leave its place. The mean of $k_0x^2$ is $k_BT$.
2. The dissipated work is $2 - 0{,}805 = 1{,}2\,k_BT$.
? It is what was lost by being in a hurry.
3. Reduce the repetitions to 100 and draw several times. The Jarzynski estimate dances about.
? With 100 attempts, the estimate is still off by some $0.08\,k_BT$. Here the repetitions that decide, with $W$ close to zero, are common. When they are rare, the error becomes much larger.
4. Rule of thumb: the number of repetitions needed grows as $e^{W_{dis}/k_BT}$. Here $W_{dis}$ is that of the process run backwards. If it is $20\,k_BT$, that makes $5\times10^8$.
? The 1997 paper itself warns: the method is practical only when the fluctuation of the work is not much larger than $k_BT$ [@jarzynski1997]. An exact equality can be useless in practice.
:::

An experiment in 2002 tested the relation by stretching a single molecule of RNA with light [@liphardt2002].

## The film and the film backwards

In 1999 Gavin Crooks found an even stronger relation [@crooks1999]. Compare the distribution of the work on the way out with that on the way back:

:::eq crooks

The two curves cross exactly at $W = \Delta F$. You only have to find the crossing. Rearrange, sum over $W$, and the Jarzynski equality appears. Crooks' relation also says what the arrow of time is: the chance of seeing the film backwards falls as the exponential of the entropy produced. For an egg, there are $10^{25}$ units in the exponent. For a molecule there are only a few, and the reverse happens.

## Information costs heat

Erase a bit. Before, it could be in two states; afterwards, it is in one. The entropy of the bit fell by $k_B\ln2$, and the surroundings must receive at least that much. Rolf Landauer realized in 1961 that the limit is $k_BT\ln2$ per bit, $2{,}9\times10^{-21}\ \mathrm{J}$ at 300 K.

:::steps The limit, measured
1. In Lyon, a sphere $2\ \mathrm{\mu m}$ in diameter was held in two valleys made of light. Left valley, 0; right valley, 1.
? The simplest memory possible. It is the double well of the Monte Carlo chapter, now for real.
2. The protocol lowers the barrier, pushes the sphere and raises the barrier. At the end the bit is always the same, whatever it was at the start.
? That is what erasing means: the final state does not keep the initial one.
3. The mean heat measured follows $\langle Q\rangle = \ln2 + B/\tau$, in units of $k_BT$, with $B = 8{,}15\ \mathrm{s}$ [@berut2015].
? The slower, the closer to the limit. The cost of haste falls as the inverse of time.
4. Erasing in 40 s would cost $0{,}69 + 0{,}20 = 0{,}90\,k_BT$ by this fit.
? The limit is $0{,}69$. The uncertainty of the measurements is about $0{,}15\,k_BT$.
:::

A present-day transistor spends thousands of times more than this at each operation. The limit is far away, but it is on the same road, and it is one of the topics of the chapter on {ch:junctions}.

## The price of precision

A molecular motor moves in fits and starts: sometimes it goes back a step. Can it be made more regular? Yes, by paying. In 2015 Andre Barato and Udo Seifert proposed an inequality that links the regularity of any current to the entropy produced [@barato2015]. The general proof came the following year [@gingrich2016]:

:::eq tur

:::steps A clock made of one molecule
1. You want a current with a relative uncertainty of 1%: $\varepsilon = 0{,}01$.
? $\varepsilon^2$ is the left side of the inequality.
2. $\Sigma \ge 2k_B/\varepsilon^2 = 20\,000\,k_B$.
? It does not matter how long the clock takes. Only the total counts.
3. The energy dissipated is at least $20\,000\,k_BT \approx 8\times10^{-17}\ \mathrm{J}$ at room temperature.
? Each molecule of ATP releases about $20\,k_BT$ in a cell. It would take about a thousand of them.
4. Ten times more precision costs a hundred times more.
? The cost goes as the inverse square of the uncertainty.
:::

These relations have become a tool: by measuring only the fluctuation of a current, you obtain a floor for the dissipation you cannot see [@horowitz2020].

:::care Read the conditions
The form above holds for steady states of classical systems with Markov jumps or overdamped dynamics. With inertia, magnetic forces, periodic pulses or quantum coherence, it changes and can be violated. There are dozens of versions. Before quoting one, check that your system fits its assumptions.
:::

## Where this is going

The open questions of today: how to extend all this to quantum systems with many particles, which protocol is the cheapest for erasing a bit in a given time, and how far these laws limit the efficiency of a cell. An undergraduate research project fits here, because the simulation above takes 20 lines and already reproduces results from the frontier.

## Test what stayed with you

:::quiz
? In one repetition, the work was less than ΔF. Was the second law violated?
- Yes, and the theory is wrong | The law speaks of means.
+ No, because it holds for the mean over repetitions | Right. In small systems such cases are common.
- No, because ΔF was wrong | ΔF is right.
? What does the Jarzynski equality demand of the process?
- That it be slow | It can be as fast as you like.
+ That it start at thermal equilibrium | Yes. The end can be anything.
- That it exchange no heat | It does, all the time.
? Reducing the relative uncertainty of a molecular motor from 10% to 5% demands at least...
- twice the dissipation | The relation is quadratic.
+ a lower bound on dissipation four times higher | That is it: the floor goes as 1/ε².
- no extra dissipation | The floor goes up.
:::
