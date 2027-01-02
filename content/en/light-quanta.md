---
lead: Each mode of the electromagnetic field is an oscillator, and you already know how to quantize an oscillator. From this line come the photon, the spontaneous light of atoms, a force between empty plates and the quantum computers that run on microwaves.
- quantize the field mode by mode
- derive spontaneous emission from the golden rule
- explain the Purcell effect and strong coupling
- calculate the Casimir force and say what it proves
---
## One oscillator per mode

Put the field in a box of volume $V$ and write the vector potential, in the gauge $\nabla\cdot\mathbf{A} = 0$, as a sum of plane waves. The energy of each mode is $U = \dfrac{\varepsilon_0V}{2}\left(|\dot A_{\mathbf{k}}|^2 + \omega_k^2|A_{\mathbf{k}}|^2\right)$: that of an oscillator with position $A_{\mathbf{k}}$ and frequency $\omega_k = ck$. Quantizing means replacing each one by the ladder operators of {ch:oscillator} [@cohenphotons; @scully]:

:::eq field-q

One rung of the ladder is a [[photon]]. It is not a little ball: it is an excitation of a whole mode, and the mode may be a plane wave, a cavity or a beam.

- With a definite number of photons, the average field is zero, and the uncertainty is not.
- A laser far above threshold is close to a coherent state, with an average field that oscillates and Poisson counts.
- In vacuum, the average field is zero and the fluctuation is $E_{\mathrm{vac}} = \sqrt{\dfrac{\hbar\omega}{2\varepsilon_0V}}$ per mode. In a 1 μm³ cavity with light of 850 nm, $E_{\mathrm{vac}} = 1.1\times10^5\ \mathrm{V/m}$.

## Why atoms shine

An excited atom, alone in the dark, is in an eigenstate of its Hamiltonian. It should stay there for ever. It does not because it is not alone: the field is there, in its vacuum, and the state "excited atom, no photon" couples to "atom in the ground state, one photon".

:::steps Spontaneous emission
1. Use the golden rule of {ch:golden-rule}: $\Gamma = \dfrac{2\pi}{\hbar}\,|\langle g, 1|\hat{\mathbf{d}}\cdot\hat{\mathbf{E}}|e, 0\rangle|^2\,\rho(\hbar\omega)$.
? The final state is any of the modes with the right energy.
2. The vacuum field gives $|\hat{\mathbf{d}}\cdot\hat{\mathbf{E}}|^2 \to \dfrac{\hbar\omega}{2\varepsilon_0V}\cdot\dfrac{d^2}{3}$.
? The 1/3 is the average over directions and polarizations.
3. The density of modes of free space is $\rho(\hbar\omega) = \dfrac{V\omega^2}{\pi^2\hbar c^3}$.
? The factor 2 of the polarizations is already in it.
4. The volume of the box cancels.
? It was only scaffolding.
:::

:::eq spont-eq

:::check
In hydrogen, from 2p to 1s, $d = 0.745\,ea_0$ and the light has 121.6 nm: $\Gamma_0 = 6.3\times10^8\ \mathrm{s^{-1}}$. The lifetime is 1.6 ns, as measured.
:::

Victor Weisskopf and Eugene Wigner showed in 1930 that the decay is exponential and gives the natural width of the line [@weisskopf1930]. The same modes shift the levels a little: this is the Lamb shift, which {ch:dirac-equation} left open.

## Changing the vacuum

The rate depends on the density of modes, and that can be built. In a tuned cavity, the modes pile up in a line of width $\omega/Q$, and emission speeds up by the Purcell factor, on the right in the formula above. With $Q = 10^4$ and volume $(\lambda/n)^3$, $F_P = \dfrac{3}{4\pi^2}\times10^4 = 760$. Inside a photonic gap, the density is zero and the atom cannot emit. In 1983, Philippe Goy, Serge Haroche and colleagues saw single atoms emit faster in a superconducting cavity [@goy1983]. Spontaneous emission is not a property of the atom: it belongs to the atom **and** the place.

## One atom, one photon

If the cavity is good enough, the emitted photon stays and is reabsorbed. A two-level atom and one mode:

:::eq jc-eq

:::sim emcavity

