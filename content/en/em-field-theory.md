---
lead: Demand that nobody can measure the absolute phase of an electron. From this demand the whole electromagnetic field follows. It is the most fertile idea in twentieth-century physics, and it began here.
- derive Maxwell's equations from an action
- link gauge symmetry to the conservation of charge
- explain the Aharonov-Bohm effect
- understand what monopoles, a photon mass and axions would change
---
## An action for the field

Mechanics fits in one sentence: the action is stationary. For a field, the action is the sum of a density $\mathcal{L}$ over space and time. It must be the same for all observers and quadratic in the fields, so that the equations are linear. Under these conditions, and without changing sign in a mirror, one possibility is left [@landaufields; @jacksonbook]:

:::eq em-action

:::steps Gauss's law comes out of the action
1. In three dimensions, $\mathcal{L} = \dfrac{\varepsilon_0}{2}E^2 - \dfrac{1}{2\mu_0}B^2 - \rho\varphi + \mathbf{J}\cdot\mathbf{A}$, with $\mathbf{E} = -\nabla\varphi - \partial_t\mathbf{A}$.
? It is the same expression, opened into components.
2. Vary $\varphi$: $\dfrac{\partial\mathcal{L}}{\partial\varphi} = -\rho$ and $\dfrac{\partial\mathcal{L}}{\partial(\nabla\varphi)} = -\varepsilon_0\mathbf{E}$.
? The derivative of $\varepsilon_0E^2/2$ with respect to $\nabla\varphi$ brings a minus sign.
3. The Euler-Lagrange equation is $\nabla\cdot(-\varepsilon_0\mathbf{E}) = -\rho$.
? That is $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$.
4. Varying $\mathbf{A}$ gives Ampère's law with Maxwell's term. The other two equations already hold because the fields come from potentials.
? The potential $\varphi$ has no time derivative in $\mathcal{L}$: it is not a variable that oscillates, but a constraint.
:::

## Gauge: the redundancy that rules

:::eq gauge-eq

Changing $\mathbf{A}$ and $\varphi$ like this changes neither $\mathbf{E}$ nor $\mathbf{B}$. In quantum mechanics, Schrödinger's equation stays the same only if the phase of the wavefunction changes too, point by point. Hermann Weyl turned the argument around in 1929: **demand** that the phase may be chosen freely at each point, and there must be a field that makes up for the difference between neighbouring points [@jacksonokun]. That field is $A^\mu$, and it enters through the replacement $-i\hbar\nabla \;\to\; -i\hbar\nabla - q\mathbf{A}$.

[[gauge-invariance|Gauge invariance]] is a redundancy of the description, and even so it has hard consequences:

- The action is invariant only if $\partial_\mu J^\mu = 0$. Charge is conserved because of it.
- The photon cannot have mass.
- The same recipe, with matrices in place of the phase, gives the strong and weak nuclear forces.

In a crystal, the replacement becomes the Peierls substitution of {ch:tb-beyond}: each hop gains a phase.

## The potential that is felt

Send an electron beam past both sides of a thin solenoid. The field is all inside, and the electrons never touch it. Yakir Aharonov and David Bohm showed in 1959 that the fringes move all the same [@aharonov1959]:

:::eq ab-eq

:::sim emab

The shift is periodic in $h/e = 4.14\times10^{-15}\ \mathrm{Wb}$. In 1986, Akira Tonomura's team surrounded the flux with a superconductor, to let no field escape, and saw the effect [@tonomura1986]. What is physical, then? Not $\mathbf{A}$ at each point, which depends on the gauge. It is its circulation around a closed loop. The field $\mathbf{B}$ says too little; $\mathbf{A}$ says too much; the phase around a curve says it right. It is the same structure as the Berry phase, in {ch:symmetry-berry}.

## Monopoles

What would happen if there were a magnetic charge $g$? A flux $g$ would leave it, and no $\mathbf{A}$ without a defect could describe it.

