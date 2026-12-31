---
lead: How much heat fits in a solid? Classical physics gave a single answer for all of them, and cold crystals contradicted it. The explanation, from 1907, was the first time quantum mechanics entered solid matter.
- explain the Dulong and Petit law and why it fails in the cold
- derive the formulas of Einstein and Debye
- separate the electronic and the vibrational parts in real data
- calculate the heat capacity from the phonons of a material
---
## Twenty-five for everybody

Heat one mole of atoms of lead, aluminium or tungsten by one degree, at room temperature. The cost is almost the same: close to 25 joules. Pierre Dulong and Alexis Petit noticed the rule in 1819. Classical physics explains it in one line: each atom oscillates in three directions, each direction stores $k_BT$, half in motion and half in the springs.

$$C = 3N_Ak_B = 3R = 24.94\ \mathrm{J/(mol\,K)}$$

Neither the mass, nor the spring, nor the material comes in. And that is the problem: at 100 K lead still stores 24.4, but silicon only 7.3 [@janaf]. The classical rule has no knob to turn to explain that.

## Einstein: steps

In 1907, Albert Einstein took Planck's idea from light to atoms [@einstein1907]. Suppose that all oscillate with the same frequency, and that the energy changes only in steps of $\hbar\omega$. If the step is much larger than $k_BT$, almost no oscillator manages to climb the first one. It **freezes**: it takes in no heat.

:::steps Einstein's formula
1. Each oscillator stores, on average, $\dfrac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}$, besides the zero point.
? It is the energy of one step times the average number of steps.
2. Differentiate with respect to $T$ and multiply by $3N_A$ oscillators.
? Heat capacity is how much the energy grows per degree.
3. With $x = \theta_E/T$ and $\theta_E = \hbar\omega/k_B$: $C = 3R\,\dfrac{x^2e^x}{(e^x-1)^2}$.
? When hot, $x \to 0$ and $3R$ is left. When cold, it falls as $e^{-\theta_E/T}$.
:::

Light atoms held by stiff bonds have a large $\omega$ and freeze early. That is why diamond, even at room temperature, is "cold".

## Debye: waves of all sizes

Very close to absolute zero, Einstein's curve falls too fast. The mistake is giving everyone the same frequency. Long waves have almost zero frequency, and for them **no** cold is cold enough. Peter Debye fixed this in 1912 [@debye1912]: he treated the crystal as an elastic medium, with $\omega = vk$, and stopped counting at $3N$ modes.

:::eq debye-cv

:::steps Where the cube comes from
1. In the cold, only the modes with $\hbar\omega \lesssim k_BT$ are awake.
? The others are frozen, as in Einstein.
2. They are the ones that fit in a sphere of radius $k = k_BT/\hbar v$.
? Because $\omega = vk$.
3. Their number grows as $k^3 \propto T^3$, and each stores about $k_BT$.
? The energy goes as $T^4$, and its derivative as $T^3$.
:::

:::sim cvsolid

The [[debye-temperature]] sums up the stiffness of a material in one number. Notice hot aluminium: the dots go above $3R$. It is not a mistake. The tables give the heat at constant **pressure**, which includes the work of expanding, and in metals the electrons come in as well.

## Reading a metal with a ruler

In a very cold metal two contributions add up: that of the electrons, proportional to $T$ (chapter {ch:sommerfeld}), and that of the vibrations, to $T^3$.

:::eq low-t-cv

The trick is to divide by $T$ and plot against $T^2$. It becomes a straight line. Here is tungsten, with reference values [@white1984]:

| $T$ (K) | $C$ (mJ/mol K) | $C/T$ | $T^2$ |
| --- | --- | --- | --- |
| 1 | 1,04 | 1,040 | 1 |
| 2 | 2,29 | 1,145 | 4 |
| 4 | 6,25 | 1,563 | 16 |
| 5 | 9,37 | 1,874 | 25 |

:::steps Two numbers from one line
1. Slope between 1 and 4 K: $\beta = (1.563-1.040)/15 = 0.0348\ \mathrm{mJ/(mol\,K^4)}$.
? Between 2 and 5 K it gives 0.0347. The points really are on a line.
2. $\theta_D = \left(\dfrac{12\pi^4R}{5\beta}\right)^{1/3} = 382\ \mathrm{K}$.
? It is the Debye temperature of the cold, the one that knows the speed of sound.
3. Intercept at $T = 0$: $\gamma = 1.040 - 0.035 = 1.005\ \mathrm{mJ/(mol\,K^2)}$.
? These are the electrons. At 1 K they account for 97% of the heat capacity of tungsten.
:::

:::care One temperature, two values
In the lab, the whole curve of tungsten asks for a $\theta_D$ close to 315 K, not 382. Both are right. The cold sees only the long waves; the heat sees all the modes, and the real curve flattens before Debye's line. When quoting a Debye temperature, say over which range it was taken.
:::

## Today: adding up the real phonons

With the frequencies of the chapter {ch:phonons} there is no need to assume anything. Add Einstein's formula over all the modes, each with its own frequency. For the silicon calculated in this book:

| $T$ (K) | calculated phonons | Debye, 645 K | NIST-JANAF |
| --- | --- | --- | --- |
| 100 | 7,52 | 5,71 | 7,27 |
| 200 | 15,76 | 15,60 | 15,64 |
| 300 | 19,89 | 20,01 | 20,05 |

No experimental number went into the first column. It came from the atomic number and the mass of silicon, LDA and quantum mechanics.

## Exercises

1. Estimate $\theta_D$ of silicon from the speed of sound, $\theta_D = (\hbar v/k_B)(6\pi^2n)^{1/3}$, with $v = 6.35$ km/s and $n = 5.0\times10^{28}\ \mathrm{m^{-3}}$.
2. At what temperature do the electrons and vibrations of tungsten contribute equally?
3. In a two-dimensional crystal, with $\omega = vk$, which power of $T$ appears in the cold?

:::deep Answers
1. About 700 K. The usual value, 645, comes from another average of the speeds and modes.
2. $\gamma T = \beta T^3$, so $T = \sqrt{\gamma/\beta} = \sqrt{1.005/0.0348} = 5.4$ K.
3. $T^2$: the awake modes fit in a circle, not in a sphere.
:::

## Test what stayed

:::quiz
? Why does silicon store less heat than lead at 100 K, per mole of atoms?
- Because it has fewer atoms | The comparison is per mole.
+ Because its modes have higher frequencies, and many are still frozen | Right.
- Because it is not a metal | Electrons hardly count at 100 K.
? What did Debye change with respect to Einstein?
- He used classical mechanics | Both use energy steps.
- He included the electrons | That came later, with Sommerfeld.
+ He gave each wave its own frequency, starting from zero | Exactly. It is the long waves that save the cold end.
? In a plot of $C/T$ against $T^2$, what does a line through the origin indicate?
+ That there are no free electrons: it is an insulator | Yes. The intercept is the electronic part.
- That the crystal does not vibrate | Then the line would be horizontal.
- That the measurement failed | It is what is expected of pure silicon.
:::
