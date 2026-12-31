---
lead: In 1922, a beam of silver atoms went into a magnet and came out split in two, with nothing in between. That result contains almost all of quantum mechanics: discrete results, probability, and measurements that change what is measured.
- state the rules of quantum mechanics in Dirac notation and in matrices
- calculate probabilities and averages of a measurement
- write the state of a spin in any direction
- prove the uncertainty principle
---
## The beam that split in two

Walther Gerlach and Otto Stern sent silver atoms through a magnetic field that was stronger on one side than on the other [@gerlach1922]. Such a field pushes a small magnet up or down, according to its tilt. If the atoms were ordinary magnets, with all possible tilts, the plate would show a continuous smear. It showed two spots.

Today we know that the magnet is the [[spin]] of silver’s outermost electron, and that measuring the spin along **any** axis always gives $+\hbar/2$ or $-\hbar/2$. Two results, so two basis states, so 2 × 2 matrices [@zw805spin].

:::sim sterngerlach

Try three things. With the second magnet at 0°, all those that passed the first pass again: measuring twice in a row gives the same result. At 90°, half pass, **and the third magnet again finds half pointing down**, although only up spins went in. The measurement along the $x$ axis erased what was known about the $z$ axis. Switch the second magnet off, and the third gives only ↑ again.

## The rules of the game

All of quantum mechanics fits in a few rules, called postulates because they are not deduced from anything simpler.

1. **State.** An isolated system is described by a ket $|\psi\rangle$ of length 1. In matrices, a column with $\boldsymbol\psi^\dagger\boldsymbol\psi = 1$.
2. **Observable.** Each measurable quantity is a Hermitian operator $\hat A$, a matrix with $A^\dagger = A$.
3. **Result.** A measurement of $\hat A$ gives one of its eigenvalues $a$, and nothing else.
4. **Probability.** The chance of getting $a$ is the square of the projection of the state onto the eigenstate (Born rule).
5. **Afterwards.** Right after giving $a$, the state becomes the corresponding eigenstate.
6. **Motion.** Between measurements, the state follows the Schrödinger equation. That is the next chapter.

Rules 4 and 5, in formulas:

:::eq born-dirac

If several eigenstates share the same eigenvalue, the projector is the sum of their projectors. The average of many measurements, made on many copies of the same state, has a short form:

:::eq expectation

:::deep Where the formula for the average comes from
Add each result times its chance: $\sum_a a\,|\langle a|\psi\rangle|^2 = \sum_a \langle\psi|a\rangle\,a\,\langle a|\psi\rangle = \langle\psi|\left(\sum_a a\,|a\rangle\langle a|\right)|\psi\rangle$. The bracket is the spectral form of $\hat A$.
:::

## A spin in any direction

The spin operators are $\hat S_x$, $\hat S_y$ and $\hat S_z$, equal to $\hbar/2$ times the [[pauli-matrices]]. Along the direction $\hat{\mathbf{n}}$, with angles $\theta$ and $\varphi$, the operator is $\hat S_n = \tfrac{\hbar}{2}\,\hat{\mathbf{n}}\cdot\boldsymbol\sigma$, and its eigenstates are

:::eq spin-n

:::steps From ↑ along z to a tilted axis
1. The atom leaves the first magnet in $|{\uparrow}\rangle$, the column $(1, 0)$. The second magnet measures along an axis at $\theta$ from $z$, with $\varphi = 0$.
? The state is an eigenvector of $\hat S_z$, not of $\hat S_n$.
2. **Dirac:** $\langle{+}_n|{\uparrow}\rangle = \cos(\theta/2)$. **Matrices:** $\begin{pmatrix}\cos\frac\theta2&\sin\frac\theta2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} = \cos\frac\theta2$.
? The bra of the eigenstate is the conjugated row.
3. The chance of passing is $\cos^2(\theta/2)$: 100% at 0°, 75% at 60°, 50% at 90° and 0 at 180°.
? In the simulation, compare with the first reading.
4. The average is $\langle\hat S_n\rangle = \tfrac{\hbar}{2}(\cos^2\tfrac\theta2 - \sin^2\tfrac\theta2) = \tfrac{\hbar}{2}\cos\theta$.
? The **average** behaves like the shadow of an ordinary arrow. Each single result does not.
:::

## What cannot be known together

