---
lead: Why is glass transparent, the sky blue, a cloud white and gold powder red? These are four answers to a single question: what do electrons do when light shakes them, and where does the energy go.
- calculate the permittivity of bound electrons
- use causality to link absorption and refraction
- apply the optical theorem
- go from Rayleigh to Mie and to plasmons
---
## Electrons on springs

Attach an electron to a spring, with a little friction, and push it with light: $m\ddot x = -m\omega_0^2x - m\gamma\dot x - eE_0e^{-i\omega t}$. It oscillates at the frequency of the light, with a lag, and becomes a dipole. Adding $N$ of them per volume [@jacksonbook; @bohrenhuffman]:

:::eq lorentz-eps

:::sim emlorentz

- **Below the resonance**, the electrons follow the field and $\varepsilon_r > 1$. The index grows with frequency: blue bends more than red in a prism.
- **At the resonance**, energy goes into the spring and becomes heat or scattered light.
- **Just above**, they swing the opposite way, $\varepsilon_r$ turns negative and light does not get in: the material reflects.
- **Far above**, they are too heavy to follow, and everything becomes transparent with $\varepsilon_r \approx 1 - \omega_p^2/\omega^2$.

Set $\omega_0 = 0$ and you have a metal, reflecting up to $\omega_p$. A real solid is a sum of many springs, one for each transition between bands. The model is classical, and quantum mechanics gives the same formula, with the strength of each spring calculated.

## The cause before the effect

The polarization now depends on the field before, never on the field after: $\mathbf{P}(t) = \varepsilon_0\displaystyle\int_0^\infty\chi(\tau)\,\mathbf{E}(t - \tau)\,d\tau$. That is all. Then $\chi(\omega) = \displaystyle\int_0^\infty\chi(\tau)\,e^{i\omega\tau}\,d\tau$ is a sum over $\tau > 0$ only, and it stays finite if $\omega$ gains a positive imaginary part, because $e^{-\omega''\tau}$ helps. A function that is analytic in the upper half of the complex plane has its real and imaginary parts tied together [@toll1956]:

:::eq kk-eq

This is [[causality]] seen in the spectrum. Consequences:

- No material can delay light without absorbing at some frequency.
- Whoever measures the absorption over the whole range can calculate the index, and vice versa. The dots in the simulation above were made this way.
- The total area of the absorption is fixed, and it counts the electrons:

$$\int_0^\infty\omega\,\varepsilon''(\omega)\,d\omega = \frac{\pi}{2}\,\omega_p^2$$

:::care Over the whole range
The integral goes from zero to infinity, and measurements do not. What is missing is filled in with models, and the error from the ends contaminates the result. Be suspicious of an index obtained through Kramers-Kronig in a narrow window.
:::

## Cross-section and the shadow

The scattered power, divided by the incoming intensity, is the [[cross-section]]. For a free electron, it is Thomson's, $\sigma_T = \dfrac{8\pi}{3}r_e^2 = 6.65\times10^{-29}\ \mathrm{m^2}$. For any object, the energy missing from the beam must come from the interference between the incoming wave and the one scattered forwards:

:::eq optical-thm

It holds for light, electrons and sound, and it is conservation of energy, with no approximation. A huge opaque sphere has an extinction cross-section equal to **twice** its shadow: one part absorbed or reflected, and an equal one deflected by diffraction at the edge.

## Rayleigh: the sky

:::steps A sphere much smaller than the wave
1. It feels an almost uniform field, and gains the dipole of {ch:dielectrics}: $\mathbf{p} = 4\pi\varepsilon_0a^3\,\dfrac{m^2 - 1}{m^2 + 2}\,\mathbf{E}$.
? $m$ is the index, and $\varepsilon_r = m^2$.
2. The dipole oscillates and radiates $P = \dfrac{\mu_0\omega^4|p|^2}{12\pi c}$.
? It is the power of {ch:radiation}, averaged over time.
3. Divide by the intensity: $\sigma_s = \dfrac{P}{\varepsilon_0cE_0^2/2}$.
? The field cancels, and an area is left.
:::

:::eq rayleigh-eq

Blue, at 450 nm, scatters $(650/450)^4 = 4.4$ times more than red, at 650 nm [@rayleigh1899; @fey132]. The sky is blue, and the setting Sun, which lost its blue on the way, is red. And the volume enters squared: a droplet of twice the radius scatters 64 times more.

A perfect crystal, however, scatters almost no visible light: the contributions of neighbouring atoms cancel in every direction except forwards. Air scatters because its molecules are placed at random.

## Mie: the cloud

When the sphere reaches the size of the wave, Maxwell's equations must be solved in full. Gustav Mie did it in 1908, expanding the fields in vector spherical harmonics [@mie1908; @bohrenhuffman]:

:::sim emmie

Start with 0.05 μm: the curve hugs the dashed line, and blue scatters 4.3 times more. At 0.5 μm, the ratio falls to 2 and almost all the light goes forwards. Above a few micrometres, the efficiency oscillates around 2 and the colour vanishes. A cloud is white because its droplets measure ten micrometres.

## Plasmons: the stained glass

The factor $(\varepsilon_r - 1)/(\varepsilon_r + 2)$ blows up when $\varepsilon_r = -2$. A dielectric never gets there; a metal does. The electrons of the whole sphere swing together: it is a [[plasmon]]. In the Drude model without losses, this happens at $\omega_p/\sqrt3$. In gold, the d electrons change the calculation and bring the resonance close to 520 nm, in the green: particles of tens of nanometres make glass red [@johnsonchristy; @novotny].

On a flat surface between metal and air, the bound wave has

$$k = \frac{\omega}{c}\sqrt{\frac{\varepsilon_r}{\varepsilon_r + 1}}$$

For $\varepsilon_r < -1$, $k$ is larger than that of free light: the field is squeezed tighter than the wavelength and decays on both sides. This is what allows sensors that notice a single layer of molecules. The price is the absorption of the metal, which kills the wave within micrometres.

## Exercises

1. Show that, far above all resonances, Kramers-Kronig gives the sum rule.
2. A material has a single narrow absorption line at $\omega_0$. Find $\varepsilon'(0)$.
3. Rayleigh's formula with real $m$ says that there is scattering, and $f(0)$ calculated with it is real. Where is the error?

:::deep Answers
1. For huge $\omega$, $\varepsilon' \to 1 - \tfrac{2}{\pi\omega^2}\int\omega'\varepsilon''d\omega'$, which must equal $1 - \omega_p^2/\omega^2$.
2. $1 + \omega_p^2/\omega_0^2$: the static value is the sum of the absorptions, weighted by $1/\omega$.
3. The dipole lacks the reaction of its own radiation, which gives the polarizability a small imaginary part, of order $k^3\alpha^2$. With it, the optical theorem closes.
:::

## Test what stayed

:::quiz
? A film is perfectly transparent at all frequencies. Its index is
- whatever you like | Kramers-Kronig does not allow it.
+ 1 | Right. With no absorption anywhere, $\varepsilon'$ is 1.
- infinite | The integral is zero.
? What changes most when 50 nm particles join into 5 μm grains?
+ The scattering loses its colour and goes forwards | That's it. It is the passage from Rayleigh to Mie.
- Light is no longer scattered | Large grains scatter a lot.
- The index of the material | It is the same.
? The red colour of stained glass with gold comes from
- the colour of solid gold | Solid gold is yellow.
+ a collective oscillation that absorbs and scatters the green | Right. It is the plasmon.
- iron impurities | Ordinary glass with iron is green.
:::
