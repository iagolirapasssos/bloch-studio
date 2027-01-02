---
lead: Two charges push or pull each other through empty space. The idea that organized everything was to replace this force at a distance by a field, which exists in space even when nobody is there to feel it.
- calculate forces and fields of given charges
- draw and read field lines
- use Gauss's law when there is symmetry
- say how precisely the inverse square law has been tested
---
## Charge

Electric charge has two signs, is always conserved, and comes in multiples of $e = 1.602\times10^{-19}\ \mathrm{C}$ in free particles. We almost never notice how enormous it is, because ordinary matter is neutral to an astonishing precision.

Between the proton and the electron of hydrogen, one Bohr radius apart, the force is $\dfrac{e^2}{4\pi\varepsilon_0a_0^2} = 8.24\times10^{-8}\ \mathrm{N}$. The gravitational attraction between them is $2\times10^{39}$ times smaller. All of chemistry and all of solid state physics are the part left over when these forces almost cancel.

## From force to field

The force on a test charge is proportional to it. Divide by it, and what is left depends only on the others: the electric field. And fields add up [@osgauss; @tongem]:

:::eq coulomb-e

This sum is [[superposition]] at work, and it is an experimental fact, not something obvious. It says that the presence of a third charge does not change the force between the first two.

[[field-line|Field lines]] make this visible. They leave positive charges, arrive at negative ones and never cross, because at each point the field has only one direction.

:::sim emcharges

Start with $+1$ and $-1$. Then make the signs equal and look for the point of zero field between the two. Set $+3$ and $-1$: two out of every three lines escape far away, as if there were a charge $+2$ there.

## Gauss's law

The field falls as $1/r^2$, and the area of a sphere grows as $r^2$. The product is constant: the flux of a charge is the same through any surface around it, round or crumpled.

:::eq gauss-em

The form on the right follows from the left one through Gauss's theorem of chapter {ch:vector-calculus}. It is one of Maxwell's four equations and, unlike Coulomb's law, it still holds when the charges move.

:::steps A uniformly charged ball
1. By symmetry, the field is radial and depends only on $r$. Choose a sphere of radius $r$.
? Turning the ball changes nothing, so the field cannot prefer a direction.
2. Inside the ball: $E\cdot4\pi r^2 = \dfrac{1}{\varepsilon_0}\,\rho\,\dfrac{4\pi r^3}{3}$, and $E = \dfrac{\rho\,r}{3\varepsilon_0}$.
? Only the enclosed charge counts. The outer shell makes no field at all there.
3. Outside, all the charge is enclosed: $E = \dfrac{Q}{4\pi\varepsilon_0r^2}$.
? From outside, the ball cannot be told apart from a point.
4. The field grows in a straight line up to the surface and then falls as $1/r^2$.
? The two values agree at $r = R$.
:::

The same trick gives the other two results worth knowing by heart: $\lambda/(2\pi\varepsilon_0r)$ for a long wire with charge $\lambda$ per metre, and $\sigma/(2\varepsilon_0)$ for a plane with charge $\sigma$ per area, which does not even depend on distance.

:::care The law always holds, the trick does not
Gauss's law is true for any surface. But it hands you the field only when symmetry lets you take it out of the integral. For a charged cube, the flux is easy and the field is not.
:::

## How much charge fits on a surface

Dry air stops insulating near $3\times10^6\ \mathrm{V/m}$. At the surface of a conductor, $E = \sigma/\varepsilon_0$, and therefore $\sigma = \varepsilon_0E = 8.85\times10^{-12}\times3\times10^6 = 2.7\times10^{-5}\ \mathrm{C/m^2}$. It looks small, and it is: one extra electron for every 6000 nm², when the surface has about ten atoms per nm². It is enough for one atom in sixty thousand to gain an electron for the air to spark. In a transistor, fields hundreds of times larger, inside a solid insulator, achieve what air does not allow.

## Is the exponent really 2?

If the force went as $1/r^{2+q}$, there would be a field inside a charged conducting shell. Looking for that field is a far more sensitive test than measuring the force with a balance. In 1971, Edwin Williams, James Faller and Henry Hill found $q$ equal to $(2.7 \pm 3.1)\times10^{-16}$: compatible with zero [@williams1971]. The same idea can be read as a limit on the mass of the photon, and today the best limits come from the magnetic field in the solar system [@goldhaber2010]. We come back to this in {ch:em-field-theory}.

## Exercises

1. Two charges $+q$ are a distance $2a$ apart. What is the field halfway? And at a point of the middle plane, at a distance $x$?
2. What is the flux through one face of a cube with a charge $q$ at its centre? And if the charge is at a corner?
3. Two parallel planes carry charges $+\sigma$ and $-\sigma$. Find the field between them and outside them.

:::deep Answers
1. Zero halfway. On the plane, $\dfrac{2qx}{4\pi\varepsilon_0(x^2 + a^2)^{3/2}}$, outwards.
2. $q/6\varepsilon_0$. At a corner, eight cubes share the charge, and only three faces of each receive flux: $q/24\varepsilon_0$ on each of those three and zero on the ones touching the charge.
3. $\sigma/\varepsilon_0$ between them and zero outside.
:::

## Test what stayed

:::quiz
? A closed surface has no charge inside. The field on it
- is zero | Charges outside make a field on the surface.
+ may not be zero, but the total flux is | Right. What enters leaves.
- is uniform | Nothing forces that.
? Why do field lines never cross?
- Because they repel each other | Lines are drawings, not objects.
+ Because at each point the field has only one direction | That's it.
- They cross where there is negative charge | There they end.
? You double the radius of a Gaussian sphere around a charge. The flux
- falls by four | The field falls by four, but the area grows by four.
- doubles | The area and the field compensate.
+ does not change | Yes. That is the content of Gauss's law.
:::
