---
lead: Ask an electronic structure program what it does, and the honest answer is short: it builds a matrix and finds its eigenvalues. This chapter explains what that sentence means and why the answer is always a list of energies.
- multiply a matrix by a vector and say what the calculation represents
- find the eigenvalues and eigenvectors of a 2 × 2 matrix by hand
- explain why the matrices of quantum physics have real eigenvalues
- recognise the avoided crossing, the seed of every gap
---
## A machine that transforms lists

A [[vector]] is a list of numbers. It can be an arrow in the plane, $(x, y)$, or the weights of an electron on each atom of a molecule, $(c_1, c_2, \dots, c_N)$. A [[matrix]] is a table that takes in one list and gives back another:

:::eq matvec

Read it row by row. Row $i$ of the matrix says how each input component contributes to component $i$ of the output. So the element $M_{ij}$ is "how much of $j$ ends up in $i$". When $M_{ij} = 0$, the two do not talk. Keep this reading: in tight binding, $M_{ij}$ will be how easily the electron hops from atom $j$ to atom $i$.

:::check
With $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ and $\mathbf{v} = (1, 0)$, the output is $(2\cdot1 + 1\cdot0,\ 1\cdot1 + 2\cdot0) = (2, 1)$. The input arrow pointed to the right. The output arrow is tilted and longer.
:::

## Special directions

In general the matrix turns and stretches the vector. But there are directions in which it only stretches. Those are the [[eigenvector|eigenvectors]], and the stretching factor of each is its [[eigenvalue]]:

:::eq eigen

:::sim eigen

Turn the vector slowly until the angle between $\mathbf{v}$ and $M\mathbf{v}$ is zero. You have found an eigenvector. Notice two things. The two eigenvectors are perpendicular to each other. And when the off-diagonal element goes to zero, they return to the axes: without coupling, each component minds its own business.

To find the eigenvalues on paper, rewrite the equation as $(M - \lambda I)\mathbf{v} = 0$, where $I$ is the identity matrix. A non-zero vector can only be sent to zero if the matrix "flattens" the plane, and that happens when the [[determinant]] vanishes:

:::eq secular

:::steps A 2 × 2 matrix from start to finish
1. Take $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. The condition is $(2-\lambda)(2-\lambda) - 1\cdot1 = 0$.
? The determinant of a 2 × 2 matrix is the product of the main diagonal minus the product of the other diagonal.
2. So $(2-\lambda)^2 = 1$, and $\lambda = 1$ or $\lambda = 3$.
? A 2 × 2 matrix gives a quadratic equation, with two answers. An N × N one gives N answers.
3. For $\lambda = 3$, the first row says $2v_1 + v_2 = 3v_1$, that is, $v_1 = v_2$. The eigenvector is $(1, 1)/\sqrt2$.
? Dividing by $\sqrt2$ makes the length equal to 1. In quantum mechanics this means that the total probability is 1.
4. For $\lambda = 1$, we get $v_1 = -v_2$: the eigenvector is $(1, -1)/\sqrt2$.
? The two components have opposite signs. In a molecule, this will be the orbital with a node in the middle.
5. Check: the sum of the eigenvalues is $4$, equal to the sum of the diagonal, $2 + 2$.
? The sum of the diagonal is called the trace, and it does not change when the basis changes. It is the fastest check there is.
:::

## Why the energies come out real

In quantum physics, the matrix that holds the energies is called the [[hamiltonian]], $H$, and it obeys a rule: the element $H_{ij}$ is the complex conjugate of $H_{ji}$. Such a matrix is [[hermitian|Hermitian]]. Three guarantees follow from that rule [@zwiebach9]:

- **The eigenvalues are real numbers.** A measured energy is never a complex number.
- **Eigenvectors of different energies are perpendicular.** One state contains nothing of the other.
- **The eigenvectors form a complete basis.** Any state can be written as a sum of them.

The last guarantee is the one that gives meaning to measurement. If the state is $\psi = \alpha_1\psi_1 + \alpha_2\psi_2 + \dots$, the chance of measuring energy $E_i$ is $|\alpha_i|^2$ [@zwiebach9].

:::deep Derivation: why the eigenvalues are real
Suppose $H\mathbf{v} = \lambda\mathbf{v}$ and multiply from the left by the conjugate transpose $\mathbf{v}^\dagger$: $\mathbf{v}^\dagger H\mathbf{v} = \lambda\,|\mathbf{v}|^2$.

