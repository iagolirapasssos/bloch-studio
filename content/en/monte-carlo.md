---
lead: Almost no interesting model has an exact solution. The way out is to draw lots. An algorithm from 1953, five lines long, lets you calculate properties of systems with millions of particles, and it is still used every day. Harder than writing it is knowing the size of the error of the result. This chapter teaches both.
- explain why drawing works where summing is impossible
- derive the Metropolis rule from detailed balance
- calculate the error of a mean with correlated measurements
- recognize a simulation that has not reached equilibrium yet
---
## Summing is impossible, drawing is not

A lattice of $10\times10$ spins has $2^{100} \approx 1{,}3\times10^{30}$ arrangements. Listing a billion per second would take longer than the age of the universe. But almost all of those arrangements have negligible weight. The idea of the [[monte-carlo]] method is to visit only the ones that matter, with the right frequency.

If we manage to get a sequence of arrangements in which each one appears in proportion to its Boltzmann weight, the mean of any quantity is just the plain mean along the sequence. The problem changes from "sum everything" to "produce that sequence".

## A chain with the right memory

The sequence is built step by step. The next arrangement is drawn from the current one, and only from it: this is a [[markov-chain]]. For it to reach the Boltzmann distribution, two conditions are enough [@walter2015]:

- **[[ergodicity|Ergodicity]]:** any arrangement can be reached from any other.
- **[[detailed-balance|Detailed balance]]:** at equilibrium, each move is compensated by the opposite move.

:::eq balance

The secret is to divide the two sides. What remains is $w(A\to B)/w(B\to A) = p_B/p_A = e^{-(E_B - E_A)/k_BT}$. The partition function, which we cannot calculate, has disappeared. Only the energy difference is left, and it usually depends on half a dozen neighbours.

In 1953 Nicholas Metropolis, Arianna and Marshall Rosenbluth, and Augusta and Edward Teller proposed a simple solution for that ratio [@metropolis1953]: propose a small change and accept it with probability

:::eq metropolis

If the energy goes down, always accept. If it goes up, accept sometimes. In 1970 W. K. Hastings generalized the rule to proposals that are not symmetric [@hastings1970].

:::steps The algorithm, for the Ising model
1. Pick a spin at random.
? Any change can be proposed, as long as proposing the way back is equally likely.
2. Calculate $\Delta E = 2 s_i(J\sum_{nb} s_j + h)$.
? Only the neighbours enter. The cost does not depend on the size of the lattice.
3. Draw $u$ between 0 and 1. If $u < e^{-\Delta E/k_BT}$, flip the spin.
? If $\Delta E \le 0$, the exponential is at least 1, and the flip always happens.
4. If it was refused, **count the old arrangement once more** in the mean.
? This is the most common mistake of first-time programmers. A refusal is information too: it says that the current arrangement weighs a lot.
5. Repeat. $N$ attempts make one sweep, the unit of time of the simulation.
? It is only a unit for counting. The time of the algorithm is not the time of a laboratory clock.
:::

In code, for a lattice of side $L$ without field, with $J = k_B = 1$:

```
repeat N times:
    i = draw a site
    dE = 2 * s[i] * (s[right] + s[left] + s[up] + s[down])
    if dE <= 0 or random() < exp(-dE / T):
        s[i] = -s[i]
```

## Watch it work where the answer is known

Before trusting a program, test it where the answer is known. Here, a single particle in a potential with two valleys. The exact curve comes from an integral.

:::sim mcmc

With a jump of 0.05 almost everything is accepted, but the particle crawls and takes very long to get to know both valleys. With a jump of 4 most are refused: fewer than one proposal in five gets through. In between lies a good value, and an acceptance rate between a quarter and a half is usually a reasonable starting point. Watch the autocorrelation time while you change the jump.

Now set the jump to 0.5 and lower the temperature to 0.08. The particle stays in a single valley. The histogram looks lovely, smooth, converged. And it is wrong by half.

:::care The error that does not show in the plot
A trapped simulation looks perfectly stable. No error bar calculated from it gives the problem away, because it does not know what it has not visited. Protect yourself: start from very different points (everything aligned and everything shuffled) and accept the result only if both reach the same place.
:::

## The size of the error

A mean without an error is not a result. The start of the simulation still remembers where it began and has to be thrown away: this is [[thermalization]]. The mean comes from the rest. But consecutive arrangements are alike, and a thousand similar measurements are not worth a thousand. The [[autocorrelation]] $\tau$ says how many steps it takes the simulation to forget where it was, and it corrects the calculation [@walter2015]:

:::eq mc-error

:::steps Ten thousand measurements worth a hundred
1. You took $N = 10\,000$ measurements of the magnetization, with standard deviation $\sigma = 0{,}1$. The naive calculation gives $0{,}1/\sqrt{10\,000} = 0{,}001$.
? It assumes that each measurement is independent of the others.
2. The autocorrelation time is $\tau = 50$. The number of measurements that count is $N/2\tau = 100$.
? Add up the autocorrelation function until it disappears into the noise. A simpler method is to group the measurements into ever larger blocks and watch the error grow until it levels off.
3. The true error is $0{,}1\sqrt{2\times50/10\,000} = 0{,}01$.
? Ten times larger than the naive one. A five-sigma "effect" becomes half a sigma and disappears.
:::

:::try Do it yourself
Write the Ising algorithm in your favourite language, for $L = 16$. Compare the energy per spin at $T = 2{,}5$ with $-1.133$, the value for this size with glued edges. On the infinite lattice it is $-1.106$: the difference comes from the size, not from a mistake of yours. Then measure with blocks of 1, 10, 100 and 1000 sweeps and watch the error grow. If it never stops growing, your simulation is too short.
:::

## What came afterwards

The 1953 algorithm changes one spin at a time. Near a transition this becomes very slow, and the cure, with whole clusters, is in {ch:criticality}. In another direction, recent research uses generative neural networks, trained to produce independent arrangements in one go. An example from 2019 uses autoregressive networks and also obtains the free energy, which plain Metropolis does not give [@wu2019]. The same principle of drawing with the right weight fits models in statistics, in machine learning [@carleo2019] and in the chapter on {ch:uncertainty}.

## Test what stayed with you

:::quiz
? Why does the partition function not need to be known in the Metropolis algorithm?
- Because it equals 1 | It is a huge number.
+ Because only the ratio of two weights enters, and Z cancels in it | Right.
- Because the algorithm is approximate | Given enough time, it samples the exact distribution.
? What should you do when the proposal is refused?
- Try until one is accepted, recording nothing | That distorts the means.
+ Count the current arrangement again | Yes. It is part of the rule.
- Go back to the initial arrangement | There is no reason to.
? Two identical simulations give 0.712 ± 0.001 and 0.745 ± 0.001. What is most likely?
- Chance | A difference of more than twenty sigmas is not chance.
- The model has two true values | Before concluding that, suspect the errors.
+ The errors were calculated without taking autocorrelation into account, or equilibrium is missing | That is it. It is the first place to look.
:::
