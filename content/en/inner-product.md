---
lead: So far, vectors had neither length nor angle. The inner product gives both, and with it come projection, least squares and unitary matrices. It is also what turns a quantum state into probabilities.
- calculate real and complex inner products
- build an orthonormal basis by Gram-Schmidt
- project, and solve systems with more equations than unknowns
- say why unitary matrices conserve probability
---
## Length and angle

The [[inner-product]] of two vectors is a number. With complex components, those of the first enter conjugated:

:::eq inner

The conjugation is not decoration. Without it, the vector $(1, i)$ would have "length" $1 + i^2 = 0$. With it, $\langle v|v\rangle = |1|^2 + |i|^2 = 2$, always positive. The notation $\langle u|v\rangle$ is Dirac's, and the chapter {ch:dirac-notation} explains where it comes from.

Three rules define an inner product in any vector space [@zw805la]: it is linear in the second vector, swapping the order conjugates the result, $\langle v|u\rangle = \langle u|v\rangle^*$, and $\langle v|v\rangle$ is positive, being zero only for the zero vector. The length, or [[norm]], is $\|v\| = \sqrt{\langle v|v\rangle}$. Two vectors are [[orthogonal]] when $\langle u|v\rangle = 0$.

:::eq schwarz

The Schwarz inequality says that the cosine of the angle never exceeds 1, in any dimension. The uncertainty principle comes from it.

:::deep Proof of the Schwarz inequality
Remove from $v$ the part that points along $u$: $w = v - \dfrac{\langle u|v\rangle}{\langle u|u\rangle}\,u$. Then $\langle u|w\rangle = 0$, and the squared length of $w$ cannot be negative:

$$0 \le \langle w|w\rangle = \langle v|v\rangle - \frac{|\langle u|v\rangle|^2}{\langle u|u\rangle}$$

Multiply by $\langle u|u\rangle$. Equality happens only when $w = 0$, that is, when the vectors are parallel.
:::

## Orthonormal bases

A basis is [[orthonormal]] when each vector has length 1 and is perpendicular to the others: $\langle e_i|e_j\rangle = \delta_{ij}$. The gain is huge. In a general basis, finding the components requires solving a system. In an orthonormal one, a single inner product per component is enough:

:::eq expansion

To make such a basis from any other, use the [[gram-schmidt]] process: remove from each vector its shadow on the previous ones and normalize what is left [@axler2024].

:::steps Gram-Schmidt with three vectors
1. Start with $a_1 = (1, 1, 0)$, $a_2 = (1, 0, 1)$ and $a_3 = (0, 1, 1)$. The first only needs normalizing: $e_1 = (1, 1, 0)/\sqrt2$.
? The length is $\sqrt{1 + 1 + 0} = \sqrt2$.
2. $\langle e_1|a_2\rangle = 1/\sqrt2$. Remove the shadow: $a_2 - \tfrac12(1, 1, 0) = (\tfrac12, -\tfrac12, 1)$, and normalize: $e_2 = (1, -1, 2)/\sqrt6$.
? Check: $(1, 1, 0)\cdot(1, -1, 2) = 0$.
3. From $a_3$, remove the shadows on $e_1$ and $e_2$: what is left is $(-\tfrac23, \tfrac23, \tfrac23)$, and $e_3 = (-1, 1, 1)/\sqrt3$.
? $a_3 - \tfrac12(1,1,0) - \tfrac16(1,-1,2) = (-\tfrac23, \tfrac23, \tfrac23)$. It is perpendicular to both.
:::

Storing the factors used gives the factorization $A = QR$: $Q$ has the orthonormal columns, and $R$ is triangular. DFT programs do this at every step with the wave functions, and in large systems it is one of the most expensive parts of the calculation [@polizzi2019].

## Projecting

:::sim project

Look for the point of the line closest to $v$. It is the shadow, and what is left over is perpendicular to the line. In symbols, the shadow is $e\,\langle e|v\rangle$. Take away the $v$, and what remains is the matrix that projects:

:::eq projector

