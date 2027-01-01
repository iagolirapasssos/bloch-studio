---
lead: A perfect crystal does not exist, and it would be of little use. Steel is strong, silicon becomes a chip and ruby is red because of what is out of place. This chapter counts how many defects a crystal has, why nature demands them and what each type does.
- explain why every warm crystal has vacancies
- calculate how many there are, with measured energies
- say what a dislocation is and why it decides the strength of a metal
- estimate the effect of an impurity on the conduction of silicon
---
## Compulsory disorder

Pulling an atom out of its place costs energy. So why does the crystal not end up with no [[vacancy|vacancies]] at all? Because nature does not minimise energy alone. It minimises the *free* energy, which subtracts the entropy. In a crystal with $N$ sites, there are $N$ ways of having one vacancy and only one way of having none. The first vacancies earn so much entropy that they pay for their cost.

The balance between the two gives a Boltzmann factor:

:::eq vacancies

:::deep Derivation: minimising the free energy
With $n$ vacancies in $N$ sites, there are $\Omega = N!/[n!(N-n)!]$ arrangements. The free energy changes by $F = nE_v - nTS_v - k_BT\ln\Omega$, where $S_v$ is the entropy of vibration created around each hole.

For large numbers, $\ln n! \approx n\ln n - n$ (Stirling), and the derivative of $\ln\Omega$ with respect to $n$ is $\ln[(N-n)/n] \approx \ln(N/n)$.

Setting $dF/dn$ to zero: $E_v - TS_v = k_BT\ln(N/n)$, or $n/N = e^{S_v/k_B}e^{-E_v/k_BT}$.
:::

How does one measure such a thing? The idea is clean, and Ralph Simmons and Robert Balluffi made it precise in the 1960s. They heated a metal and measured two expansions at the same time: that of the length of the bar and that of the cell, with X-rays. If all the sites stayed occupied, the two would be equal. The bar grew slightly more than the cell. The difference is new sites, empty ones.

:::sim vacancy

| Metal | $E_v$ (eV) | Empty share near melting |
|---|---|---|
| Aluminium | 0.76 | $9.4\times10^{-4}$ |
| Gold | 0.94 | $7.2\times10^{-4}$ |
| Copper | 1.17 | $1.9\times10^{-4}$ (at 1075 °C) |

The values are measured: aluminium [@simmons1960], gold [@simmons1962] and copper [@simmons1963]. Notice the common result. At the melting point, a few atoms in every ten thousand are missing, the same order of magnitude for very different metals.

:::steps Cooling a grain of copper
1. At 1075 °C, $n/N = e^{1.5}\,e^{-1.17/(k_B\cdot1348)} = 1.9\times10^{-4}$. In $1\ \mathrm{mm^3}$, with $8.5\times10^{19}$ atoms, that is $1.6\times10^{16}$ vacancies.
? The factor $e^{1.5} = 4.5$ is the measured entropy. Forgetting it puts the calculation off by almost five times.
2. At 300 K, the same formula gives $10^{-19}$. In $1\ \mathrm{mm^3}$, about eight vacancies.
? The energy of 1.17 eV is 45 times $k_BT$ at room temperature.
3. A real grain at 300 K has many more than eight.
? To disappear, a vacancy has to walk to the surface, and in the cold it hardly walks at all. The crystal keeps a memory of the heat. Equilibrium says where the system would go, not where it is.
:::

## A different atom

The second defect is the guest. An [[impurity]] can take the place of an atom (substitutional) or squeeze in between them (interstitial, like carbon in steel).

In a semiconductor, the effect is dramatic. A phosphorus atom has five valence electrons. In silicon, four make bonds, and the fifth is left over, almost free. Thermal agitation is enough for it to walk away. This is [[doping]], and the numbers are striking:

| Phosphorus per cm³ | One phosphorus for every | Resistivity (Ω·cm) |
|---|---|---|
| $3.3\times10^{14}$ | 150 million Si | 13.5 |
| $4.8\times10^{15}$ | 10 million Si | 1.02 |
| $1.3\times10^{19}$ | 3800 Si | 0.0048 |

