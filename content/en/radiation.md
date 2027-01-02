---
lead: A steady current has a field that stays with it. A changing current lets part of the field go, and that part never comes back. Here you see why every antenna works, why the classical atom would die in an instant and why radio reaches so far.
- write potentials with the delay of light
- separate the near field from the field that breaks free
- use Larmor's formula
- calculate the power of a small antenna
---
## The past, seen from here

In the Lorenz gauge, Maxwell's equations become four identical wave equations, such as $\left(\nabla^2 - \dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}\right)\varphi = -\dfrac{\rho}{\varepsilon_0}$. With the causal Green's function of {ch:green-functions}, the solution is immediate [@fey221; @jacksonbook]:

:::eq retarded-eq

These are the formulas of electrostatics and magnetostatics, with one change: each piece of the source is seen as it was when the light left it. The Sun you see is that of eight minutes ago.

:::care Do not put the delay into Coulomb and Biot-Savart
The delay goes into the **potentials**. When you differentiate them, the derivative also acts on $t_r$, and new terms appear, with $\dot\rho$ and $\dot{\mathbf{J}}$. They are the ones that give the radiation. Putting $t_r$ straight into Coulomb's law loses them.
:::

## The oscillating dipole

A source much smaller than the wavelength boils down, to first order, to its electric dipole.

:::steps From the dipole to the power
1. For a small source, $\int\mathbf{J}\,d^3r' = \dot{\mathbf{p}}$, and $\mathbf{A} = \dfrac{\mu_0}{4\pi r}\,\dot{\mathbf{p}}(t - r/c)$.
? It follows from the conservation of charge. The delay within the source is neglected.
2. Far away, only what falls as $1/r$ matters. The derivative must act on the delay: $\mathbf{B} = \nabla\times\mathbf{A} \approx \dfrac{\mu_0}{4\pi cr}\,\ddot{\mathbf{p}}\times\hat{\mathbf{n}}$.
? Differentiating the $1/r$ would give $1/r^2$, which dies out with distance.
3. $\mathbf{E} = c\,\mathbf{B}\times\hat{\mathbf{n}}$, and the energy per area is $EB/\mu_0$, proportional to $\sin^2\theta/r^2$.
? The $1/r^2$ cancels the area of the sphere: the same energy passes through all of them. That is what "breaks free" means.
4. Adding over all directions, $\displaystyle\int\sin^2\theta\,d\Omega = \dfrac{8\pi}{3}$.
? And the total power comes out.
:::

:::eq dipole-rad

:::sim emdipole

Near the centre the lines leave one end and enter the other, as in a static dipole, and the energy goes back and forth. Farther out, they close on themselves and depart. The complete field of an oscillating dipole shows both parts:

$$\mathbf{E} = \frac{1}{4\pi\varepsilon_0}\left\{\frac{k^2}{r}\left(\hat{\mathbf{n}}\times\mathbf{p}\right)\times\hat{\mathbf{n}} + \left(\frac{1}{r^3} - \frac{ik}{r^2}\right)\left[3\hat{\mathbf{n}}(\hat{\mathbf{n}}\cdot\mathbf{p}) - \mathbf{p}\right]\right\}e^{ikr}$$

The terms are equal at $r = 1/k = \lambda/2\pi$. Closer in is the [[near-field]]. A contactless payment tag, at 13.56 MHz, has $\lambda/2\pi = 3.5\ \mathrm{m}$: it works at centimetres, in the near field, radiating almost nothing.

## Larmor, and the atom that should not exist

For a single charge, $\ddot{\mathbf{p}} = q\dot{\mathbf{v}}$:

:::eq larmor

Every accelerated charge radiates. An electron in orbit is accelerated, and so it should lose energy and fall into the nucleus. The calculation gives, for hydrogen, $t = \dfrac{a_0^3}{4r_e^2c} = 1.6\times10^{-11}\ \mathrm{s}$. The fact that matter lasts was one of the reasons for inventing quantum mechanics.

:::steps How long does an atom shine?
1. An electron held by a spring loses energy at a rate $\gamma = \tau_0\omega^2, \quad \tau_0 = \dfrac{e^2}{6\pi\varepsilon_0m_ec^3} = 6.3\times10^{-24}\ \mathrm{s}$.
? Divide the average Larmor power by $m\omega^2x_0^2/2$ [@fey132].
2. For the yellow light of sodium, $\omega \approx 3.2\times10^{15}\ \mathrm{rad/s}$, and $\gamma = 6.3\times10^{-24}\times(3.2\times10^{15})^2 = 6\times10^7\ \mathrm{s^{-1}}$.
? That is 16 ns.
3. The light lasts some $5\times10^7$ radians of oscillation, and the line has this tiny relative width.
? The value measured in sodium is also close to 16 ns. The classical calculation is not always this good: the quantum version, in {ch:light-quanta}, replaces charge times amplitude by a matrix element.
:::

## Antennas

In a piece of wire of length $\ell \ll \lambda$ with current $I_0\cos\omega t$, $\ddot p = \omega I_0\ell$. The power fits into an equivalent resistor:

:::eq rad-res

For 3 cm and 300 MHz, $R_{\mathrm{rad}} = 80\pi^2\times(0.03)^2 = 0.71\ \Omega$. The resistance of the wire itself and of the contacts may be similar, and then half the power becomes heat. That is why antennas are, whenever possible, close to half a wave long: at that size the resistance rises to 73 Ω, near that of cables.

If the electric dipole is zero or static, what remains is the magnetic dipole and the quadrupole, with power smaller by a factor of order $(\ell/\lambda)^2$. For an atom emitting light, that is a million times less. That is why one speaks of forbidden transitions.

## Exercises

1. A charged sphere pulsates, changing its radius. Does it radiate?
2. Two equal antennas, half a wave apart, oscillate in phase. In which direction does nothing arrive?
3. Why does the power of a short antenna grow as $\omega^2$, with the same current, and that of a dipole of fixed amplitude as $\omega^4$?

:::deep Answers
1. No. Outside it the field is always that of a point charge. There is no monopole radiation.
2. Along the line that joins them: the waves arrive half a wave apart.
3. $\ddot p = \omega I\ell$ at fixed current, and $\omega^2p_0$ at fixed dipole. The square gives $\omega^2$ and $\omega^4$.
:::

## Test what stayed

:::quiz
? The radiation field falls as $1/r$. Why does this matter?
- It is stronger than the static one near the source | Nearby, it is the opposite.
+ The energy passing through a sphere does not depend on its radius | Right. It leaves for good.
- It travels faster | Everything travels at $c$.
? In which direction does a vertical antenna radiate most?
- Upwards | Nothing leaves along it.
+ Sideways | That's it: $\sin^2\theta$ is largest at 90°.
- Equally in all | No dipole does that.
? Does a charge with constant velocity in vacuum radiate?
+ No | Right. Seen from it, it is at rest.
- Yes, if it is fast | Speed is not enough. In a material, above the speed of light there, there is Cherenkov light.
- Yes, a little | It is exactly zero.
:::
