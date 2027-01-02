---
lead: In an insulator charges do not travel, but they stretch. That small stretch, thousandths of an atom, weakens fields, multiplies capacitances and, in some crystals, stays frozen for good.
- connect polarization to the charges it leaves exposed
- use the field D and the conditions at a boundary
- go from the polarizability of an atom to the permittivity of a material
- say when the simple model fails
---
## A stretched atom

Put an atom in an electric field. The nucleus goes one way, the cloud the other, until the attraction between them balances the field. What is left is an [[electric-dipole]] proportional to the field, $\mathbf{p} = \alpha\mathbf{E}$, and $\alpha$ is called the polarizability.

:::steps Estimating the polarizability
1. Treat the cloud as a uniform ball of radius $R$ and charge $-Ze$, and shift the nucleus by $x$.
? It is crude, but it gives the order of magnitude.
2. The field of the cloud at the nucleus grows linearly with $x$. In equilibrium, $Ze\,E = \dfrac{(Ze)^2\,x}{4\pi\varepsilon_0R^3}$.
? It is the field inside a charged ball, from chapter {ch:electric-field}.
3. The dipole is $p = Ze\,x = 4\pi\varepsilon_0R^3\,E$, and therefore $\alpha = 4\pi\varepsilon_0R^3$.
? The polarizability is, up to constants, the **volume** of the atom.
:::

Large, soft atoms, such as xenon, polarize a lot. Small, hard ones, such as helium, hardly at all.

## Polarization and exposed charges

A [[dielectric]] is a pile of these dipoles. The dipole per volume is the polarization $\mathbf{P}$. Where it is uniform, the positive end of one dipole touches the negative end of the next, and nothing shows. Where it changes, charge is left over:

:::eq bound-charge

On the surface of a polarized slab, $+P$ appears on one side and $-P$ on the other. These charges make a field opposite to the outer one. That is why the field inside is smaller.

## The field D

Bound charges are a nuisance: they depend on the field they themselves help to make. The trick is to merge them with the field and keep only the free charges:

:::eq d-field

At the boundary between two media, Maxwell's equations fix what goes through and what jumps [@griffithsem; @wolski]:

$$D_{1\perp} - D_{2\perp} = \sigma_f, \qquad \mathbf{E}_{1\parallel} = \mathbf{E}_{2\parallel}$$

:::care D is not "the field in the material"
The field that pushes an electron is $\mathbf{E}$. $\mathbf{D}$ is a bookkeeping shortcut. And its divergence is not enough to determine it: in an electret, a bar with permanent polarization, $\mathbf{D}$ is not zero, although there is no free charge at all.
:::

With the capacitor filled with dielectric, the capacitance is multiplied by $\varepsilon_r$ [@oscap]. With the same charge, the voltage falls. The energy density becomes $\tfrac12\mathbf{E}\cdot\mathbf{D}$.

## A sphere in the field

The sphere calculation of chapter {ch:boundary-problems}, now with $\mathbf{D}$ continuous at the surface, gives a beautiful result: the field inside is **uniform**, and equals $3/(\varepsilon_r + 2)$ of the outer field.

:::sim emsphere

With $\varepsilon_r = 1$ the sphere does not exist. With $\varepsilon_r = 100$ it almost mimics a metal: the field inside goes to zero and, at the pole, outside, it gets close to three times the original. The factor $(\varepsilon_r - 1)/(\varepsilon_r + 2)$, which measures the dipole of the sphere, will reappear in the scattering of light, in {ch:scattering}.

## From atom to material

What field does an atom feel inside a crystal? Not the average field $\mathbf{E}$, because that includes the field of the atom itself. Removing a small ball around it, Lorentz found, for a gas or a cubic lattice, $\mathbf{E}_{\mathrm{loc}} = \mathbf{E} + \dfrac{\mathbf{P}}{3\varepsilon_0}$. From this comes the Clausius-Mossotti relation:

:::eq clausius-eq

:::check
Argon has $\alpha/4\pi\varepsilon_0 = 1.64\times10^{-30}\ \mathrm{m^3}$. In the liquid, $N = 2.11\times10^{28}\ \mathrm{m^{-3}}$: $\dfrac{N\alpha}{3\varepsilon_0} = \dfrac{4\pi}{3}\times2.11\times10^{28}\times1.64\times10^{-30} = 0.145$, and $\varepsilon_r = \dfrac{1 + 2\times0.145}{1 - 0.145} = 1.51$. Measurements give about 1.5.
:::

The same relation warns where it breaks. If $N\alpha$ reached $3\varepsilon_0$, $\varepsilon_r$ would go to infinity: each dipole would align its neighbours with no help from outside. This is the idea, simplified, of what happens in a [[ferroelectric]] such as barium titanate, where the whole lattice shifts and stays polarized. In covalent crystals such as silicon, electrons do not belong to a single atom, and Clausius-Mossotti is of no use. There $\varepsilon_r = 11.7$ comes from transitions between bands, as in {ch:optics}.

:::story The insulator that saved the transistor
The gate of a transistor is a capacitor. With 2 nm of silicon oxide, $\dfrac{C}{A} = \dfrac{\varepsilon_0\varepsilon_r}{d} = \dfrac{8.85\times10^{-12}\times3.9}{2\times10^{-9}} = 1.7\times10^{-2}\ \mathrm{F/m^2}$. Shrinking the transistor needed more capacitance, and so less thickness. But below 2 nm electrons cross by tunnelling. The way out was to change the material: with hafnium oxide, with $\varepsilon_r$ near 20, the same capacitance fits in 10 nm, and the leakage plummets.
:::

## Exercises

1. A slab has uniform polarization $P$ perpendicular to its faces. What are $E$ and $D$ inside it, with no free charges?
2. A capacitor connected to its battery receives a dielectric. Is it pulled in or pushed out?
3. Half the area of a capacitor is filled with $\varepsilon_r$. What is the capacitance?

:::deep Answers
1. $E = -P/\varepsilon_0$ and $D = 0$.
2. Pulled in, with the battery connected or not. The fringes of the field grab the dipoles.
3. $C_0(1 + \varepsilon_r)/2$: two capacitors in parallel.
:::

## Test what stayed

:::quiz
? A slab has uniform polarization. Where is there bound charge?
- Throughout the volume | The divergence of a uniform field is zero.
+ Only on the surfaces | Right. That is where the polarization ends.
- Nowhere, because the slab is neutral | The sum is zero, but both faces carry charge.
? A charged, isolated capacitor receives a dielectric. The voltage
+ falls | That's it. The charge is the same and the capacitance grows.
- rises | The other way round.
- does not change | It would not change if the battery were connected.
? Why does Clausius-Mossotti fail for silicon?
- Because it is not cubic | Its lattice is cubic.
- Because it is a metal | It is a semiconductor.
+ Because the electrons are shared, not bound to each atom | Yes. The "isolated atom" of the derivation is missing.
:::
