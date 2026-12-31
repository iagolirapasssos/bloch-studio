---
lead: A matrix can turn, stretch and mix everything. But there are directions along which it only stretches. Finding them means discovering the notes of a string, the modes of a building, the most important page of the internet and the energies of an electron.
- find eigenvalues and eigenvectors of 2 × 2 and 3 × 3 matrices
- diagonalize a matrix and use it to calculate powers
- solve coupled oscillators with matrices
- recognize a matrix that cannot be diagonalized
---
## Special directions

In general the matrix changes the direction of the vector. Along the [[eigenvector|eigenvectors]] it only stretches, and the factor of each one is its [[eigenvalue]]:

:::eq eigen

:::sim eigen

Turn the vector slowly until the angle between $\mathbf{v}$ and $M\mathbf{v}$ becomes zero. You have found an eigenvector. Notice that the two eigenvectors are perpendicular: that happens because the matrix in the simulation is symmetric, and it does not hold for just any matrix.

The length of an eigenvector does not matter. If $\mathbf{v}$ works, so do $5\mathbf{v}$ and $-\mathbf{v}$. The custom is to choose length 1.

## The characteristic equation

Rewrite the equation as $(M - \lambda I)\mathbf{v} = \mathbf{0}$. A non-zero vector is taken to zero only if the matrix $M - \lambda I$ has no inverse, that is, if its [[determinant]] vanishes:

:::eq secular

It is a polynomial of degree $n$ in $\lambda$, and so there are $n$ eigenvalues, counting repeated and complex ones. For 2 × 2 it is always $\lambda^2 - (\mathrm{tr}\,M)\lambda + \det M = 0$. Two checks hold for any size:

:::eq trace-det

:::steps A 3 × 3 matrix from beginning to end
1. Take $M = \begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$, the matrix of three equal masses joined by equal springs between two walls.
? It is also the Hamiltonian of three atoms in a row, with energy 2 and hopping $-1$.
2. With $x = 2 - \lambda$, $\det\begin{pmatrix}x&-1&0\\-1&x&-1\\0&-1&x\end{pmatrix} = x(x^2 - 1) - x = x(x^2 - 2)$.
? Cofactors of the first row. Giving $2 - \lambda$ a name avoids an ugly cubic.
3. So $x = 0, \pm\sqrt2$, and $\lambda = 2 - \sqrt2,\ 2,\ 2 + \sqrt2$, or $0.586$, $2$ and $3.414$.
? The sum is 6, equal to the trace. The product is $2(4 - 2) = 4$, equal to the determinant.
4. For $\lambda = 2 - \sqrt2$, the first row gives $\sqrt2\,v_1 = v_2$, and the third $\sqrt2\,v_3 = v_2$. The eigenvector is $(1, \sqrt2, 1)/2$.
? All the masses move the same way. It is the slowest mode. The others are $(1, 0, -1)/\sqrt2$ and $(1, -\sqrt2, 1)/2$, with one and two nodes.
:::

:::care For large matrices, nobody uses the determinant
The roots of a polynomial of high degree are unstable: changing a coefficient in the tenth decimal can move the roots in the first. Besides, from degree 5 on there is no formula. Programs go the other way: they find the eigenvalues by successive transformations of the matrix, as the chapter {ch:numerical-la} tells [@golub2000].
:::

## Diagonalizing

If there are $n$ independent eigenvectors, put them in the columns of a matrix $B$. The change of basis of the chapter {ch:linear-maps} makes the matrix diagonal:

:::eq diagonalize

Eigenvectors of different eigenvalues are always independent, so $n$ distinct eigenvalues guarantee diagonalization. The prize comes when the matrix is repeated many times: in $M^k$, the $B^{-1}B$ in the middle cancel, and only the diagonal is raised to the power.

:::steps Where a repeated process goes
1. Every day, 10% of the electrons trapped in a level A move to B, and 20% of those in B return to A. The matrix is $W = \begin{pmatrix}0.9&0.2\\0.1&0.8\end{pmatrix}$.
? Each column adds up to 1, because no electron disappears. It is a stochastic matrix.
2. The trace is $1.7$ and the determinant $0.7$: $\lambda^2 - 1.7\lambda + 0.7 = 0$ gives $\lambda = 1$ and $\lambda = 0.7$.
? Every stochastic matrix has the eigenvalue 1.
3. The eigenvector of $\lambda = 1$ obeys $0.1\,a = 0.2\,b$. Normalized to add up to 1, it is $(2/3, 1/3)$.
? It is the final state, whatever the start.
4. The difference from the final state shrinks by $0.7$ per day. After 10 days $0.7^{10} = 2.8\%$ is left.
? The second eigenvalue says how fast. It is the same idea as in the chapter {ch:master-equation}.
:::

