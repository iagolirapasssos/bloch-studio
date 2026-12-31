---
lead: Factoring a number reveals what it is made of. So does factoring a matrix. This chapter gathers the factorizations that every scientific program uses, and lingers on the most powerful one, the singular value decomposition, which works for any matrix.
- choose the right factorization for each problem
- explain the SVD as rotation, scaling and rotation
- approximate a matrix by another of lower rank
- calculate the condition number and say what it threatens
---
## The map of factorizations

| Name | Form | Requires | Used for |
| --- | --- | --- | --- |
| LU | $PA = LU$ | square | solving $A\mathbf{x} = \mathbf{b}$ |
| Cholesky | $A = LL^\dagger$ | Hermitian and positive | the same, at half the cost; $H\mathbf{c} = ES\mathbf{c}$ |
| QR | $A = QR$ | any | least squares, orthogonalizing, eigenvalues |
| Spectral | $A = U\Lambda U^\dagger$ | normal: $AA^\dagger = A^\dagger A$ | energies and states, matrix functions |
| Schur | $A = UTU^\dagger$ | square | eigenvalues of matrices without symmetry |
| SVD | $A = U\Sigma V^\dagger$ | nothing | rank, compression, entanglement |
| Polar | $A = UP$ | square | separating rotation from strain |

Here $L$ is lower triangular, $R$ and $T$ are upper triangular, $P$ in $PA$ is a permutation and, in the polar form, $P$ is positive. The matrices $U$, $V$ and $Q$ have orthonormal columns.

:::steps Cholesky by hand
1. Take $A = \begin{pmatrix}4&2\\2&5\end{pmatrix}$ and look for $L = \begin{pmatrix}a&0\\b&c\end{pmatrix}$ with $LL^T = A$.
? It is the triangular square root of a positive matrix.
2. $LL^T = \begin{pmatrix}a^2&ab\\ab&b^2 + c^2\end{pmatrix}$. So $a = 2$, $b = 1$ and $c = \sqrt{5 - 1} = 2$.
? It is solved in order, without going back.
3. If there were a 0.5 in place of the 5, one would need $\sqrt{0.5 - 1}$.
? The root of a negative number reveals that the matrix is not positive. It is the test that programs use.
:::

## The singular value decomposition

Eigenvalues ask for a square, well-behaved matrix. The [[svd]] asks for nothing: **every** matrix, of any shape, is a rotation, a scaling along the axes and another rotation [@axler2024; @strang1993]:

:::eq svd-eq

The numbers $\sigma_i \ge 0$, in decreasing order, are the singular values. The second form says it all: the matrix is a sum of simple terms, each a column times a row, and the most important comes first. The rank is the number of non-zero $\sigma_i$.

:::deep Where it comes from
The matrix $A^\dagger A$ is Hermitian, and its eigenvalues are not negative, because $\langle v|A^\dagger Av\rangle = \|Av\|^2$. Take its orthonormal basis of eigenvectors $v_i$, with eigenvalues $\sigma_i^2$, and define $u_i = Av_i/\sigma_i$ when $\sigma_i \neq 0$.

The $u_i$ are orthonormal too: $\langle u_i|u_j\rangle = \langle v_i|A^\dagger Av_j\rangle/(\sigma_i\sigma_j) = \delta_{ij}$. So $Av_i = \sigma_iu_i$ for all $i$, and multiplying by $\sum_i v_iv_i^\dagger = I$ gives the sum.
:::

:::steps The SVD of a small matrix
1. Take $A = \begin{pmatrix}3&0\\4&5\end{pmatrix}$. Calculate $A^TA = \begin{pmatrix}25&20\\20&25\end{pmatrix}$.
? A matrix without symmetry became a symmetric one.
2. The eigenvalues are $45$ and $5$. So $\sigma_1 = 3\sqrt5 = 6.71$ and $\sigma_2 = \sqrt5 = 2.24$.
? The product is $15$, equal to the modulus of the determinant.
3. $v_1 = (1, 1)/\sqrt2$ and $u_1 = Av_1/\sigma_1 = (3, 9)/(\sqrt2\cdot3\sqrt5) = (1, 3)/\sqrt{10}$.
? The circle of radius 1 becomes an ellipse with semi-axes 6.71 and 2.24, and $u_1$ is the direction of the larger one.
:::

