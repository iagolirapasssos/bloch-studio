---
lead: A cat that is alive and dead at once has never been seen, but electrons in two places are routine. What separates the two cases is a matrix, and what happens to its off-diagonal numbers.
- write the density matrix of pure and mixed states
- recognize and measure entanglement
- explain what the violation of Bell proves
- describe decoherence with T1 and T2
---
## When you do not know the state

An oven releases spins at random: half ↑, half ↓. This is different from the state $\tfrac{1}{\sqrt2}(|\uparrow\rangle + |\downarrow\rangle)$. Measured along $z$, both give half and half. Measured along $x$, the second always gives $+$, and the first is still half and half. An object is needed that describes both cases, and John von Neumann created it: the [[density-operator|density matrix]].

:::eq density-def

| | $\hat\rho$ | $\mathrm{Tr}\,\hat\rho^2$ |
| --- | --- | --- |
| pure state $\tfrac{1}{\sqrt2}(\vert\uparrow\rangle + \vert\downarrow\rangle)$ | $\begin{pmatrix}\tfrac12&\tfrac12\\\tfrac12&\tfrac12\end{pmatrix}$ | $1$ |
| half-and-half mixture | $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ | $\tfrac12$ |
| thermal equilibrium | $e^{-\hat H/k_BT}/Z$ | in between |

The diagonal holds the chances. The numbers off it, the **coherences**, hold the ability to interfere. A pure state has $\hat\rho^2 = \hat\rho$, and the matrix is a projector.

:::check
For any quantity, $\langle A\rangle = \mathrm{Tr}(\hat\rho\hat A)$. With $\sigma_x$: the first matrix gives $\tfrac12 + \tfrac12 = 1$, and the second, $0$. It is the difference that the measurement along $x$ showed.
:::

Its evolution follows from Schrödinger’s in one line, $i\hbar\,\dfrac{d\hat\rho}{dt} = [\hat H, \hat\rho]$, with the opposite sign to Heisenberg’s.

## A piece of a pure state

Mixture also appears without any ignorance at all. Take two spins in the singlet, a perfectly known state, and look only at the first. Sum over everything the second might be doing, with the [[partial-trace]]:

:::eq reduced-density

:::steps The singlet seen from one side only
1. $|s\rangle = \tfrac{1}{\sqrt2}(|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle)$. Write the coefficients as a matrix: row, the first spin; column, the second: $C = \tfrac{1}{\sqrt2}\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.
? Every state of two parts fits in such a matrix.
2. $\rho_A = CC^\dagger = \begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$.
? The sum over the column index is the partial trace.
3. The whole is pure, and each part is the maximal mixture.
? This has no classical parallel: knowing everything about the whole and nothing about the parts. It is the definition of [[entanglement]].
4. The singular value decomposition of $C$ gives a special basis on each side, and the squared values, $p_i$, measure the entanglement: $S = -\sum_ip_i\log_2p_i = 1$ bit.
? It is the same SVD that compresses photos, under the name of Schmidt decomposition [@tongtqm5].
:::

## Bell’s test

Perhaps the spins already leave with their answers agreed, like a pair of gloves in separate boxes. John Bell showed in 1964 that this idea has a measurable consequence. The version used in laboratories, by Clauser, Horne, Shimony and Holt, is from 1969. Alice chooses between two angles, $a$ or $a'$. Bob, far away, between $b$ and $b'$. Each answer is $\pm1$.

:::eq chsh

:::deep Why the classical limit is 2
If the answers already exist, each pair carries four numbers, $A, A', B, B'$, all $\pm1$. Then $AB - AB' + A'B + A'B' = A(B - B') + A'(B + B')$. Either $B = B'$, and the first bracket vanishes, or $B = -B'$, and the second does. What is left equals $\pm2$. The average of numbers between $-2$ and $2$ does not exceed 2.

Quantum: $E(a, b) = -\cos(a - b)$ for the singlet. With $a = 0°$, $a' = 90°$, $b = 45°$, $b' = 135°$, each term contributes $-\tfrac{\sqrt2}{2}$, and $|S| = 2\sqrt2 = 2.83$.
:::

:::sim bell

Play with the purity of the pair and look for the range in which entanglement exists but Bell’s test no longer reveals it. They are different questions.

In 2015, a group in Delft ran the test with two electron spins in diamonds 1.3 km apart, too far for light to carry a message in time. In 245 trials, it found $S = 2.42 \pm 0.20$, with a 3.9% chance of a classical model doing as well [@hensen2015]. Other groups repeated it that same year with much more data.

:::care Entanglement does not send messages
What Bob does does not change $\rho_A$. Alice sees random heads and tails whatever happens on the other side. The correlation only appears when the two compare their lists, and that takes an ordinary phone call.
:::

## Why we do not see cats like that

No system is isolated. If the air around strikes an object and ends up different depending on whether it is on the left or on the right, object and air become entangled. Sum over the air, and the coherences of the object vanish. This is [[decoherence]] [@zurek2003]. It does not choose an outcome: it only turns the superposition into something that behaves like a mixture. Why we see **one** outcome is a question of interpretation that is still open.

In a [[qubit]], the damage comes down to two times. $T_1$: how long the upper level takes to fall. $T_2$: how long coherence lasts. Losing the energy also erases the phase, which is why $T_2 \le 2T_1$. The most general equation of this kind, with no memory of the past, was found in 1976 by Göran Lindblad and, independently, by Gorini, Kossakowski and Sudarshan [@lindblad1976]:

:::eq lindblad-eq

The first term is Schrödinger. Each $\hat L_k$ describes a kind of jump caused by the environment, such as $\sqrt{1/T_1}\,|0\rangle\langle1|$. In solid-state physics, this calculation appears in spin lifetimes, in the emission of quantum dots and in quantum computers.

## Exercises

1. A density matrix is $\begin{pmatrix}0.7&0.3\\0.3&0.3\end{pmatrix}$. Is it pure? What is $\langle\sigma_z\rangle$?
2. Is the state $\tfrac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$ entangled?
3. A qubit has $T_1 = 100\ \mu\mathrm{s}$ and $T_2 = 150\ \mu\mathrm{s}$. Is it possible? After $100\ \mu\mathrm{s}$, how much coherence is left?

:::deep Answers
1. $\mathrm{Tr}\,\rho^2 = 0.49 + 0.09 + 2 \times 0.09 = 0.76 < 1$: it is a mixture. $\langle\sigma_z\rangle = 0.4$.
2. No: it is $|+\rangle|+\rangle$. The matrix of coefficients has rank 1.
3. Yes, because $T_2 \le 2T_1$. What is left is $e^{-100/150} = 51\%$.
:::

## Test what stayed

:::quiz
? What distinguishes a superposition from a mixture?
- The chances on the diagonal | They may be identical.
+ The coherences, off the diagonal | Right. They show up when you measure in another basis.
- The trace of the matrix | It is 1 in both cases.
? What does the violation of Bell’s inequality rule out?
+ Answers already agreed at the start, with no influence at a distance | Exactly. It rules out the pair realism and locality.
- Relativity | There is no message faster than light.
- Quantum mechanics itself | It predicts the result exactly.
? Decoherence explains why we do not see large superpositions because
- it destroys the energy of the object | The phase goes long before the energy.
- it forces the object to choose a side | It does not choose, it only erases interference.
+ it spreads the phase into the environment, where nobody recovers it | Yes. The whole is still pure; the piece is not.
:::
