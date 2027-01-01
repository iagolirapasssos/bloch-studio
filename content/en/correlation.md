---
lead: Nickel oxide should be a metal. Band theory is clear, and it is wrong: it is a green, transparent insulator. When electrons repel each other more than they move, the story of this book needs another chapter.
- say when band theory fails
- explain the Mott insulator with two numbers
- read a spectrum with a central peak and Hubbard bands
- choose a method for a correlated material
---
## A half-filled band that does not conduct

A half-filled band is a metal: there are empty states just above the Fermi level. But think about what this assumes. Each electron spreads through the crystal without looking at the others, and so a quarter of the atoms have, at each instant, **two** electrons, and another quarter, none. If two electrons on the same atom cost a very large energy $U$, this is a bad deal. Better for each to stay on its own.

Nevill Mott explained this in 1949 for nickel oxide [@mott1949]. The crystal jams like traffic: states are not missing, what is missing is room to move. This is the [[mott-insulator]].

:::eq mott-crit

The model that captures the contest is John Hubbard's, of 1963 [@hubbard1963], which we saw in {ch:second-quantization}: a hop $t$, a repulsion $U$ and nothing else. It is the simplest possible, and in two dimensions nobody has solved it completely [@arovas2022].

:::check The case with an exact solution
In one dimension, Elliott Lieb and Fa-Yueh Wu solved it in 1968 [@liebwu1968]. With one electron per atom, **any** $U > 0$ already gives an insulator. We calculated the gap with their formula: $0.17t$ for $U = 2t$, $1.29t$ for $U = 4t$ and $4.68t$ for $U = 8t$. For large $U$ it tends to $U - 4t$: the repulsion minus the band width.
:::

## Between the metal and the insulator

What happens halfway? Dynamical mean-field theory, **DMFT**, answers by looking at a single atom, connected to a bath that imitates the rest of the crystal, and requiring both to agree [@georges1996]. It neglects what happens between neighbours, but keeps everything that happens **in time** on each atom.

:::sim mott

:::steps Three pieces in a spectrum
1. The side humps, near $\pm U/2$, are the **Hubbard bands**.
? Removing the only electron of an atom, or adding a second one.
2. The central peak is the [[quasiparticle|quasiparticles]]: heavy electrons, with weight $Z$ and mass $m/Z$.
? They move, but wait for the neighbour to make room.
3. Call $D$ half the width of the band. With $U = 2D$, $Z = 0.35$. With $U = 3.25D$, $0.035$. Slightly above, the peak vanishes at once.
? On the way back, the insulator holds until $U$ near $3D$. Two solutions in the same range: the transition is first order.
:::

That is what is seen in V₂O₃. With a little chromium it is an insulator; with pressure, or with titanium, it becomes a metal, and in between both coexist [@mcwhan1973].

:::care The method behind this screen
We solved the atom in the bath with **iterated perturbation theory**, an approximation that gets both extremes right and is slightly off in the middle. And the lattice is idealized. The values of $U$ at the transition depend on this; the sequence of shapes does not.
:::

## What the spins of a Mott insulator do

The charges are trapped, but the spins are free. An electron can still make a quick hop to the neighbour and back, provided the spin there is opposite. This lowers the energy by $4t^2/U$, and that is why almost every Mott insulator is antiferromagnetic.

In oxides there is another character, oxygen. Jan Zaanen, George Sawatzky and James Allen showed in 1985 that, if it is cheaper to take the electron from it than to pay $U$ on the metal, the gap is a **charge-transfer** one [@zaanen1985]. NiO and the cuprates are on that side.

## Taking out some electrons

Dope a Mott insulator with holes and the jam dissolves. In the cuprates, with some 15% fewer electrons, the highest-temperature superconductivity known at ambient pressure appears [@lee2006]. Is the Hubbard model enough to explain it? In 2024, Hao Xu and colleagues, with two independent numerical methods, found superconductivity together with charge stripes in the model with hopping between second neighbours [@xu2024]. It is not the last word, but it is a large step in a question almost forty years old.

Another route is to build the model. In 2017, Anton Mazurenko and colleagues assembled a lattice of about 80 cold atoms that obey the Hubbard model, and photographed the antiferromagnetic order, atom by atom [@mazurenko2017].

## A spin in the middle of the metal

Since the 1930s it was known that the resistance of almost pure gold and copper **rises again** in the cold. In the early 1960s it became clear that a little magnetic impurity, such as iron, was to blame. Jun Kondo explained it in 1964: the spin of the iron scatters the electrons by flipping with them, and this process gets stronger the lower the energy, as $\ln(1/T)$ [@kondo1964]. In the end the electrons form a cloud around the spin and hide it.

With a spin in each cell, **heavy fermions** are born. In CeAl₃, the electronic heat capacity is more than a thousand times that of an ordinary metal: the electrons behave as if they had hundreds of times their mass [@andres1975].

## Which method to use

| situation | starting point |
| --- | --- |
| $U$ well below the band: Na, Al, Si | DFT; GW for the gap |
| magnetic insulator with known order: NiO | DFT+U or hybrid, with the right magnetic cell |
| metal near the transition, or without order: V₂O₃ | DFT+DMFT |
| small model, exact answer | exact diagonalization, tensor networks, Monte Carlo |

:::care A gap does not prove Mott
A calculation with antiferromagnetic order doubles the cell and can open a gap even with small $U$. That is a magnetic band insulator. The test for Mott is another: heat above the ordering temperature. If it remains an insulator, with no order at all, repulsion is to blame.
:::

## Exercises

1. An oxide has $t = 0.3$ eV on a square lattice, whose band measures $8t$, and $U = 4$ eV. Is it a metal or an insulator with one electron per atom? How much is $J = 4t^2/U$, in the convention $H = J\sum\mathbf S_i\cdot\mathbf S_j$?
2. You measure an electronic heat capacity 5 times larger than that of the DFT calculation. What is the approximate $Z$?
3. Why does squeezing a Mott insulator usually turn it into a metal?

:::deep Answers
1. $W = 2.4$ eV, smaller than $U$: a Mott insulator. $J = 0.09$ eV, or 1000 K.
2. $Z \approx 1/5$, if the phonons do not contribute much.
3. The atoms come closer, $t$ grows a lot and $U$ hardly changes.
:::

## Test what stayed

:::quiz
? Why does band theory fail for nickel oxide?
- Because it is not a crystal | It is.
+ Because it treats each electron in an average of the others, and there they avoid each other one by one | Right.
- Because empty states are missing | According to band theory, there are plenty.
? In the spectrum, what does a narrow central peak between two humps mean?
+ A metal of heavy electrons, close to jamming | Exactly.
- A band insulator | It would have no states at zero.
- A convergence error | It is the expected result.
? What happens to the spins when the charges jam?
- They vanish | Each atom keeps its electron, with its spin.
- They all become parallel | With equal spins, the hop back and forth is forbidden.
+ They tend to alternate, because of the quick hops to the neighbour | Yes.
:::
