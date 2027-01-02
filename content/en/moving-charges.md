---
lead: A charge almost as fast as light, when it turns, switches on a headlight in front of itself. With that headlight we see the structure of proteins and crystals. And the question left over, what the emitted light does to the charge itself, was never fully answered by the classical theory.
- use the Liénard-Wiechert fields
- explain why the radiation points forwards
- estimate the power and colour of synchrotron light
- say what is wrong with the Abraham-Lorentz force
---
## The delay of a running source

Put a point charge into the retarded potentials. It seems that dividing by $R$ would be enough, but the charge moves while the signal leaves, and an observer ahead receives squeezed what it emitted over a longer time: $\dfrac{dt}{dt_r} = 1 - \hat{\mathbf{n}}\cdot\boldsymbol\beta$. This factor enters everything [@fey221; @jacksonbook]:

:::eq lw-eq

- The first term depends only on the velocity and falls as $1/R^2$. It is the flattened field of {ch:relativity-em}.
- The second exists only with acceleration and falls as $1/R$. It is the radiation.

Both have the denominator $(1 - \hat{\mathbf{n}}\cdot\boldsymbol\beta)^3$, which becomes tiny when the charge comes towards you. Everything concentrates in a cone of half opening $1/\gamma$.

:::sim emsynch

Raise the speed slowly. At 50% of $c$ the lobe already leans forwards. At 99%, it is a needle.

The total power is Larmor's formula with relativity inside:

:::eq lienard-eq

For the same acceleration, $P_\parallel \propto \gamma^6\dot v^2, \qquad P_\perp \propto \gamma^4\dot v^2$. But the fair comparison is at the same **force**. Then the bend wins, by a factor $\gamma^2$: in a straight electron accelerator there is almost no loss, and in a ring it dominates the design.

## Synchrotron light

:::steps The colour of the light from a ring
1. The cone of opening $1/\gamma$ sweeps the observer while the charge travels for $\Delta t_r \approx \dfrac{2\rho}{\gamma c}$.
? The headlight turns with it, on a bend of radius $\rho$ [@fey134].
2. For the observer, this time is compressed: $\Delta t = (1 - \beta)\,\Delta t_r \approx \dfrac{1}{2\gamma^2}\cdot\dfrac{2\rho}{\gamma c} = \dfrac{\rho}{\gamma^3c}$.
? With $1 - \beta \approx 1/2\gamma^2$.
3. A pulse this short contains frequencies up to $\omega \sim \gamma^3c/\rho$.
? It is the Fourier width. The complete calculation, by Julian Schwinger, gives the factor 3/2 [@schwinger1949].
:::

:::eq synch-eq

:::check
A 3 GeV ring, such as Sirius, in Campinas, Brazil, has $\gamma \approx 5900$. In a magnet with a bending radius of 10 m, the critical energy is 6.0 keV, X-rays with a wavelength close to the distance between atoms. If the whole turn had this radius, each electron would lose 0.72 MeV per turn. With 100 mA circulating, that would be 72 kW of light, restored by the cavities of {ch:waveguides}.
:::

The light was first seen in 1947, in a General Electric machine with a transparent tube [@elder1947]. From a nuisance it became the purpose. In modern rings, rows of alternating magnets, the undulators, make the electron wiggle with period $\lambda_u$. The waves from each bend add in phase when

$$\lambda = \frac{\lambda_u}{2\gamma^2}\left(1 + \frac{K^2}{2}\right)$$

with $K$ a measure of the strength of the magnets. With $\lambda_u = 2\ \mathrm{cm}$, $K = 1$ and 3 GeV, this gives 0.44 nm. [[synchrotron-radiation|Synchrotron radiation]] is also a problem: it heats the vacuum chambers and drives gas out of the walls [@suetsugu].

## The charge feels its own light

If light carries energy away, something brakes the charge. What force is it? For low speeds, conservation of energy on average asks for $m\tau_0\ddot{\mathbf{v}}$, the Abraham-Lorentz force:

:::eq ll-eq

It is the only fundamental force with the derivative of the acceleration, and it gives absurd solutions. With no external force at all, $\dot{\mathbf{v}} = \dot{\mathbf{v}}_0\,e^{t/\tau_0}$: the charge runs away by itself. If you forbid these solutions, the charge starts to move a time $\tau_0$ **before** the force arrives.

The problem is rooted in the point charge. Do the calculation with a small ball of radius $a$, adding the force of each piece on the others [@fey228]. The first term is a mass, $m_{\mathrm{em}} \sim \dfrac{e^2}{4\pi\varepsilon_0ac^2}$, infinite as $a \to 0$. The second is that of Abraham and Lorentz and does not depend on $a$. The next ones vanish. Dirac redid the derivation with relativity in 1938 and absorbed the infinity into the measured mass [@dirac1938]. The runaway solutions were still there.

The modern way out is to recognize that the equation was already an approximation. Since the correction is small, one may use $m\dot{\mathbf{v}} \approx \mathbf{F}_{\mathrm{ext}}$ inside it. The result is the equation of Landau and Lifshitz, with no runaways and no premonitions [@landaufields; @griffiths2010]. In 2009, Samuel Gralla, Abraham Harte and Robert Wald derived the correction rigorously, from an extended body that shrinks together with its charge and its mass. They conclude that the reduced form is the one that is justified [@gralla2009].

## Measuring the reaction

[[radiation-reaction|Radiation reaction]] is tiny in ordinary fields. It competes with the Lorentz force when $\gamma E$ gets close to the critical field of quantum electrodynamics, $E_c = \dfrac{m_e^2c^3}{e\hbar} = 1.3\times10^{18}\ \mathrm{V/m}$. In 2018, two experiments threw electrons of hundreds of MeV to 2 GeV against intense laser pulses and saw the electrons come out with less energy [@cole2018; @poder2018]. The data of Jason Cole and colleagues are consistent with a description with quantum corrections and favour it, but with little statistical significance. There is a reason to expect them: the classical theory lets the electron emit photons with more energy than it has. Telling the models apart well is still an open problem.

## Exercises

1. Show that Liénard's formula gives $\gamma^4$ in the bend and $\gamma^6$ when braking.
2. Why are protons, and not electrons, used in the rings of highest energy?
3. Estimate $\tau_0c$ for the electron and compare it with the classical radius.

:::deep Answers
1. Perpendicular: $\dot\beta^2(1 - \beta^2) = \dot\beta^2/\gamma^2$. Parallel: the cross product is zero.
2. The loss goes as $\gamma^4$. At the same energy, $\gamma$ is 1836 times smaller, and the loss, $10^{13}$ times.
3. $\tau_0c = 1.9\times10^{-15}\ \mathrm{m}$, two thirds of the classical radius. Long before this scale, quantum mechanics rules: the reduced Compton wavelength is 200 times larger.
:::

## Test what stayed

:::quiz
? Why does synchrotron light arrive in pulses so much shorter than the time of the bend?
- Because the magnets pulse | They are constant.
+ Because the cone is narrow and the charge runs almost alongside the light it emits | Right. The factor $\gamma^{-3}$ comes out.
- Because electrons are small | The size does not enter.
? The runaway solution, $e^{t/\tau_0}$, shows that
- free charges accelerate by themselves | That has never been seen.
+ the Abraham-Lorentz equation was used outside its validity | That's it. The correction should be small.
- energy is not conserved | The error is in the equation, not in nature.
? Doubling the energy of the electrons in a ring of the same radius multiplies the energy lost per turn by
- 4 | It grows faster.
- 8 | That is the energy of the photons.
+ 16 | Right: $\gamma^4$.
:::