These are measurements by the former American bureau of standards, the basis of the standard that industry still uses today [@thurber1981; @thurber]. Silicon has $5.0\times10^{22}$ atoms per cm³. Swapping one atom in ten million already decides the conduction. Now you know why the band for silicon was so wide on the graph of the chapter {ch:why-solids}.

## A line out of place

Take a metal crystal and try to slide a whole plane over the next. All the bonds of the plane would have to break together. In 1926 Yakov Frenkel estimated the force needed and found something of the order of a tenth of the stiffness of the material [@foll]. Pure metals yield to a force thousands of times smaller. Something in the argument was wrong.

The answer came in 1934, from three people at the same time: Egon Orowan, Michael Polanyi and Geoffrey Taylor [@foll]. The plane does not slide all at once. There is a line in the crystal where an extra half plane ends, the [[dislocation]]. It advances one step at a time, breaking one row of bonds and remaking the previous one. It is like moving a heavy carpet by pushing a fold. In the end, the whole carpet has moved, and nobody dragged it.

The size and direction of the step are the [[burgers-vector]], proposed by Jan Burgers in 1939. To see it, walk around the line counting equal steps each way. In a perfect crystal you return to the starting point. Around a dislocation, one step is missing.

The idea went twenty years without being seen. In 1956, Peter Hirsch and his colleagues showed dislocations in the electron microscope [@foll].

:::idea How to make a metal stronger
If the metal yields because dislocations move, then it is enough to get in their way. Foreign atoms, small grains, particles of another phase, or other dislocations in large numbers: all of these are obstacles. Hammering copper creates dislocations that tangle, and it hardens. Almost all of metallurgy fits in this sentence.
:::

## Surfaces on the inside

Most everyday solids are made of many small crystals stuck together, the [[grain|grains]]. Between them there are [[grain-boundary|grain boundaries]], where the order breaks. They scatter electrons, slow down dislocations and are the favourite path of corrosion. A silicon wafer for chips is the opposite extreme: a single crystal, practically free of dislocations.

## Defects in a sheet

:::sim sheet

In a material with a single layer, every defect is in plain sight. In graphene, turning a single bond by 90° transforms four hexagons into two pentagons and two heptagons. This is the Stone-Wales defect, which costs about 5 eV and removes no atom. A vacancy costs about 7.5 eV. The high value means that, in equilibrium, there would be almost none, and those that exist came from growth or from irradiation [@tian2017].

:::vello Defects in a calculation
A defect breaks the repetition, and Bloch's theorem requires repetition. The way out is the [[supercell]]: repeat the cell many times, spoil just one atom, and let the whole thing repeat. You have to test increasing sizes, because the defects of neighbouring copies can see each other. In VelloTB, start with a small sheet of graphene, remove an atom and look for the state that appears near zero energy. The chapter {ch:vellotb-first} does this step by step.
:::

:::check
A vacancy energy of 7.5 eV in graphene, at 1000 K: $e^{-7.5/0.0862} = e^{-87} \approx 10^{-38}$. In a sheet of $1\ \mathrm{cm^2}$, with $3.8\times10^{15}$ atoms, the expected number is zero. If your microscope shows vacancies, they are not equilibrium ones.
:::

## Test what stayed

:::quiz
? Why does a crystal in equilibrium, at a temperature above zero, always have vacancies?
- Because it was badly made | Even the ideal crystal would have vacancies in equilibrium.
+ Because the entropy of the first vacancies makes up for the energy they cost | Right. It is the free energy that is minimal.
- Because the atoms evaporate | Evaporation exists, but it is not the reason.
? A pure metal yields to a force much smaller than predicted for perfect planes. Why?
+ Because dislocations let the plane slide one row at a time | Yes. It is the fold in the carpet.
- Because it has many vacancies | Vacancies are points, and they do not help a plane to slide.
- Because the metallic bond is weak | Copper has 3.5 eV per atom. The bond is not the problem.
? Why is a supercell used to calculate a defect?
- Because real defects are periodic | They are not. The repetition is a device.
+ Because the method requires periodicity, and the large cell keeps the copies apart | Yes. And that is why convergence with size is tested.
- Because the calculation is faster | It is much slower.
:::
