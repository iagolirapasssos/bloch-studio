---
lead: A symmetry says what does not change, and from it come conservation laws, levels that come in pairs and forbidden transitions. A phase that was overlooked for almost sixty years completes the story and explains topological materials.
- use parity to make integrals vanish
- explain why time reversal leads to the Kramers pair
- calculate the Berry phase of a spin that follows a field
- connect the Berry curvature to the bands of a crystal
---
## A symmetry is an operator

A symmetry is a change that alters no probability. Eugene Wigner showed that it can always be written as a unitary operator $\hat U$, or as an antiunitary one, which also swaps $i$ for $-i$. If it leaves the physics the same, $\hat U\hat H\hat U^{-1} = \hat H$, that is, $[\hat H, \hat U] = 0$. Three gifts follow [@tongtqm1]:

- **Labels.** The energy states can also be eigenstates of the symmetry.
- **Conservation.** Whatever generates a continuous symmetry does not change in time.
- **Degeneracy.** If $\hat U$ takes a state to a different one, both have the same energy.

| Symmetry | Operator | What is conserved |
| --- | --- | --- |
| shift | $e^{-i\hat pa/\hbar}$ | momentum |
| rotate | $e^{-i\hat{\mathbf J}\cdot\mathbf n\theta/\hbar}$ | angular momentum |
| shift by one cell | $\hat T_{\mathbf R}$ | crystal momentum |
| invert space | $\hat\Pi$ | parity |

:::steps Parity: zero without integrating
1. $\hat\Pi\,\psi(\mathbf{r}) = \psi(-\mathbf{r})$, with $\hat\Pi^2 = 1$: the eigenvalues are $\pm1$, even and odd.
? s and d orbitals are even; p and f, odd.
2. Position is odd: $\hat\Pi\hat{\mathbf{r}}\hat\Pi = -\hat{\mathbf{r}}$.
? Flipping space flips the vector.
3. Between states of the same parity, $\langle a|\hat{\mathbf{r}}|b\rangle = -\langle a|\hat{\mathbf{r}}|b\rangle = 0$.
? Only zero equals its own opposite. A crystal with an inversion centre has no spontaneous polarization for the same reason.
:::

## Running the film backwards

Reversing time keeps the position and changes the sign of momentum and spin. To preserve $[\hat x, \hat p] = i\hbar$, the operator $\hat\Theta$ must also change the sign of $i$: it is antiunitary. For a particle without spin, it is just conjugating the wave function. For spin 1/2, $\hat\Theta = -i\sigma_yK$, with $K$ the conjugation. And then a one-line calculation changes everything:

:::eq kramers

:::deep Why levels come in pairs
$\hat\Theta^2 = (-i\sigma_y)(-i\sigma_y)^* = (-i\sigma_y)(-i\sigma_y) = -\sigma_y^2 = -1$, because $-i\sigma_y$ is a real matrix.

Let $|\psi\rangle$ be a level of energy $E$. $\hat\Theta|\psi\rangle$ has the same energy. Could it be the same state, $\hat\Theta|\psi\rangle = e^{i\alpha}|\psi\rangle$? Apply it again: $\hat\Theta^2|\psi\rangle = \hat\Theta e^{i\alpha}|\psi\rangle = e^{-i\alpha}\hat\Theta|\psi\rangle = e^{-i\alpha}e^{i\alpha}|\psi\rangle = |\psi\rangle$. But $\hat\Theta^2 = -1$. A contradiction: they are two states.
:::

This is Kramers’ theorem: with an odd number of electrons and no magnetic field, **every** level is at least double, however lopsided the crystal. In the bands, $E_\uparrow(\mathbf{k}) = E_\downarrow(-\mathbf{k})$, and at $\mathbf{k} = 0$ and at special points on the edge of the zone the two spin bands must touch. Two-dimensional topological insulators are born from that obligation.

## The phase nobody looked at

Change the Hamiltonian very slowly, going all the way round: rotate a magnetic field and bring it back. The ground state follows and ends where it began, up to a phase. Part of it is the familiar one, $-\tfrac1\hbar\int E\,dt$. In 1984, Michael Berry showed that another part is left, which does not depend on the time taken, only on the path [@berry1984]:

:::eq berry-phase

