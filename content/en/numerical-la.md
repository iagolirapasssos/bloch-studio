---
lead: A materials calculation spends almost all its time finding eigenvalues of matrices. This chapter opens the box: how the computer rounds, why it never solves the characteristic polynomial, and how to find 50 states of a matrix with a million rows without writing it down.
- explain rounding error and avoid the dangerous cases
- describe the power method, QR and Lanczos
- choose between diagonalizing everything and looking for a few states
- recognize these methods in the input of a DFT program
---
## The computer rounds

A real number in the computer has 53 binary digits, about 16 decimal ones. The relative error of each operation is at most $1.1\times10^{-16}$ [@goldberg1991]. It seems like nothing, but the number 0.1 already does not fit exactly, and that is why $0.1 + 0.2$ gives $0.30000000000000004$.

The danger is subtracting nearly equal numbers. If two numbers agree in 12 digits, the difference has only 4 reliable ones. DFT energies are like that: the total energy of silicon is hundreds of electronvolts, and what matters are differences of thousandths. That is why such tight convergence is asked for.

Two separate questions decide whether a result is any good:

- **Is the problem sensitive?** The [[condition-number]] answers, and no program changes that.
- **Is the algorithm stable?** A good algorithm returns the exact answer to a problem almost equal to yours.

For Hermitian matrices there is excellent news: the eigenvalues are always well conditioned. An error of size $\epsilon$ in the matrix shifts each eigenvalue by at most $\epsilon$.

## The power method

The simplest idea: multiply any vector by $H$ many times, always normalizing. In the basis of eigenvectors, component $n$ is multiplied by $\lambda_n$ each time. After $k$ steps, that of the eigenvalue largest in modulus dominates, and the rest shrinks as

:::eq power-method

If the two largest are 1 and 0.99, gaining two digits takes 460 steps. The remedy is to change the matrix: in $(H - \sigma I)^{-1}$, the eigenvalues are $1/(\lambda - \sigma)$, and the one closest to $\sigma$ becomes gigantic. This is inverse iteration, which with a good $\sigma$ converges in two or three steps.

## All the eigenvalues: the QR method

To find them all at once, factor $A_k = Q_kR_k$ and multiply in the reverse order:

:::eq qr-iteration

Each step is an orthogonal change of basis, so the eigenvalues do not change. And the matrix gradually becomes diagonal. In practice, one first reduces $A$ to a tridiagonal form, with only three diagonals, and then iterates on it with shifts. The total cost is about $10n^3$ operations: with $n = 1000$, seconds on an ordinary computer, and with $n = 100\,000$, a million times more. The history of these methods is well told in a review by Gene Golub and Henk van der Vorst [@golub2000].

:::check
Take $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. One QR step gives $\begin{pmatrix}2.8&0.6\\0.6&1.2\end{pmatrix}$, and the second $\begin{pmatrix}2.976&0.220\\0.220&1.024\end{pmatrix}$. The trace is still 4, and the diagonal walks towards 3 and 1.
:::

## A few states of a huge matrix

A tight-binding model with a million atoms has a matrix of $10^{12}$ elements, almost all zero. Only the non-zeros are stored, in a [[sparse-matrix]], and a single operation is done with it: multiplying by a vector. From it come the vectors $v, Hv, H^2v, \ldots$, which span the [[krylov-space]].

The power method uses only the last of them and throws the rest away. Cornelius Lanczos proposed in 1950 to use them all [@lanczos1950]: look for the best vector **inside** that space, by the variational principle. If the vectors are orthogonalized as they appear, the matrix in that basis comes out tridiagonal:

:::eq lanczos-eq

:::sim krylov

Notice that the ends of the spectrum converge first, and that an isolated level converges much faster than crowded ones. The odd atom of the simulation puts a level outside the band, at $-\sqrt{13} = -3.6056$, and 20 steps give more than six digits. Set its energy to zero: in the perfect chain, 40 steps give $-1.9987$ against $-1.9998$. The middle is the hardest, and those who want states inside a gap use shifted iteration.

