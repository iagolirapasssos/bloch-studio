---
lead: No atom of a crystal vibrates alone. Push one, and its neighbour feels it. A row of masses and springs already contains almost everything that matters: sound, a maximum frequency, a forbidden range and the two kinds of phonon.
- derive the dispersion relation of the chain
- explain why there is a maximum frequency
- tell the acoustic branch from the optical one
- connect the stiffness of a spring to the speed of sound
---
## A row of equal atoms

Put atoms of mass $m$ on a line, a distance $a$ from each other, joined by springs of constant $C$. Call $u_n$ how far atom $n$ has moved from its place. The force on it depends only on how much the two neighbouring springs have stretched.

:::steps From Newton's law to the curve
1. $m\ddot u_n = C(u_{n+1} - u_n) - C(u_n - u_{n-1}) = -C(2u_n - u_{n-1} - u_{n+1})$.
? If all of them move together, nothing stretches and there is no force.
2. Try a wave: $u_n = A\,e^{i(kna - \omega t)}$.
? The chain is the same at each atom. By Bloch's theorem, the modes must be waves, as in the chapter {ch:bloch}.
3. $m\omega^2 = C\left(2 - e^{ika} - e^{-ika}\right) = 2C(1 - \cos ka)$.
? The factor $A\,e^{i(kna-\omega t)}$ appears on both sides and cancels. Infinitely many equations became one.
4. With $1 - \cos ka = 2\sin^2(ka/2)$, the root comes out.
? It is the [[dispersion]] of the chain [@tongphonon].
:::

:::eq mono-chain

Three things jump out of the formula.

- **Long waves are sound.** With small $ka$, $\omega \approx a\sqrt{C/m}\;k$: the frequency is proportional to $k$, and the speed $v = a\sqrt{C/m}$ is the same for all.
- **There is a maximum frequency**, $2\sqrt{C/m}$. Faster than that, the chain cannot follow.
- **At the zone edge the wave stops.** At $k = \pi/a$ each atom moves against its neighbour, the slope is zero and nothing propagates. It is Bragg reflection, now for sound.

:::sim chainpulse

:::idea Why the wave feels the atoms
A wave with dozens of atoms per ripple sees a continuous medium, like air. With two or three, it notices that the medium is made of pieces. That is why a short packet falls apart: each frequency inside it moves at its own speed.
:::

## How many modes there are

A chain of $N$ atoms has $N$ coordinates, and therefore $N$ modes. The values of $k$ are spaced by $2\pi/Na$, and exactly $N$ of them fit between $-\pi/a$ and $\pi/a$. Outside that range there is nothing new: adding $2\pi/a$ to $k$ does not change the displacement of any atom.

## Two atoms per cell

Now alternate two masses, or two springs. The cell has two atoms, and the unknowns at each $k$ are two amplitudes. The problem becomes a $2\times2$ matrix, with two eigenvalues: **two branches**.

:::eq di-chain

:::sim chainvib

:::steps The four corners of the figure
1. $k \to 0$, lower branch: $\omega = 0$, both atoms with the same displacement.
? It is the whole chain moving. It is called the [[acoustic-branch]], because that is where sound lives.
2. $k \to 0$, upper branch: $\omega^2 = 2C(1/m + 1/M)$, the two in opposite directions.
? The centre of mass stays still: $m u_1 + M u_2 = 0$. It is the [[optical-branch]].
3. $k = \pi/a$, below: $\omega^2 = 2C/M$. Only the heavy one moves.
? It sits between two light ones at rest, held by two springs.
4. $k = \pi/a$, above: $\omega^2 = 2C/m$. Only the light one moves.
? Between the two values there is no mode at all. It is a forbidden range, like the gap of the electrons.
:::

The name "optical" comes from light. If the two atoms have opposite charges, as in salt, moving them in opposite directions creates an oscillating dipole, and infrared light grabs it.

The forbidden range is also useful in engineering. Parts made of repeated masses and springs, large enough to hold in your hand, block sound at certain frequencies. They are phononic materials, and their history starts with Newton [@hussein2014].

:::check A known limit
Set $m = M$ and equal springs in the lab. The forbidden range vanishes, and the two branches meet at the edge. It is the one-atom chain, folded in half, because you chose a cell twice as large as needed.
:::

## When the electrons pull the string

If the chain is a metal with a half-filled band, something strange happens. Bringing the atoms together in pairs costs elastic energy, proportional to the square of the distortion. But it opens a gap exactly where the last electrons are, and they go down. The gain carries an extra logarithm and always wins, for small distortions. The one-dimensional metal distorts by itself and becomes an insulator: it is the transition of Rudolf Peierls [@tongphonon]. The polyacetylene chain, with alternating short and long bonds, is the most studied case [@ssh1979].

:::story The same calculation, twice
Compare with the chapter {ch:chain-tb}. There, the energy of the electron came out as $\varepsilon - 2t\cos ka$. Here, the square of the frequency came out as $2C/m - (2C/m)\cos ka$. It is the same matrix, with other names. Whoever learns one wave in a crystal learns them all.
:::

## Exercises

1. The spring of silicon in the optical phonon is 214 N/m, and the mass of the atom $4.66\times10^{-26}$ kg. Treat it as a chain of equal atoms with that spring. What is the maximum frequency, in THz?
2. By how much does replacing all atoms with a 4% heavier isotope change the speed of sound?
3. In the lab, with a mass ratio of 5, which atom moves more at the top of the acoustic branch? And at the bottom of the optical one?

:::deep Answers
1. $2\sqrt{C/m}/2\pi = 21.6$ THz. Real silicon stops at 15.5: its bonds are not a row.
2. It falls by 2%, because $v \propto 1/\sqrt m$ and the springs do not change.
3. The heavy one at the top of the acoustic branch; the light one at the bottom of the optical one. Exactly at the edge, only one of them moves.
:::

## Test what stayed

:::quiz
? Why does the frequency of the acoustic mode go to zero as $k \to 0$?
- Because the atoms stop | The amplitude can be anything.
+ Because moving the whole crystal stretches no spring | Right. With no restoring force, there is no oscillation.
- Because the mass becomes infinite | The mass does not come in here.
? How many branches does a one-dimensional crystal with 3 atoms per cell have?
- Two | Two is for two atoms.
+ Three: one acoustic and two optical | Exactly. Only one mode moves the whole crystal.
- Three: all acoustic | Only one of them goes to zero at $k = 0$.
? What happens to a wave packet with $k$ close to the zone edge?
- It moves at the speed of sound | That holds for small $k$.
- It vanishes | The energy stays, going nowhere.
+ It hardly leaves its place | Yes. The group velocity is the slope, which is zero there.
:::
