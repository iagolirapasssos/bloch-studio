---
lead: Instead of asking "where is electron number 7?", ask "how many electrons are in this state?". That change of question simplifies the physics of many particles so much that almost every paper in the field starts from it.
- use fermion creation and destruction operators
- read and write a tight-binding Hamiltonian in second quantization
- solve the Hubbard model with two atoms
- explain where antiferromagnetism comes from
---
## Counting instead of naming

The Slater determinant numbers the electrons and then shuffles the numbers to erase them. It is wasted work. It is enough to say which states are occupied: $|1, 0, 1, 1, 0, \ldots\rangle$ means "one electron in state 1, none in 2, one in 3, one in 4". This is [[fock-space]], with a label $n_i$ for each state [@mora]. For fermions, $n_i$ is 0 or 1.

The operator $\hat c_i^\dagger$ puts an electron in state $i$, and $\hat c_i$ takes it out. They are the $\hat a^\dagger$ and $\hat a$ of the oscillator, with one difference: the order changes the sign, as Pauli demands. Pascual Jordan and Eugene Wigner found the rule in 1928 [@jordan1928]:

:::eq anticomm

The braces are the anticommutator, $\{A, B\} = AB + BA$. With $i = j$, the second gives $\hat c_i^\dagger\hat c_i^\dagger = 0$: creating twice in the same state gives zero. The Pauli principle has become a line of algebra.

| | Bosons | Fermions |
| --- | --- | --- |
| occupation | $0, 1, 2, 3, \ldots$ | $0, 1$ |
| rule | $[\hat a_i, \hat a_j^\dagger] = \delta_{ij}$ | $\{\hat c_i, \hat c_j^\dagger\} = \delta_{ij}$ |
| swapping two | $\hat a_1^\dagger\hat a_2^\dagger = \hat a_2^\dagger\hat a_1^\dagger$ | $\hat c_1^\dagger\hat c_2^\dagger = -\hat c_2^\dagger\hat c_1^\dagger$ |
| counting | $\hat n_i = \hat a_i^\dagger\hat a_i$ | $\hat n_i = \hat c_i^\dagger\hat c_i$ |

:::steps In matrices
1. With a single state, the basis is $|0\rangle, |1\rangle$, and $c = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, $c^\dagger = \begin{pmatrix}0&0\\1&0\end{pmatrix}$.
? Check: $cc^\dagger + c^\dagger c = I$ and $c^2 = 0$.
2. With two states, $c_1 = c \otimes I$ and $c_2 = \sigma_z \otimes c$.
? The $\sigma_z$ counts whether someone is in state 1 and changes the sign. Without it, the operators would commute instead of anticommuting.
3. $c_1c_2 = c\sigma_z \otimes c$ and $c_2c_1 = \sigma_zc \otimes c$. Since $\sigma_zc = -c\sigma_z$, the sum is zero.
? This is the Jordan-Wigner transformation, still used today to put electrons on quantum computers.
:::

## Every operator in this notation

An operator that acts on one electron at a time, like the kinetic energy, becomes "take from $j$ and put in $i$, with amplitude $h_{ij}$". The repulsion involves two: it takes two out and puts two back.

:::eq second-h

The number $h_{ij}$ is the same matrix element as ever. What is new is that the formula holds for **any** number of electrons, without changing a comma.

The tight-binding model of graphene, for example, is written $\hat H = t\sum_{\langle ij\rangle\sigma}(\hat c_{i\sigma}^\dagger\hat c_{j\sigma} + \hat c_{j\sigma}^\dagger\hat c_{i\sigma})$, where $\langle ij\rangle$ means "neighbours" and $\sigma$ is the spin. Without repulsion, it is enough to diagonalize the small matrix $h_{ij}$ and fill the levels from the bottom up.