If two operators commute, they share a basis of eigenstates, and both quantities can have a definite value at the same time. If they do not commute, there is a limit. Let $\Delta A$ be the standard deviation of the results, $\sqrt{\langle A^2\rangle - \langle A\rangle^2}$. Howard Robertson proved in 1929, for any pair [@robertson1929; @zw805unc]:

:::eq robertson

For position and momentum, $[\hat x, \hat p] = i\hbar$, and Heisenberg’s form comes out, $\Delta x\,\Delta p \ge \hbar/2$.

:::deep The proof, in four lines
Define $|f\rangle = (\hat A - \langle A\rangle)|\psi\rangle$ and $|g\rangle = (\hat B - \langle B\rangle)|\psi\rangle$. The squared lengths are the variances: $\langle f|f\rangle = (\Delta A)^2$ and $\langle g|g\rangle = (\Delta B)^2$.

The Schwarz inequality says that $\langle f|f\rangle\langle g|g\rangle \ge |\langle f|g\rangle|^2$. And the modulus of a complex number is never smaller than its imaginary part, which equals $\tfrac{1}{2i}(\langle f|g\rangle - \langle g|f\rangle)$.

Expand the products: the averages cancel, and $\langle f|g\rangle - \langle g|f\rangle = \langle[\hat A, \hat B]\rangle$ is left. Take the root, and it is proved.
:::

:::check
In the state $|{\uparrow}\rangle$, $\langle\hat S_x^2\rangle = \hbar^2/4$ and $\langle\hat S_x\rangle = 0$, so $\Delta S_x = \hbar/2$, and the same for $y$. The product is $\hbar^2/4$. The limit is $\tfrac12|\langle i\hbar\hat S_z\rangle| = \tfrac12\hbar\cdot\tfrac\hbar2 = \hbar^2/4$. Equality holds.
:::

:::care What uncertainty does not say
It is not about bad instruments nor about an electron that gets a kick. $\Delta x$ and $\Delta p$ are the spreads of perfect measurements, made on different copies of the same state. The state simply does not hold both values.
:::

## What about time?

The relation $\Delta E\,\Delta t \ge \hbar/2$ also exists, but time is not an operator. $\Delta t$ is the time an average takes to change noticeably [@zw805unc]. A state with an exact energy never changes. A state that lives briefly has a spread energy: a level that lasts 1 ns has a width of about $\hbar/\tau = 0.66\ \mu\mathrm{eV}$. This is how the lifetime of a state is measured from the width of the line it emits.

## Exercises

1. A spin is in $|{\uparrow}\rangle$. It goes through a magnet at 45° (+ exit) and another at 90° (+ exit). What fraction gets to the end? Compare with a single magnet at 90°.
2. In the state $(3, 4i)/5$, find the chances of $\uparrow$ and $\downarrow$ and the average of $\hat\sigma_y$.
3. An electron is confined to 0.1 nm. Estimate the minimum kinetic energy.

:::deep Answers
1. $\cos^4(22.5°) = 0.73$, against $0.5$. Measuring halfway **helps** to turn the spin. With infinitely many magnets in between, all arrive.
2. $36\%$ and $64\%$. $\langle\hat\sigma_y\rangle = 2\,\mathrm{Im}(\psi_1^*\psi_2) = 2\cdot12/25 = 0.96$.
3. With $\Delta x = 0.1\ \mathrm{nm}$, $\Delta p \ge \hbar/(2\Delta x)$ and $E \ge \hbar^2/(8m\Delta x^2) = 0.95\ \mathrm{eV}$.
:::

## Test what stayed

:::quiz
? A spin came out + along x. Right after, z is measured. What comes out?
- The value of z it had before | The measurement along x erased that information.
+ ↑ or ↓, 50% each | Right. The + state along x is an equal sum of the two.
- Zero | Zero is not an eigenvalue of spin ½.
? A quantity has a matrix with eigenvalues 1 and 3. Its average in some state is 2.2. What can a measurement give?
+ 1 or 3 | Exactly. The 2.2 is the average of many measurements.
- 2.2 | The average need not be a possible result.
- Any value between 1 and 3 | Only the eigenvalues appear.
? When can two quantities have definite values in the same state, for a whole basis?
- When the instruments are good | The limit does not come from the instruments.
- Only when one is the square of the other | That is one example, but there are many others.
+ When the operators commute | Yes. Then there is a common basis.
:::
