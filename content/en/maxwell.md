---
lead: Until 1860 the laws of electricity and magnetism did not add up: together, they forbade a capacitor from charging. Maxwell added one term, and light appeared in the calculation.
- show why Ampère's law was incomplete
- read the four equations as sentences
- follow the energy and the momentum of the field
- write the fields with potentials
---
## The missing term

Charge is conserved at each point. If it disappears from here, a current carried it away:

$$\frac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0$$

Now take the divergence of Ampère's law. The left side is the divergence of a curl: always zero. Then $\nabla\cdot\mathbf{J} = 0$, and charge could not pile up anywhere. A charging capacitor contradicts that [@fey218; @oswaves].

Maxwell added to the current the term $\varepsilon_0\,\partial\mathbf{E}/\partial t$, the [[displacement-current]]. With Gauss's law, the divergence now gives exactly the conservation of charge.

:::steps Between the plates of a capacitor
1. No charge passes between the plates, but the field $E = \dfrac{Q}{\varepsilon_0A}$ grows.
? It is the field of two plates with charge $Q$.
2. The displacement current crossing the gap is $\varepsilon_0\dfrac{\partial E}{\partial t}\,A = \dfrac{dQ}{dt} = I$.
? Equal to the current in the wire. Nothing is interrupted.
3. Around the empty gap there is the same field as around the wire: $B = \dfrac{\mu_0I}{2\pi r}$.
? With circular plates and outside them, by symmetry. Without the new term, it would be zero or $\mu_0I$, depending on the surface chosen.
:::

## The four equations

:::eq maxwell-eq

In words:

- Charges are the springs of the electric field.
- A changing magnetic field makes the electric field turn.
- The magnetic field has no springs.
- Currents, and changing electric fields, make the magnetic field turn.

With the Lorentz force and the law of motion, this is all of classical electrodynamics. Maxwell published the theory in 1865, with twenty equations and without vector notation, which came only later [@maxwell1865]. Inside a material, the same equations are written with $\mathbf{D}$ and $\mathbf{H}$, and only the free sources remain.

## Where the energy goes

The equations yield a conservation law for the energy of the field:

:::eq poynting-eq

The [[poynting-vector]] says which way it flows, and sometimes the answer is surprising [@poynting1883].

:::steps Energy enters through the sides of the wire
1. A wire of radius $a$, length $\ell$ and voltage $V$ has, at its surface, $E = \dfrac{V}{\ell}, \quad B = \dfrac{\mu_0I}{2\pi a}$.
? The electric field points along the wire, and the magnetic one goes round it.
2. The cross product points **into** the wire: $S = \dfrac{EB}{\mu_0} = \dfrac{VI}{2\pi a\ell}$.
? Right-hand rule.
3. Adding over the side surface: $S\cdot2\pi a\ell = VI$.
? That is exactly the heat produced. The energy does not come along the inside of the copper: it comes through the space around it, guided by the wire.
:::

The field also carries momentum, $\mathbf{S}/c^2$ per volume. The force it exerts is calculated with the Maxwell tensor:

:::eq stress-eq

Field lines behave like rubber bands: they pull along their length and push sideways. At 1 T, this push is $B^2/2\mu_0 = 4\times10^5\ \mathrm{Pa}$, four atmospheres. A 20 T electromagnet must withstand four hundred times that, and the strength of steel limits magnets as much as superconductivity does.

:::check
Sunlight arrives with 1361 W/m². With $S = \tfrac12\varepsilon_0cE_0^2$: $E_0 = \sqrt{\dfrac{2S}{\varepsilon_0c}} = 1.0\ \mathrm{kV/m}$ and $B_0 = E_0/c = 3.4\ \mu\mathrm{T}$. Whatever absorbs it feels a pressure of $S/c = 4.5\ \mu\mathrm{Pa}$. It is little, but it pushes the tails of comets and deflects satellites over months.
:::

:::deep What is the momentum of light inside glass?
Two answers competed through the twentieth century: $n$ times that in vacuum (Minkowski) or $1/n$ (Abraham). The review by Robert Pfeifer and colleagues explains the outcome: how the total momentum is split between "field" and "matter" is a choice, and every complete choice predicts the same measurements [@pfeifer2007].
:::

## The potentials again

Since $\nabla\cdot\mathbf{B} = 0$ still holds, $\mathbf{A}$ still exists. But $\mathbf{E}$ can now turn, and it needs both potentials:

$$\mathbf{B} = \nabla\times\mathbf{A}, \qquad \mathbf{E} = -\nabla\varphi - \frac{\partial\mathbf{A}}{\partial t}$$

Two of Maxwell's equations become identities. The other two get very simple in the Lorenz gauge, $\nabla\cdot\mathbf{A} + \dfrac{1}{c^2}\dfrac{\partial\varphi}{\partial t} = 0$: each potential obeys a wave equation with its own source. That is the starting point of chapter {ch:radiation}.

## Exercises

1. A capacitor with circular plates of radius $R$ receives a current $I$. Find $B$ between the plates at a distance $r < R$ from the axis.
2. What would the equations look like if magnetic charges existed?
3. Show that, in a conductor of conductivity $\sigma$, a charge placed in the interior vanishes in a time $\varepsilon_0/\sigma$.

:::deep Answers
1. $\mu_0Ir/2\pi R^2$, as inside a thick wire.
2. $\nabla\cdot\mathbf{B} = \mu_0\rho_m$ and $\nabla\times\mathbf{E} = -\partial_t\mathbf{B} - \mu_0\mathbf{J}_m$. They would be symmetric.
3. $\partial_t\rho = -\nabla\cdot(\sigma\mathbf{E}) = -\sigma\rho/\varepsilon_0$. For copper this gives $10^{-19}$ s, less than the time between collisions, so Ohm's law no longer applies: the real time is longer, but still tiny.
:::

## Test what stayed

:::quiz
? What forced Maxwell to add the new term?
- A measurement of the field between plates | That came much later.
+ The conservation of charge | Right. Without it, the equations contradict each other.
- The speed of light | It came out as a consequence.
? How does energy reach a resistor connected by wires to a battery?
- Inside the wires, with the electrons | They drift at less than a millimetre per second, and the field in there is weak.
+ Through the field in the space around the wires | That's it. The Poynting vector enters from the sides.
- Through the positive pole only | The energy flow leaves the battery around both wires.
? Is there a magnetic field in the region between the plates of a charging capacitor?
+ Yes, because the electric field is changing | Right. The displacement current produces it.
- No, because no current passes | That was the flaw that was fixed.
- Only if there is a dielectric | In vacuum too.
:::
