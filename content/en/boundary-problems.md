---
lead: In practice nobody tells you where the charges are. They say that this plate is at 5 volts and that one is grounded, and the charges must sort themselves out. This chapter teaches how to find the field from the boundaries.
- recognize when the solution is unique
- use image charges
- separate variables in boxes and spheres
- write the distant field with a few numbers
---
## Laplace and the average of the neighbours

Where there is no charge, the potential obeys Laplace's equation, $\nabla^2V = 0$. It has a simple reading: the value at each point is the average of the values around it. On a grid, the recipe fits in one line: replace each number by the average of its four neighbours and repeat until nothing changes.

:::sim emlaplace

With the tip, the colours crowd at the point and the field grows. With the hollow box, the field inside is zero, whatever the voltage. The calculation is the same in both cases; only the [[boundary-condition]] changed.

:::idea A licence to guess
Given the voltages on all boundaries, the solution is **unique** [@griffithsem; @tongem]. The proof: if there were two, their difference would also obey Laplace and would be zero on the boundaries. Since it can have no maximum or minimum in the middle, it is zero everywhere. The consequence: it does not matter how you found the solution. If it fits the boundaries and the equation, it is the one.
:::

## Image charges

A charge $q$ is a distance $d$ from a grounded metal plate. The charges on the plate arrange themselves in a complicated way. Instead of looking for them, forget the plate and put a charge $-q$ on the other side, at the same distance. On the middle plane, the two potentials cancel. The boundary is right; so, on this side, the solution is right [@fey206]:

:::eq image-eq

:::steps An electron near a metal
1. An electron 1 nm from the surface feels $F = -\dfrac{e^2}{16\pi\varepsilon_0d^2} = -0.36\ \mathrm{eV/nm} = -58\ \mathrm{pN}$.
? It is the attraction to its image, which is $2d$ away.
2. The energy is $U = -\dfrac{e^2}{16\pi\varepsilon_0d} = -0.36\ \mathrm{eV}$, half that of a real pair of charges at the distance $2d$.
? As the electron moves away, the image moves too, and only one of the two sides has a field.
3. Added to an external field that pulls the electron outwards, this energy lowers the barrier of the surface.
? This is the Schottky effect. It helps electrons leave the metal in a contact or in a filament.
:::

Too close, the recipe fails: below about 0.2 nm the surface is not a plane, and the energy in the formula would go to minus infinity. Quantum mechanics is needed there.

For a grounded sphere of radius $R$ with a charge at a distance $d$ from the centre, the image is $-qR/d$ and sits at $R^2/d$ from the centre.

## Separating variables

In a rectangular box, look for solutions that are a product, $X(x)\,Y(y)$. The equation splits in two, and each has sines or exponentials as its answer. For a slot of width $a$ with both walls grounded:

$$V(x, y) = \sum_n C_n\,\sin\frac{n\pi x}{a}\;e^{-n\pi y/a}$$

The $C_n$ come from the Fourier series of the voltage at the bottom of the slot. Notice the exponential: a detail of size $a/n$ dies within a distance $a/n\pi$. The potential **forgets the details** of the boundary, and the smallest first. That is why an electrostatic force microscope must come close.

On a sphere, with symmetry around an axis, the same idea gives Legendre polynomials:

:::eq legendre-eq

:::steps A metal sphere in a uniform field
1. Far from it the field is the original one: $V \to -E_0\,r\cos\theta$.
? Only the term $l = 1$ grows. The other $A_l$ are zero.
2. The spherical boundary mixes only equal $l$: $V = -E_0\,r\cos\theta + \dfrac{B_1}{r^2}\cos\theta$.
? The condition on the surface must hold at all angles at once.
3. At $r = R$ the metal has $V = 0$: $B_1 = E_0R^3$, and $V = -E_0\left(r - \dfrac{R^3}{r^2}\right)\cos\theta$.
? It is the old field plus that of a dipole $p = 4\pi\varepsilon_0R^3E_0$.
4. The field at the surface is $E_r(R) = 3E_0\cos\theta$, and the charge, $\sigma = 3\varepsilon_0E_0\cos\theta$.
? At the pole, the field triples, whatever the size of the sphere.
:::

## Seen from afar

From afar, details are lost and a few numbers remain. The multipole expansion puts them in order:

:::eq multipole-eq

The first is the total charge. If it is zero, the [[electric-dipole]] rules, with the field

$$\mathbf{E}_{\mathrm{dip}} = \frac{1}{4\pi\varepsilon_0r^3}\left[3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{p}\right]$$

If that is zero too, the [[quadrupole]]. The water molecule has a dipole of $6.2\times10^{-30}\ \mathrm{C\,m}$, and that is why it dissolves salt. Carbon dioxide is straight and symmetric: it has no dipole, only a quadrupole [@fey206]. An elongated nucleus also has a quadrupole, and its energy in the gradient of the electric field of the crystal is what quadrupole resonance measures.

:::care Does the dipole depend on the origin?
Only when the total charge is not zero. The first nonzero moment does not depend on the origin; the next ones do. When you read "the dipole of this charged molecule", ask relative to what.
:::

## Exercises

1. A charge sits in the corner of two grounded plates at a right angle. How many images are needed?
2. What are the dipole and quadrupole moments of three charges in a line, $+q$, $-2q$, $+q$, separated by $a$?
3. Show, from the average of neighbours, that the potential at the centre of a cube with one face at 60 V and the others at zero is 10 V.

:::deep Answers
1. Three: two with the opposite sign and one, on the diagonal, with the original sign.
2. Zero dipole. Along the axis, $Q_{zz} = 2qa^2(3 - 1) = 4qa^2$.
3. Add six rotated problems: with all six faces at 60 V the centre is at 60 V, and each face contributes equally.
:::

## Test what stayed

:::quiz
? You found a function that obeys Laplace and has the right values on the boundaries. It
+ is the solution, even if it was a guess | That's it. The uniqueness theorem guarantees it.
- may be one among several | With the potential given on the whole boundary, there is only one.
- must be checked against the charges | The charges come from it, through $\sigma = \varepsilon_0E$.
? Where is the image charge really?
- Inside the metal | In there the field is zero.
+ Nowhere: it stands for the charge spread over the surface | Right. It works only on the outer side.
- At infinity | It is the calculation that puts it behind the mirror.
? A neutral object has zero dipole. Its field, far away, falls as
- $1/r^2$ | That would be a charge.
- $1/r^3$ | That would be a dipole.
+ $1/r^4$ or faster | Yes. The quadrupole comes next.
:::
