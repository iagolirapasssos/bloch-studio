---
lead: Why are there s, p, d and f orbitals, and no others? Why is spin one half? Why do two electrons form a singlet or a triplet? It all comes from a single commutation relation, with the same ladder as in the previous chapter.
- deduce the allowed values of $j$ and $m$
- write the angular momentum matrices for $j = \tfrac12$ and $j = 1$
- add two angular momenta
- calculate $\mathbf{S}_1\cdot\mathbf{S}_2$ and $\mathbf{L}\cdot\mathbf{S}$
---
## Turning about $x$ and then about $y$

Take a book. Turn it 90° about one axis and then 90° about another. Repeat in the opposite order. It ends up in different positions. Rotations do not commute, and neither do the operators that generate them [@zw805ang]:

:::eq am-algebra

It holds for the orbital angular momentum $\mathbf{L} = \mathbf{r} \times \mathbf{p}$, for spin and for the sum of the two. The letter $\mathbf{J}$ stands for any of them. Since $\hat J^2$ commutes with $\hat J_z$, the states carry two labels, $|j, m\rangle$ [@zw805spin].

Define $\hat J_\pm = \hat J_x \pm i\hat J_y$. The calculation is that of the oscillator: they raise and lower $m$ one by one, without touching $j$.

:::eq am-ladder

:::steps Why $j$ is a whole or half number
1. The shadow of a vector on an axis cannot exceed its length. So the climb of $m$ has to stop, above and below.
? Here the ladder has two ends, and that of the oscillator had only one.
2. It stops at the top when $j(j+1) = m(m+1)$, that is, $m = j$. And at the bottom at $m = -j$.
? That is where the root in the formula vanishes.
3. From $-j$ to $j$ there is a whole number of rungs: $2j = 0, 1, 2, 3, \ldots$
? The values are $j = 0, \tfrac12, 1, \tfrac32, \ldots$, each with $2j + 1$ states.
4. For orbital motion, the wave $e^{im\varphi}$ has to close after one turn, and only whole numbers work: s, p, d, f are $\ell = 0, 1, 2, 3$.
? Spin is not a motion in space, and so it can be ½.
:::

## The matrices of $j = 1$

For $j = \tfrac12$ one gets the Pauli matrices times $\hbar/2$. For $j = 1$, use the ladder formula in the basis $m = 1, 0, -1$:

:::eq spin1

:::check
$J_x^2 + J_y^2 + J_z^2$ gives $2\hbar^2I$, which is $j(j+1)\hbar^2$ with $j = 1$. The three eigenvalues of $J_x$ are $1, 0, -1$, the same as those of $J_z$: no axis is special.
:::

The $p_x$, $p_y$ and $p_z$ orbitals of chemistry are another basis of the same three-dimensional space. In them $m$ is not definite, except for $p_z$, which has $m = 0$. Tight-binding programs use this basis, because its functions are real.

## Adding two spins

Two spins ½ live in a space of $2 \times 2 = 4$ dimensions, with basis $|{\uparrow\uparrow}\rangle, |{\uparrow\downarrow}\rangle, |{\downarrow\uparrow}\rangle, |{\downarrow\downarrow}\rangle$. The total spin is $\mathbf{S} = \mathbf{S}_1 \otimes I + I \otimes \mathbf{S}_2$. Start at the top, with $|{\uparrow\uparrow}\rangle$, which has $m = 1$, and go down the ladder:

:::eq singlet-triplet

Three states with total spin 1, the [[triplet]], and one left over, with spin 0, the [[singlet]]. Swap the two spins: the triplet stays the same, and the singlet changes sign. That difference in symmetry is the origin of magnetism, as the chapter {ch:identical-particles} shows.

In general, adding $j_1$ and $j_2$ gives $j = |j_1 - j_2|, \ldots, j_1 + j_2$, in steps of one [@zw805add]. Check the count for a p electron: $\ell = 1$ and $s = \tfrac12$ give $j = \tfrac12$ (2 states) and $j = \tfrac32$ (4 states), and $3 \times 2 = 6$.

## The trick of the square

Energies of the form $\mathbf{S}_1\cdot\mathbf{S}_2$ and $\mathbf{L}\cdot\mathbf{S}$ appear everywhere. Do not build matrices: square the sum.

:::eq square-trick

For two spins ½, $\mathbf{S}_1\cdot\mathbf{S}_2$ equals $\tfrac12(2 - \tfrac34 - \tfrac34) = +\tfrac14$ in the triplet and $\tfrac12(0 - \tfrac32) = -\tfrac34$ in the singlet, in units of $\hbar^2$. With $H = J\,\mathbf{S}_1\cdot\mathbf{S}_2/\hbar^2$, the separation between them is exactly $J$.

:::sim twospins

Raise the field. The triplet opens into three, and at $g\mu_BB = J$ the state $|{\uparrow\uparrow}\rangle$, where the arrow marks the direction of each electron’s magnet, becomes the lowest: the antiferromagnetic pair suddenly turns into a magnet. Now switch on the field difference between the two spins. The singlet and the middle triplet mix. In pairs of quantum dots, this controlled mixing is used as a qubit.

## Exercises

1. How many states does a d electron with spin have, and which values of $j$ appear?
2. Calculate $\mathbf{L}\cdot\mathbf{S}$ for a p electron at both values of $j$.
3. Show that the singlet is entangled.

:::deep Answers
1. $5 \times 2 = 10$: $j = \tfrac32$ (4 states) and $j = \tfrac52$ (6 states).
2. $\tfrac12[j(j+1) - 2 - \tfrac34]\hbar^2$: $+\tfrac12\hbar^2$ at $j = \tfrac32$ and $-\hbar^2$ at $j = \tfrac12$. The average with weights 4 and 2 is zero.
3. The matrix of coefficients is $\tfrac{1}{\sqrt2}\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, with two equal singular values. Maximal entanglement.
:::

## Test what stayed

:::quiz
? An angular momentum has $j = \tfrac32$. How many results can a measurement along an axis give?
- 3 | Count: 3/2, 1/2, −1/2, −3/2.
+ 4 | Right. There are 2j + 1.
- Infinitely many | The rungs are discrete.
? What is the difference between $(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle)/\sqrt2$ and $(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle)/\sqrt2$?
+ The first has total spin 1, and the second 0 | Exactly. The sign decides.
- None, since the probabilities are the same | They are the same only in the z basis.
- The second has parallel spins | In both cases, z is opposite.
? Two spins with $J > 0$ and no field. What is the ground state?
- The triplet, with energy J/4 | It lies J higher.
- ↑↓, with energy −J/4 | It is not an eigenstate; the superposition gains more.
+ The singlet, with energy −3J/4 | Yes.
:::