:::steps Dirac's argument
1. An infinitely thin solenoid brings the flux $g$ to a point and releases it there. From outside, it looks like a [[magnetic-monopole]].
? This is the Dirac string.
2. The string must be unobservable. An electron that goes around it gains the phase $\Delta\phi = \dfrac{qg}{\hbar}$.
? It is the Aharonov-Bohm effect.
3. This phase must be a multiple of $2\pi$: $qg = nh$.
? Otherwise, the fringes would give the string away.
:::

A single monopole in the universe would explain why electric charge comes in multiples [@dirac1931]. Nobody has found one. But there are imitations: in spin ice, the excitations behave like magnetic charges that wander through the lattice, at the ends of strings of flipped spins [@castelnovo2008]. There $\nabla\cdot\mathbf{B} = 0$ still holds; it is $\mathbf{H}$ that has springs.

## What if the photon had mass?

:::eq proca-eq

The field of a charge would die beyond a distance $1/\mu_\gamma$, and gauge invariance would be gone. The limit adopted in the review by Alfred Goldhaber and Michael Nieto, from the magnetic field of the solar wind, is about $10^{-18}\ \mathrm{eV}/c^2 \approx 2\times10^{-54}\ \mathrm{kg}$ [@goldhaber2010]. The range is longer than the distance from the Earth to the Sun.

Inside a superconductor, however, the equation is exactly this one. The photon gains mass from the condensate, and $1/\mu_\gamma$ is the London length: the field penetrates only tens of nanometres. This is the Meissner effect of {ch:superconductivity}, and the same mechanism that gives mass to the W and Z particles.

## The term that seemed useless

There is one more possible invariant, $\mathbf{E}\cdot\mathbf{B}$. It is a total derivative, and a constant coefficient changes nothing in the equations. But if the coefficient changes in space, new physics appears [@wilczek1987]:

:::eq axion-eq

Xiao-Liang Qi, Taylor Hughes and Shou-Cheng Zhang showed that a topological insulator has $\theta = \pi$, and vacuum, $\theta = 0$ [@qi2008]. On the surface between the two, once a magnetic gap is opened, a Hall current of half a quantum flows. An electric field induces magnetization, and the polarization of reflected light turns by an angle set by the fine-structure constant, $\alpha = \dfrac{e^2}{2\varepsilon_0hc} \approx \dfrac{1}{137}$: of the order of $\tan\theta_F \sim \alpha = 7.3\ \mathrm{mrad}$. In 2016, Liang Wu and colleagues measured quantized rotations of this size in films of bismuth selenide with terahertz light [@wu2016]. A crystal on a bench measures a constant of nature. In particle physics, a $\theta$ that oscillates in time would be the axion, a candidate for dark matter.

## Exercises

1. What flux through a 1 μm² loop shifts the fringes by one period? And what field?
2. Show that $\mathbf{E}\cdot\mathbf{B}$ is a total derivative.
3. In a superconductor the period of the flux is $h/2e$. What does this say about the carriers?

:::deep Answers
1. $h/e$, with $B = 4.1\ \mathrm{mT}$.
2. $\tfrac14F_{\mu\nu}\tilde F^{\mu\nu} = \tfrac12\partial_\mu(A_\nu\tilde F^{\mu\nu})$, because $\partial_\mu\tilde F^{\mu\nu} = 0$.
3. They have charge $2e$: they are Cooper pairs.
:::

## Test what stayed

:::quiz
? In the Aharonov-Bohm effect, what does the electron feel?
- The field B that leaks | In the 1986 experiment it was shielded.
+ The phase that the potential accumulates around a closed loop | Right. It does not depend on the gauge.
- The value of A at each point | That value is a convention.
? Why does the photon have no mass, in the theory?
+ A mass term would break gauge symmetry | That's it. In a superconductor, the condensate lets it appear.
- Because it moves at $c$ | That is a consequence.
- Because it was measured | Measurements give only limits.
? A topological insulator with $\theta = \pi$ differs from vacuum
- throughout the volume, in Maxwell's equations | A constant θ does not appear in them.
+ at the surface, where θ changes | Right. There the Hall conductivity of half a quantum arises.
- in nothing measurable | The rotation of light has been measured.
:::
