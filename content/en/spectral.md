---
lead: Hermitian matrices are the ones nature uses for everything that can be measured. They have real eigenvalues, a complete basis of perpendicular eigenvectors and a minimum principle that holds up almost every energy calculation. This is the most important chapter of the module.
- prove that the eigenvalues of a Hermitian matrix are real
- write a matrix as a sum of projectors
- use the variational principle
- solve $H\mathbf{c} = ES\mathbf{c}$, with overlapping orbitals
---
## The spectral theorem

A matrix is [[hermitian]] when it equals its adjoint: $H^\dagger = H$, or $H_{ij} = H_{ji}^*$. That alone guarantees three things [@axler2024; @zwiebach9]:

- **The eigenvalues are real.** A measured energy is never a complex number.
- **Eigenvectors of different eigenvalues are perpendicular.**
- **There is always an orthonormal basis of eigenvectors**, even with repeated eigenvalues. A Hermitian matrix is never defective.

In one equation:

:::eq spectral

On the left, the matrix form: $U$ is unitary and carries the eigenvectors in its columns. On the right, the same thing as a sum: each eigenvalue times the projector onto its direction. Keep the second form, because it is what one writes in Dirac notation.

:::deep The first two proofs
**Real.** From $H v = \lambda v$, with $\langle v|v\rangle = 1$, comes $\langle v|Hv\rangle = \lambda$. But $\langle v|Hv\rangle = \langle Hv|v\rangle = \langle v|Hv\rangle^*$, because $H$ is its own adjoint. So $\lambda = \lambda^*$.

**Perpendicular.** With $Hu = \mu u$, calculate $\langle u|Hv\rangle$ in both ways: it gives $\lambda\langle u|v\rangle$ and also $\mu\langle u|v\rangle$. So $(\lambda - \mu)\langle u|v\rangle = 0$, and if $\lambda \neq \mu$ the inner product is zero.
:::

:::deep The third: why the basis is complete
By induction on the size of the matrix. The characteristic polynomial has at least one complex root, so there is an eigenvector $v_1$. Consider the vectors perpendicular to it. If $\langle v_1|w\rangle = 0$, then $\langle v_1|Hw\rangle = \langle Hv_1|w\rangle = \lambda_1\langle v_1|w\rangle = 0$: the matrix $H$ takes nobody out of that subspace, which has one dimension less. Inside it, $H$ is still Hermitian. Repeat until done.
:::

:::steps A Hermitian matrix with complex numbers
1. Take $H = \begin{pmatrix}1&-i\\i&1\end{pmatrix}$. Check: $H_{12} = -i$ is the conjugate of $H_{21} = i$.
? The diagonal of a Hermitian matrix is always real.
2. Trace 2 and determinant $1 - (-i)(i) = 1 - 1 = 0$. So $\lambda = 0$ and $\lambda = 2$.
? The elements are complex, and the eigenvalues come out real.
3. For $\lambda = 2$: $v_1 - iv_2 = 2v_1$, or $v_1 = -iv_2$. The eigenvector is $(1, i)/\sqrt2$. For $\lambda = 0$, $(1, -i)/\sqrt2$.
? Inner product: $1\cdot1 + (i)^*(-i) = 1 + (-i)(-i) = 1 - 1 = 0$. They are perpendicular.
4. Sum of projectors: $H = 2\cdot\tfrac12\begin{pmatrix}1&-i\\i&1\end{pmatrix} + 0$.
? This matrix is twice a projector, which the zero eigenvalue already gave away.
:::

## Two levels that do not cross

The most important case in this book is also the smallest. Two states, with energies $E_1$ and $E_2$, linked by a coupling $V$:

:::eq twolevel

:::sim twolevel

With $V = 0$, the energies cross when $E_1 = E_2$. With any non-zero $V$, they come close and move apart, and the smallest distance is $2|V|$. It is the [[avoided-crossing]] [@mwcross]. Look for it in the rest of the book: it is the chemical bond (two orbitals of neighbouring atoms), it is the gap of a semiconductor (two waves mixed by the lattice), and it is the coupling between light and vibration.

:::check
With $E_1 - E_2 = 0.6\ \mathrm{eV}$ and $V = 0.3\ \mathrm{eV}$, the distance between the levels is $\sqrt{0.6^2 + 4\times0.3^2} = \sqrt{0.72} = 0.85\ \mathrm{eV}$. Check it in the simulation, which opens with these values.
:::

## The variational principle

Take any vector, good or bad, and calculate the [[rayleigh-quotient]]:

:::eq rayleigh