:::deep Changing basis changes the operators
If $|k\rangle = \sum_n U_{nk}|n\rangle$, then $\hat c_k^\dagger = \sum_n U_{nk}\hat c_n^\dagger$: creation operators transform like kets. For a chain, $\hat c_k^\dagger = \tfrac{1}{\sqrt N}\sum_n e^{ikna}\hat c_n^\dagger$, and the Hamiltonian becomes $\sum_k E(k)\,\hat c_k^\dagger\hat c_k$. Diagonalizing means finding the operators in which $\hat H$ only counts. The anticommutation rules still hold because $U$ is unitary.
:::

## The Hubbard model

Keep only the largest piece of the repulsion, that of two electrons on the same atom. Two numbers remain, $t$ and $U$ [@hubbard1963]:

:::eq hubbard-eq

It looks harmless, and nobody knows how to solve it in two dimensions. With two atoms and two electrons, it can be done by hand.

:::steps Two atoms, two electrons
1. With total spin zero there are three states: the singlet with one electron on each atom, $|s\rangle$, and the two with the pair on a single atom, $|20\rangle$ and $|02\rangle$.
? The triplet cannot hop, because Pauli forbids it. Its energy is zero.
2. With $|+\rangle = (|20\rangle + |02\rangle)/\sqrt2$, the matrix between $|s\rangle$ and $|+\rangle$ is $\begin{pmatrix}0&-2t\\-2t&U\end{pmatrix}$.
? The factor 2 comes from the two ways of hopping and the two terms of the singlet.
3. $E = \tfrac12\left(U - \sqrt{U^2 + 16t^2}\right)$. With $U = 4t$, $E = -0.83\,t$.
? It is the two-level formula.
4. With $U \gg t$: $E \approx -4t^2/U$. The singlet lies below the triplet by $J = 4t^2/U$.
? Only opposite spins can make the quick visit to the neighbour that lowers the energy. Hence the antiferromagnetism of so many oxides.
:::

:::sim dimer

Follow the first reading as you raise $U$. At $U = 0$, the electrons share the same atom half of the time. At $U = 12t$, less than 3%. They stopped being a shared cloud and became two magnets, one on each atom. In a crystal, this passage turns a metal into an insulator: it is the Mott insulator, which band theory alone does not predict.

## Exercises

1. Show that $\hat n_i^2 = \hat n_i$ for fermions.
2. What is $\hat c_2^\dagger\hat c_1\,|1, 0\rangle$? And $\hat c_2^\dagger\hat c_1\,|1, 1\rangle$?
3. How many states does the Hubbard model with 16 atoms have, and how many with 8 ↑ and 8 ↓ electrons?

:::deep Answers
1. $\hat c^\dagger\hat c\hat c^\dagger\hat c = \hat c^\dagger(1 - \hat c^\dagger\hat c)\hat c = \hat c^\dagger\hat c$, because $\hat c\hat c = 0$. So the eigenvalues are 0 and 1.
2. $|0, 1\rangle$, and zero: state 2 is already occupied.
3. $4^{16} \approx 4.3\times10^9$. With fixed numbers, $\binom{16}{8}^2 = 1.66\times10^8$. It is close to the limit of what Lanczos solves on a good computer.
:::

## Test what stayed

:::quiz
? What does the term $t\,\hat c_3^\dagger\hat c_2$ do?
- It creates an electron on 2 and destroys one on 3 | The other way round: read from right to left.
+ It takes an electron from state 2 to state 3 | Right. If 2 is empty or 3 is full, it gives zero.
- It counts the electrons on 2 and 3 | Counting needs the same index on both.
? Why do two opposite neighbouring spins have lower energy in the Hubbard model?
+ Because they can hop onto each other for an instant | Exactly. With equal spins, Pauli shuts the door.
- Because they attract like magnets | There is no magnetic force in the model.
- Because U is negative | U is a repulsion, positive.
? When is band theory enough?
- Always | It fails for Mott insulators.
- When U is much larger than t | That is where it fails.
+ When the local repulsion is small compared with the width of the band | Yes. That is the case of silicon and graphene, to a good approximation.
:::