Now take the complex conjugate of both sides. On the right we get $\lambda^*|\mathbf{v}|^2$. On the left, $\left(\sum_{ij} v_i^* H_{ij} v_j\right)^* = \sum_{ij} v_j^* H_{ij}^* v_i = \sum_{ij} v_j^* H_{ji} v_i$, which is the same number as before. So $\lambda = \lambda^*$, and $\lambda$ is real.
:::

## Two levels that do not cross

The most important case in this book is also the smallest. Two states, with energies $E_1$ and $E_2$, linked by a coupling $V$:

:::eq twolevel

:::sim twolevel

With $V = 0$, the energies cross when $E_1 = E_2$. With any $V$ other than zero, they come close and move apart. The smallest distance is $2|V|$. This is the [[avoided-crossing]] [@mwcross]. Look for it in the rest of the book. It is the chemical bond (two orbitals of neighbouring atoms), it is the gap of a semiconductor (two waves mixed by the lattice), and it is the coupling between light and vibration.

Notice also what happens to the states. Far from the crossing, each level is almost pure. At the crossing, each is half of one and half of the other.

:::check
With $E_1 - E_2 = 0.6\ \mathrm{eV}$ and $V = 0.3\ \mathrm{eV}$, the distance between the levels is $\sqrt{0.6^2 + 4\times0.3^2} = \sqrt{0.72} = 0.85\ \mathrm{eV}$. Check it in the simulation, which opens with these values.
:::

## A ring of atoms, without a calculator

Now a trick worth a whole chapter. Put $N$ equal atoms on a ring. Each has energy $\varepsilon$ and is linked to its two neighbours by a coupling $t$. The matrix is $N \times N$, and finding the eigenvalues of a table with $N = 1000$ looks like work for a computer. It is not, because all the atoms are equivalent.

Try as eigenvector a wave from the previous chapter, $c_n = e^{ikna}$. Row $n$ of the equation becomes

:::eq ring

The factor $e^{ikna}$ appears in every term and cancels. The wave works for every $n$ at once. For the ring to close, $e^{ikNa} = 1$, so $k = 2\pi m/(Na)$, with $m$ a whole number: there are exactly $N$ different values, one for each eigenvalue.

:::idea What has just happened
The large matrix solved itself because the plane wave already "knows" that the atoms are equal. This is Bloch's theorem in its simplest form, and the ring formula is your first [[band|energy band]]. The rest of the book refines this calculation.
:::

:::try Check it with a ring of three
For $N = 3$, the matrix has $\varepsilon$ on the diagonal and $t$ everywhere else. The formula gives $ka = 0$ and $\pm2\pi/3$, with energies $\varepsilon + 2t$ and $\varepsilon - t$ (twice). Add the three: the result is $3\varepsilon$, equal to the trace. And verify that $(1, 1, 1)$ is an eigenvector with $\varepsilon + 2t$.
:::

## Large matrices, in practice

For a general matrix of size $N$, the computer does a number of operations that grows as $N^3$. Doubling the number of atoms multiplies the time by eight. This is the wall that DFT programs hit, and it is why the methods in this book work hard to keep matrices small: by using symmetry, as in the ring, or few orbitals per atom, as in tight binding. To go deeper into linear algebra, Gilbert Strang's lectures are free [@strang].

## Test what stayed

:::quiz
? A 2 × 2 Hermitian matrix has diagonal 1 and 5. One of the eigenvalues is 0.5. What is the other?
- 4.5 | The sum must equal the trace, 1 + 5 = 6.
+ 5.5 | Right. The trace is 6, and 6 − 0.5 = 5.5.
- 6 | That would need the first one to be zero.
? Two states of equal energy are linked by a coupling of 0.1 eV. How far apart are the new levels?
- 0.1 eV | Each level moves by 0.1 eV, one up and one down.
+ 0.2 eV | Yes. At the crossing the distance is 2V.
- They stay together | Only if the coupling were zero.
? Why does the plane wave solve the matrix of a ring with any number of atoms?
+ Because all the atoms are equivalent, and the same calculation serves every row | Yes. Symmetry does the work.
- Because the computer is fast | The calculation was done by hand.
- Because the coupling t is small | The formula holds for any value of t.
:::
