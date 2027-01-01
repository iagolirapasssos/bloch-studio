---
lead: A resistance measurement on a piece of silicon, with all its defects, gave a whole number with many correct digits. Nothing in the material is that perfect. The explanation is geometric, and it opened a new way to classify matter.
- explain the steps of the quantum Hall effect
- say what a Chern number is and how to calculate it
- connect the bulk of a material with its edge
- recognize topological insulators and Weyl semimetals
---
## Perfect steps in an imperfect crystal

In the ordinary Hall effect, the transverse resistance grows in a straight line with the field. In the night of 4 to 5 February 1980, Klaus von Klitzing measured a thin layer of electrons in silicon, very cold and in a strong field, and saw steps [@vonklitzing1980; @klitzingpoincare]:

:::eq qhe-eq

On the steps, the resistance along the sample goes to zero. And the value does not depend on the material, the size or the dirt. Today it defines the ohm in laboratories.

:::steps Where they come from
1. In a field $B$, the orbits of electrons in a plane can have only certain energies, the **Landau levels**.
? It is the harmonic oscillator again: $\hbar\omega_c(n+\tfrac12)$, with $\omega_c = eB/m$.
2. Each level holds $eB/h$ electrons per area: one per flux quantum. With $\nu$ filled levels, the density is $\nu eB/h$, and $R_H = B/ne = h/\nu e^2$.
? This explains the value, but only at exact fields. Why is there a **step**?
3. Disorder broadens the levels and traps most of the electrons. The trapped ones do not conduct. Changing the field fills and empties trapped states, and the current does not notice.
? The dirt is what makes the step exist. Without it, the curve would be the classical line [@tongqhe].
:::

:::sim qhe

The model on the screen ignores the splitting between spins, which at high field also creates the odd steps.

## Why an integer

A mug has one hole. You can deform it into a doughnut, but there is no half hole on the way. A number that can only be an integer does not change little by little. In 1982, David Thouless, Mahito Kohmoto, Peter Nightingale and Marcel den Nijs showed that the Hall conductance is a number of this kind [@tknn1982].

:::eq chern-eq

What is integrated is the Berry curvature, of the chapter {ch:symmetry-berry}: how much the wavefunction turns around each $\mathbf k$. Added over the whole zone, which is closed like the surface of a doughnut, it gives $2\pi$ times an integer, the [[chern-number]]. To change it, one must **close the gap**.

## With no field at all

In 1988, Duncan Haldane wrote a model that does the same **without** an average magnetic field [@haldane1988]. It is graphene with a hop between second neighbours that carries a phase $\phi$, and an energy difference $M$ between the two atoms of the cell. At the time he thought it unlikely that anyone would realize it.

:::eq haldane-eq

:::sim haldane

:::try Cross the border
Start inside the right lobe and raise $M$ slowly. The gap shrinks, closes at $M = 3\sqrt3\,t_2\sin\phi$ and reopens. On the other side, the lines that crossed the ribbon from one band to the other are gone.
:::

These lines are the [[bulk-boundary]]. The vacuum has number zero. To go from 1 to 0 the gap must close somewhere, and it closes at the edge. There a current flows one way only. A defect does not send it back, because there is no state going the other way.

The model left the paper twice: in 2013, in a film of topological insulator with chromium, with the resistance at the value $h/e^2$ with no field [@chang2013], and in 2014, with cold atoms in a lattice of light [@jotzu2014].

:::deep Calculating the number without choosing phases
The computer returns each eigenvector with an arbitrary phase, and differentiating that makes no sense. Takahiro Fukui, Yasuhiro Hatsugai and Hiroshi Suzuki gave the way out in 2005 [@fukui2005]: on each small square of the mesh, multiply the four products $\langle u_1|u_2\rangle\langle u_2|u_3\rangle\langle u_3|u_4\rangle\langle u_4|u_1\rangle$ and take the angle. The loose phases cancel, and the sum, divided by $2\pi$, gives an exact integer, even on coarse meshes. This is what the simulation does.
:::

## With time reversal

A non-zero Chern number requires breaking time-reversal symmetry. In 2005, Charles Kane and Eugene Mele joined two Haldane models, one for each spin, with opposite signs [@kane2005]. The total is zero, but at the edge up spins go one way and down spins the other. This is the **topological insulator**. Spin-orbit coupling plays the part of the phase $\phi$.

- **2006 and 2007.** Andrei Bernevig, Taylor Hughes and Shou-Cheng Zhang predicted the effect in HgTe wells [@bernevig2006], and Laurens Molenkamp's group measured it the next year [@konig2007].
- **2008.** In three dimensions, the whole surface conducts, with a Dirac cone. It was seen by photoemission in bismuth-antimony alloys [@hsieh2008].
- **2015.** In Weyl semimetals, such as TaAs, points in the bulk carry topological charge, joined on the surface by open arcs [@xu2015].

Are they rarities? A computer survey of 26,938 known compounds concluded that about a quarter of materials are topological [@vergniory2019].

## Fractions

In 1982, Daniel Tsui, Horst Störmer and Arthur Gossard saw a step at $1/3$ [@tsui1982]. No single electron explains that. It is a liquid of many electrons, whose excitations have a third of the charge. In 2023, two twisted sheets of MoTe₂ showed fractional steps, $2/3$ and $3/5$, with no field at all [@park2023].

## Exercises

1. An electron gas has $3\times10^{15}$ electrons per m². At what field are exactly 2 levels filled?
2. In Haldane's model with $t_2 = 0.1$ and $\phi = \pi/2$, what is the gap with $M = 0$? And the $M$ at which the phase changes?
3. Two insulators have bands that look the same, but Chern numbers 0 and 1. Which measurement tells them apart?

:::deep Answers
1. $B = nh/2e = 3\times10^{15}\times4.136\times10^{-15}/2 = 6.2$ T.
2. Gap: $6\sqrt3\,t_2 = 1.04$. The phase changes at $M = 3\sqrt3\,t_2 = 0.52$.
3. The Hall resistance with no field, which equals $h/e^2$ in one of them. Or a microscope that sees the current at the edge. The bands alone do not tell: what matters is the eigenvectors.
:::

## Test what stayed

:::quiz
? Can a Chern number go from 1 to 0 without the gap closing?
+ No: as long as there is a gap, it does not change | Right. That is what protects it.
- Yes, if the change is slow | Slow or fast, an integer does not change gradually.
- Only at high temperature | The number belongs to the lowest-energy state.
? Why is the current at the edge of a Chern insulator not slowed by a defect?
- Because there are no defects at the edge | There are, and many.
- Because it is a superconductor | There are no pairs, nor expulsion of the field.
+ Because there is no state to go back to | Exactly.
? What does disorder do in the quantum Hall effect?
- It spoils the precision | The value of the step does not change.
+ It creates the width of the steps | Yes, by trapping the electrons between the levels.
- Nothing | Without it there would be no step.
:::
