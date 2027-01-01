---
lead: Below a certain temperature some metals lose their resistance. Not almost: all of it. A current set going in a ring keeps on for years with no battery. It is quantum mechanics the size of your hand.
- say why a superconductor is more than a perfect conductor
- explain the Cooper pair and the gap of BCS theory
- use the flux quantum and the Josephson effect
- judge carefully the announcement of a new superconductor
---
## Two facts

**Zero resistance.** Heike Kamerlingh Onnes saw it in 1911, in mercury, near 4 K [@nobel1972].

**Expelled field.** Walther Meissner and Robert Ochsenfeld discovered in 1933 that, when cooled in a magnetic field, the metal throws the field out [@meissner1933]. A perfect conductor would not do that: it would only freeze in whatever field was already there. The [[meissner-effect]] shows that this is a state of matter, with its own equilibrium.

:::steps What the London brothers deduced
1. Suppose that the electrons are all in a single wavefunction, a rigid one, that a weak field does not deform [@london1935].
? The momentum $m\mathbf v + q\mathbf A$ stays at zero, and $\mathbf j = -\dfrac{nq^2}{m}\mathbf A$ is left.
2. Put it into Maxwell's equations: $\nabla^2\mathbf B = \mathbf B/\lambda^2$.
? The only solution that does not blow up inside the metal decays from the surface.
3. $\lambda = \sqrt{m/\mu_0nq^2}$, tens of nanometres.
? A current in this skin cancels the field inside. It is what makes the magnet levitate.
:::

## How two electrons get together

Electrons repel each other. But an electron that passes pulls the ions, which are heavy and take time to return. The next electron finds an excess of positive charge there. There is an attraction, with a delay. The clue that the ions take part came in 1950: heavier isotopes of mercury become superconducting at slightly lower temperatures [@maxwell1950].

Leon Cooper showed in 1956 that, on top of a filled Fermi sea, **any** attraction binds two electrons, however weak [@cooper1956]. This is the [[cooper-pair]]: opposite spins, opposite momenta, a size of hundreds of atoms. The following year, with John Bardeen and Robert Schrieffer, he wrote down the state in which all pairs form together [@bcs1957].

:::eq bcs-eq

The exponent has $1/(N_0V)$: no expansion in powers of $V$ gets there. That is why it took 46 years.

:::idea Why the current does not die
Breaking a pair costs $2\Delta$. Deflecting a pair without breaking it would take it out of the common state shared by billions of others. An impurity or a cold phonon does not have that energy. So the collisions slow no one down.
:::

## Seeing the gap

In 1960, Ivar Giaever put a very thin insulating film between two metals and measured the tunnelling current [@giaever1960]. With one of them superconducting, almost nothing passed until the voltage reached $\Delta/e$.

:::sim bcsgap

The theory predicts $2\Delta(0) = 3.53\,k_BT_c$ for any metal. Tunnelling measurements confirm it in many metals. Lead, however, gives about 4.3 [@townsend1962]. There the attraction is strong, and a theory that takes the delay seriously is needed, that of Gerasim Eliashberg.

## A single wave

All pairs have the same phase. In a ring it must close on itself, and so the magnetic flux enters only in multiples of $h/2e$. The 2 is the signature of the pair.

In 1962, Brian Josephson, aged 22, predicted that pairs cross a thin barrier with **no** voltage at all, with a current that depends on the phase difference between the sides [@josephson1962].

:::eq josephson-eq

:::sim squid

- With a voltage, the current oscillates at 483.6 MHz per microvolt [@codata2022]. This is how the volt is kept in metrology laboratories.
- Two junctions in a ring, the SQUID, measure fields billions of times smaller than the Earth's.
- A junction with a capacitor is an artificial atom, and the basis of many quantum computers [@krantz2019].

## Vortices

Too strong a field destroys superconductivity. In **type I** materials, all at once. In **type II**, Alexei Abrikosov showed in 1957 that the field enters as thin threads, each with one flux quantum, and the material stays superconducting around them [@abrikosov1957]. These are the ones that stand high fields. The LHC magnets reach 8.3 tesla with a current of 11,080 amperes, without heating up [@cernmag]. If the vortices move, there is resistance. That is why wires are made with defects on purpose, to pin them.

## The temperature race

| year | material | $T_c$ (K) | pressure |
| --- | --- | --- | --- |
| 1986 | La-Ba-Cu-O [@bednorz1986; @nobel1987] | 35 | ambient |
| 1987 | Y-Ba-Cu-O [@wu1987] | 93 | ambient |
| 1993 | Hg-Ba-Ca-Cu-O [@schilling1993] | 133 | ambient |
| 2001 | MgB₂ [@nagamatsu2001] | 39 | ambient |
| 2015 | H₃S [@drozdov2015] | 203 | millions of atm |
| 2019 | LaH₁₀ [@drozdov2019; @somayazulu2019] | 250 | millions of atm |
| 2023 | La₃Ni₂O₇ [@sun2023] | 80 | high |
| 2026 | Hg-Ba-Ca-Cu-O [@deng2026] | 151 | ambient, after pressure |

The hydrides follow the BCS recipe: hydrogen is light and vibrates fast. Their temperature was **predicted by calculation** before it was measured. In the cuprates nobody agrees on the glue, forty years later. They are born from Mott insulators, the subject of the chapter {ch:correlation}.

:::care How to read an announcement
In 2020 *Nature* published a superconductor at 15 °C, under pressure, and in 2022 retracted it: the authors had subtracted a background from the data by a method that the paper did not describe [@snider2020; @snider2022]. In 2023 LK-99 went round the world as a room-temperature superconductor. Within weeks, other groups showed that copper sulfide impurities explained the drop in resistance [@zhu2023; @garisto2023]. Before believing, look for four things: resistance that is **zero** within the noise, expulsion of the field on **cooling** in the field, a large fraction of the volume, and another laboratory.
:::

## Exercises

1. Aluminium has $T_c = 1.18$ K and $\theta_D = 428$ K. What value of $N_0V$ does the BCS formula require?
2. If $T_c \propto M^{-1/2}$, how much does the $T_c$ of mercury, 4.15 K, change from mass 200 to 204?
3. How many flux quanta does the Earth's field, 50 µT, put through a ring of 1 mm²?

:::deep Answers
1. $1/N_0V = \ln(1.13\times428/1.18) = 6.0$, so $N_0V = 0.17$. A weak attraction, as the theory assumes.
2. It falls 1%, or 0.04 K. Small, but easy to measure.
3. $5\times10^{-5}\times10^{-6}/2.07\times10^{-15} = 24.000$. A SQUID can tell a millionth of one of them.
:::

## Test what stayed

:::quiz
? Which experiment separates a superconductor from a perfect conductor?
- Measuring the resistance | Both would give zero.
+ Cooling already inside a field and seeing if it is expelled | Right.
- Seeing if a magnet levitates over it, placed after cooling | A perfect conductor would do it too.
? Why does the flux quantum have $2e$, and not $e$?
+ Because the carriers of the current are pairs | Exactly.
- Because of the two spins | Spin does not change the charge.
- By convention | It is measured.
? A paper shows the resistance falling a thousand times at 280 K. Is it a superconductor?
- Yes | Other transitions also bring the resistance down.
- No, it is impossible at that temperature | No known law forbids it.
+ One cannot tell: the zero and the expulsion of the field are missing | Yes.
:::