It is a column times a row: a number becomes a matrix just by changing the order. Projecting twice is the same as projecting once, and that is why $P^2 = P$. To project onto a subspace with orthonormal basis $e_1, \dots, e_k$, add the projectors. If the basis is that of the whole space, the sum is the identity:

:::eq completeness

This is the [[completeness|completeness relation]]. It lets you insert an identity in the middle of any calculation, and it is the most used trick in quantum mechanics.

## More equations than unknowns

You measured 15 points and want a line. That is 15 equations and 2 unknowns, and there is no solution. So ask for the best approximation: the one that makes the error $\|A\mathbf{x} - \mathbf{b}\|$ as small as possible. It is a projection! The error has to be perpendicular to all the columns of $A$, that is, $A^T(\mathbf{b} - A\mathbf{x}) = \mathbf{0}$:

:::eq normal-eq

:::sim fitpoly

:::steps A line through three points
1. The points are $(0, 6)$, $(1, 0)$ and $(2, 0)$. We want $y = c + dx$. So $A = \begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$ and $\mathbf{b} = (6, 0, 0)$.
? Each row of $A$ is a point: 1 for the constant and $x$ for the slope.
2. $A^TA = \begin{pmatrix}3&3\\3&5\end{pmatrix}$ and $A^T\mathbf{b} = \begin{pmatrix}6\\0\end{pmatrix}$.
? The 3 × 2 system with no solution became a 2 × 2 one with a solution.
3. Solving, $c = 5$ and $d = -3$. The line is $y = 5 - 3x$, and the errors are $1$, $-2$ and $1$.
? The vector $(1, -2, 1)$ is perpendicular to the columns $(1, 1, 1)$ and $(0, 1, 2)$. Check: $1 - 2 + 1 = 0$ and $0 - 2 + 2 = 0$.
:::

:::care A small error at the points is not being right
Raise the degree of the polynomial to 14. The error at the points goes to zero, and the curve goes wild between them. The error against the true curve has a minimum near degree 3, which is the degree used to generate the points. That is [[overfitting]], and it shows up in the same way when tight-binding parameters are fitted.
:::

## Unitary matrices

A matrix is [[unitary]] when $U^\dagger U = I$. Its columns form an orthonormal basis, and the inverse comes for free: it is the adjoint. The property that matters is this:

:::eq unitary-keeps

Neither lengths nor angles change. If $|\psi|^2$ is a probability, then every change that nature makes to an isolated state has to be unitary, or the chances would stop adding up to 1. Rotations are the real case.

## Exercises

1. Calculate $\langle u|v\rangle$ and $\langle v|u\rangle$ for $u = (1, i)$ and $v = (2, 1)$.
2. Write the projector onto the direction $(1, i)/\sqrt2$.
3. If $P$ is a projector, what is $I - P$?

:::deep Answers
1. $\langle u|v\rangle = 1\cdot2 + (-i)\cdot1 = 2 - i$. The other is the conjugate, $2 + i$.
2. $\frac12\begin{pmatrix}1\\i\end{pmatrix}\begin{pmatrix}1&-i\end{pmatrix} = \frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$. The trace is 1.
3. It is also a projector, onto the perpendicular subspace: $(I - P)^2 = I - 2P + P^2 = I - P$.
:::

## Test what stayed

:::quiz
? What is the length of the vector $(3, 4i)$?
+ 5 | Right: $\sqrt{9 + 16}$, because $|4i|^2 = 16$.
- $\sqrt{-7}$ | That forgets to conjugate.
- 7 | Lengths do not add that way.
? In the least-squares solution, the vector of errors is
- zero | Only if the points were already on the curve.
+ perpendicular to all the columns of A | Exactly. It is the projection condition.
- parallel to b | The error is what is left of b after the projection.
? Why is the evolution of an isolated quantum state unitary?
- Because the matrix is small | Size does not matter.
- Because energies are real | That follows from H being Hermitian.
+ Because the total probability must remain 1 | Yes. Only unitary matrices keep the norm of every vector.
:::
