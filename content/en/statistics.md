---
lead: A grain of copper has 10²⁰ atoms, and nobody is going to follow them all. There is no need. When there are many, averages become certain, and a single rule says how the energy is shared. This chapter presents that rule and the two quantum versions that solids use.
- use the Boltzmann factor to compare populations
- calculate averages with the partition function
- say what changes for fermions and for bosons
- estimate the Fermi energy of a metal and understand what it changes
---
## What temperature is

Put a hot body against a cold one. Energy passes from the hot to the cold, until it stops. What has become equal in the two is not the energy, it is the [[temperature]]. To say why, we have to count.

One and the same outer state (volume, total energy) can be made up on the inside in many different ways. Call the number of them $\Omega$. The [[entropy]] is the logarithm of that number:

:::eq entropy

The logarithm is there so that the entropies of two parts add up, since the numbers of ways multiply. The exchange of energy stops when no redistribution increases the total number of ways any further, and that happens when $\partial S/\partial E$ is equal in the two bodies. That derivative is, by definition, $1/T$ [@tongstat].

The constant $k_B$ only converts units, from kelvin to energy. The number to keep is this one: at room temperature, $k_BT \approx 0.026\ \mathrm{eV}$. It is the ruler for everything thermal in this book. An energy much smaller than this is irrelevant. A much larger one is frozen.

## Boltzmann's rule

Put a small system in contact with a large reservoir at a temperature $T$. The chance of finding the system in a state of energy $E$ falls exponentially:

:::eq boltzmann

The intuition is simple. Giving energy to the system means taking it from the reservoir, and that reduces the ways the reservoir can arrange itself. The larger $E$, the rarer.

The denominator $Z$, the [[partition-function]], only makes sure that the chances add up to 1. But it holds everything. If you know $Z$, you know the mean energy, the heat capacity and the entropy:

:::eq partition

:::steps Two levels and one temperature
1. A defect has two states, with energies $0$ and $\Delta = 0.05\ \mathrm{eV}$. So $Z = 1 + e^{-\Delta/k_BT}$.
? The sum runs over all states. The one of zero energy contributes $e^0 = 1$.
2. At $300\ \mathrm{K}$, $k_BT = 0.02585\ \mathrm{eV}$ and $e^{-\Delta/k_BT} = e^{-1.934} = 0.1446$.
? The ratio $\Delta/k_BT$ is the only number that matters. Always calculate that ratio first.
3. The chance of the upper state is $0.1446/1.1446 = 0.126$, or 12.6%.
? However long you wait, it never goes above 50%: raising the temperature evens out the two, but does not invert them.
4. The mean energy is $0.126\times0.05 = 0.0063\ \mathrm{eV}$.
? The result is the same as from the derivative of $\ln Z$. It is worth checking once.
5. At $30\ \mathrm{K}$, the chance falls to $4\times10^{-9}$.
? Ten times less temperature, and the exponential collapses. This is why delicate experiments are done in the cold.
:::

## Identical particles change the counting

The rule above holds for a state of the whole system. For many particles, the useful question is another: how many are there, on average, in each level? And here quantum mechanics comes in with a surprise. Two electrons are strictly identical, and swapping one for the other does not produce a new state. Counting them as if they were numbered balls gives the wrong answer.

Nature has two types of particle:

- **[[fermion|Fermions]]**, such as electrons, protons and neutrons, obey the Pauli principle: at most one per state.
- **[[boson|Bosons]]**, such as photons and phonons, can pile up freely in the same state.

:::eq fermi-dirac

:::eq bose-einstein

The formulas differ by one sign, and that sign separates a metal from a laser beam. The first appeared in Enrico Fermi's work of 1926 [@fermi1926].

:::sim fermi

Stay with the fermions and take the temperature to 10 K. The curve becomes a step: all full below $\mu$, all empty above. Go up to 3000 K and the step softens over a band of about $4k_BT$. The electrons that change places are only in that band. Now choose "Compare" and look far from $\mu$, on the right side. The three curves meet. When almost all states are empty, nobody competes for a place, and classical statistics is enough. This is the case of the conduction electrons in an ordinary semiconductor.

The energy $\mu$ is the [[chemical-potential]]: what it costs to add one particle to the system. At $T = 0$, for electrons, it is the energy of the last occupied level, the [[fermi-energy]].

## A metal is a frozen gas

How high does the last level go? Suppose the electrons are free inside the metal. They fill the states of lowest energy, two per state, until they run out. The calculation, done step by step in the chapter on the electron gas, gives:

:::eq fermi-energy

:::steps Copper
1. Each atom contributes one free electron, the 4s. There are 4 atoms in a cube of $0.3615\ \mathrm{nm}$: $n = 4/(0.3615\times10^{-9})^3 = 8.47\times10^{28}\ \mathrm{m^{-3}}$.
? The edge of the cube was measured with X-rays [@nbs539v1]. The number of free electrons per atom is an assumption, and it works well for copper.
2. $E_F = \frac{\hbar^2}{2m}(3\pi^2n)^{2/3} = 7.0\ \mathrm{eV}$.
? It is much larger than $k_BT = 0.026\ \mathrm{eV}$. The electron gas of a metal is practically at absolute zero.
3. As a temperature, $T_F = E_F/k_B = 8.2\times10^4\ \mathrm{K}$.
? The surface of the Sun is at 5800 K. Copper melts long before its electrons "feel" the heat.
4. The fraction of electrons that takes part in exchanging heat is of order $T/T_F$. At 300 K, their contribution to the heat capacity is $\frac{\pi^2}{2}\frac{T}{T_F} = 1.8\%$ of $Nk_B$.
? The classical theory predicted 150%. That huge error puzzled physicists for decades and was solved by Fermi statistics [@tongstat].
:::

:::idea Only the edge matters
In a metal, the electrons well below $E_F$ are stuck in place. Not by a force, but because all the neighbouring states are already taken. Only those close to $E_F$ can respond to an electric field, to a magnet or to heat. That is why people who study metals talk so much about what happens "at the Fermi level" and almost never about the rest.
:::

## Where we are going

These ideas appear in almost every chapter that follows. The number of vacancies in a crystal is a Boltzmann factor. The heat it stores is a sum over bosons. The current in a transistor is the tail of a Fermi curve. And when the particles start to interact with one another, something new arises, phase transitions, with a whole part of the book devoted to them: it starts at {ch:probability}.

## Test what stayed

:::quiz
? Two states are 0.026 eV apart, at room temperature. What is the ratio of the upper population to the lower one?
- 0.5 | It would only be one half if the separation were 0.69 k_BT.
+ About 0.37 | Right. The separation is k_BT, and e⁻¹ = 0.37.
- Almost zero | That would need a separation many times larger than k_BT.
? On the Fermi-Dirac curve, what is the occupation of a state with energy exactly equal to μ?
- 1 | One is the value well below μ.
+ 1/2 | Yes, at any temperature above zero: 1/(e⁰ + 1) = 1/2.
- It depends on the temperature | This is the only point on the curve that does not depend on it.
? Why do the electrons of a metal contribute almost nothing to the heat capacity at room temperature?
- Because they are light | The mass enters T_F, but the reason is another.
+ Because only those within about k_BT of the Fermi level have empty states to go to | Yes. The others are surrounded by full states.
- Because they do not exchange energy with the lattice | They do, and that is how a metal heats up when current flows.
:::