With a single excitation, the states are mixtures of atom and light, separated by $2g$. Raise the losses and the two peaks merge. The number that sums it up is the cooperativity, $C = \dfrac{4g^2}{\kappa\gamma}$. [[strong-coupling|Strong coupling]] requires $g$ to beat the losses.

The $\sqrt{n + 1}$ is the quantum signature. Two coupled classical oscillators also show two peaks; only the uneven ladder shows that one photon differs from two. This has been explored in superconducting circuits, where the "atom" is a Josephson junction and the cavity a piece of transmission line [@wallraff2004; @blais2021]. It is the basis of many of today's quantum computers. In semiconductors, excitons in a quantum well between mirrors do the same, and the mixture is called a polariton [@weisbuch1992].

## The force of the vacuum

Two metal plates forbid some modes between them. The sum of the zero-point energies, $E(d) = \dfrac{\hbar}{2}\displaystyle\sum_n\omega_n$, now depends on the distance. It is infinite, but the difference between having the plates and not having them is finite:

:::eq casimir-eq

:::deep How to get a number out of an infinite sum
In one dimension, the modes between the plates have $\omega_n = n\pi c/d$. Cut off the high frequencies with a smooth factor, $e^{-\omega/\Lambda}$, because no metal reflects gamma rays. Then $\sum n\,e^{-n\epsilon} = 1/\epsilon^2 - 1/12 + \dots$, with $\epsilon = \pi c/\Lambda d$. The first term gives an energy proportional to $d$, equal to that of space without plates, and it cancels with the outside. What is left is $E = -\pi\hbar c/24d$, with no $\Lambda$. In three dimensions, with both polarizations, the 240 appears.
:::

At 1 μm, $\dfrac{\pi^2\hbar c}{240\,(10^{-6})^4} = 1.3\ \mathrm{mPa}$. At 100 nm, ten thousand times more. Steve Lamoreaux demonstrated it precisely in 1997, with a sphere and a plate [@lamoreaux1997]. The original geometry, two parallel plates, is much harder to align: in 2002, an Italian group measured the coefficient to 15%, between 0.5 and 3 μm [@bressi2002]. With real metals, roughness and temperature, the comparison with theory is a field of its own [@bordag2001].

:::care What the Casimir force proves
It is often said to prove that the energy of the vacuum is real. The same force can be calculated as a retarded van der Waals attraction between the atoms of the plates, with no mention of zero point. The two calculations agree. What is measured is a **difference** in energy, and it says nothing about the absolute value, which cosmology finds to be vastly smaller than naive estimates.
:::

## Where to go next

With the quantized field and the Dirac equation, you have quantum electrodynamics, the theory checked to more decimal places than any other in physics. The number measured in {ch:magnetic-field}, the moment of the electron, is its best test. In matter, the same ideas give the language of {ch:many-body}. For research, {ch:question} teaches how to turn a doubt from this chapter into a project.

## Exercises

1. Show that a state with exactly $n$ photons has zero average field.
2. An atom in a cavity has $g = 10$, $\kappa = 2$ and $\gamma = 0.5$ MHz. Find the cooperativity and state the regime.
3. Why is the lifetime of a radio transition enormous?

:::deep Answers
1. $\langle n|\hat a|n\rangle = 0$: going up or down one rung leads to a perpendicular state.
2. $C = 400$. Strong: $g$ is eight times the average loss.
3. $\Gamma_0 \propto \omega^3$. From light to radio, $\omega$ falls a million times, and the rate, $10^{18}$.
:::

## Test what stayed

:::quiz
? An excited atom is placed in a small cavity with no mode near its frequency. It
- emits faster | That would be on resonance.
+ takes longer to emit | Right. Final states are missing.
- emits the same, because emission is its own | It depends on the field around it.
? Do two peaks in the transmission of a cavity with an atom prove that light is quantum?
- Yes | Two coupled pendulums also give two peaks.
+ No; one must see the $\sqrt{n + 1}$ or the photon statistics | That's it.
- No, because light is classical | It is not.
? The distance between Casimir plates falls from 1 μm to 0.5 μm. The pressure
- doubles | It grows much more.
- quadruples | Still too little.
+ grows 16 times | Right: $1/d^4$.
:::
