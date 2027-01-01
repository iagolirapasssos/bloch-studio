---
lead: Change a single part of Drude’s model, the statistics, and almost everything falls into place. Electrons are fermions and fill the states from the bottom up. The last of them moves at about a thousand kilometres per second, even at absolute zero, and only those at the edge join in.
- calculate the Fermi energy, temperature and velocity of a metal
- explain why electrons store almost no heat
- separate electrons from vibrations in a heat capacity measurement
- say what the quantum gas still does not explain
---
## One floor for each electron

In 1928, Arnold Sommerfeld redid Drude’s sums with the statistics that Fermi and Dirac had just proposed [@sommerfeld1928; @fermi1926]. The electrons are still free inside a box. The difference is the Pauli principle: each wave takes at most two, one of each [[spin]].

The waves that fit in the box are points of a grid in $\mathbf{k}$ space. The electrons occupy the points of lowest energy, and the filled set is a ball. The shell of that ball is the [[fermi-surface]], and its energy, the [[fermi-energy]]:

:::eq fermi-energy

Only the density of electrons enters. The chapter {ch:quantum-gases} reached the same formula by another road.

:::steps Copper once more
1. With $n = 8{,}47\times10^{28}\ \mathrm{m^{-3}}$, the Fermi energy is $7{,}03\ \mathrm{eV}$.
? The thermal energy at 300 K is $k_BT = 0{,}026\ \mathrm{eV}$, 270 times smaller.
2. Dividing by $k_B$, the Fermi temperature is $82\,000\ \mathrm{K}$.
? It is the temperature at which the gas would start to look classical. Copper melts at 1358 K: for the electrons, every solid metal is ice cold.
3. The speed at the shell is $v_F = \sqrt{2E_F/m} = 1{,}57\times10^6\ \mathrm{m/s}$.
? Thirteen times the classical thermal speed, and practically the same at any temperature.
4. The mean free path is $v_F\tau = 39\ \mathrm{nm}$.
? With the same $\tau$ as before. It is the correction promised in the previous chapter.
:::

## Only the edge moves

The [[density-of-states]] says how many places there are at each energy:

:::eq dos-free

:::sim fermigas

Take copper from 0 to 10,000 K. The filled area hardly changes. An electron at the bottom cannot gain $k_BT$, because the states just above already have an owner. Only those within a few $k_BT$ of the edge have somewhere to go, and they are a fraction of order $T/T_F$: at 300 K, less than one in a hundred.

This solves a mystery that haunted physicists for decades. In the classical sum, the electrons of a metal should add $\tfrac32R$ to the heat capacity, 50% more than the atoms alone. Nothing like that is measured at room temperature. The contribution exists, but it is a hundred times smaller, and grows in a straight line with temperature:

:::eq gamma-el

:::idea How to see the electrons
Cool the metal to a few kelvins. The part of the vibrations falls as $T^3$, that of the electrons only as $T$, and at some point it wins. Divide the measurement by $T$ and plot it against $T^2$: a straight line comes out. **Where it cuts the axis is the $\gamma$ of the electrons**, and the slope is the $A$ of the vibrations.
:::

## The test, metal by metal

| Metal | $E_F$ (eV) | free $\gamma$ (mJ/mol K²) | measured $\gamma$ | Ratio |
|---|---|---|---|---|
| Sodium | 3.24 | 1.09 | 1.38 | 1.26 |
| Potassium | 2.12 | 1.67 | 2.08 | 1.25 |
| Copper | 7.03 | 0.50 | 0.695 | 1.38 |
| Silver | 5.50 | 0.64 | 0.646 | 1.00 |
| Aluminium | 11.67 | 0.91 | 1.35 | 1.48 |
| Beryllium | 14.35 | 0.49 | 0.17 | 0.34 |

The energies and the free $\gamma$ were calculated here; the measurements are in [@wikigamma]. For a theory that ignores the atoms completely, it is a remarkable success. The ratio of measured to calculated is usually read as the mass of the electron inside the metal, in units of the free mass. It gathers the effect of the crystal, of the vibrations and of the repulsion between electrons.

With the right speed and the right heat, the Wiedemann-Franz ratio becomes $2{,}44\times10^{-8}$, the quantum line of the table in the chapter {ch:drude}.

:::check
How much heat do the electrons of copper store at 300 K? $\gamma T = 0{,}695\times10^{-3}\times300 = 0{,}21\ \mathrm{J/(mol\,K)}$. The vibrations store close to $3R = 24{,}9$. The electrons are less than 1% of the total.
:::

## What is still unanswered

Sommerfeld’s gas fixes the heat, the speed and the Lorenz ratio. Even so, four simple questions remain:

- Why does diamond not conduct, if it has more electrons per volume than copper?
- Why does the sign of the Hall effect reverse in beryllium and, in a strong field, in aluminium?
- Why does the electron travel 39 nm without bumping into the atoms?
- Why does beryllium store only a third of the predicted heat?

All four have the same answer. The atoms must be put back where they are: on a lattice. That is the next chapter.

:::deep When electrons become heavy
In some compounds of cerium, uranium and ytterbium, the measured $\gamma$ is hundreds of times that of sodium, as if the electron weighed hundreds of times more. They are the heavy fermions. They arise from the interaction between electrons, which this chapter neglected, and are one of the fields where simple band theory is not enough. The chapter {ch:correlation} returns to the subject.
:::

## Test what stayed

:::quiz
? Why do most electrons of a metal take no part in the heat capacity?
- Because they are bound to the atoms | In the model they are all free.
+ Because the states just above them are already occupied | Right. The Pauli principle locks those far from the edge.
- Because they are too light | The mass is not the reason.
? You compress a metal and the density of electrons rises by 10%. The Fermi energy...
+ rises by about 6.6% | Yes. It grows as $n^{2/3}$, and $1{,}1^{2/3} = 1{,}066$.
- rises by 10% | The exponent is 2/3, not 1.
- does not change | It depends only on the density.
? In the plot of $C/T$ against $T^2$, what is the point where the line cuts the vertical axis?
- The Fermi temperature | It is far larger than any point of the plot.
- The coefficient of the vibrations | That is the slope.
+ The coefficient $\gamma$ of the electrons | Yes. It is proportional to the density of states at the Fermi level.
:::