## Coupled oscillators

Two masses $m$, joined to each other and to the walls by three equal springs of constant $K$, obey two mixed equations:

$$m\begin{pmatrix}\ddot u_1\\\ddot u_2\end{pmatrix} = -K\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\begin{pmatrix}u_1\\u_2\end{pmatrix}$$

Look for motions in which everything oscillates with the same frequency, $\mathbf{u}(t) = \mathbf{v}\cos\omega t$. An eigenvalue problem is left:

:::eq normal-modes

The eigenvalues of the matrix are 1 and 3. In the slow [[normal-mode]], $\omega = \sqrt{K/m}$, the masses move together, $(1, 1)$, and the middle spring does not notice. In the fast one, $\omega = \sqrt{3K/m}$, they move in opposite directions, $(1, -1)$. Every motion, however confusing it looks, is a sum of the two. With $10^{23}$ atoms instead of two masses, the modes are the [[phonon|phonons]] of the chapter {ch:chains}.

## A ring of atoms, without a calculator

Now a trick worth a whole chapter. Put $N$ equal atoms in a ring. Each has energy $\varepsilon$ and is linked to its two neighbours by a coupling $t$. The matrix is $N \times N$. Try a wave as eigenvector, $c_n = e^{ikna}$. Row $n$ of the equation becomes

:::eq ring

The factor $e^{ikna}$ drops out, and the wave works for all rows at once. For the ring to close, $e^{ikNa} = 1$, so $k = 2\pi m/(Na)$, with $m$ an integer: exactly $N$ values, one for each eigenvalue. The large matrix solved itself because the wave already "knows" that the atoms are equal. This is Bloch’s theorem in its simplest form, and the ring formula is your first [[band|energy band]].

## When diagonalizing is impossible

The matrix $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ has the eigenvalue 2 twice, but a single eigenvector, $(1, 0)$. One is missing to form the basis, and the matrix is called [[defective-matrix|defective]]. The number of times $\lambda$ appears in the polynomial is the **algebraic** multiplicity. The number of independent eigenvectors is the **geometric** one, and it is never larger.

The best one can get is the [[jordan-form]]: blocks with $\lambda$ on the diagonal and 1 just above. Every complex matrix can be brought to it [@axler2024]. Defective matrices do not appear as Hamiltonians, because Hermitian ones are never defective. They appear in systems with gain and loss, at the so-called exceptional points.

:::story
Arthur Cayley noticed in 1858 that every matrix obeys its own characteristic equation: replace $\lambda$ by $M$ in the polynomial, and the result is the zero matrix [@cayley1858]. For 2 × 2, $M^2 - (\mathrm{tr}\,M)M + (\det M)I = 0$. A useful consequence: the inverse comes without elimination, $M^{-1} = [(\mathrm{tr}\,M)I - M]/\det M$.
:::

## Exercises

1. Find the eigenvalues of the 90° rotation, $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, and explain why they are not real.
2. The Fibonacci sequence obeys $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix} = \begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$. To which value does $F_{n+1}/F_n$ tend?
3. Check the ring formula with $N = 3$.

:::deep Answers
1. $\lambda^2 + 1 = 0$, so $\lambda = \pm i$. No direction of the real plane stays put in a 90° rotation. The eigenvectors are $(1, \mp i)$.
2. To the largest eigenvalue, $\lambda^2 - \lambda - 1 = 0$: $(1 + \sqrt5)/2 = 1.618$, the golden ratio.
3. $ka = 0$ and $\pm2\pi/3$ give $\varepsilon + 2t$ and $\varepsilon - t$, twice. The sum is $3\varepsilon$, equal to the trace.
:::

## Test what stayed

:::quiz
? A 2 × 2 matrix has trace 6 and an eigenvalue 0.5. What is the other?
- 4.5 | The sum has to be 6.
+ 5.5 | Right. The sum of the eigenvalues is the trace.
- 12 | That is the trace divided by the eigenvalue.
? A process has eigenvalues 1 and 0.99. What does that say?
+ It reaches the final state very slowly | Exactly. At each step 99% of the difference remains.
- It gets there in one step | That would need a second eigenvalue equal to zero.
- It grows without end | An eigenvalue larger than 1 would be needed.
? Why does the plane wave solve the matrix of a ring with any number of atoms?
- Because the coupling is small | The formula holds for any t.
- Because the computer is fast | The calculation was done by hand.
+ Because all the atoms are equivalent, and one calculation serves all rows | Yes. Symmetry does the work.
:::
