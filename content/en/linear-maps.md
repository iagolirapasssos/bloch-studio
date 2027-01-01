---
lead: A linear transformation is an action, and the matrix is the description of that action in a basis. Changing the basis changes the matrix without changing the action. This chapter separates the two, shows what a transformation erases and what it reaches, and gives the formula you will use to diagonalize everything.
- write the matrix of a transformation in any basis
- find the null space and the range of a matrix
- use the rank-nullity theorem
- change basis and say what does not change
---
## The action and its description

A [[linear-map|linear transformation]] $T$ takes vectors to vectors and respects combinations: $T(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha T\mathbf{u} + \beta T\mathbf{v}$. "Turn by 30°" is one. "Differentiate" is another, because the derivative of a sum is the sum of the derivatives.

To get the matrix, choose a basis and ask where each of its vectors goes. The answer, written in the same basis, is a column.

:::steps The derivative is a matrix
1. In the space of polynomials of degree up to 2, use the basis $\{1, x, x^2\}$. The polynomial $5 + 4x + 3x^2$ is the vector $(5, 4, 3)$.
? Once the basis is chosen, a polynomial becomes a list of numbers.
2. Differentiate each basis vector: $1 \to 0$, $x \to 1$, $x^2 \to 2x$. The columns are $(0,0,0)$, $(1,0,0)$ and $(0,2,0)$.
? Column $j$ = destination of basis vector $j$, always.
3. So $D = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$, and $D\begin{pmatrix}5\\4\\3\end{pmatrix} = \begin{pmatrix}4\\6\\0\end{pmatrix}$, which is $4 + 6x$.
? Correct: the derivative of $5 + 4x + 3x^2$ is $4 + 6x$. And $D^3 = 0$, because differentiating three times erases everything.
:::

In quantum mechanics, momentum is an operator that differentiates, and kinetic energy one that differentiates twice. Once a basis is chosen, both become matrices by this same recipe.

## What is erased and what is reached

Two subspaces sum up a transformation.

- The [[null-space]] is the set of vectors taken to zero. It is the information that the matrix **loses**.
- The [[range-space]] is the set of everything that comes out. It is the span of the columns, and its dimension is the [[rank]].

The two dimensions complete each other, and this count is the central theorem of the subject [@axler2024; @zw805la]:

:::eq rank-nullity

Read it as a conservation law: each input dimension either survives in the output or is erased. In the example of the derivative, $3 = 1 + 2$: the constants are erased, and every polynomial of degree up to 1 comes out.

:::deep Proof
Take a basis $\mathbf{u}_1, \dots, \mathbf{u}_k$ of the null space and complete it to a basis of the whole space, with $\mathbf{w}_1, \dots, \mathbf{w}_r$. Then $k + r = n$.

The vectors $M\mathbf{w}_j$ span the range, because the $M\mathbf{u}_i$ are zero. And they are independent: if $\sum c_jM\mathbf{w}_j = \mathbf{0}$, then $\sum c_j\mathbf{w}_j$ is in the null space, so it is a combination of the $\mathbf{u}$. Since together they form a basis, all the $c_j$ are zero. So the range has dimension $r$.
:::

## The four subspaces

Every real $m \times n$ matrix of rank $r$ organizes two spaces, the input and the output, into two perpendicular parts each. With complex numbers, replace $M^T$ by $M^\dagger$. Gilbert Strang calls this the fundamental theorem of linear algebra [@strang1993]:

| Subspace | Lives in | Dimension | Perpendicular to |
| --- | --- | --- | --- |
| row space | input | $r$ | null space |
| null space | input | $n - r$ | row space |
| column space | output | $r$ | null space of $M^T$ |
| null space of $M^T$ | output | $m - r$ | column space |

The first perpendicularity is immediate: $M\mathbf{x} = \mathbf{0}$ says that each row times $\mathbf{x}$ gives zero. And the table hides a surprise: the number of independent rows always equals the number of independent columns.

:::idea Null space and leftover atoms
In a lattice with $N_A$ atoms of one type and $N_B$ of the other, where each atom hops only to the opposite type and all have the same energy, taken as zero, the Hamiltonian comes down to an $N_A \times N_B$ block and its adjoint. By the theorem, at least $|N_A - N_B|$ zero-energy states are left over. That is how the vacancy in graphene, in the chapter {ch:tb-beyond}, got its state: removing one atom unbalances the count by 1.
:::

## Changing basis

Put the vectors of the new basis in the columns of a matrix $B$. Then $B$ translates from new to old: if $\mathbf{c}$ are the new components, $\mathbf{v} = B\mathbf{c}$. To apply $M$ to a vector written in the new basis, translate, apply and translate back:

:::eq similarity

Read it from right to left. Two matrices linked in this way are [[similar-matrices|similar]]: they are the same action seen from two places.

:::steps A basis in which the matrix becomes diagonal
1. Take $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ and the basis $(1, 1)$, $(1, -1)$. Then $B = \begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
? The vectors of the new basis are the columns.
2. $\det B = -2$, and $B^{-1} = \tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
? It is the 2 × 2 formula: swap the diagonal, flip the signs, divide by $-2$.
3. $MB = \begin{pmatrix}3&1\\3&-1\end{pmatrix}$, and $B^{-1}MB = \begin{pmatrix}3&0\\0&1\end{pmatrix}$.
? Seen from this basis, the matrix only stretches each axis. Finding such bases is the subject of the chapter on eigenvalues.
:::

What does **not** change with the basis is what has physical meaning: the [[trace]], the [[determinant]], the [[rank]] and the [[eigenvalue|eigenvalues]]. The proof for the trace fits in one line: $\mathrm{tr}(B^{-1}MB) = \mathrm{tr}(MBB^{-1}) = \mathrm{tr}\,M$.

:::care Vectors and matrices change in different ways
The components of a vector change with $B^{-1}$, and the matrix with $B^{-1}$ on one side and $B$ on the other. Confusing $B$ with $B^{-1}$ is the most common error in changes of basis. The quick test: applied to the first column of the identity, $B$ must return the first vector of the new basis, written in the old one.
:::

## Exercises

1. Find the null space of $\begin{pmatrix}1&2&1\\2&5&3\\1&3&2\end{pmatrix}$.
2. A 4 × 7 matrix has rank 4. How many dimensions does it erase?
3. Write the matrix of the 90° rotation in the basis $(1, 1)$, $(1, -1)$.

:::deep Answers
1. The line spanned by $(1, -1, 1)$. The matrix has rank 2, and $3 - 2 = 1$.
2. Three: $7 - 4$.
3. The rotation takes $(1,1)$ to $(-1, 1) = -\mathbf{b}_2$ and $(1,-1)$ to $(1, 1) = \mathbf{b}_1$. The matrix is $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. The trace is still 0 and the determinant still 1.
:::

## Test what stayed

:::quiz
? A 5 × 5 matrix has a null space of dimension 2. What is its rank?
+ 3 | Right. The two dimensions add up to 5.
- 2 | That is the dimension of what is erased.
- 5 | Only if the null space were just zero.
? Which of these quantities depends on the basis?
- The trace | It is invariant.
- The determinant | It is invariant too.
+ The element $M_{12}$ | Exactly. It changes with the choice, and so it is not measured directly.
? What is in the columns of the change-of-basis matrix $B$?
- The old basis vectors written in the new basis | That is the inverse.
+ The new basis vectors written in the old one | Yes. That is why $\mathbf{v} = B\mathbf{c}$.
- The eigenvalues | They appear in the transformed matrix, if the basis is the right one.
:::
