---
lead: Diamond, silicon and copper have electrons to spare. One insulates, another makes computers, the third makes wires. The difference fits in a count: how many electrons there are per cell, and whether they stop in the middle of a band or at its top.
- predict whether a crystal can be an insulator by counting electrons
- read the gap, its kind and the masses in a band diagram
- explain what a hole is and the sign of the Hall effect
- calculate the carriers of pure silicon
---
## A full band does not conduct

Each band takes two electrons per cell. Fill the states from the bottom up, as in Sommerfeld’s gas, and look at where you stopped.

If the last band is half full, there are empty states right next to the occupied ones. The slightest electric field pushes all the $\mathbf{k}$ sideways, more electrons are left going than coming, and a current flows. It is a metal.

If the band filled up to the top, for each electron with velocity $v$ there is another with $-v$. The field pushes the $\mathbf{k}$, but whatever leaves one side of the zone enters through the other, and the set is still full. **Full band, zero current**, however many electrons it has. To conduct, something must jump the [[gap]].

:::sim filling

Start with 2 electrons per cell and a gap of 1.1 eV: a semiconductor. Go to 1: a metal, with the Fermi level in the middle of the band. Go back to 2 and take the gap to −0.4 eV. The bands overlap in energy, the lower one spills electrons into the upper one, and a [[semimetal]] appears.

:::idea The counting rule
**Odd** number of electrons per cell: the crystal has to be a metal, because a band is left half full. **Even** number: it can be an insulator, if there is a gap in every direction, or a metal, if the bands overlap. Beryllium has two valence electrons per atom and conducts, for exactly this reason.
:::

The rule assumes that each electron ignores the others, except for their average. When the repulsion is strong, a crystal with an odd number can be an insulator. That is the Mott insulator, of the chapter {ch:correlation}.

## Reading a diagram

| Crystal | Gap at 300 K | Kind | Where the bottom of the conduction is |
|---|---|---|---|
| Germanium | 0.66 eV | indirect | at L |
| Silicon | 1.12 eV | indirect | near X |
| Gallium arsenide | 1.42 eV | direct | at Γ |

Values from [@ioffege; @ioffesi; @ioffegaas]. The kind matters as much as the size. A photon has almost no momentum, and so it only links states with the same $\mathbf{k}$. In the [[direct-gap]] of gallium arsenide, an electron comes down and emits light of 871 nm, in the infrared. In silicon, the electron at the bottom of the conduction is far in $\mathbf{k}$ from the top of the valence. It needs a lattice vibration to make up the difference, and that is rare. That is why there are gallium arsenide LEDs, and not silicon ones.

## The mass that the band gives

Near the bottom, any band looks like a parabola. Compare it with $\hbar^2k^2/2m$, and the curvature becomes a mass:

:::eq eff-mass

It is the [[effective-mass]]. It sums up in one number everything the crystal does to the electron. In gallium arsenide it is 0.063 of the free mass [@ioffegaas]: the band is sharply curved, the electron is nimble, and the material suits fast circuits. In silicon, the bottoms are ellipses, with mass 0.98 in one direction and 0.19 in the other two [@ioffesi].

:::steps The mass of a chain
1. In a chain, $E = -2|t|\cos ka$. Near $k = 0$, $E \approx -2|t| + |t|a^2k^2$.
? The cosine is $1 - x^2/2$ for small $x$.
2. Comparing with $\hbar^2k^2/2m^*$: $m^* = \hbar^2/(2|t|a^2)$.
? Larger hopping, lighter electron. It is the first bridge between tight-binding parameters and a measurement.
3. With $|t| = 1\ \mathrm{eV}$ and $a = 0{,}25\ \mathrm{nm}$, $m^* = 0{,}61\,m$.
? Bands a few electronvolts wide give masses close to the free one. It is no accident that Drude’s model works.
4. At the top of the band, the same sum gives $m^* = -0{,}61\,m$.
? The curvature is downwards. A force to the right accelerates the electron to the left. The next topic mends this oddity.
:::

## The hole

Take one electron away from the top of a full band. Instead of following the billions that stayed, follow the vacancy. A full band carries no current. Without one electron of charge $-e$ and velocity $v$, it carries $+ev$: the same current as **one positive particle with velocity $v$**. And since the negative mass and the negative charge change sign together, the vacancy responds to fields as a particle of positive charge and positive mass. It is the [[hole]].

Here the mystery of the Hall effect is solved. In beryllium and aluminium, parts of the [[fermi-surface]] surround empty regions instead of filled ones. In them the current is of holes, and the sign may reverse. In aluminium this shows only in a strong magnetic field. No real positive charge has to move through the metal.

## How many carriers heat creates

:::eq intrinsic

:::steps Pure silicon at 300 K
1. $N_c = 3{,}2\times10^{19}$ and $N_v = 1{,}8\times10^{19}\ \mathrm{cm^{-3}}$ [@ioffesi]. The geometric mean is $2{,}4\times10^{19}$.
? They are the states available near the edges of the bands.
2. $E_g/2k_BT = 1{,}12/(2\times0{,}02585) = 21{,}7$, and $e^{-21{,}7} = 3{,}9\times10^{-10}$.
? The 2 appears because the Fermi level sits in the middle of the gap.
3. $n_i = 9{,}4\times10^{9}\ \mathrm{cm^{-3}}$.
? The table of the Ioffe Institute gives $1\times10^{10}$. For comparison, there are $5\times10^{22}$ atoms per cm³: one free electron for every five trillion atoms.
4. 10 °C warmer, and the number doubles.
? It is in the exponent. That is why the thermistor is such a sensitive thermometer, and why silicon that is too hot stops working as designed.
:::

Between semiconductor and insulator there is no sharp border, only the size of the gap. Diamond is silicon with stronger bonds.

:::vello Asking for the bands
In VelloTB, open **New > Silicon** and turn on **Bands** and **Gap and masses**. The results window gives the gap, whether it is direct or indirect and at which point each extreme lies. The masses come from the curvature at those points. Compare with the table of this chapter and be suspicious of everything that does not match: models fitted to the energies may get the curvatures wrong.
:::

:::check
With $E_g = 0{,}66\ \mathrm{eV}$, the exponential of germanium is $e^{-12{,}8} = 2{,}9\times10^{-6}$, seven thousand times that of silicon. That is why the first transistors, made of germanium, failed in the heat.
:::

## Test what stayed

:::quiz
? A crystal has three valence electrons per cell. Without strong repulsion, it is...
+ necessarily a metal | Right. One band is left half full.
- necessarily an insulator | With an odd number, a partly filled band is always left.
- a semiconductor, if the gap is small | The gap does not help: the Fermi level is inside a band.
? Why does a full band carry no current?
- Because its electrons are still | They move, and fast.
+ Because for each velocity there is an opposite one, and the field does not change that | Yes. There is no empty state to change the sum.
- Because it is far from the Fermi level | Even right next to it, a full band does not conduct.
? Two semiconductors have the same gap. In the first the conduction band is more curved. What does that say?
- That it has more electrons | The curvature does not count electrons.
- That its gap is direct | The two things are independent.
+ That its electrons are lighter | Yes. The effective mass is the inverse of the curvature.
:::
