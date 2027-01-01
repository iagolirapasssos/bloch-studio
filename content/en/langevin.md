---
lead: A grain in a glass of water trembles without stopping, and never gets tired. The liquid slows it down and pushes it at the same time, and the two are one. Understanding this, in 1905, opened the way to the measurements that convinced the world that atoms exist. Today it is the basis for simulating almost everything that is soft, alive or small.
- write the Langevin equation and say what each term is
- use Einstein's relation with real numbers
- tell straight flight from diffusion
- connect the noise of one particle to the Fokker-Planck equation
---
## Friction and noise

A sphere of one micron in water suffers about $10^{19}$ collisions per second. Nobody is going to describe them one by one. In 1908 Paul Langevin split their effect into two: a brake, which is the average, and a noise, which is the rest.

:::eq langevin

The [[white-noise]] has zero mean and does not remember the previous instant. Look at the factor in front of it. It is not free. If it were larger, the particle would heat up without end. If it were smaller, it would freeze in a lukewarm liquid. The demand that, at equilibrium, $\langle\tfrac12mv^2\rangle = \tfrac12k_BT$ fixes the strength of the noise in terms of the friction.

:::idea Fluctuation and dissipation
The same collision that slows is the one that pushes. So measuring how a system trembles by itself tells you how it responds when it is pushed. This is called the theorem of fluctuation and [[dissipation]]. You have already seen one case: the heat capacity read in the energy fluctuations, in {ch:ensembles}. Another is the electrical noise of a resistor, which lets you measure its temperature.
:::

## Straight flight, then a walk

There are two regimes, separated by the time $1/\gamma$. Before it, the particle still remembers its velocity and moves in a straight line: the distance grows as $t$. After it, the memory is gone, and it performs a [[random-walk]]: the distance grows as $\sqrt t$. The [[diffusion]] coefficient of the second regime is Einstein's relation [@einstein1905]:

:::eq einstein-relation

:::sim brown

Raise the friction and watch the knee of the curve move to the left. The two dashed lines are the two regimes, and the exact curve passes smoothly from one to the other. The program uses the exact solution of each step, and so it can take large steps without error.

:::steps A real sphere
1. Diameter $1\ \mathrm{\mu m}$ in water at 25 °C, with viscosity $0{,}89\ \mathrm{mPa\,s}$. The friction is $6\pi\eta_vR = 8{,}4\times10^{-9}\ \mathrm{kg/s}$.
? It is Stokes' law for a sphere moving slowly in a viscous liquid.
2. $D = k_BT/6\pi\eta_vR = 4{,}9\times10^{-13}\ \mathrm{m^2/s}$.
? With $k_BT = 4{,}12\times10^{-21}\ \mathrm{J}$ at 298 K.
3. In 1 second it moves $\sqrt{2Dt} = 0{,}99\ \mathrm{\mu m}$ in each direction: its own diameter.
? That is a size you can see in a school microscope. This is how Jean Perrin measured Avogadro's constant.
4. Assuming a density of $2000\ \mathrm{kg/m^3}$, the memory of the velocity lasts $1/\gamma = 1{,}2\times10^{-7}\ \mathrm{s}$, and the typical speed is $2\ \mathrm{mm/s}$.
? Between two frames of a video the direction has already changed hundreds of thousands of times. The "velocity" seen in the film is not the velocity.
:::

Einstein doubted that the instantaneous velocity could be measured. In 2010 a group in Austin managed it, with a sphere held by light in thin air, where the memory lasts much longer [@li2010].

## Forgetting inertia

In a liquid, after a few microseconds inertia does not matter. The velocity is simply the force divided by the friction, plus the noise. This is the *overdamped* version, the most used one for colloids, proteins and polymers. The force can come from any potential $V(x)$.

:::steps Simulating in one line
1. At each time step $\Delta t$, do $x \leftarrow x - \dfrac{V'(x)}{m\gamma}\Delta t + \sqrt{2D\,\Delta t}\;g$.
? $g$ is a number drawn from a normal curve of mean 0 and variance 1. This is the Euler-Maruyama method.
2. The noise takes $\sqrt{\Delta t}$, not $\Delta t$.
? Variances add up, deviations do not. Confusing the two is the number one mistake, and the result then depends on the step.
3. Choose $\Delta t$ so that the force hardly changes within one step.
? Repeat with half the step. If the answer changes, it was too large.
4. Check: the histogram of $x$ must reach $e^{-V(x)/k_BT}$.
? It is the same test as in the Monte Carlo chapter. Two different methods, the same final distribution.
:::

:::care When the noise depends on the place
If $D$ changes with position, for example near a wall, the line above becomes ambiguous: is the noise evaluated at the beginning or in the middle of the step? The conventions of Itô and Stratonovich give different answers, and an extra term is needed to reach the right equilibrium. Distrust a paper that does not say which one it used.
:::

## From the particle to the cloud

Instead of following one particle, follow the probability density. With small steps, the master equation of {ch:master-equation} becomes the Fokker-Planck equation:

:::eq fokker-planck

The first term is the way downhill; the second, the spreading. Set $\partial p/\partial t = 0$ and zero current: the solution is Boltzmann's. The same equation, under other names, appears in finance and in the diffusion of impurities inside a transistor.

## Jumping a barrier

The most useful problem of all: a particle in a valley, with a barrier of height $\Delta V$. How often does it jump? In 1940 Hendrik Kramers showed that, for high barriers, the rate has the form $k \propto e^{-\Delta V/k_BT}$, with a factor in front that depends on the friction and on the shape of the valley. It is the Arrhenius law, derived. It governs chemical reactions, the vacancies of the chapter {ch:defects} and bits that fade away.

:::steps Ten years of memory
1. A magnetic bit tries to flip $10^9$ times per second. We want it to last 10 years, $3{,}2\times10^8\ \mathrm{s}$.
? $10^9$ per second is the usual order of magnitude of the attempt frequency in small magnets.
2. That is $3{,}2\times10^{17}$ attempts. We need $e^{-\Delta V/k_BT} \approx 3\times10^{-18}$.
? At most one successful attempt over the whole period.
3. $\Delta V = 40\,k_BT \approx 1\ \mathrm{eV}$.
? $\ln(3{,}2\times10^{17}) = 40{,}3$. Designers use larger values, because a disk holds trillions of bits and none of them may fail.
:::

## Where research stands

Light can hold a sphere and measure forces of piconewtons, and with that the Langevin equation became an instrument. It is also the basis of the thermodynamics of a single particle, the next step of this module [@seifert2012]. And the idea of adding noise and then learning to remove it is behind diffusion image generators, a Fokker-Planck equation travelled backwards.

## Test what stayed with you

:::quiz
? Why can the strength of the noise not be chosen freely?
+ Because noise and friction have the same origin, and equilibrium demands a relation between them | Right. It is the fluctuation-dissipation relation.
- Because the noise is always small | It dominates at small scales.
- Because the mass is fixed | The mass does not settle the question.
? Halving the radius of a sphere makes its diffusion...
- fall by half | The radius is in the denominator.
+ double | Yes: D = k_BT/(6πη R).
- stay the same | Stokes friction depends on the radius.
? When simulating with a step Δt, the noise term is proportional to...
- Δt | Then the noise would vanish for small steps.
+ √Δt | That is it, because it is the variances that add up.
- 1/Δt | That would blow up for small steps.
:::
