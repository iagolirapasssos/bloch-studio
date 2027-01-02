---
lead: Electromagnetism was already relativistic forty years before relativity. Someone moving along a wire sees an electric field where you see a magnetic one, and both are right. The fields E and B are pieces of a single thing.
- write charges and potentials as four-vectors
- transform the fields from one observer to another
- use the two invariants
- calculate the field of a fast charge
---
## One wire, two observers

A magnet moves near a loop, or the loop near the magnet: the current is the same, and the explanation in 1900 was different in each case. Einstein opened his 1905 paper with this [@einstein1905em]. The way out was to take seriously that the laws are the same for all observers in uniform motion, with the same $c$. Time and space mix through the [[lorentz-transformation]], and with them the sources and the fields. Edward Purcell’s book became famous for teaching magnetism this way [@purcellmorin].

:::steps Magnetism as an effect of relativity
1. A neutral wire carries a current $I$. A charge $q$ moves with speed $v$ along it. To you, the force is magnetic, $qvB$.
? The wire is neutral: there is no electric field.
2. In the frame of the charge, it is at rest, and a magnetic force on it is impossible. But the charge density of the wire has changed: $\rho' = \gamma\left(\rho - \dfrac{vJ}{c^2}\right) = -\dfrac{\gamma vJ}{c^2}$.
? Positive and negative charges move at different speeds, and contract differently.
3. The charged wire makes an electric field $E' = \dfrac{\lambda'}{2\pi\varepsilon_0r} = -\dfrac{\gamma vI}{2\pi\varepsilon_0c^2r}$.
? It is the field of a wire with charge $\lambda'$ per metre.
4. Its size is $|E'| = \gamma v\,\dfrac{\mu_0I}{2\pi r} = \gamma vB$. The force is the same, with the factor $\gamma$ that transverse forces gain in a change of frame.
? The electrons in a wire drift at tenths of a millimetre per second. The effect is one part in $10^{25}$, and even so it drives motors, because the charge that almost cancels is enormous.
:::

## Four-vectors

A [[four-vector]] is a set of four numbers that changes like $(ct, \mathbf{r})$. Charge and current form one. The potentials, in the Lorenz gauge, form another [@tongem; @landaufields]:

$$J^\mu = (c\rho,\ \mathbf{J}), \qquad A^\mu = (\varphi/c,\ \mathbf{A}), \qquad \partial_\mu J^\mu = 0$$

The conservation of charge becomes a single line, the same for everyone. This book uses the metric $(+,-,-,-)$. Many texts use the opposite one, and the signs move around. Check before copying a formula.

## The field tensor

The fields are derivatives of the potentials. Together, they form an antisymmetric $4\times4$ matrix, with six independent numbers: three of $\mathbf{E}$ and three of $\mathbf{B}$.

:::eq tensor-eq

And Maxwell's equations look like this:

:::eq cov-maxwell

The Lorentz force also fits in one line, with $u^\nu$ the velocity in four dimensions and $\tau$ the proper time:

$$\frac{dp^\mu}{d\tau} = q\,F^{\mu\nu}u_\nu$$

## Changing observer

Transforming the tensor mixes the six numbers:

:::eq boost-eq

The component along the motion does not change. The others trade pieces. At low speed, whoever moves in a field $\mathbf{B}$ feels an electric field $\mathbf{v}\times\mathbf{B}$: the coincidence of {ch:induction} is resolved. And a fast electron in the electric field of a nucleus feels a magnetic field, which acts on its spin. This is the origin of [[spin-orbit]].

Two numbers do not change:

:::eq invariants-eq

They say what is possible:

- If $\mathbf{E}\cdot\mathbf{B} = 0$ and $E < cB$, there is a frame with no electric field. It moves with velocity $E/B$, and in it the charge only circles. Seen from here, it circles **and** moves sideways. This is the drift of the Hall effect.
- If $E > cB$, there is a frame with no magnetic field, and the charge is accelerated without end.
- In a plane wave, both invariants are zero. No observer turns it into a static field.

## The field of a fast charge

Start with the charge at rest, with its Coulomb field, and change frame:

$$\mathbf{E} = \frac{q}{4\pi\varepsilon_0r^2}\,\frac{1 - \beta^2}{(1 - \beta^2\sin^2\theta)^{3/2}}\,\hat{\mathbf{r}}, \qquad \mathbf{B} = \frac{1}{c^2}\,\mathbf{v}\times\mathbf{E}$$

:::sim emboost

The field points to where the charge **is now**, not to where it was when the signal left, as long as it has not changed its velocity. It flattens: it grows $\gamma$ times to the side and falls by $\gamma^2$ ahead. A charge with $\gamma = 1000$ goes past an atom like a flash of light, a very short pulse with $E$ and $cB$ almost equal.

:::check
An electron released in a field of 1 MV/m: $x = \dfrac{mc^2}{qE}\left[\sqrt{1 + \left(\dfrac{qEt}{mc}\right)^2} - 1\right]$. The characteristic distance $mc^2/eE$ is 0.51 m. Before it, Newton's mechanics holds; after it, the speed sticks close to $c$ and only the energy grows.
:::

:::care A neutral wire is neutral to whom?
"Neutral" depends on the observer when there is a current. The total charge of an isolated object does not: it is the same for everyone. What changes is how it is distributed over a moving circuit, with too much charge on one side and too little on the other.
:::

## Exercises

1. A parallel-plate capacitor goes past you, with its velocity parallel to the plates. What fields do you see?
2. Show that $\partial_tB$ and $\nabla\times\mathbf{E}$ come out of $\partial_\mu\tilde F^{\mu\nu} = 0$, for $\nu = x$.
3. A plane wave is seen by someone running away from it at $v$. How do $E$ and $\omega$ change?

:::deep Answers
1. $E' = \gamma E$, because the plates contract and the charge per area grows, and $B' = \gamma vE/c^2$, from the currents that the moving plates form.
2. $\nu = x$ gives $-\tfrac1c\left(\partial_tB_x + (\nabla\times\mathbf{E})_x\right) = 0$, up to an overall sign.
3. Both fall by the same factor $\sqrt{(1 - \beta)/(1 + \beta)}$. The ratio between the energy and $\omega$ does not change: just what is expected of a fixed number of photons.
:::

## Test what stayed

:::quiz
? In one frame there is only an electric field. Can there be another with only a magnetic field?
- Yes, just move fast | The sign of $B^2 - E^2/c^2$ does not change.
+ No | Right. The invariant is negative in one and would be positive in the other.
- Only at speeds above $c$ | Those do not exist for observers.
? Why is the magnetism of a wire noticeable, if $v/c$ of the electrons is so small?
+ Because the amount of moving charge is gigantic and the electric part cancels | That's it.
- Because the electrons move almost at the speed of light | They move at tenths of a millimetre per second.
- Because the wire is a magnet | Copper is not.
? The electric field of a charge in uniform motion points
- to the position it had when the signal left | It sounds reasonable, and it is wrong.
+ to its present position | Right. The calculation with the delay and the Lorentz transformation agree.
- along the velocity | Only for someone straight ahead.
:::