Compare with the eigenvalues of this same matrix, which are 3 and 5. They are not the same numbers: eigenvalues and singular values coincide only when the matrix is Hermitian and positive.

## Throwing away what carries no weight

Cut the sum after the first $r$ terms. What remains is the **best** possible matrix of rank $r$, a result of Carl Eckart and Gale Young from 1936 [@eckart1936]. The error is what was cut:

:::eq eckart-young

:::sim lowrank

With a single term, the perfect crystal appears: the square lattice is a column times a row. The rotated grain and the vacancy need more terms, because they spoil the order. The same idea compresses images, cleans noise from measurements and stores many-body quantum states in tensor networks.

For huge matrices, computing the whole SVD is expensive. Since the 2000s, chance has been put to work: multiply the matrix by a few random vectors, and the result already reveals the most important directions. The cost falls from $O(mnr)$ to $O(mn\log r)$ [@halko2011].

## Solving what has no solution

The SVD also gives an inverse to those that have none. The [[pseudo-inverse]] replaces each $\sigma_i$ by $1/\sigma_i$ and leaves the zeros at zero:

:::eq pinv

The vector $\mathbf{x} = A^+\mathbf{b}$ is always a good answer: if there is one solution, it is that one; if there is none, it is the least-squares one; if there are infinitely many, it is the shortest.

## The number that warns of danger

The [[condition-number]] is the ratio of the largest to the smallest singular value:

:::eq condition

It says how much an error on the right-hand side can grow in the answer. If $\kappa = 10^6$, up to 6 of the 16 digits kept by the computer are lost. Orbitals that are too similar make the matrix $S$ have a huge $\kappa$, and that is the "linear dependence" warning that chemistry programs give when the basis is too large.

:::check
The matrix $\begin{pmatrix}1&1\\1&1.0001\end{pmatrix}$ has determinant $0.0001$ and $\kappa \approx 4\times10^4$. With $\mathbf{b} = (2, 2)$ the solution is $(2, 0)$. With $\mathbf{b} = (2;\ 2.0001)$, it is $(1, 1)$. Changing the fourth decimal of one number changed the answer completely.
:::

## Exercises

1. What are the singular values of a unitary matrix?
2. Find the pseudo-inverse of the column $\begin{pmatrix}3\\4\end{pmatrix}$.
3. How many numbers are needed to store a $1000 \times 1000$ matrix of rank 10?

:::deep Answers
1. All equal to 1, because $U^\dagger U = I$. The condition number is 1, the best possible.
2. $\sigma = 5$, $u = (3, 4)/5$, $v = 1$. So $A^+ = (3, 4)/25$, and $A^+A = (9 + 16)/25 = 1$.
3. $10\,(1000 + 1000 + 1) = 20\,010$, instead of a million.
:::

## Test what stayed

:::quiz
? Which matrices have an SVD?
- Only square ones | It is eigenvalues that ask for that.
- Only Hermitian ones | Those have even more: a single basis.
+ All of them | Right. Of any shape and rank.
? The condition number of your matrix is $10^{14}$. What to expect of the solution?
+ Only one or two reliable digits | Exactly. Of the 16 digits, up to 14 are lost.
- Nothing special | Such high numbers are a serious warning.
- That there is no solution | It exists, but it is very sensitive.
? Why does the perfect crystal in the simulation fit in a single term?
- Because it has few atoms | The number of atoms does not matter.
+ Because the density is a pattern in x times a pattern in y | Yes. A column times a row has rank 1.
- Because the picture is small | A photo of the same size would need many.
:::
