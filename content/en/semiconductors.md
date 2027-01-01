---
lead: Replace one silicon atom in every five million with phosphorus, and the resistance of the crystal falls hundreds of thousands of times. No other kind of material responds so much to so little. That sensitivity fits in your pocket, billions of times over.
- explain why a little phosphorus releases so many electrons
- estimate the energy and size of the state of an impurity
- use the law of mass action
- read the three regions of the curve of carriers against temperature
---
## The pure crystal hardly conducts

In the chapter {ch:bands} we counted the electrons that heat lifts across the gap. In silicon at 300 K there are about $10^{10}$ per cm³, for $5\times10^{22}$ atoms. Each one leaves a hole. With so few carriers, the resistivity of pure silicon is $3.2\times10^5$ Ω·cm [@ioffesi]. That of copper is more than a hundred billion times smaller.

For years, measurements on semiconductors did not repeat from one laboratory to another. The reason became clear only with Alan Wilson's band theory, in 1931 [@wilson1931]: conduction was ruled by the impurities, in amounts nobody could measure.

## One extra electron, almost free

Phosphorus is to the right of silicon in the periodic table. Four of its five electrons make the bonds. The fifth is left over, held only by the extra $+e$ charge of the ion. It is a hydrogen atom inside the crystal, with two differences: the mass is the effective one, and the attraction is weakened by the permittivity of silicon. The atom that gives is called a [[donor]].

:::eq shallow-donor

:::check The numbers for silicon
With $m^*\approx0.26\,m$ and $\varepsilon_r = 11.7$, the energy comes out as $13.6\times0.26/11.7^2 = 26$ meV, and the radius, $0.053\times11.7/0.26 = 2.4$ nm. The measured value for phosphorus is 45 meV [@ioffesi]. The model errs near the nucleus, where screening fails, but gets the essential right: the electron is held by an energy similar to that of ambient heat, and its state covers thousands of atoms.
:::

Boron is on the other side, with one electron less. It takes one from the valence and leaves an almost free hole, also with 45 meV. It is an [[acceptor]]. With donors the material is **n-type**; with acceptors, **p-type**.

## The seesaw

Electrons and holes are created in pairs and destroyed in pairs. In equilibrium, the rate of destruction is proportional to $np$, and that of creation depends only on temperature. So the product is fixed, with doping or without it.

:::eq mass-action

:::steps Silicon with 10¹⁶ phosphorus atoms per cm³
1. At 300 K almost all the donors have released their electron: $n \approx 10^{16}\ \mathrm{cm^{-3}}$.
? One atom replaced in five million, and a million times more electrons.
2. $p = n_i^2/n = (10^{10})^2/10^{16} = 10^4\ \mathrm{cm^{-3}}$.
? The holes fall a million times. They are the **minority** carriers.
3. $E_c - E_F = k_BT\ln(N_c/n) = 0.0259\times\ln(2.9\times10^{19}/10^{16}) = 0.21$ eV.
? The Fermi level rose from the middle of the gap to near the conduction.
:::

:::sim carriers

## The three regions

1. **Frozen**, in the cold: the electrons go back to the donors. That is why many ordinary chips stop working near absolute zero.
2. **Plateau**, in the middle: $n = N_d - N_a$, independent of temperature. That is where electronics lives.
3. **Intrinsic**, when hot: the pairs of the crystal itself beat the doping. In silicon with $10^{15}$ donors this happens near 270 °C; in germanium, near 120.

:::care When there is too much phosphorus
The states of the impurities have a radius of about 2 nm. Near $4\times10^{18}$ per cm³ they overlap, form a band of their own, and the material becomes a metal, even at absolute zero [@rosenbaum1983]. The simulation treats each donor as if it were alone, and so it errs above that doping: it shows un-ionized donors that no longer exist.
:::

## How we know how many there are

The Hall effect, from the chapter {ch:drude}, gives the sign and the number of the carriers. The resistivity gives the product $n\mu$. Together, the two measurements separate quantity from [[mobility]]. That is how Gerald Pearson and John Bardeen mapped, in 1949, silicon with boron and with phosphorus [@pearson1949]. Today one can move and measure one dopant atom at a time [@koenraad2011].

:::story A number that changed
For decades, textbooks gave $n_i = 1.45\times10^{10}$ for silicon at 300 K. Better measurements kept lowering the value, and in 2003 Pietro Altermatt and colleagues reached $9.65\times10^9$, by taking into account that doping itself narrows the gap [@altermatt2003]. Since the current of a diode goes as $n_i^2$, the difference is more than a factor of two. A table value also has a date.
:::

## Exercises

1. Silicon with $10^{17}$ phosphorus and $4\times10^{16}$ boron atoms per cm³. Find $n$ and $p$ at 300 K, with $n_i = 10^{10}$.
2. In GaAs, $m^* = 0.067\,m$ and $\varepsilon_r = 12.9$. What is the energy of a donor? And the radius?
3. A chip warms by 10 °C. How much does $n_i$ change in silicon? What does that do to leakage currents?

:::deep Answers
1. The boron atoms use up part of the electrons: $n = 6\times10^{16}$ and $p = 10^{20}/6\times10^{16} = 1.7\times10^3\ \mathrm{cm^{-3}}$. This is **compensation**.
2. $13.6\times0.067/12.9^2 = 5.5$ meV and $0.053\times12.9/0.067 = 10$ nm. Already at 77 K almost all are free.
3. $n_i$ grows 2.2 times, and $n_i^2$, almost 5. Leakage that comes from $n_i$ more than doubles; that from $n_i^2$ grows fivefold.
:::

## Test what stayed

:::quiz
? What is the sign of the total electric charge of an n-type silicon crystal?
- Negative | The extra electrons came with extra nuclear charge.
+ None: it is neutral | Right. "n" refers to the carrier that moves, not to the charge of the crystal.
- Positive | The ionized donors are positive, but the electrons are still there.
? When doping with phosphorus, what happens to the holes?
- They stay the same | It is the product $np$ that stays the same.
+ They fall in the same proportion as the electrons rise | Exactly.
- They rise | More electrons mean more encounters, and fewer holes.
? For electronics that work at 400 °C, which material is better?
- Germanium, with a small gap | It would be intrinsic long before that.
- Purer silicon | The purer it is, the sooner it becomes intrinsic.
+ One with a wide gap, such as gallium nitride | Yes. $n_i$ falls as $e^{-E_g/2k_BT}$.
:::
