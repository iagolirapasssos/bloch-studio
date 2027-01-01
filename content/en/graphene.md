---
lead: One layer of carbon, two atoms per cell, one orbital on each and a single number. The calculation has two lines, was done in 1947 and predicts electrons that move as if they had no mass. Fifty-seven years later, someone managed to isolate the sheet and measure.
- build the Hamiltonian of graphene from its neighbours
- show why the bands touch at K
- calculate the speed in the cone
- say what opens a gap and what does not
---
## One orbital is enough

Each carbon of graphene uses three electrons in strong bonds in the plane, the sp² combination of the chapter {ch:atoms}. One is left, in the $p_z$ orbital, perpendicular to the sheet. By symmetry it does not mix with the others. All the electronic properties near the Fermi level come from it alone.

P. R. Wallace did the calculation in 1947, as a step towards understanding graphite [@wallace1947]. The lattice is the honeycomb, with two atoms per cell. Each belongs to a [[sublattice]], A or B, and **all the neighbours of A are B**.

:::steps The Hamiltonian in four steps
1. An A atom has three B neighbours: one in the same cell, one shifted by $-\mathbf{a}_1$ and another by $-\mathbf{a}_2$.
? Draw the cell and count. The choice of vectors changes the phases, not the energies.
2. Add the three hops with their phases: $t\left(1 + e^{-i\mathbf{k}\cdot\mathbf{a}_1} + e^{-i\mathbf{k}\cdot\mathbf{a}_2}\right) = t f^*(\mathbf{k})$.
? They are three arrows of size 1, each turned by its phase.
3. The matrix has zeros on the diagonal and $tf$ off it, as in the SSH model.
? Both atoms are carbons: the same energy, which we take as zero.
4. The eigenvalues are $\pm|t||f|$.
? Two mirrored bands. With one electron per atom, the lower one fills up and the upper one stays empty.
:::

:::eq graphene

:::sim dirac

At $\Gamma$ the three arrows line up, $|f| = 3$, and the bands reach $\pm3|t| = \pm8{,}1\ \mathrm{eV}$. At M, two cancel and $|f| = 1$. And at K the phases are 0°, 120° and 240°: **the three arrows form a closed triangle, and the sum is zero.** The bands touch. There is no gap, and no partly filled band either. It is a [[semimetal]] with the Fermi level exactly at the point of contact.

## The cone

Step a little away from K. The sum is no longer zero and grows in a straight line with the distance, the same in every direction:

:::eq dirac

It is a [[dirac-cone]]. An ordinary electron has energy $\hbar^2k^2/2m$. Here there is no parabola and no mass: the energy is proportional to the momentum, like that of light, with speed $v_F$ in place of $c$. With $t = 2{,}7\ \mathrm{eV}$ and $a = 0{,}246\ \mathrm{nm}$, $v_F = 8{,}7\times10^5\ \mathrm{m/s}$, 1/343 of the speed of light.

The description became famous in 2005, when two groups measured the quantum Hall effect in the sheet and found the sequence that belongs to these particles [@novoselov2005]. The sheet had been isolated a year earlier [@novoselov2004]. The review by Castro Neto and collaborators [@castroneto2009] gathers what follows from the cone.

:::idea Why the contact does not come undone
A small perturbation that neither changes the cell nor involves the spin shifts the cone, but opens no gap, if it treats A and B in the same way. Leaving the spin aside, the contact is protected by two symmetries together: inversion, which swaps A and B, and time reversal. Break the first, and the gap opens. That is what the second control of the simulation does, and what happens in boron nitride, where A is boron and B is nitrogen.
:::

## What the model gets right and what it does not

| Question | One hopping | What improves it |
|---|---|---|
| Do the bands touch at K? | Yes, exact by symmetry | Nothing to improve |
| Speed near the cone | $0{,}87\times10^6\ \mathrm{m/s}$ | The usual value is close to $10^6$ |
| Mirrored bands at $\Gamma$? | $\pm8{,}1\ \mathrm{eV}$ | Overlap breaks the mirror |
| Interaction between electrons | Ignored | Speed depends on the density |

Move the overlap to 0.1: at $\Gamma$ the energies become −6.2 and +11.6 eV, and the cone stays in place. It is the most visible correction in the full bands. Kundu’s fit includes three shells of neighbours and three overlaps [@kundu2011], and the chapter {ch:wannier} shows what is gained.

The last line is missing physics. In very clean suspended sheets, the measured speed grows near the point of contact and reaches almost three times the usual value, because of the repulsion between electrons. No gap larger than 0.1 meV was seen [@elias2011]. No fit of $t$ reproduces this: a single number cannot be two.

:::vello Graphene in ten seconds
Open **New > Graphene** and press **Run**. The model uses one orbital, $t = 2{,}7\ \mathrm{eV}$ and $a = 2{,}46\ \mathrm{\AA}$. In the results, check: gap 0, Fermi velocity of $0{,}875\times10^6\ \mathrm{m/s}$ and levels of $\pm8{,}1\ \mathrm{eV}$ at $\Gamma$. They are the numbers of this page. Energies, forces and elastic constants appear too, but they come from **another** model, with sp³ orbitals. A model with $p_z$ alone knows nothing about the stiffness of the sheet.
:::

:::check
How many electrons fit in the cone up to 0.1 eV? The area of the circle in $k$ space is $\pi q^2$, with $q = E/\hbar v_F = 1{,}7\times10^8\ \mathrm{m^{-1}}$. With two spins and two K points, $n = q^2/\pi \approx 10^{12}\ \mathrm{cm^{-2}}$. It is the density that a voltage applied behind the sheet can change, and what makes graphene a tunable conductor.
:::

## Test what stayed

:::quiz
? Why is the energy zero at K?
- Because the hopping is zero there | The hopping is the same at every point.
+ Because the phases of the three neighbours cancel | Right. Three arrows at 120° close a triangle.
- Because there are no electrons at K | There are states there, two per spin.
? What opens a gap in graphene?
- Raising the hopping | It only changes the speed.
- Adding the same energy to A and B | That shifts everything together.
+ Giving different energies to the sublattices A and B | Yes. The symmetry that protected the contact is lost.
? The model with a single hopping gives bands symmetric about zero. In real graphene they are not. Which correction explains most of it?
+ The overlap between neighbouring orbitals | Yes. It shrinks the lower one and opens the upper one.
- A magnetic field | There is no field here.
- Changing $t$ to another value | The mirror stays for any $t$.
:::
