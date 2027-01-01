---
lead: Finding the currents of a circuit, the forces in a bridge or the coefficients of an orbital is always the same task: solving a system of linear equations. Here you learn to write it as a single matrix equation, to solve it by hand, and to say, before finishing, whether a solution exists.
- write a system as $A\mathbf{x} = \mathbf{b}$
- solve by Gaussian elimination
- predict from the rank whether there is one, no, or infinitely many solutions
- solve equations in which the unknown is a matrix
---
## Many equations in one

This system has three equations and three unknowns:

$$\begin{aligned} 2x + y - z &= 8\\ -3x - y + 2z &= -11\\ -2x + y + 2z &= -3 \end{aligned}$$

Separate the coefficients, the unknowns and the right-hand side, and it becomes one line:

:::eq axb

There are two ways to look at it [@strang]. **By rows**, each equation is a plane, and the solution is the point where the three planes meet. **By columns**, the question is: which combination of the columns of $A$ gives $\mathbf{b}$? The second is the more useful. It says at once that **a solution exists exactly when $\mathbf{b}$ is in the span of the columns**.

## Gaussian elimination

Three operations on the rows do not change the solution: swapping two rows, multiplying a row by a non-zero number, and adding to a row a multiple of another [@hefferon]. With them, turn the matrix into a staircase, with zeros underneath. Then climb back up, solving.

:::sim elim

:::steps The system above, by hand
1. Write the augmented matrix $\left(\begin{array}{rrr|r}2&1&-1&8\\-3&-1&2&-11\\-2&1&2&-3\end{array}\right)$.
? The letters take no part in the calculation. Only the numbers matter, each in its place.
2. Add 3/2 of row 1 to row 2, and add row 1 to row 3: $\left(\begin{array}{rrr|r}2&1&-1&8\\0&\tfrac12&\tfrac12&1\\0&2&1&5\end{array}\right)$.
? The number 2 in the corner is the first [[pivot]]. The factors were chosen to clear what is below it.
3. Subtract 4 times row 2 from row 3: $\left(\begin{array}{rrr|r}2&1&-1&8\\0&\tfrac12&\tfrac12&1\\0&0&-1&1\end{array}\right)$.
? The staircase is ready. The last row has a single unknown.
4. Climb: $z = -1$; $\tfrac12y + \tfrac12z = 1$ gives $y = 3$; $2x + y - z = 8$ gives $x = 2$.
? It is called back substitution. Check with the second original equation: $-6 - 3 - 2 = -11$.
:::

In the simulation, open "Zero pivot". The first element is 0, and one cannot divide by it. The way out is to swap rows. Programs always swap, choosing the largest number in the column, because a tiny pivot amplifies rounding errors.

:::care A small pivot ruins the calculation
Solve $10^{-4}x + y = 1$ and $x + y = 2$ keeping only three digits. The right answer is $x \approx 1$ and $y \approx 1$. Using $10^{-4}$ as the pivot, the factor is $10^4$, the second row becomes $-10^4y = -10^4$, which gives $y = 1$ and, going back, $x = 0$. Wrong by 100%. If the rows are swapped first, all goes well.
:::

## One, none or infinitely many

The number of pivots is the [[rank]] of the matrix, $r$. It counts how many equations say something new and, together with the right-hand side, decides everything:

| Situation | Sign in the staircase | Solutions |
| --- | --- | --- |
| rank equal to the number of unknowns, with no contradiction | a pivot in each column | one |
| row $0 = c$, with $c \neq 0$ | the right-hand side contradicts the rows | none |
| columns without a pivot, no contradiction | $n - r$ free unknowns | infinitely many |

Compare "Infinitely many" and "None" in the simulation: the matrix is the same, and only the last number on the right-hand side changes from 5 to 6.

When there are infinitely many solutions, they always have the same shape: **one particular solution plus all the solutions of $A\mathbf{x} = \mathbf{0}$** [@strang1993].

:::eq general-solution

:::check
In the "Infinitely many" case, the final staircase says $x - z = 2$ and $y + z = 1$. With $z$ free, $(x, y, z) = (2, 1, 0) + z\,(1, -1, 1)$. The vector $(1, -1, 1)$ solves the system with zeros on the right-hand side. Check in the first row: $1 - 2 + 1 = 0$.
:::

:::idea The system with zero on the right is the one that matters in quantum mechanics
$A\mathbf{x} = \mathbf{0}$ always has the solution $\mathbf{x} = \mathbf{0}$, which is of no use. It has another only if $A$ has no inverse. The Schrödinger equation in matrix form is $(H - E)\mathbf{c} = \mathbf{0}$, so the allowed energies are the values of $E$ that **spoil** the matrix $H - E$. The chapter {ch:eigenvalues} starts from there.
:::

## Solving without inverting

If $A$ has an inverse, the solution is $\mathbf{x} = A^{-1}\mathbf{b}$. It looks good on paper. In practice the inverse is almost never calculated, because it costs more and errs more. What is stored are the steps of the elimination. They form two triangular matrices:

:::eq lu

$U$ is the staircase. $L$ stores the factors used, with 1 on the diagonal. For our system:

