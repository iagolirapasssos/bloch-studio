---
lead: So far time did not exist: we only asked where the system ends up. Now we want the film. A simple equation, which is nothing but bookkeeping of probability, describes molecules in a cell, ions in a channel, atoms on a surface and rumours in a network.
- write the master equation of a simple system
- tell a steady state from equilibrium
- simulate an exact history with the Gillespie algorithm
- say when noise changes the result, and does not merely blur it
---
## Bookkeeping of probability

A system can be in several states, numbered by $n$, and jumps from one to another at random. What is known are the rates: $w_{nm}$ is the chance, per unit time, of jumping from $m$ to $n$. We assume that the future depends only on the present state. This is the Markov hypothesis, the same as in the [[markov-chain|chain]] of the chapter on {ch:monte-carlo}, with a real clock.

So the probability of each state changes for two reasons: what comes in and what goes out.

:::eq master

This is the master equation [@weber2017]. There is no new physics in it. The physics is in the rates. Written with a matrix, it is $d\mathbf{p}/dt = \mathbf{Q}\,\mathbf{p}$, and once again everything is solved with eigenvalues. One of them is always zero and gives the [[steady-state]]. The others have a negative real part and tell how fast everything else disappears.

:::steps The simplest case: two states
1. An ion channel opens at rate $k_a$ and closes at rate $k_f$. If $p$ is the chance of being open, $dp/dt = k_a(1-p) - k_f\,p$.
? What comes in was closed and opened. What goes out was open and closed.
2. In the steady state, $p^* = k_a/(k_a + k_f)$.
? Set the derivative to zero.
3. The distance to it falls as $e^{-(k_a + k_f)t}$.
? The non-zero eigenvalue is $-(k_a+k_f)$. Notice that the rates add up: even closing helps to get there sooner.
4. With $k_a = 2\ \mathrm{s^{-1}}$ and $k_f = 8\ \mathrm{s^{-1}}$: $p^* = 0{,}2$, and the memory lasts $1/10\ \mathrm{s}$.
? One measurement per second already gives independent samples.
:::

## Standing still is not the same as equilibrium

In the steady state nothing changes in the probabilities. But that can happen in two ways. At thermal equilibrium each move is compensated by its reverse: it is [[detailed-balance]], and no current exists. Away from it, what enters each state equals what leaves, but by different routes. There is a merry-go-round.

:::idea The cycle test
Take three states. Multiply the rates along $1\to2\to3\to1$ and along the opposite direction. If the two products are equal in every cycle, there is detailed balance. If they are not, the system goes round, and someone is paying the bill: a battery, a molecule of ATP, a difference in temperature. This criterion is Andrey Kolmogorov's. Every machine, living or not, violates it.
:::

The price of that turning is the subject of {ch:nonequilibrium}.

## Being born and dying

A cell makes molecules of a protein at a fixed rate $k$, and each molecule vanishes at rate $\gamma$. The number $n$ goes up and down one by one. An ordinary equation would give $dn/dt = k - \gamma n$, ending at $\bar n = k/\gamma$. The master equation gives the whole distribution, which is Poisson's:

:::eq poisson

The variance equals the mean. With $\bar n = 10\,000$, the fluctuation is 1%, and nobody notices it. With $\bar n = 20$ it is 22%, and two identical cells hold quite different amounts.

:::sim jumps

## Drawing exact histories

Solving the master equation on paper is rare. In 1977 Daniel Gillespie described a way of drawing histories with exactly the right probabilities, without cutting time into small pieces [@gillespie1977]. The idea is to ask directly: how long until the next event, and which one will it be?

:::eq gillespie

:::steps One step by hand
1. There are $n = 15$ molecules, with $k = 20$ and $\gamma = 1$, in lifetimes. The rates are 20 for birth and 15 for death. The total is $W = 35$.
? Each of the 15 molecules can die, and the rates add up.
2. Draw $u = 0{,}30$. The wait is $\Delta t = -\ln(0{,}30)/35 = 0{,}034$.
? The wait follows an exponential. The logarithm turns a uniform draw into an exponential one.
3. Draw another number. With chance $20/35 = 57\%$ one is born; with $43\%$ one dies.
? Each event wins in proportion to its rate.
4. Update $n$, recalculate the rates and repeat.
? No time step was chosen, and there is no discretization error. It becomes slow when there are too many events per second.
:::

When calculating means, weigh each state by the time the system spent in it, not by the number of visits. It is the most common mistake with this algorithm.

## When noise decides

In the simulation, choose "With feedback": the molecules speed up their own production. The ordinary equation now has two stable endings, and picks one from the starting point, forever. The master equation tells another story. The system stays in one state for a long time and then, through a rare fluctuation, jumps to the other. The histogram has two hills.

Raise the size of the system. The jumps become rare, in an exponential fall. In the infinite limit they vanish, and the ordinary equation holds again. We have seen this before: it is a first-order transition, this time in a system away from thermal equilibrium.

:::care The mean of many is not a typical one
With two hills, the mean falls in the valley, where there is almost never anyone. Measuring the mean of a million cells may describe a cell that does not exist. The same mistake appears with opinions, salaries and materials with domains.
:::

## Where this enters a solid

Atoms hopping on a surface while a crystal grows, vacancies on the move, defects that capture electrons: all of them have rates of the form $\nu\,e^{-E_a/k_BT}$, with the barrier $E_a$ calculated by density functional theory. The Gillespie algorithm with these rates is called kinetic Monte Carlo, and it reaches seconds or hours, while a simulation that follows every atom stays within billionths of a second. And the continuous version of the master equation, for very small steps, is the next chapter.

In today's research, the master equation is also a living mathematical object. The 2017 review by Weber and Frey shows how to write it as a sum over paths and how to calculate rare events with it [@weber2017]. Epidemics in contact networks use the same language [@pastor2015].

## Test what stayed with you

:::quiz
? In the steady state of a working molecular motor there is...
- detailed balance | Then on average it would go nowhere.
+ constant probabilities and non-zero currents | Right. Still in the probabilities, turning in the states.
- probabilities that keep oscillating | In the steady state they do not change.
? In the Gillespie algorithm, the wait until the next event is short when...
+ there are many possible events, or fast ones | Yes. The mean wait is 1/W.
- the drawn number u is close to zero | Then it is long.
- the system is close to equilibrium | Equilibrium is not what decides.
? A cell has on average 25 copies of a molecule that is born and dies at random. What is the typical fluctuation?
- 1 copy | It would be so if the variance were 1.
+ 5 copies, or 20% | That is it. √25 = 5.
- 25 copies | That is the variance, not the standard deviation.
:::
