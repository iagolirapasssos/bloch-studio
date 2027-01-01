---
lead: Ask an electronic structure program what it does, and the honest answer is short: it builds a matrix and works with it. This chapter explains what a matrix is, how to calculate with one, and which types you will meet, each with its name and its use.
- read a matrix by its columns and by its rows
- multiply matrices and say why the order matters
- use transpose, adjoint, trace and inverse
- recognize the special types of matrix and where they appear in physics
---
## A machine that transforms vectors

An $m \times n$ [[matrix]] is a table with $m$ rows and $n$ columns. It takes a [[vector]] with $n$ components and returns one with $m$:

:::eq matvec

The calculation can be read in two ways, and it is worth practising both.

- **By rows.** Output component $i$ is row $i$ times the vector. Element $M_{ij}$ is "how much of $j$ ends up in $i$". If $M_{ij} = 0$, the two do not talk. In tight binding, $M_{ij}$ will be how easily the electron hops from atom $j$ to atom $i$.
- **By columns.** The output is a combination of the columns, with weights given by the vector. In particular, $M(1, 0, \dots)$ is the first column. **The columns of a matrix say where the basis vectors go.**

$$\begin{pmatrix}2&1\\1&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix} = 4\begin{pmatrix}2\\1\end{pmatrix} + 5\begin{pmatrix}1\\3\end{pmatrix} = \begin{pmatrix}13\\19\end{pmatrix}$$

:::sim grid2d

Go through the six examples. Straight lines stay straight, parallel lines stay parallel and the origin does not move: that is what being [[linear-map|linear]] means. In symbols, $M(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha M\mathbf{u} + \beta M\mathbf{v}$. That is why knowing where two vectors go is enough to know where the whole plane goes.

## To multiply is to do one thing after another

Apply $B$ and then $A$. The result is also a matrix, and it is called $AB$:

:::eq matmul

The product only exists if the number of columns of $A$ equals the number of rows of $B$: an $m \times n$ times an $n \times p$ gives an $m \times p$.

:::steps The order matters
1. Take $A = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$, which turns by 90°, and $B = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, which reflects in the $x$ axis.
? Read the columns: $A$ takes $(1,0)$ to $(0,1)$ and $(0,1)$ to $(-1,0)$.
2. Element 1,1 of $AB$: row 1 of $A$ times column 1 of $B$, $0\cdot1 + (-1)\cdot0 = 0$. Doing all four, $AB = \begin{pmatrix}0&1\\1&0\end{pmatrix}$.
? Reflecting and then turning is a reflection in the diagonal $y = x$.
3. In the other order, $BA = \begin{pmatrix}0&-1\\-1&0\end{pmatrix}$, which is another reflection.
? Putting on the sock and then the shoe is not the same as the reverse.
4. The difference $AB - BA = \begin{pmatrix}0&2\\2&0\end{pmatrix}$ is called the [[commutator]], $[A, B]$.
? In quantum mechanics, it is the commutator that decides whether two quantities can be known at once.
:::

The product does not commute, but it is associative, $(AB)C = A(BC)$, and it distributes over the sum. Two traps do not exist with numbers but exist here: $AB$ can be zero without $A$ or $B$ being zero, and $AB = AC$ does not allow you to cancel $A$.

$$\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix} = \begin{pmatrix}0&0\\0&0\end{pmatrix}$$

:::deep Three other readings of the product
- **Columns:** column $j$ of $AB$ is $A$ applied to column $j$ of $B$.
- **Column times row:** $AB = \sum_k (\text{column } k \text{ of } A)(\text{row } k \text{ of } B)$, a sum of rank-1 matrices. This is the reading that gives the SVD and, in Dirac notation, the completeness relation.
- **Blocks:** split the matrices into blocks of matching sizes and multiply as if each block were a number, keeping the order. Programs use this to make good use of fast memory.
:::

:::story
By the definition, multiplying two 2 × 2 matrices costs 8 multiplications. In 1969, Volker Strassen showed that 7 are enough [@strassen1969]. Used on blocks, the trick makes the cost for large matrices grow as $N^{2.81}$ instead of $N^3$. In 2022, a reinforcement learning program found still shorter recipes for some sizes, such as 4 × 4 in two-element arithmetic [@fawzi2022]. Nobody knows the smallest possible exponent.
:::

## Transpose, adjoint and trace

Three operations on a single matrix appear everywhere.

- The **transpose** $M^T$ swaps rows and columns: $(M^T)_{ij} = M_{ji}$.
- The [[adjoint]] $M^\dagger$ does that and also conjugates: $(M^\dagger)_{ij} = M_{ji}^*$. It is the right transpose for complex numbers.
- The [[trace]] is the sum of the diagonal: $\mathrm{tr}\,M = \sum_i M_{ii}$.

They all reverse or rotate the order of a product:

:::eq adjoint-rules

:::deep Proof: the trace is cyclic
$\mathrm{tr}(AB) = \sum_i\sum_k A_{ik}B_{ki} = \sum_k\sum_i B_{ki}A_{ik} = \mathrm{tr}(BA)$. We only swapped the order of two sums of numbers.

One consequence: $\mathrm{tr}[A, B] = 0$ for finite matrices. So the relation $[x, p] = i\hbar$, whose right-hand side has a non-zero trace, **cannot** be obeyed by finite matrices. Position and momentum require infinite dimension.
:::

## The inverse

The [[inverse-matrix]] $M^{-1}$ undoes what $M$ did: $M^{-1}M = MM^{-1} = I$, where $I$ is the identity, with 1 on the diagonal and 0 elsewhere. Only square matrices can have an inverse, and not all of them do: one that flattens the plane into a line cannot be undone. In the 2 × 2 case there is a formula worth memorizing:

