---
lead: A wire scatters waves in every direction; a metal pipe carries them with hardly any loss. Cap the ends and the wave is trapped. Accelerators, radars, ovens and quantum computers use the same mathematics: an eigenvalue problem on the shape of the metal.
- find modes and cutoff frequencies
- tell phase velocity from group velocity
- calculate impedance and reflection on a line
- estimate the quality factor of a cavity
---
## An eigenvalue on the cross-section of the pipe

In a perfect metal pipe of constant cross-section, look for waves that travel without changing shape, $e^{i(k_zz - \omega t)}$. Everything follows from a single scalar field on the cross-section: $E_z$ or $H_z$ [@jacksonbook; @wolski; @jensen].

:::eq guide-eq

There are two groups of modes. In TM modes, $E_z$ is zero on the walls. In TE modes, it is the derivative of $H_z$ perpendicular to the wall that is zero. It is the same problem as the electron in a box and the skin of a drum, and each cross-section has its own list of $k_c$. Each item on the list is a [[waveguide-mode]].

Below the frequency $\omega_c = ck_c$, $k_z$ becomes imaginary: the wave enters a little and dies. That is what chapter {ch:em-waves} called an [[evanescent-wave]]. It is also why the mesh in the door of a microwave oven holds back waves of 12 cm and lets light through.

:::steps The standard 10 GHz guide
1. The WR-90 guide is 2.286 cm by 1.016 cm. The lowest mode, TE₁₀, has $f_c = \dfrac{c}{2a} = \dfrac{3\times10^8}{2\times0.02286} = 6.56\ \mathrm{GHz}$.
? Half a wave fits across the width.
2. The next one starts at twice that, 13.1 GHz. Between the two only one mode gets through.
? With a single mode, a pulse does not split into copies that arrive at different times.
3. At 10 GHz, $k_z = 2\pi\sqrt{f^2 - f_c^2}/c = 158\ \mathrm{rad/m}$. The wavelength in the pipe is $2\pi/k_z = 3.97\ \mathrm{cm}$, longer than the 3.0 cm in vacuum.
? The wave zigzags, and the crests cross farther apart.
4. At 5 GHz, the field falls to 37% in $1/\sqrt{k_c^2 - k^2} = 1.1\ \mathrm{cm}$.
? A short pipe below cutoff is a good attenuator.
:::

:::sim emguide

## Faster than light?

:::eq guide-vel

The phase velocity exceeds $c$. It is that of the point where the crests of the zigzag touch the wall, and no information travels with it. The energy and the signal go with the group velocity, always less than $c$ [@fey224]. In the example above, $v_g = 0.755\,c$.

Notice the form: $\omega^2 = \omega_c^2 + c^2k_z^2$ is the energy of a relativistic particle, with $\hbar\omega_c/c^2$ in the role of the mass. Confining light gives it mass. This sentence returns in {ch:em-field-theory}.

## Lines with two conductors

An empty pipe does not carry direct current. Two separate conductors do: the coaxial cable and the tracks of a circuit have a mode with no cutoff, with $\mathbf{E}$ and $\mathbf{B}$ both transverse, the TEM mode. It is described by an inductance and a capacitance per metre:

:::eq line-eq

For a coaxial cable, $Z_0 = \dfrac{60\ \Omega}{\sqrt{\varepsilon_r}}\,\ln\dfrac{b}{a}$ with radii $a$ and $b$. With $b/a = 3.5$ and polyethylene, this gives 50 Ω. At the end of the line, a load different from $Z_0$ sends part of the wave back. A badly chosen connector becomes an echo. The formula for $\Gamma$ is Fresnel's under another name: each medium has its own [[impedance]], and that of vacuum is $\sqrt{\mu_0/\varepsilon_0} = 377\ \Omega$.

## Cavities

Close the pipe with two lids. Now $k_z$ is fixed too, and only certain frequencies exist. In a box:

$$\omega_{mnp} = \pi c\,\sqrt{\frac{m^2}{a^2} + \frac{n^2}{b^2} + \frac{p^2}{d^2}}$$

A cylindrical cavity of radius 10 cm has its lowest mode at $f = \dfrac{2.405\,c}{2\pi R} = 1.15\ \mathrm{GHz}$. In it, the electric field points along the axis and is largest at the centre: it is what is used to accelerate particles.

Real walls spend energy in the skin layer, and the mode acquires a lifetime:

:::eq cavity-q

:::check
For this cavity, with height $d = R$ and copper at room temperature, the depth is 1.9 μm and $Q = \dfrac{1}{\delta}\,\dfrac{R}{1 + R/d} = \dfrac{0.1}{1.9\times10^{-6}\times2} = 2.6\times10^4$. In words: the volume that stores energy divided by the layer that spends it. In superconducting niobium, $Q$ exceeds $10^{10}$, and one strike rings for seconds.
:::

The same calculation, done with lines of superconducting aluminium on silicon, gives the resonators that read qubits [@blais2021]. There the energy fits in a single photon, and chapter {ch:light-quanta} continues the story.

## Guiding without metal

In the visible, metals lose a lot. An optical fibre guides by total reflection: a core of index $n_1$ in a cladding of index $n_2 < n_1$. The field does not vanish at the wall, and leaks a little into the cladding. It carries a single mode when $V = \dfrac{2\pi a}{\lambda}\sqrt{n_1^2 - n_2^2} < 2.405$, with $a$ the radius of the core. The 2.405 is the same as for the round cavity: the first zero of the Bessel function $J_0$.

## Exercises

1. Why is there no TEM mode in a hollow pipe?
2. What is the lowest frequency of a 10 cm cube?
3. A 50 Ω line ends in 75 Ω. What fraction of the power comes back?

:::deep Answers
1. The transverse fields would be those of a two-dimensional electrostatic problem. With a single wall, at a single potential, the solution is zero field.
2. $c\sqrt2/(2\times0.1) = 2.12\ \mathrm{GHz}$, three times degenerate.
3. $\Gamma = 25/125 = 0.2$, and 4% comes back.
:::

## Test what stayed

:::quiz
? A 5 GHz wave reaches a guide whose cutoff is 6.6 GHz. It
- gets through, more slowly | Below cutoff there is no propagation.
+ decays within about a centimetre and is reflected | Right.
- heats the walls until it vanishes | With perfect walls it does not get through either.
? The phase velocity in a guide is greater than $c$. This
- violates relativity | No signal travels with the phase.
+ carries neither signal nor energy | That's it. They go with the group velocity.
- is an error of the formula | It is measured every day.
? The Q of a copper cavity doubles when you
- double the input power | Q does not depend on it.
+ cut the resistivity of the walls by four | Right: the depth halves.
- paint the outside of the cavity | The field does not reach there.
:::
