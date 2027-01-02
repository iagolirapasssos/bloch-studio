---
lead: Charges at rest make an electric field. Moving charges also make something else, which acts only on what moves, and always sideways. It gives us motors, resonance magnets and the physics of electrons in a field.
- calculate the motion of a charge in a magnetic field
- find the field of wires, loops and solenoids
- use the vector potential
- tell B, H and M apart inside a material
---
## The force that pushes sideways

:::eq lorentz-f

The magnetic part is perpendicular to the velocity. That is why it **does no work**: it changes the direction and never the energy. In a uniform field, the charge goes round in a circle, and the frequency does not depend on the speed. For an electron in 1 T, $f = \dfrac{eB}{2\pi m} = 28.0\ \mathrm{GHz}$. Faster means a larger circle, in the same time. That is what made the first cyclotrons possible, and it is what gives the effective mass of electrons in a semiconductor.

Added over the charges of a wire, the force is $I\,d\mathbf{l}\times\mathbf{B}$. Added over the electrons of a plate, it gives the [[hall-effect]] of chapter {ch:drude}.

## The field of currents

Each piece of current contributes through the Biot-Savart law [@osmag]:

:::eq biot-savart

For a long straight wire, the sum gives circles around the wire. At 1 cm from a wire with 10 A, $B = \dfrac{\mu_0I}{2\pi r} = \dfrac{1.26\times10^{-6}\times10}{2\pi\times0.01} = 0.2\ \mathrm{mT}$, some four times the field of the Earth. On the axis of a loop of radius $R$, $B(z) = \dfrac{\mu_0IR^2}{2(R^2 + z^2)^{3/2}}$.

:::sim emcoils

Set the distance to 10 cm, equal to the radius. The curvature at the centre vanishes and the field becomes flat: this is the Helmholtz pair. Reverse one current and the field becomes a ramp, zero in the middle. This second arrangement traps cold atoms and shifts the slice of a magnetic resonance scan.

## Ampère's law

Just as Coulomb becomes Gauss, Biot-Savart becomes two local laws:

:::eq ampere-eq

With symmetry, the first hands you the field without integrals. Inside a long solenoid with $n$ turns per metre, $B = \mu_0nI$: with 1000 turns per metre and 5 A, 6.3 mT. Outside, almost nothing.

The second says that there are no magnetic charges. Break a magnet in half and you get two magnets. Nobody has found an elementary [[magnetic-monopole|monopole]], and in {ch:em-field-theory} you will see why physicists keep looking.

## The vector potential

Since $\nabla\cdot\mathbf{B} = 0$, there is always an $\mathbf{A}$ with $\mathbf{B} = \nabla\times\mathbf{A}$. It is not unique: adding a gradient changes nothing. With the choice $\nabla\cdot\mathbf{A} = 0$, each component obeys a Poisson equation, and the solution mirrors that of the electric potential [@tongem]:

$$\mathbf{A}(\mathbf{r}) = \frac{\mu_0}{4\pi}\int\frac{\mathbf{J}(\mathbf{r}')}{|\mathbf{r} - \mathbf{r}'|}\,d^3r'$$

In classical physics it looks like a mere shortcut. In quantum physics, it is what enters the Hamiltonian, through the substitution of chapter {ch:dirac-equation}.

From afar, any small circuit becomes a dipole, with [[magnetic-moment]] $\mathbf{m}$ equal to current times area:

$$\mathbf{B}_{\mathrm{dip}} = \frac{\mu_0}{4\pi r^3}\left[3(\mathbf{m}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{m}\right], \qquad U = -\mathbf{m}\cdot\mathbf{B}$$

## Magnets and matter

An electron going round an orbit is a tiny loop. Its spin also has a magnetic moment, and this number is the most precisely measured property of an elementary particle: $g/2 = 1.001\,159\,652\,180\,59(13)$, in Bohr magnetons [@fan2023].

Adding the moments per volume gives the magnetization $\mathbf{M}$. It is equivalent to a bound current, $\nabla\times\mathbf{M}$, which is merged with the field:

:::eq h-eq

| | Inside a solenoid with iron | Inside a bar magnet, with no current |
|---|---|---|
| $\mathbf{H}$ | fixed by the current | points against $\mathbf{M}$ |
| $\mathbf{B}$ | huge, almost all from $\mathbf{M}$ | points along $\mathbf{M}$ |

In saturated iron, $M_s = 1.71\times10^6\ \mathrm{A/m}$, and $\mu_0M_s = 1.26\times10^{-6}\times1.71\times10^6 = 2.15\ \mathrm{T}$. Going much beyond this takes enormous currents or superconductors. Where the alignment of the spins comes from is the subject of chapter {ch:magnetism}: not the force between magnets, which is far too weak, but quantum exchange.

:::care Which is the magnetic field, B or H?
What deflects an electron and induces a voltage is $\mathbf{B}$. $\mathbf{H}$ is useful because it is what the laboratory current controls. That is why the horizontal axis of a hysteresis plot is $H$.
:::

## Exercises

1. Two parallel wires carry currents in the same direction. Do they attract or repel? What is the force per metre with 1 A in each, 1 m apart?
2. Find the field inside a thick wire of radius $a$ with uniform current.
3. Show that crossed electric and magnetic fields $E$ and $B$ let straight through only the charges with $v = E/B$.

:::deep Answers
1. They attract, with $\mu_0/2\pi = 2\times10^{-7}\ \mathrm{N/m}$. That was the definition of the ampere until 2019.
2. $B = \mu_0Ir/2\pi a^2$, growing in a straight line up to the surface.
3. The total force is $q(E - vB)$, zero only at that speed, whatever the charge.
:::

## Test what stayed

:::quiz
? Can a constant magnetic field speed an electron up to higher energies?
- Yes, if it is strong | The strength does not change the direction of the force.
+ No, the force is always perpendicular to the velocity | Right. It only bends.
- Only if the electron starts from rest | At rest, it does not even feel the force.
? You double the speed of an electron in a uniform field. The time of one turn
- halves | The circle doubles too.
+ does not change | That's it, as long as the speed is low compared with light.
- doubles | Radius and speed grow together.
? Inside a permanent bar magnet, with no current at all, $\mathbf{H}$
- is zero | There is no free current, but $\mathbf{M}$ ends at the tips.
- points like $\mathbf{M}$ | It is $\mathbf{B}$ that does that.
+ points against $\mathbf{M}$ | Yes. It is the demagnetizing field.
:::
