---
lead: The equations are ready. Now they must fit in a computer. Two tricks do it: writing the waves as a sum of plane waves, and replacing the core of the atom with something softer.
- write the Kohn-Sham equations as a matrix of plane waves
- count plane waves from the cutoff energy
- explain what a pseudopotential is and is not
- choose a pseudopotential from a tested library
---
## A sum of waves

Bloch’s theorem says that, in a crystal, each state is a plane wave times a periodic function. And a periodic function is a Fourier sum over the vectors $\mathbf{G}$ of the reciprocal lattice. Put them together:

:::eq pw-expansion

The unknowns have become the numbers $c_{\mathbf{G}}$, and the Kohn-Sham equation a matrix. The diagonal is the kinetic energy. Off it are the Fourier components of the potential. It is the nearly free electron of {ch:nearly-free}, taken seriously with hundreds of waves.

:::eq cutoff-eq

The [[cutoff-energy]] decides where to stop. Waves of high kinetic energy describe fine details. If the function is smooth, they are not missed.

:::steps How many waves for silicon?
1. In Rydberg units, a wave of wavevector $k$ has energy $k^2$. The cutoff defines a sphere of radius $k_{\max} = \sqrt{E_{\text{cut}}}$.
? With lengths in Bohr radii.
2. Each point $\mathbf{G}$ takes a volume $(2\pi)^3/V_c$. So $N \approx \dfrac{V_c\,E_{\text{cut}}^{3/2}}{6\pi^2}$.
? Volume of the sphere divided by the volume per point.
3. $V_c = 270\ a_0^3$ and 20 Ry give $N \approx 408$. With 40 Ry, 1154.
? Doubling the cutoff multiplies the size of the matrix by 2.8. Doubling the cell, by 2. And **vacuum costs too**: a graphene sheet with 12 empty Å pays for them.
:::

The great advantage of plane waves is having **one** knob. Raise the cutoff and the error only falls. Moreover, forces come out without corrections, because the basis does not move with the atoms. Other programs use atomic orbitals, such as SIESTA and VelloTB itself, with much smaller matrices and more care needed to improve the basis.

## The core gets in the way

Near the silicon nucleus, the potential is $-14/r$. The 1s lives squeezed into hundredths of an ångström, and the valence states wiggle there to stay orthogonal to it. Describing that with plane waves would take millions of them. But bonds happen far from the nucleus, and the core hardly changes from one compound to another.

A [[pseudopotential]] replaces nucleus and core by a smooth potential that, **outside a radius $r_c$**, scatters the valence electrons in the same way. The rules were set by Hamann, Schlüter and Chiang in 1979 [@hsc1979]:

- the valence levels are those of the all-electron atom;
- beyond $r_c$, the wave functions coincide;
- inside $r_c$, the total charge is the same: this is "norm conservation", which guarantees good behaviour at other energies too.

:::sim epmsi

Here, three numbers are enough. In 1966, Marvin Cohen and Thomas Bergstresser fitted the Fourier components of the silicon pseudopotential to optical data [@cohenberg1966]. It is not DFT, because the numbers come from experiment, but the machinery is the same. Set the strength to zero and raise it slowly: you will see the free electron gas turn into a semiconductor.

## The three families

- **Norm-conserving.** Simple, robust, high cutoff. The modern version, ONCV, by Hamann, needs fewer waves [@oncv2013].
- **Ultrasoft.** David Vanderbilt gave up the norm in exchange for much smoother functions, and put back the missing charge separately [@vanderbilt1990]. A low cutoff for the waves, and another, higher, for the density.
- **PAW.** Peter Blöchl created a transformation that takes the smooth waves back to the true ones [@paw1994]. It has the economy of the ultrasoft and recovers the wave function near the nucleus.

:::care A pseudopotential is not a detail
It is made for one functional: do not mix a PBE one with an LDA calculation. Check how many electrons it treats as valence, since in transition metals the 3s and 3p are often needed. And never compare total energies calculated with different pseudopotentials: each has its own zero.
:::

Use tested libraries. SSSP compares all the free pseudopotentials of each element and recommends one, with its cutoff [@sssp2018]. PseudoDojo offers ONCV with batteries of tests [@pseudodojo2018]. A 2016 project had 15 codes and 40 methods calculate the same 71 crystals, and the best agree with one another as well as good experiments do [@lejaeghere2016]. Its continuation covers 96 elements [@bosoni2024].

## How the computer works

The kinetic energy is diagonal in $\mathbf{G}$ space, and the potential in real space. The program jumps from one to the other with fast Fourier transforms, and never builds the whole matrix: it only applies it, as in the Lanczos of {ch:numerical-la}. It is the scheme described in the classic review by Payne and co-workers [@payne1992].

## Exercises

1. A graphene cell has an area of $18.7\ a_0^2$ and a height of 12 Å. How many waves are there with 30 Ry?
2. An ultrasoft pseudopotential asks for 30 Ry for the waves. Why does the density ask for at least 120?
3. In the simulation, from which cutoff on is the direct gap always within 0.05 eV of its value at 12 Ry?

:::deep Answers
1. $V_c = 18.7 \times 22.7 = 424\ a_0^3$, $N \approx 424 \times 164/59.2 \approx 1180$.
2. The density is the square of the wave: the largest wavevector doubles, and the energy quadruples. In ultrasoft ones, the charge put back near the nucleus needs even more, 8 to 12 times [@qeinput].
3. At 3 Ry the difference is already 0.04 eV, but that is luck: at 6 Ry it goes back to 0.07. Only from 7.5 Ry on does it stay below 0.01 eV. To converge is never to leave the tolerance again.
:::

## Test what stayed

:::quiz
? What does the cutoff energy control?
+ How many plane waves enter the calculation | Right. More waves, more detail.
- Up to what energy the bands are calculated | That depends on the number of bands requested.
- The temperature of the electrons | That is the smearing width.
? What does a good pseudopotential reproduce?
- The wave function near the nucleus | There it is different on purpose.
+ The behaviour of the valence electrons outside the core radius | Exactly. That is where bonds happen.
- The total energy of the atom | The core was taken out of the calculation.
? Why does vacuum cost in plane waves?
- Because there are electrons in it | There are hardly any.
- Because the vacuum has energy | Not in this model.
+ Because the number of waves grows with the volume of the cell, full or empty | Yes. Localized orbitals do not have this problem.
:::
