---
lead: In the chapter on temperature, Boltzmann's rule was handed over almost as a gift. Now we will earn it. Everything comes from a single assumption, that an isolated system has no favourites, and from a great deal of counting.
- count the arrangements of two bodies in contact
- say what an ensemble is and when to use each one
- use the free energy to decide who wins, energy or entropy
- read the heat capacity in the fluctuations of energy
---
## A single assumption

Describe a piece of matter completely, with the position and the state of every particle. That is a [[microstate]]. From outside you only see the energy, the volume and the number of particles: the [[macrostate]]. Each macrostate corresponds to a vast number of microstates.

Statistical mechanics rests on one sentence: **in an isolated system at equilibrium, all the possible microstates are equally likely** [@tongstat]. There is no general proof of it. It is accepted because everything deduced from it agrees with experiment.

The method comes out of the sentence. To know what will happen, count. The macrostate with the most microstates wins, and with many particles it wins by such a margin that the others never show up.

## Two bodies exchanging energy

The cleanest example is the Einstein solid: a set of oscillators that store energy in equal packets, $\hbar\omega$. The number of ways of sharing $q$ packets among $N$ oscillators is a counting problem, and it equals $\binom{q+N-1}{q}$.

:::steps Counting everything in a small case
1. Two solids, A and B, with 3 oscillators each, share 6 packets. If A keeps 3, there are $\binom{5}{3} = 10$ ways in A and 10 in B: 100 in total.
? The choices in A and in B are independent, which is why the numbers multiply.
2. If A keeps 0, there is 1 way in A and $\binom{8}{6} = 28$ in B: 28 in total.
? Having all the energy in B is possible. It is only less common.
3. Adding all the splits, there are $\binom{11}{6} = 462$ ways.
? It is the number of ways of sharing 6 packets among 6 oscillators. It is worth adding the seven splits by hand to check.
4. The chance of an equal split is $100/462 = 22\%$. That of A being left with nothing is $28/462 = 6\%$.
? With 3 oscillators, seeing heat "run away" from a body is common. With $10^{22}$, the chance is so small that the whole universe would not have time to see it.
:::

:::sim contact

Raise the oscillators and the packets together and watch the peak become narrower. Then make A much smaller than B. The peak moves, but the two numbers of the last readout stay equal to each other: each oscillator, in A or in B, keeps the same mean energy. That is what equal temperature means.

:::idea The second law is statistical
Heat goes from hot to cold because there are vastly more ways for energy to be shared than to be concentrated. No force compels it. It is the same reason why a shuffled deck does not return to its factory order.
:::

## Where Boltzmann's rule comes from

Now let body B grow into an enormous reservoir, and look only at one specific state of A, with energy $E$. The number of ways for the pair is the number of ways for B with the energy left over. The logarithm of that number is an entropy, and since $E$ is small next to the total, it falls in a straight line: $S_B(E_{tot} - E) \approx S_B(E_{tot}) - E/T$. Take the exponential and the rule appears: the chance is proportional to $e^{-E/k_BT}$.

Each physical situation calls for its own set of probabilities, an [[ensemble]]:

| What is held fixed | Name | Weight of each state |
|---|---|---|
| Energy | microcanonical | all equal |
| Temperature | canonical | $e^{-E/k_BT}$ |
| Temperature and chemical potential | grand canonical | $e^{-(E-\mu N)/k_BT}$ |

For large systems, with short-range interactions and away from a first-order transition, all three give the same means. You choose whichever makes the calculation easiest. The last one is the favourite for electrons.

For any probabilities, equal or not, the [[entropy]] is written like this [@sethna]:

:::eq gibbs-entropy

:::deep Entropy as missing information
In 1957 E. T. Jaynes proposed reading statistical mechanics backwards [@jaynes1957]. Suppose you only know the mean energy. The most honest distribution is the one that assumes the least beyond that, namely the one of largest entropy. Working it out, with a Lagrange multiplier for the energy, the result is Boltzmann's rule. The same entropy formula, with another constant in front, measures information in a computer. That link returns in the chapter on {ch:nonequilibrium}.
:::

## Energy against entropy

At fixed temperature, the system seeks neither the smallest energy nor the largest entropy. It looks for the minimum of the [[free-energy]]:

:::eq free-energy

:::steps Who wins, and when
1. A molecule can be folded in 1 way or stretched in 1000 ways. Stretching costs $0{,}20\ \mathrm{eV}$.
? The best-known real case is a protein. The numbers here are invented for the calculation.
2. The free energy of stretching is $\Delta F = 0{,}20\ \mathrm{eV} - k_BT\ln 1000$, with $\ln 1000 = 6{,}908$.
? The entropy gained is $k_B$ times the logarithm of the ratio between the numbers of ways.
3. It vanishes at $T = 0{,}20/(8{,}617\times10^{-5}\times6{,}908) = 336\ \mathrm{K}$.
? Below that, energy rules and the molecule folds. Above, entropy rules.
4. At 300 K, $\Delta F = 0{,}20 - 0{,}1786 = 0{,}0214\ \mathrm{eV}$. The ratio of stretched to folded is $e^{-0{,}0214/0{,}02585} = 0{,}44$.
? Notice that there is no sudden switch. A single molecule only changes gradually. For a true transition, many parts have to cooperate.
:::

The last step holds the central question of the module. Water freezes at 0 °C, and not "gradually between −30 and +30". What makes $10^{23}$ molecules change together? The answer begins in {ch:phase-transitions}.

## Listening to the fluctuations

In contact with a reservoir, the energy of a system trembles around the mean. That trembling is not a flaw; it is a measurement:

:::eq heat-fluct

Differentiate $\ln Z$ twice and the equality appears [@tongstat]. Read what it says. To know how much energy it takes to heat a body, it is enough to watch it at rest and see how much its energy fluctuates. Every simulation in this module measures the [[heat-capacity]] that way. And where the fluctuations grow without limit, the heat capacity diverges.

:::care What "equilibrium" demands
Everything here assumes that the system has had time to visit the states that matter. A glass, a diamond and a simulation that is too short can stay trapped for much longer than you expect. The result looks like equilibrium and is not. The chapter {ch:monte-carlo} shows how to be suspicious, and {ch:disorder} shows materials that live like this.
:::

## Test what stayed with you

:::quiz
? Why do the numbers of arrangements of two bodies multiply, while the entropies add?
+ Because entropy is the logarithm of the number of arrangements | Right. The logarithm turns a product into a sum.
- Because energy is conserved | It is, but that is not the reason.
- Because the bodies have the same temperature | The rule holds even before the temperatures become equal.
? A system is in contact with a heat bath. At equilibrium, which quantity is smallest?
- The energy | Only at zero temperature.
- The entropy | It tends to grow.
+ The free energy | That is it: F = E − TS weighs both.
? You simulate a magnet and notice that the energy fluctuates much more at a certain temperature. What is there?
- A bug in the program | It could be, but there is a physical explanation.
+ A peak in the heat capacity | Yes. The variance of the energy is k_BT² times the heat capacity.
- A minimum of the entropy | Energy fluctuations do not tell you that.
:::