The result is **never** below the lowest eigenvalue. The proof fits in one line: write $v = \sum_n c_nu_n$ in the basis of eigenvectors, and the quotient is the average of the eigenvalues with weights $|c_n|^2$. An average cannot be smaller than the smallest of the numbers.

This turns the problem of finding the ground-state energy into one of minimizing: guess a form with a few parameters and go down. The error in the energy is quadratic in the error of the vector. A vector that is 10% off misses the energy by about 1% of the distance to the levels above. That is why approximate orbitals give good energies.

:::check
For the three masses of the chapter {ch:eigenvalues}, guess $v = (1, 1, 1)$. Then $Mv = (1, 0, 1)$ and $R = 2/3 = 0.667$. The exact value is $0.586$. With $v = (2, 3, 2)$, $Mv = (1, 2, 1)$ and $R = (2 + 6 + 2)/17 = 0.588$. A guess with whole numbers was off by only 0.4%.
:::

## Matrices that commute

Two Hermitian matrices can be diagonalized **in the same basis** exactly when they commute, $[A, B] = 0$. One side is easy: diagonal matrices always commute. The other: if $Av = \lambda v$, then $A(Bv) = B(Av) = \lambda(Bv)$, and $Bv$ is also an eigenvector of $A$ with the same $\lambda$. If there is only one, $Bv$ is a multiple of $v$, and $v$ is an eigenvector of both.

This is how symmetry enters physics. If an operation $S$ leaves the crystal the same, it commutes with $H$, and the states can be labelled by the eigenvalues of both. The $k$ of Bloch’s theorem is the label of translation.

## When the basis is not orthogonal

Orbitals of neighbouring atoms overlap. So $\langle\phi_i|\phi_j\rangle = S_{ij}$ is not the identity, and the equation gains a matrix on the right-hand side:

:::eq generalized

The matrix $S$ is [[positive-definite]], because $\mathbf{c}^\dagger S\mathbf{c}$ is the norm of a vector. Such matrices have a square root. Per-Olov Löwdin used this in 1950 to get back to the ordinary problem [@lowdin1950]: with $\mathbf{c} = S^{-1/2}\mathbf{d}$, the equation becomes $(S^{-1/2}HS^{-1/2})\,\mathbf{d} = E\,\mathbf{d}$. The new orbitals are orthogonal and, among all possible ones, the most like the originals.

:::steps Two orbitals with overlap
1. $H = \begin{pmatrix}\varepsilon&t\\t&\varepsilon\end{pmatrix}$ and $S = \begin{pmatrix}1&s\\s&1\end{pmatrix}$. The condition is $\det(H - ES) = 0$.
? $E$ also multiplies the off-diagonal elements.
2. $(\varepsilon - E)^2 = (t - Es)^2$, and so $\varepsilon - E = \pm(t - Es)$.
? Take the root of both sides.
3. $E_\pm = \dfrac{\varepsilon \pm t}{1 \pm s}$.
? With $t < 0$, the upper level rises more than the lower one falls, because of $1 - s$. That is why two helium atoms do not make a chemical bond.
:::

## Exercises

1. Show that $e^{i\theta}H$ is not Hermitian in general, but $AB + BA$ is, if $A$ and $B$ are.
2. A Hermitian matrix has eigenvalues $-1$, $2$ and $5$. Between which values does $\langle v|Hv\rangle$ lie for $\langle v|v\rangle = 1$?
3. Decompose $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ into projectors.

:::deep Answers
1. The adjoint of $e^{i\theta}H$ is $e^{-i\theta}H$. But $(AB + BA)^\dagger = BA + AB$.
2. Between $-1$ and $5$: it is an average of the eigenvalues.
3. $3\cdot\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix} + 1\cdot\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.
:::

## Test what stayed

:::quiz
? Two states with the same energy are linked by a coupling of 0.1 eV. How far apart are the new levels?
- 0.1 eV | Each level moves 0.1 eV, one up and the other down.
+ 0.2 eV | Exactly. At the crossing the distance is 2V.
- They stay together | Only if the coupling were zero.
? You calculated the energy of an approximate state and got a value below the exact ground-state one. What to conclude?
- The state is better than the exact one | The variational principle forbids it.
+ There is an error, or the Hamiltonian is not the same | Right. The average cannot be below the lowest eigenvalue.
- The state is not normalized, and that is fine | The quotient already accounts for the norm.
? $A$ and $B$ are Hermitian and commute. Then
+ there is a basis in which both are diagonal | Yes. It is the basis that labels states with both numbers.
- they are equal | The identity commutes with everything and is not equal to everything.
- their eigenvalues are equal | Only the basis is shared.
:::