:::eq inverse2

Swap the diagonal, flip the sign of the rest and divide by the [[determinant]]. The inverse of a product also reverses the order, $(AB)^{-1} = B^{-1}A^{-1}$: to undo, start with the last step.

:::check
The inverse of $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ is $\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$, because the determinant is $2 - 1 = 1$. Check row 1 times column 1: $2\cdot1 + 1\cdot(-1) = 1$. Row 1 times column 2: $2\cdot(-1) + 1\cdot2 = 0$.
:::

## The dictionary of matrices

Come back to this table whenever a name appears. The proofs of the properties are in the next chapters.

| Type | Definition | What it guarantees | Where it appears |
| --- | --- | --- | --- |
| Diagonal | $M_{ij} = 0$ if $i \neq j$ | the eigenvalues are the diagonal itself | the Hamiltonian in the right basis |
| Triangular | zero below (or above) the diagonal | the determinant is the product of the diagonal | Gaussian elimination, LU |
| Symmetric | $M^T = M$ | if real, real eigenvalues | springs, stress, inertia |
| Hermitian | $M^\dagger = M$ | real eigenvalues, orthonormal basis | measurable quantities |
| Antisymmetric | $M^T = -M$ | zero diagonal | small rotations, magnetic field |
| Orthogonal | $M^TM = I$ | keeps lengths and angles | rotations and reflections of a crystal |
| Unitary | $M^\dagger M = I$ | keeps the probability | time evolution, change of basis |
| Projector | $P^2 = P = P^\dagger$ | eigenvalues 0 and 1 | measurement, occupied states |
| Permutation | a single 1 per row and column | it is orthogonal | identical particles |
| Nilpotent | $M^k = 0$ for some $k$ | all eigenvalues are 0 | operators that create and destroy electrons |
| Positive definite | $\mathbf{v}^\dagger M\mathbf{v} > 0$ for every $\mathbf{v} \neq \mathbf{0}$ | positive eigenvalues | overlap $S$, stability |
| Tridiagonal | only three diagonals | eigenvalues quick to find | chain of atoms, well on a grid |
| Circulant | each row is the previous one shifted | plane waves are the eigenvectors | ring of atoms, Bloch’s theorem |
| Stochastic | elements $\ge 0$, columns add up to 1 | one eigenvalue is 1 | Markov chains |
| Sparse | almost everything is zero | cost grows with $N$, not $N^2$ | tight binding with many atoms |

:::idea Every matrix has a Hermitian part
Any square matrix is a unique sum $M = A + iB$, with $A = (M + M^\dagger)/2$ and $B = (M - M^\dagger)/2i$ both Hermitian. It is the analogue of splitting a complex number into its real and imaginary parts. Hermitian matrices play the role of the real numbers, and unitary ones that of the numbers of modulus 1.
:::

## On the computer

```python
import numpy as np
A = np.array([[0, -1], [1, 0]])
B = np.array([[1, 0], [0, -1]])
print(A @ B)              # produto de matrizes
print(A * B)              # cuidado: isto multiplica elemento a elemento
print(A.conj().T)         # adjunta
print(np.trace(A @ B), np.trace(B @ A))
print(np.linalg.inv(A))
```

The most common slip is using `*` instead of `@`. The program does not complain, and the result is silently wrong.

## Exercises

1. Show that the matrix that turns by $\theta$, with columns $(\cos\theta, \sin\theta)$ and $(-\sin\theta, \cos\theta)$, is orthogonal.
2. If $A$ and $B$ are Hermitian, when is $AB$ Hermitian too?
3. Calculate $\begin{pmatrix}1&1\\0&1\end{pmatrix}^{10}$.

:::deep Answers
1. The product of the transpose with the matrix has $\cos^2\theta + \sin^2\theta = 1$ on the diagonal and $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$ off it.
2. $(AB)^\dagger = B^\dagger A^\dagger = BA$. It equals $AB$ only when the two commute.
3. $\begin{pmatrix}1&10\\0&1\end{pmatrix}$. Write the matrix as $I + N$, with $N^2 = 0$: then $(I + N)^{10} = I + 10N$.
:::

:::story
The word "matrix" is James Sylvester's, and the rules of calculation were organized by Arthur Cayley in 1858 [@cayley1858]. In 1925, Werner Heisenberg arrived at a strange multiplication, in which the order mattered, while trying to calculate light intensities [@heisenberg1925]. Max Born recognized in it the matrices he had learned as a student, and with Pascual Jordan he wrote the first complete quantum mechanics in that language [@bornjordan1925].
:::

## Test what stayed

:::quiz
? The second column of a 2 × 2 matrix is (3, 4). What does that say?
+ That (0, 1) is taken to (3, 4) | Right. The columns are where the basis vectors go.
- That (3, 4) is an eigenvector | That depends on the whole matrix.
- That the determinant is 12 | The determinant mixes the two columns.
? What is the adjoint of $ABC$?
- $A^\dagger B^\dagger C^\dagger$ | The order has to be reversed.
+ $C^\dagger B^\dagger A^\dagger$ | Exactly. It also holds for the transpose and the inverse.
- $CBA$ | Each factor still has to be conjugated.
? A matrix is both Hermitian and unitary. What eigenvalues can it have?
- Any real number | The unitary part requires modulus 1.
+ Only 1 and −1 | Yes: real and of modulus 1. The Pauli matrices are like that.
- Only 0 and 1 | Those belong to a projector.
:::
