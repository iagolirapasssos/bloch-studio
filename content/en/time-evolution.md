---
lead: Between one measurement and the next, the quantum state turns with perfect regularity. Learn to predict that motion, to see it on a sphere and to steer it with pulses, which is how a quantum computer is programmed and a magnetic resonance scan is made.
- predict the state at any instant from the energy eigenstates
- go from the Schrödinger picture to the Heisenberg picture
- draw a qubit on the Bloch sphere
- calculate Rabi oscillations and control pulses
---
## The operator that leads to the future

An isolated state changes in such a way that the total probability stays equal to 1. The only linear way of doing this is a unitary matrix. That requirement alone, for every interval of time, is enough to obtain the Schrödinger equation, in which the Hermitian generator is the Hamiltonian [@zw805dyn]:

:::eq tdse

If $\hat H$ does not depend on time, the solution is the exponential of the chapter {ch:matrix-functions}. In the basis of energy eigenstates it is trivial: **each component turns at its own frequency, $E_n/\hbar$, and nothing else happens**.

:::eq energy-expansion

Hence the recipe that solves any problem with a fixed $\hat H$:

1. Diagonalize $\hat H$: find $E_n$ and $|n\rangle$.
2. Decompose the initial state: $c_n = \langle n|\psi(0)\rangle$.
3. Put the phase $e^{-iE_nt/\hbar}$ on each term.
4. Add up and project onto what you want to measure.

:::steps The electron that goes back and forth between two atoms
1. $H = \begin{pmatrix}0&-t_0\\-t_0&0\end{pmatrix}$, and at the start the electron is on atom 1: $|\psi(0)\rangle = |1\rangle$.
? It is not an energy eigenstate, so it will move.
2. Eigenstates: $|\pm\rangle = (|1\rangle \pm |2\rangle)/\sqrt2$, with energies $\mp t_0$. So $|1\rangle = (|+\rangle + |-\rangle)/\sqrt2$.
? Done in the chapter {ch:dirac-notation}.
3. $|\psi(t)\rangle = \tfrac{1}{\sqrt2}\left(e^{it_0t/\hbar}|+\rangle + e^{-it_0t/\hbar}|-\rangle\right) = \cos\tfrac{t_0t}{\hbar}\,|1\rangle + i\sin\tfrac{t_0t}{\hbar}\,|2\rangle$.
? The phases drift apart, and the sum stops pointing at atom 1.
4. $P_2(t) = \sin^2(t_0t/\hbar)$. With $t_0 = 1\ \mathrm{eV}$, the first complete passage takes $\pi\hbar/(2t_0) = 1.03\ \mathrm{fs}$.
? The tight-binding hopping $t$ is literally how fast the electron changes atoms.
:::

The same calculation describes the ammonia molecule, in which the nitrogen crosses the plane of the hydrogens. The separation between the two levels is $0.99\times10^{-4}\ \mathrm{eV}$, and the frequency 23.87 GHz [@zw805two]. That oscillation was the basis of the first maser.

## Who moves, the state or the operator?

Only averages can be compared with the laboratory, and $\langle\psi(t)|\hat A|\psi(t)\rangle = \langle\psi(0)|\hat U^\dagger\hat A\hat U|\psi(0)\rangle$. You may leave $\hat U$ in the state (Schrödinger picture) or attach it to the operator, $\hat A_H(t) = \hat U^\dagger\hat A\hat U$ (Heisenberg picture). In the second, the equation of motion is

:::eq heisenberg-eq

It looks like classical mechanics, and it reveals two things. **Whatever commutes with $\hat H$ is conserved.** And, for a particle in a potential, $d\langle\hat x\rangle/dt = \langle\hat p\rangle/m$ and $d\langle\hat p\rangle/dt = -\langle V'(\hat x)\rangle$: the average momentum changes with the average of the force. This is Ehrenfest’s theorem. If the packet is narrow compared with the distance over which the force varies, the averages follow Newton’s law, and that is why a ball does not need quantum mechanics.

## The Bloch sphere

A two-level system used to store information is called a [[qubit]]. Leaving out the global phase, which cannot be measured, its state has two angles, and fits on the surface of a sphere:

:::eq bloch-sphere