A comparison helps. Walk on the surface of the Earth with a spear that you never turn. From the North pole go down to the equator, follow a quarter of the way round and climb back to the pole. The spear arrives pointing 90° to the side. Nobody turned it: it was the curvature of the sphere. In the Berry phase, the "surface" is that of the quantum states.

:::deep Where the formula comes from
Write $|\psi(t)\rangle = e^{i\gamma(t)}e^{-\frac{i}{\hbar}\int E\,dt}|n(\mathbf{R}(t))\rangle$ and put it in the Schrödinger equation. The energy term cancels, and what is left is $i\dot\gamma|n\rangle + |\dot n\rangle = 0$ along $|n\rangle$. Close with $\langle n|$: $\dot\gamma = i\langle n|\dot n\rangle = i\langle n|\nabla_{\mathbf R}n\rangle\cdot\dot{\mathbf{R}}$. Integrate, and time disappears.

Replacing $|n\rangle$ by $e^{i\chi(\mathbf{R})}|n\rangle$ changes the integrand by a gradient, which does not contribute to a closed loop. That is why only the full loop is measurable, up to $2\pi$.
:::

:::sim berry

The field traces a cone of opening $\theta$. The solid angle is $\Omega = 2\pi(1 - \cos\theta)$, and the phase of the spin that follows the field is $\gamma = -\Omega/2$. At $60°$, $\Omega = \pi$ and $\gamma = -\pi/2$. The simulation adds up the products $\langle n_j|n_{j+1}\rangle$ along a loop taken in steps, and reaches the same number. This is how programs calculate Berry phases in crystals.

## In a crystal, the path is the Brillouin zone

Replace $\mathbf{R}$ by $\mathbf{k}$ and $|n\rangle$ by the periodic part of the Bloch wave, $|u_{\mathbf{k}}\rangle$. The field that makes the phase is called the Berry curvature, $\Omega_z(\mathbf{k})$. It has measurable consequences [@xiao2010]:

- **A Dirac cone.** Going round a K point of graphene gives a phase of $\pi$, and it shifts the steps of the quantum Hall effect.
- **A whole zone.** The sum of the curvature over the whole zone is $2\pi$ times an integer, the Chern number, and the Hall conductance is that integer times $e^2/h$.
- **Polarization.** That of a crystal, in one dimension, is a Berry phase of the band, and not a sum of charges.

Symmetries rule here too. Inversion imposes $\Omega(\mathbf{k}) = \Omega(-\mathbf{k})$; time reversal, $\Omega(\mathbf{k}) = -\Omega(-\mathbf{k})$. With both, the curvature is zero at every $\mathbf{k}$ without degeneracy. To have a Hall effect without a field, time reversal must be broken.

## Exercises

1. Without doing integrals: are $\langle2p_x|x|1s\rangle$, $\langle2s|x|1s\rangle$ and $\langle3d_{xy}|x|1s\rangle$ zero?
2. The field goes round the equator ($\theta = 90°$). What is the phase? What does it do to the state?
3. The Fe³⁺ ion has 5 d electrons. Does Kramers’ theorem apply? And Fe²⁺, with 6?

:::deep Answers
1. Only the first can be nonzero. The others link states of the same parity.
2. $\Omega = 2\pi$, $\gamma = -\pi$: the state returns with its sign flipped. It is the same sign as in the 360° rotation of a spin 1/2.
3. Yes for Fe³⁺, with an odd number. For Fe²⁺, no: the crystal can separate all the levels.
:::

## Test what stayed

:::quiz
? A magnetic field is switched on in a material with an odd number of electrons. What happens to the Kramers pairs?
+ They can split | Right. The field breaks time reversal.
- They stay together | Only while time reversal holds.
- They disappear | The states are still there, with different energies.
? You go round the same loop twice as slowly. What happens to the Berry phase?
- It doubles | The one that doubles is the energy phase.
- It halves | It does not depend on time.
+ It does not change | Exactly. It depends only on the path.
? A crystal has inversion and time reversal symmetry. What can be said of the Berry curvature?
- It is maximal at k = 0 | A function that is even and odd at once can only be zero.
+ It is zero where the bands do not touch | Yes. Hence the interest in breaking one of the two.
- Its sum gives a nonzero Chern number | Time reversal alone already makes it vanish.
:::
