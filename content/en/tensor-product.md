---
lead: Two electrons do not live in two spaces side by side. They live in a single, much larger space, made of the product of the two. Here is the birthplace of entanglement, of the quantum computer’s truth table and of the reason why the physics of many electrons is so hard.
- calculate Kronecker products of vectors and matrices
- build the Hamiltonian of two systems together
- recognize an entangled state by its SVD
- calculate a partial trace
---
## Bras: the vectors that measure

Before the product, a short idea that Dirac notation uses all the time. A row of numbers is a machine that takes in a column and returns a number. The set of these linear machines is the [[dual-space]], and it has the same dimension as the original [@zw805bk].

With an inner product, each vector gets its machine: the column $|v\rangle$ becomes the row $\langle v|$, with conjugated numbers, and applying it to $|w\rangle$ is computing $\langle v|w\rangle$. In condensed matter, the most famous pair is the vectors of the direct lattice and those of the [[reciprocal-lattice]]: one is the dual of the other.

## Joining two systems

A coin has two outcomes. Two coins have four: HH, HT, TH, TT. The numbers of possibilities **multiply**. It is the same with vector spaces: if the first system has basis $e_i$, with $m$ vectors, and the second $f_j$, with $n$, the [[tensor-product]] has basis $e_i \otimes f_j$, with $mn$ [@axler2024].

In numbers, one uses the Kronecker product: each element of the first matrix is multiplied by the whole second matrix.

:::eq kron

:::steps Two vectors and two matrices
1. $\begin{pmatrix}1\\2\end{pmatrix}\otimes\begin{pmatrix}3\\4\end{pmatrix} = \begin{pmatrix}1\cdot3\\1\cdot4\\2\cdot3\\2\cdot4\end{pmatrix} = \begin{pmatrix}3\\4\\6\\8\end{pmatrix}$.
? The order matters: swapping the two gives $(3, 6, 4, 8)$.
2. $\sigma_z \otimes I = \mathrm{diag}(1, 1, -1, -1)$ and $I \otimes \sigma_z = \mathrm{diag}(1, -1, 1, -1)$.
? The first measures the first spin and ignores the second. The second does the opposite.
3. Their product is $\sigma_z \otimes \sigma_z = \mathrm{diag}(1, -1, -1, 1)$.
? It is $+1$ when the spins agree: it is the energy of the Ising model, with the opposite sign.
:::

Three rules are enough for almost everything:

:::eq kron-rules

The first says that each matrix acts on its own side. The last says why two parts that do not interact have energies that add up: if $H = H_1 \otimes I + I \otimes H_2$, the eigenvalues are $E_i + E'_j$.

:::idea A square lattice is a product
An electron hopping on a square lattice can move along $x$ or along $y$, and neither motion hinders the other. The matrix is $H = T \otimes I + I \otimes T$, with $T$ the matrix of the chain. The energies are sums: $E = 2t\cos k_xa + 2t\cos k_ya$. You have just solved a two-dimensional crystal with a one-dimensional calculation.
:::

## States that do not separate

Not every vector of $V \otimes W$ is a product $a \otimes b$. A product has $m + n - 1$ free numbers, and the space has $mn$. Most states are sums of products and cannot be written otherwise. They are [[entanglement|entangled]].

The test uses what you already know. Arrange the coefficients $c_{ij}$ in a matrix and calculate the [[svd]]. The result is the Schmidt decomposition [@tongtqm5]:

:::eq schmidt

If only one $\sigma$ is non-zero, the state is a product. If there are two or more, there is entanglement, and it is greatest when all are equal.

:::check
For $\tfrac{1}{\sqrt2}(|00\rangle + |11\rangle)$, the matrix is $\tfrac{1}{\sqrt2}\begin{pmatrix}1&0\\0&1\end{pmatrix}$, with $\sigma = 0.71$ and $0.71$: maximal entanglement. For $\tfrac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$, the matrix is $\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, of rank 1: it is just $\tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$ twice, with no entanglement at all.
:::

## Looking at one part only

If you only have access to the first system, sum over all states of the second. It is the [[partial-trace]]:

:::eq partial-trace-eq

With the entangled state above, what remains is $\tfrac12I$: half a chance for each result, whatever the direction of the measurement. The pair is in a perfectly definite state, and each member, seen alone, looks like pure chance. The chapter {ch:density-matrix} gets the entropy of entanglement from this.

## The exponential wall

Ten spins need $2^{10} = 1024$ numbers. Fifty need $2^{50} \approx 10^{15}$, which do not fit in the memory of an ordinary supercomputer: at 16 bytes each, that is 18 petabytes. With 300 there would be more coefficients than atoms in the visible universe.

The whole DFT part of this book, which begins with {ch:many-body}, exists to get around that wall: instead of the wave function of all the electrons, one uses the density, which lives in ordinary three-dimensional space.

## Exercises

1. Calculate $\sigma_x \otimes \sigma_x$ and say what it does to $|00\rangle$.
2. Is the state $\tfrac{1}{\sqrt2}(|00\rangle + |01\rangle)$ entangled?
3. $H_1$ has energies 0 and 1; $H_2$ has 0 and 3. What are the energies of the whole without interaction?

:::deep Answers
1. It is the 4 × 4 matrix with 1 on the antidiagonal. It flips both spins: $|00\rangle \to |11\rangle$.
2. No: it is $|0\rangle \otimes \tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$.
3. 0, 1, 3 and 4.
:::

## Test what stayed

:::quiz
? One system has 3 states and another has 4. How many numbers describe a state of the whole?
- 7 | Dimensions multiply, they do not add.
+ 12 | Right. One for each pair of states.
- 81 | That would be 3 to the 4th: four systems with 3 states.
? How can one tell whether a state of two systems is entangled?
+ By the rank of the matrix of coefficients: above 1, there is entanglement | Exactly. It is the Schmidt decomposition.
- By counting how many coefficients are not zero | Four equal coefficients give a product state.
- By measuring the energy | Entanglement is a property of the state, not of the energy.
? What does the matrix $I \otimes A$ do?
- It acts on both systems | The identity leaves the first as it is.
- It acts only on the first | That would be A ⊗ I.
+ It acts only on the second | Yes. The position in the product says whom it addresses.
:::
