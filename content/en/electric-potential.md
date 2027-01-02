---
lead: A vector field has three numbers per point. A static electric field needs only one. That number, the potential, is what voltmeters measure and what goes into the Schrödinger equation.
- go from the field to the potential and back
- calculate the energy of an arrangement of charges
- explain why the field is zero inside a conductor
- estimate capacitances and fields near sharp tips
---
## Why there is a potential

The field of a charge at rest does not turn: $\nabla\times\mathbf{E} = 0$. Sums of such fields do not turn either. So, by the identity of chapter {ch:vector-calculus}, there is a scalar whose gradient is the field. It is the [[voltage]] [@tongem]:

:::eq potential-em

The minus sign is a choice: the field points downhill, and a free positive charge "falls" to lower potentials. The work between two points does not depend on the path. Only differences are measured, and the zero is wherever you like, usually at infinity.

Surfaces of equal potential are the [[equipotential|equipotentials]]. Moving along them costs nothing, and the field crosses them at right angles.

:::care Potential is not energy
$V$ is energy per unit charge. An electron, with its negative charge, has energy $-eV$ and falls to **higher** potentials. Half of the sign errors in semiconductor physics are born here.
:::

## Where the energy lives

Bringing charges together takes work. Adding everything up, without counting each pair twice:

:::eq es-energy

The two forms give the same total, but tell different stories. The first puts the energy in the charges; the second, in the field. With static fields there is no way to decide. With waves, only the second survives, because light carries energy through places with no charge.

A ball of radius $R$ with uniform charge stores $U = \dfrac{3}{5}\,\dfrac{Q^2}{4\pi\varepsilon_0R}$. If $R \to 0$, the energy blows up. The point charge with infinite energy is a real defect of the classical theory, and it will return in {ch:moving-charges}.

## Conductors

A metal has free charges. If there were a field inside it, they would move. In equilibrium, they do not. Everything follows [@osgauss; @fey206]:

- The field inside is zero, and the whole conductor is at the same potential.
- By Gauss's law, there is no charge in the interior: all the excess sits on the surface.
- Just outside, the field is perpendicular to the surface and equals $\sigma/\varepsilon_0$.
- An empty cavity inside it feels nothing of what happens outside. This is the [[faraday-cage]].

:::deep Why the empty cavity has zero field
The wall of the cavity is an equipotential. If some point inside had a higher potential than the wall, there would be a maximum in empty space. But where there is no charge, $\nabla^2V = 0$, and this forbids maxima and minima: the value at each point is the average of its neighbours. So the potential is constant and the field, zero. The argument never used the shape of the box.
:::

The same argument gives Earnshaw's theorem: no charge can be held in stable equilibrium by static electric fields alone. That is why an ionic crystal needs the quantum repulsion between clouds, and an ion trap needs oscillating fields.

## Capacitors

Two conductors with opposite charges make a capacitor [@oscap]:

:::eq capacitor-eq

Two 1 cm² plates 1 mm apart have almost 0.9 pF. The farad is a huge unit. The flash of a camera uses something like 100 μF at 300 V, and stores 4.5 J.

:::steps To what voltage can a sphere be charged?
1. A sphere of 10 cm radius at 100 kV holds $Q = 4\pi\varepsilon_0RV = 1.1\times10^{-6}\ \mathrm{C}$.
? The potential at the surface is that of a point charge at the centre.
2. The field at the surface is $E = V/R = 10^6\ \mathrm{V/m}$.
? Divide $Q/4\pi\varepsilon_0R^2$ by $Q/4\pi\varepsilon_0R$.
3. Air withstands about $3\times10^6\ \mathrm{V/m}$, and the maximum is $V_{\max} = E_{\max}R = 3\times10^6\times0.1 = 300\ \mathrm{kV}$.
? To go further, increase the radius. That is why Van de Graaff generators have large domes.
:::

The field at the limit of a spark stores only $\tfrac12\varepsilon_0E^2 = 40\ \mathrm{J/m^3}$. Petrol stores about a billion times more per volume. Capacitors win on speed, not on energy.

## Sharp tips

Join two spheres of different radii with a wire. The potential is equal, and since $E = V/R$, the smaller one has the larger field. A tip is a sphere of tiny radius. With a radius of 100 nm and a few thousand volts, the field exceeds a few V/nm and pulls electrons out of the metal, or ionizes gas atoms nearby. That is how the first images of individual atoms were made, in the field-ion microscope [@fey206].

## Exercises

1. Find the potential at the centre of a ring of radius $a$ and charge $Q$. And the field there?
2. Two capacitors, $C_1$ and $C_2$, are connected in series. What is the capacitance?
3. A charged capacitor is disconnected from the battery, and the distance between the plates doubles. What happens to the energy, and where does it come from?

:::deep Answers
1. $Q/4\pi\varepsilon_0a$ and zero field. A high potential does not mean a high field.
2. $C_1C_2/(C_1 + C_2)$: the charge is the same and the voltages add.
3. It doubles: $U = Q^2/2C$ and $C$ fell by half. It comes from whoever pulled the plates, which attract each other.
:::

## Test what stayed

:::quiz
? An electron is released at rest in an electric field. It goes
- to lower potentials | That holds for positive charge.
+ to higher potentials | Right: the energy $-eV$ falls.
- along an equipotential | The field is perpendicular to it.
? A hollow metal box is placed near a charge. Inside it
+ there is no field, and the charges on the wall have rearranged | That's it.
- there is no field, and the wall stays uncharged | The wall gains charge of both signs on its outer face.
- there is a weak field | In equilibrium, it is zero.
? The field is zero at a point. The potential there
- is zero | The centre of a charged ring is a counterexample.
+ may have any value | Right. The field is the slope, not the height.
- is a maximum | It may be a saddle point.
:::
