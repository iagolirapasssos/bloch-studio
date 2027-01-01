---
lead: Shine light on a semiconductor and electrons jump from one band to another. At what rate? A single formula, so useful that Fermi called it golden, answers that question and all those like it.
- calculate the chance of a transition caused by a perturbation
- derive and apply the golden rule
- say when it holds and when it fails
- use selection rules
---
## A perturbation that switches on

The state starts in $|i\rangle$, an eigenstate of $\hat H_0$. At $t = 0$, $\hat V(t)$ appears. Take out of the state the phases you already know, writing $|\psi(t)\rangle = \sum_n c_n(t)\,e^{-iE_nt/\hbar}|n\rangle$. Without a perturbation, the $c_n$ stay put. With it, they move slowly: this is the [[interaction-picture]] [@zw806c4].

To first order, the amplitude for reaching $|f\rangle$ is

:::eq first-amplitude

Read it as a Fourier transform: **the perturbation only causes a jump of energy $\hbar\omega_{fi}$ if it has that frequency inside it**. A photon of red light, of 1.9 eV, does not lift an electron across a 3 eV gap, and more light does not change that. Only a very intense laser manages it, adding two photons, and that is already second order.

## From a chance to a rate

For a constant perturbation, the integral gives $P_{fi} = \dfrac{4|V_{fi}|^2}{(E_f - E_i)^2}\sin^2\dfrac{(E_f - E_i)t}{2\hbar}$. For a single final state, this only oscillates. But a solid offers a multitude of final states, so close together that they are counted by a density $\rho(E)$. Sum over all of them, and the oscillation becomes a steady growth:

:::eq golden-eq

:::deep The sum that becomes a straight line
The function $\sin^2(xt/2\hbar)/x^2$, with $x = E_f - E_i$, is a peak at $x = 0$, of height $t^2/4\hbar^2$ and a width of the order of $2\pi\hbar/t$. The area grows only as $t$: the integral equals $\pi t/2\hbar$.

If $\rho$ and $|V_{fi}|^2$ vary little within the peak, they come out of the integral. What is left is $4|V_{fi}|^2\rho\cdot\pi t/2\hbar = (2\pi/\hbar)|V_{fi}|^2\rho\,t$. Divide by $t$ and it is done.
:::

The formula has three ingredients, and each answers a question. **$|V_{fi}|^2$**: does the perturbation link the two states? **$\rho$**: is there anywhere to go? **$E_f = E_i$** (or $E_i \pm \hbar\omega$, if it oscillates): does the energy balance?

## A level that dissolves

:::sim golden

Here the exact calculation is possible: a level linked to 121 others is a $122 \times 122$ matrix. The chance of still being in the level falls as $e^{-\Gamma t}$, and the golden rule gets $\Gamma$ right. Notice the three regimes. At the very start, the fall is quadratic, not exponential. Then comes the exponential. Much later, from $t = 2\pi\hbar/\delta$ on, **the state partly comes back**, because the levels are equally spaced and the phases almost meet again. With a true continuum, $\delta \to 0$ and the return never comes. This is how an equation that does not tell past from future produces something that looks irreversible.

:::check
With $v = 0.07$ and $\delta = 0.1$ (and $\hbar = 1$), $\Gamma = 2\pi \times 0.0049/0.1 = 0.308$, the lifetime is $3.25$ and the return starts at $62.8$.
:::

A state that lives for $\tau = 1/\Gamma$ has no exact energy: its line has width $\hbar\Gamma$. That is why bands measured by photoemission are blurred, and the width of the blur says how long the electron lives in that state.

## Light and selection rules

A wave of visible light is hundreds of nanometres long, and an atom tenths of one. For the atom, the field is uniform, $\hat V = -\hat{\mathbf{d}}\cdot\mathbf{E}(t)$, with $\hat{\mathbf{d}} = -e\hat{\mathbf{r}}$. Everything depends on $\langle f|\hat{\mathbf{r}}|i\rangle$, and symmetry makes almost all of these numbers zero [@zw806c4]:

- **Parity.** $\hat{\mathbf{r}}$ changes sign under inversion. The two states must have opposite parities.
- **Angular momentum.** $\Delta\ell = \pm1$ and $\Delta m = 0, \pm1$: the photon carries one unit.
- **Crystal momentum.** The photon has almost no momentum, and the jump between bands is vertical in the diagram.

That is why the 2s of hydrogen, which cannot fall to 1s with a single photon, lives for about a tenth of a second, and the 2p for 1.6 nanoseconds. And that is why silicon, with its indirect gap, is a very poor light emitter.

:::steps The lifetime of hydrogen 2p
1. Spontaneous emission has the rate $A = \dfrac{\omega^3 d^2}{3\pi\varepsilon_0\hbar c^3}$, with $d = e\,|\langle1s|\mathbf{r}|2p\rangle|$.
? It is the golden rule in which the final states are the modes of light.
2. The integral of the orbitals gives $|\langle1s|z|2p_z\rangle| = \dfrac{2^{15/2}}{3^5}a_0 = 0.745\,a_0$.
? Only the $z$ component contributes, by symmetry.
3. $\hbar\omega = 10.2\ \mathrm{eV}$, $\omega = 1.55\times10^{16}\ \mathrm{s^{-1}}$ and $d = 6.3\times10^{-30}\ \mathrm{C\,m}$ give $A = 6.3\times10^8\ \mathrm{s^{-1}}$.
? The lifetime is $1/A = 1.6\ \mathrm{ns}$ [@wiese2009].
:::

:::care When the golden rule fails
It needs a middle ground in time: long enough for the peak to be narrow, short enough for the initial state not to have emptied. And it needs many final states. For **two** levels, use Rabi: there is no rate, there is a swing back and forth [@zw805two].
:::

## Exercises

1. If the density of final states triples and the matrix element halves, what happens to the rate?
2. Which transitions are dipole-allowed: 3d → 2p, 3d → 2s, 3p → 3s, 2p → 2p?
3. An electron in a metal is scattered every 30 fs. What is the energy width of its state?

:::deep Answers
1. It falls to $3/4$ of its value.
2. 3d → 2p and 3p → 3s, with $\Delta\ell = -1$. The others have $\Delta\ell = -2$ and $0$.
3. $\hbar/\tau = 0.658/30 = 22\ \mathrm{meV}$.
:::

## Test what stayed

:::quiz
? Why does the total chance grow in a straight line with time, if each final state only oscillates?
- Because the perturbation grows | It is constant.
+ Because the peak in energy rises as t² and narrows as 1/t, and the area grows as t | Right. It is the sum over many states that creates the rate.
- Because energy is not conserved | It is conserved better and better as time goes on.
? Light has a photon energy below the gap. What happens if you double the intensity?
+ Still no one-photon absorption | Exactly. What is missing is frequency, not strength.
- Absorption doubles | Twice zero is zero.
- It starts absorbing half | The gap is not a threshold in intensity.
? An emission peak became twice as wide. What does that suggest?
- The state now lives twice as long | Width and lifetime go opposite ways.
- The gap doubled | The position of the peak would say that.
+ The state now lives half as long | Yes, if the width comes from the lifetime of the state.
:::
