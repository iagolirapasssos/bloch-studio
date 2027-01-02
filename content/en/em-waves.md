---
lead: Put Maxwell's equations together in empty space, with no charge and no current, and they still have solutions. They are fields that sustain themselves and run at 299 792 458 metres per second. We call them light.
- derive the wave equation
- describe the polarization of light
- calculate reflection, the Brewster angle and total reflection
- estimate how far a wave gets into a metal
---
## Light comes out of the calculation

:::steps From Maxwell's equations to the wave
1. In vacuum, take the curl of Faraday's law: $\nabla\times(\nabla\times\mathbf{E}) = -\dfrac{\partial}{\partial t}(\nabla\times\mathbf{B}) = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$.
? The last step uses Ampère's law with Maxwell's term.
2. By the identity of chapter {ch:vector-calculus}: $\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E} = -\nabla^2\mathbf{E}$.
? With no charges, the divergence of $\mathbf{E}$ is zero.
3. Together: $\nabla^2\mathbf{E} = \mu_0\varepsilon_0\,\partial^2\mathbf{E}/\partial t^2$. The speed is $\dfrac{1}{\sqrt{1.2566\times10^{-6}\times8.8542\times10^{-12}}} = 2.998\times10^8\ \mathrm{m/s}$.
? Two constants measured with coils and capacitors give the speed of light.
:::

:::eq wave-em

A plane wave $e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$ has $\omega = ck$ and $\mathbf{k}\cdot\mathbf{E} = 0$: the electric field is perpendicular to the direction of travel. The magnetic field is perpendicular to both, in phase, with $B = E/c$. Heinrich Hertz produced and detected these waves in the laboratory in 1888 [@hertz1888]. Radio, visible light and X-rays differ only in frequency [@oswaves].

## Polarization

Two directions are left for the field, and so two polarizations [@bornwolf]:

$$\mathbf{E} = \mathrm{Re}\left[\left(E_x\,\hat{\mathbf{x}} + E_y\,\hat{\mathbf{y}}\right)e^{i(kz - \omega t)}\right]$$

If $E_x$ and $E_y$ are in phase, the field oscillates along a line: this is linear [[light-polarization]]. If they have the same size and a phase difference of 90°, the tip of the field traces a circle. Two complex numbers describe everything, exactly as for a spin ½. The Poincaré sphere of optics is the Bloch sphere of {ch:time-evolution}.

## At the boundary between two media

In a transparent material light moves at $c/n$, with $n = \sqrt{\varepsilon_r}$ if it is not magnetic. At the boundary, the conditions of chapter {ch:dielectrics} must hold at all points and instants. This fixes the frequency, the component of $\mathbf{k}$ along the surface (Snell's law) and the amplitudes, given by the Fresnel formulas [@fey233; @bornwolf]:

:::eq fresnel-eq

:::sim emfresnel

- **Head on**, both polarizations reflect equally. Between air and glass, $\left(\dfrac{1.5 - 1}{1.5 + 1}\right)^2 = 4\%$ at each surface. A lens with ten surfaces would lose a third of the light without antireflection coatings.
- **At the Brewster angle**, $\tan\theta_B = n_2/n_1$, the p polarization reflects nothing. For glass, 56°. That is why polarized sunglasses cut the glare of asphalt and water.
- **Going from glass to air**, above $\sin\theta_c = n_2/n_1$ everything reflects. For glass, 42°. That is what keeps light inside an optical fibre.

:::deep What is on the other side of total reflection
The component $k_z = \sqrt{k_2^2 - k_\parallel^2}$ becomes imaginary, and the field decays as $e^{-\kappa z}$, over a distance similar to the wavelength. It is an [[evanescent-wave]]. It carries no energy away, but it exists: bring another piece of glass within a fraction of a wave and part of the light gets through [@fey233]. This is the tunnelling of {ch:quantum}, done with light.
:::

## Inside a conductor

In a metal there is a current $\mathbf{J} = \sigma\mathbf{E}$, and the wavenumber becomes complex: $k^2 = \mu_0\varepsilon_0\omega^2 + i\mu_0\sigma\omega \approx i\mu_0\sigma\omega$. The root gives $k = \dfrac{1 + i}{\delta}$: the wave oscillates and dies over the same distance.

:::eq skin-eq

| Material and frequency | Depth |
|---|---|
| Copper, 60 Hz | 8.4 mm |
| Copper, 1 GHz | 2.1 μm |
| Sea water, 10 kHz | 2.5 m |

This is the [[skin-effect]]. At high frequency, only the shell of the wire conducts, and the resistance rises. Submarines receive only radio of very low frequency.

:::care Where the formula ends
It assumes that the electron collides many times in one cycle. In the infrared this stops being true, and the full Drude model applies: the metal reflects up to the plasma frequency and then becomes transparent, as seen in {ch:scattering} and {ch:optics}. In pure, cold metals, the mean free path exceeds the calculated depth, and the anomalous skin effect appears.
:::

## Exercises

1. What index and thickness must a layer on glass have to cancel head-on reflection?
2. Circular light falls at the Brewster angle. What is the polarization of the reflected light?
3. Show that the energy of a plane wave is half electric and half magnetic.

:::deep Answers
1. $n = \sqrt{n_1n_2} \approx 1.22$ and a quarter wave inside the layer. No common dense solid has this index; magnesium fluoride, with 1.38, or several layers are used.
2. Linear, s only.
3. $B^2/2\mu_0 = E^2/2\mu_0c^2 = \varepsilon_0E^2/2$.
:::

## Test what stayed

:::quiz
? What changes when light goes from air into glass?
- The frequency | Both sides must oscillate together at the boundary.
+ The wavelength and the speed | Right. Both fall by the factor $n$.
- The colour | The eye and detectors respond to the frequency, which does not change.
? You look at water at an angle of 53° and turn a polarizer until the reflection vanishes. What does it block?
+ The s polarization, the only one that reflects at that angle | That's it. It is the Brewster angle of water.
- The p polarization | At that angle, it does not reflect.
- All the light | The bottom is still visible.
? A solid copper wire and a copper tube of the same diameter carry 1 GHz. The resistance
- of the solid one is much smaller | The core takes no part.
+ is practically the same | Right, if the wall of the tube is thicker than a few micrometres.
- of the tube is zero | Copper is still resistive.
:::
