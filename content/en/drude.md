---
lead: In 1900, three years after the electron was discovered, Paul Drude treated a metal as a box of balls that collide. The model is wrong in almost everything it assumes, and gets Ohm’s law right. Seeing where it succeeds by luck and where it fails is the best road to the bands.
- derive Ohm’s law from collisions
- estimate the time between collisions in copper
- count electrons with a magnet
- list what only quantum mechanics can fix
---
## An electron that starts over

A metal has electrons that came loose from the atoms. Drude imagined that they move freely, in a straight line, until they hit something [@drude1900]. After each crash, the electron leaves in some random direction and forgets what it was doing before.

Connect a battery. The field pulls each electron, and between two crashes it gains a little speed in the right direction. If the mean free time is $\tau$, the mean gain is $e\mathcal{E}\tau/m$. This is the [[drift-velocity]].

:::sim drift

The random motion is much larger than the drift, both in the drawing and in a wire. Double the field, and then double the time between collisions: the mean velocity responds to both in the same way.

The current is charge times number of electrons times mean velocity. The conductivity follows:

:::eq drude

Notice what is missing: the field. The conductivity does not depend on it, and so the current is proportional to the voltage. That is Ohm’s law.

## The numbers of copper

:::steps How long does an electron move freely?
1. Copper has $8{,}47\times10^{28}$ electrons per cubic metre, one per atom, and a resistivity of $1{,}68\times10^{-8}\ \Omega\,\mathrm{m}$ at 20 °C.
? The number density comes from the mass density; the resistivity is a measurement [@hyperres].
2. $\tau = \dfrac{m}{ne^2\rho} = 2{,}5\times10^{-14}\ \mathrm{s}$.
? That is 25 femtoseconds: forty trillion collisions per second.
3. With $10^6\ \mathrm{A/m^2}$, or 1 ampere through 1 square millimetre, the drift is $0{,}074\ \mathrm{mm/s}$.
? $v_d = J/ne$. The electron takes almost four hours to travel one metre. The lamp lights at once because the field spreads along the wire at a fraction of the speed of light, and they all start moving together.
4. With the classical thermal speed, $1{,}2\times10^5\ \mathrm{m/s}$, the [[mean-free-path]] is 3 nm.
? About twelve distances between atoms. The next chapter shows that the right speed is thirteen times larger, and the free path goes to 39 nm.
:::

That last number should bother you. The electron goes past more than a hundred atoms without hitting any. If it were a ball, that would be impossible. Keep the question: the answer is in the chapter {ch:bloch}.

## The success that was luck

Metals conduct both current and heat well. In 1853, Wiedemann and Franz noticed that the ratio between the two is almost the same in all of them: it is the [[wiedemann-franz]].

:::eq wiedemann

In Drude’s model, the time between collisions cancels in the ratio, which explains why it does not depend on the metal. The classical sum, however, gives $1{,}11\times10^{-8}$, less than half of what is measured:

| Metal | $L$ measured at 273 K ($10^{-8}\ \mathrm{W\,\Omega/K^2}$) |
|---|---|
| Silver | 2.31 |
| Gold | 2.35 |
| Copper | 2.23 |
| Lead | 2.47 |
| Classical sum | 1.11 |
| Quantum sum | 2.44 |

Measurements from [@ucllorenz]. And even coming close was luck. The classical sum exaggerates the heat that each electron stores by a factor of a hundred and underestimates the square of the speed by a similar factor. The two errors almost cancel.

## Counting electrons with a magnet

Put the wire in a magnetic field. It pushes the electrons sideways, and charge piles up on one face until the sideways voltage balances the push. This is the [[hall-effect]].

:::eq hall

The time $\tau$ is gone. Only the count is left, and with it the toughest test of the model. The table divides the number of carriers that the measurement indicates by the number of valence electrons. If the model were right, it would give 1 for all [@ritchie2021]:

| Metal | Valence | Measured divided by expected |
|---|---|---|
| Sodium | 1 | 1.2 |
| Copper | 1 | 1.5 |
| Silver | 1 | 1.3 |
| Beryllium | 2 | −0.2 |
| Aluminium | 3 | −0.3 |

Sodium, copper and silver pass. In beryllium, and in aluminium in a strong magnetic field, **the sign is reversed**: the current behaves as if made of positive charges. No negative ball does that. The explanation has a name, [[hole|hole]], and waits for you in the chapter {ch:bands}.

The second formula is another count, with light. Displace all the electrons at once: the ions pull them back, and the whole set oscillates at the plasma frequency. In aluminium, with three electrons per atom, the sum gives $\hbar\omega_p = 15.8\ \mathrm{eV}$, and the measured value is close to 15.3 [@ritchie2021]. The three electrons are there. The trouble is in how they respond to the magnetic field.

:::idea What is left of Drude’s model
The formula $\sigma = ne^2\tau/m$ survives throughout solid state physics, with two corrections. The $\tau$ is the time between collisions with **defects and vibrations**, not with atoms. The mass becomes the [[effective-mass]]. The $n$ is still the total, although the current is carried by the electrons at the Fermi level: the chapter {ch:transport} shows why.
:::

:::check
A very pure copper wire, at 4 K, has a resistivity a thousand times smaller than at 300 K. So $\tau$ is a thousand times longer, $2{,}5\times10^{-11}\ \mathrm{s}$, and the free path, with the right speed, reaches 39 micrometres. The atoms are still in the same places. What vanished was the vibration.
:::

## Test what stayed

:::quiz
? You double the electric field in a copper wire. In Drude’s model, what doubles?
- The time between collisions | It depends on the material and the temperature, not on the field.
+ The drift velocity | Yes. And with it, the current.
- The conductivity | It does not depend on the field. That is Ohm’s law.
? Why does the lamp light at once, if the drift is hundredths of a millimetre per second?
+ Because the field settles almost at the speed of light and moves all the electrons together | Yes. The electrons of the filament were already there.
- Because some electrons are very fast and arrive first | No electron needs to make the trip.
- Because the wire is short | With a wire one kilometre long it would be the same.
? In a strong field, the Hall effect of aluminium has the reversed sign. What does that mean?
- That aluminium conducts through protons | The protons are locked in the nuclei.
- That the measurement is wrong | The result repeats in many laboratories and in other metals.
+ That free electrons are not enough to describe the metal | Right. The crystal changes the response of the electron.
:::