:::deep The defect of Lanczos and how it is mended
In exact arithmetic, the vectors would stay orthogonal forever. With rounding, as soon as an eigenvalue converges its direction reappears, and false copies of the same eigenvalue turn up, the "ghosts". The cure is to reorthogonalize the new vectors against the old ones, or to restart now and then with the best vectors found. That is what the ARPACK library does, behind SciPy’s `eigsh`.
:::

## Davidson and DFT programs

In 1975, Ernest Davidson improved the recipe for matrices in which the diagonal dominates, like those of chemistry [@davidson1975]. Instead of adding $Hv$, one calculates the residual $r = (H - \theta)v$, which says what is still wrong, and divides each component by $\theta - H_{ii}$, a cheap estimate of the correction.

:::eq davidson-eq

Plane waves of high kinetic energy have a large diagonal, and the recipe fits DFT like a glove. When you meet `diagonalization = 'david'` in a Quantum ESPRESSO input, or "blocked Davidson" in a VASP output, this is what it is about. The choice between methods changes the time, not the answer. If the answer changes, some convergence criterion is too loose.

## What to use, and when

| Problem | Size | Method | SciPy / NumPy |
| --- | --- | --- | --- |
| $A\mathbf{x} = \mathbf{b}$ | up to ~10,000 | LU | `numpy.linalg.solve` |
| $A\mathbf{x} = \mathbf{b}$, sparse and positive | millions | conjugate gradient | `scipy.sparse.linalg.cg` |
| all states | up to ~10,000 | tridiagonal + QR or divide and conquer | `numpy.linalg.eigh` |
| $H\mathbf{c} = ES\mathbf{c}$ | up to ~10,000 | Cholesky and then the above | `scipy.linalg.eigh(H, S)` |
| a few states | millions | Lanczos, Davidson | `scipy.sparse.linalg.eigsh` |
| least squares | any | QR or SVD | `numpy.linalg.lstsq` |

The limits in the middle column are an order of magnitude for a desktop computer. The rule that always holds: use `eigh`, not `eig`, if the matrix is Hermitian. It is faster, and returns real eigenvalues in order and orthogonal eigenvectors.

```python
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sla
n = 1_000_000                      # um milhão de átomos em fila
H = sp.diags([-1.0, -1.0], [-1, 1], shape=(n, n), format="csr")
print(H.nnz)                       # só 1 999 998 números guardados
E, u = sla.eigsh(H[:2000, :2000], k=3, which="SA")
print(E)                           # três menores; exato: -2 cos(mπ/2001)
```

## Exercises

1. For small $x$, why is $1 - \cos x$ bad on the computer, and which formula equal to it is good?
2. How many multiplications by $H$ does the power method need to reduce the error a thousand times if $|\lambda_2/\lambda_1| = 0.9$?
3. A Hermitian matrix with $n = 20\,000$ takes 10 minutes to diagonalize. Estimate the time for $n = 40\,000$.

:::deep Answers
1. It subtracts two nearly equal numbers. Use $2\sin^2(x/2)$. With $x = 10^{-8}$, the first gives 0 and the second $5\times10^{-17}$.
2. $0.9^k = 10^{-3}$ gives $k = 66$.
3. The cost grows as $n^3$: 8 times more, 80 minutes, and 4 times more memory.
:::

## Test what stayed

:::quiz
? You want the 20 lowest states of a system with 500 thousand orbitals. What to use?
- Diagonalize the whole matrix | It would have 250 billion elements.
+ Lanczos or Davidson with a sparse matrix | Right. One only needs to know how to multiply by a vector.
- Find the roots of the characteristic polynomial | It is unstable already for matrices of size 20.
? Why is subtracting nearly equal numbers dangerous?
+ The common digits cancel, and those with error remain | Exactly. The absolute error is the same, and the relative one shoots up.
- The computer cannot subtract | Each subtraction is done with 16 digits.
- The result becomes negative | The sign is not the problem.
? Two diagonalization methods gave different energies in the same DFT calculation. What to think?
- One of them has better physics | Both solve the same equation.
- It is normal, just take the average | The average of two unconverged numbers is not converged.
+ Convergence is loose in at least one | Yes. Tighten the criterion until they agree.
:::