Every 2 × 2 Hamiltonian has the form $H = g_0I + \mathbf{g}\cdot\boldsymbol\sigma$, and the state turns around $\mathbf{g}$ with angular velocity $2|\mathbf{g}|/\hbar$. Two levels are **always** a magnet in a field, even when there is no magnet at all: two atoms, two levels of an atom, a current that flows both ways [@zw805two].

## Pushing at the right rhythm

To take a qubit from one pole to the other, use a weak oscillating field. Isidor Rabi showed in 1937 that the effect is large only when the frequency of the field matches that of the jump between the levels [@rabi1937]. In the frame that rotates with the field, a stationary Hamiltonian is left:

:::eq rabi-eq

:::sim rabi

With $\Delta = 0$, the state travels along the meridian and the inversion is complete. A pulse that lasts $\pi/\Omega$ is called a **π pulse** and swaps 0 and 1. Half of it, the π/2 pulse, puts the qubit on the equator, in an equal superposition. With $\Delta \neq 0$, the axis tilts: the swing becomes faster and never complete.

:::check
With $\Omega/2\pi = 5\ \mathrm{MHz}$ and $\Delta = 0$, the π pulse lasts $1/(2\times5\ \mathrm{MHz}) = 100\ \mathrm{ns}$. With $\Delta/2\pi = 5\ \mathrm{MHz}$, the maximum chance falls to 50%, at $1/(2\times7.07\ \mathrm{MHz}) = 71\ \mathrm{ns}$.
:::

It is the same physics in three places. In magnetic resonance, the spins are those of the protons in the body. In atomic clocks, two levels of an atom. In superconducting-circuit quantum processors, two levels of a current [@krantz2019]. That a whole circuit has quantized levels was shown in 1985 by John Martinis, Michel Devoret and John Clarke [@martinis1985], work recognized by the 2025 Nobel Prize in Physics.

:::deep Going to the rotating frame
Let $H(t) = \tfrac{\hbar\omega_0}{2}\sigma_z + \hbar\Omega\cos(\omega t)\,\sigma_x$. Define $|\psi\rangle = e^{-i\omega t\sigma_z/2}|\tilde\psi\rangle$. The derivative of the exponential adds $-\tfrac{\hbar\omega}{2}\sigma_z$ to the Hamiltonian, and the $\sigma_x$ term becomes a stationary part plus one that oscillates at $2\omega$.

The fast part averages out when $\Omega \ll \omega$, and is dropped. This is the rotating-wave approximation. What is left is $\tilde H = \tfrac\hbar2(\Delta\,\sigma_z + \Omega\,\sigma_x)$, with $\Delta = \omega_0 - \omega$, and the Pauli exponential gives Rabi’s formula.
:::

## Exercises

1. A state is an equal sum of two eigenstates with energies 1 eV and 3 eV. With what period do averages oscillate?
2. Show that the chance of finding an energy eigenstate never changes with time.
3. A spin is in $|{+x}\rangle$, in a field along $z$, with $H = \tfrac{\hbar\omega}{2}\sigma_z$. Find $\langle\sigma_x\rangle(t)$.

:::deep Answers
1. $T = 2\pi\hbar/\Delta E = 4.136/2 = 2.07\ \mathrm{fs}$.
2. $|\langle n|\psi(t)\rangle|^2 = |e^{-iE_nt/\hbar}c_n|^2 = |c_n|^2$. Only the phase changes.
3. The state turns around $z$: $\langle\sigma_x\rangle = \cos\omega t$ and $\langle\sigma_y\rangle = \sin\omega t$.
:::

## Test what stayed

:::quiz
? A system is in an energy eigenstate. What changes with time?
+ Only a global phase, which cannot be measured | Right. That is why it is called a stationary state.
- The average position | All averages stay still.
- The average energy | It is the eigenvalue itself.
? You applied a π pulse twice in a row, on resonance. Where is the qubit?
- At the other pole | One pulse would take it there, and the second brings it back.
- On the equator | That is the π/2 pulse.
+ Back at the start | Exactly. A full turn, with a global phase of −1.
? When is a quantity conserved?
- When it is Hermitian | All observables are.
+ When its operator commutes with the Hamiltonian | Yes. The Heisenberg equation gives a zero derivative.
- When it is measured many times | Conservation is a property of the equations.
:::
