---
lead: A single number says whether a matrix can be undone, how much it stretches volumes, and whether a set of vectors is independent. The same number, written with orbitals instead of numbers, keeps two electrons from occupying the same state.
- calculate 2 × 2, 3 × 3 and larger determinants
- explain the determinant as a volume factor with a sign
- use the properties to avoid long calculations
- connect the determinant to the Pauli principle
---
## Area with a sign

A 2 × 2 matrix takes the square of side 1 to a parallelogram. Its area is the [[determinant]]:

:::eq det2

:::sim grid2d

Compare the examples. The rotation has determinant 1: it turns without changing area. So does the shear, because it only pushes. The reflection has $-1$: the area is the same, but the letter F has been turned over. In the projection, the square was flattened into a segment, the area is zero and **there is no way back**.

:::idea The question the determinant answers
$\det M \neq 0$ means, all at once: $M$ has an inverse, the columns are independent, the rank is maximal and $M\mathbf{x} = \mathbf{b}$ has a single solution. $\det M = 0$ denies it all at one stroke.
:::

## Three properties that define it all

The determinant is the **only** function of the columns that obeys three rules [@axler2024]:

- **It is linear in each column.** Doubling one column doubles the volume.
- **It changes sign when two columns swap places.** That is why it is zero when two columns are equal: swapping them changes nothing, and the only number equal to its opposite is zero.
- **The identity has determinant 1.** The cube of side 1 has volume 1.

From them comes the general formula, a sum over all permutations $\pi$ of the numbers from 1 to $n$:

:::eq leibniz

The sign is $+1$ if the permutation takes an even number of swaps and $-1$ if odd. For $n = 3$ there are 6 terms. For $n = 20$ there are $2.4\times10^{18}$. Nobody calculates this way, but the formula reappears whole in the physics of electrons.

## How to calculate it

**By cofactors**, for small matrices or ones with many zeros. Choose a row, multiply each element by the determinant of what is left after crossing out its row and column, and alternate the signs $+\,-\,+$:

$$\begin{aligned}\det\begin{pmatrix}2&1&-1\\-3&-1&2\\-2&1&2\end{pmatrix} &= 2\begin{vmatrix}-1&2\\1&2\end{vmatrix} - 1\begin{vmatrix}-3&2\\-2&2\end{vmatrix} + (-1)\begin{vmatrix}-3&-1\\-2&1\end{vmatrix} \\ &= 2(-4) - (-2) - (-5) = -1\end{aligned}$$

**By elimination**, for all the others. Adding to a row a multiple of another does not change the determinant, swapping two rows changes the sign, and the determinant of a triangular matrix is the product of the diagonal:

:::check
In the chapter {ch:linear-systems}, this same matrix became a staircase with pivots $2$, $\tfrac12$ and $-1$, without swaps. The product is $-1$, equal to the cofactor result.
:::

## What to do with products and sums

:::eq det-rules

The first rule is almost obvious from geometry: if $B$ multiplies volumes by 3 and $A$ by 2, doing both multiplies by 6. The others follow from it. The last one deserves attention: **there is no rule for the sum**, and $\det(A + B)$ is not $\det A + \det B$ [@hefferon].

:::steps Using properties instead of brute force
1. Calculate $D = \det\begin{pmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{pmatrix}$.
? This is the Vandermonde determinant. It appears when fitting a polynomial to points.
2. If $a = b$, two columns become equal and $D = 0$. The same holds for $a = c$ and $b = c$.
? So $D$ is divisible by $(b-a)$, by $(c-a)$ and by $(c-b)$.
3. $D$ has degree 3, and so does the product of the three factors. So $D = K(b-a)(c-a)(c-b)$.
? The diagonal term is $b\,c^2$, with coefficient 1, and in the product it also appears with 1. So $K = 1$.
:::

## Cramer’s rule and the inverse from cofactors

The solution of $A\mathbf{x} = \mathbf{b}$ can be written with determinants alone. Let $A_i$ be the matrix $A$ with column $i$ replaced by $\mathbf{b}$:

:::eq cramer

The inverse too: $A^{-1} = C^T/\det A$, where $C$ is the matrix of cofactors. These formulas are excellent for **proving** and dreadful for calculating: for $n = 10$, elimination is more than a hundred thousand times faster than Cramer by cofactors. Use Cramer for 2 × 2, for 3 × 3 and when there are letters instead of numbers.

:::deep Why Cramer’s rule works
Write $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \dots$, where $\mathbf{a}_j$ are the columns of $A$. Put $\mathbf{b}$ in place of column 1 and use linearity:

$$\det(\mathbf{b}, \mathbf{a}_2, \dots) = x_1\det(\mathbf{a}_1, \mathbf{a}_2, \dots) + x_2\det(\mathbf{a}_2, \mathbf{a}_2, \dots) + \dots = x_1\det A$$

All the terms except the first have two equal columns and vanish.
:::

## The determinant and electrons

Here mathematics meets chemistry. Swapping two electrons must flip the sign of the wave function, and that is the [[pauli-principle]]. The determinant does this for free. Heisenberg and Dirac had already written this in 1926. In 1929, John Slater made the determinant the tool for several electrons, and it took his name [@slater1929]:

:::eq slater2

Each row is an electron, each column is an orbital. Swapping the electrons swaps the rows, and the sign flips. Putting both in the same orbital makes two columns equal, and the wave function is zero: the situation does not exist. The chapter {ch:identical-particles} uses this all the time.

The volume of a crystal cell is also a determinant, with the three lattice vectors as columns: $V_c = |\det(\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3)|$.

## Exercises

1. A 3 × 3 matrix has determinant 5. What is that of $2A$? And of $A^{-1}$?
2. Show that an orthogonal matrix has determinant $\pm1$.
3. The primitive vectors of the fcc lattice are $\frac{a}{2}(0,1,1)$, $\frac{a}{2}(1,0,1)$ and $\frac{a}{2}(1,1,0)$. What is the volume of the cell?

:::deep Answers
1. $2^3\cdot5 = 40$, because each of the three columns doubles. That of the inverse is $1/5$.
2. From $M^TM = I$ comes $(\det M)^2 = 1$. The $+$ sign is a rotation, and the $-$ a reflection, alone or combined with a rotation, like inversion.
3. The determinant of the integers is 2, and the factor is $(a/2)^3$. So $V = a^3/4$: a quarter of the cube, as expected for four points per cube.
:::

## Test what stayed

:::quiz
? $\det A = 0$. What can be said about $A\mathbf{x} = \mathbf{0}$?
- It has no solution | The zero vector is always a solution.
- It has only the zero solution | That holds when the determinant is not zero.
+ It has infinitely many solutions | Right. That is the condition that gives the energies in quantum mechanics.
? What does swapping two rows of a matrix do to the determinant?
+ It changes the sign | Exactly. It is the same rule that the swap of two electrons obeys.
- Nothing | That is what happens when a multiple of one row is added to another.
- It becomes zero | Zero would require dependent rows.
? $\det A = 2$ and $\det B = 3$, 2 × 2 matrices. What is $\det(A + B)$?
- 5 | The determinant does not respect sums.
- 6 | That is the one of the product AB.
+ It cannot be known | Yes. It depends on the matrices, not only on their determinants.
:::