$$\begin{pmatrix}2&1&-1\\-3&-1&2\\-2&1&2\end{pmatrix} = \begin{pmatrix}1&0&0\\-\tfrac32&1&0\\-1&4&1\end{pmatrix}\begin{pmatrix}2&1&-1\\0&\tfrac12&\tfrac12\\0&0&-1\end{pmatrix}$$

With $L$ and $U$ ready, each new right-hand side costs only two substitutions: go down in $L\mathbf{y} = \mathbf{b}$, go up in $U\mathbf{x} = \mathbf{y}$. Factoring costs about $\tfrac23n^3$ operations, and each solution about $2n^2$. For $n = 1000$, that is 670 million against 2 million.

## Equations in which the unknown is a matrix

The same reasoning solves equations with whole matrices. There is only one rule: **always multiply on the same side, in both members**.

| Equation | Solution | Care |
| --- | --- | --- |
| $AX = B$ | $X = A^{-1}B$ | $BA^{-1}$ is wrong |
| $XA = B$ | $X = BA^{-1}$ | it is $A^TX^T = B^T$ in disguise |
| $AXB = C$ | $X = A^{-1}CB^{-1}$ | each inverse on its own side |
| $X = A + BX$ | $X = (I - B)^{-1}A$ | gather the $X$ on the left |
| $AX + XB = C$ | system of $n^2$ equations (Sylvester) | $X$ cannot be isolated |

:::steps Solving $AX = B$ and finding the inverse
1. Take $A = \begin{pmatrix}1&2\\3&5\end{pmatrix}$ and look for $X$ with $AX = I$. Write $\left(\begin{array}{rr|rr}1&2&1&0\\3&5&0&1\end{array}\right)$.
? These are two systems with the same matrix. The two right-hand columns go through the elimination together.
2. Row 2 minus 3 times row 1: $\left(\begin{array}{rr|rr}1&2&1&0\\0&-1&-3&1\end{array}\right)$.
? The pivot $-1$ shows that the matrix has an inverse.
3. Change the sign of row 2 and subtract twice it from row 1: $\left(\begin{array}{rr|rr}1&0&-5&2\\0&1&3&-1\end{array}\right)$.
? When the left becomes the identity, the right is the inverse. The 2 × 2 formula gives the same, with determinant $-1$.
:::

## A circuit, from the drawing to the answer

Two loops share a $2\ \Omega$ resistor. The first has another $4\ \Omega$ and a $10\ \mathrm{V}$ battery. The second has another $3\ \Omega$ and a $5\ \mathrm{V}$ battery against the direction of the current. The loop law gives

$$\begin{pmatrix}6&-2\\-2&5\end{pmatrix}\begin{pmatrix}I_1\\I_2\end{pmatrix} = \begin{pmatrix}10\\-5\end{pmatrix} \;\Rightarrow\; \begin{pmatrix}I_1\\I_2\end{pmatrix} = \frac{1}{26}\begin{pmatrix}5&2\\2&6\end{pmatrix}\begin{pmatrix}10\\-5\end{pmatrix} = \begin{pmatrix}1.54\\-0.38\end{pmatrix}\ \mathrm{A}$$

The negative sign only says that the second current flows opposite to what was assumed. Notice the shape of the matrix: on the diagonal, the sum of the resistances of each loop; off it, the shared resistance, with the sign changed. It is symmetric. The Hamiltonian of a molecule looks the same, with atomic energies on the diagonal and bonds off it.

```python
import numpy as np, scipy.linalg as la
A = np.array([[2., 1, -1], [-3, -1, 2], [-2, 1, 2]])
b = np.array([8., -11, -3])
print(np.linalg.solve(A, b))          # [ 2.  3. -1.]
fator = la.lu_factor(A)               # fatora uma vez
print(la.lu_solve(fator, b))          # e reusa para cada b
print(np.linalg.matrix_rank(A))       # 3
```

## Exercises

1. For which value of $k$ does the system $x + 2y = 3$, $2x + ky = 7$ have no solution?
2. Solve $x + y + z = 6$, $y + z = 5$, $x - z = -2$.
3. Isolate $X$ in $2X + AX = B$.

:::deep Answers
1. $k = 4$. Elimination gives $(k - 4)y = 1$, which is impossible when $k = 4$.
2. First minus second: $x = 1$. Third: $z = 3$. Second: $y = 2$.
3. $X = (2I + A)^{-1}B$. The number 2 becomes $2I$, because a number cannot be added to a matrix.
:::

## Test what stayed

:::quiz
? A system has 5 unknowns and rank 3, with no contradiction. How many unknowns are free?
+ 2 | Right. It is 5 − 3.
- 3 | That is the number of pivots.
- None | Rank 5 would be needed.
? You will solve $A\mathbf{x} = \mathbf{b}$ for a thousand vectors $\mathbf{b}$. What to do?
- Redo the elimination a thousand times | The same factors would be recomputed.
+ Factor A = LU once and do two substitutions per vector | Exactly. The expensive part is done only once.
- Compute the inverse, which is more accurate | It costs more and is usually less accurate.
? In $XA = B$, with $A$ invertible, what is $X$?
- $A^{-1}B$ | That solves $AX = B$.
+ $BA^{-1}$ | Yes. $A$ is on the right, and the inverse goes in from the right.
- $B/A$ | Division of matrices is not defined, because the side matters.
:::
