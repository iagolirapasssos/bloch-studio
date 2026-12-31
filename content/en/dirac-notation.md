---
lead: Physicists write quantum mechanics with brackets split in half. Behind them there are only vectors and matrices, which you already know. This chapter is a dictionary between three ways of writing: Dirac’s, that of matrices and that of wave functions.
- translate any expression between kets, matrices and integrals
- calculate matrix elements and build the matrix of an operator
- use the identity as a sum of projectors to change basis
- diagonalize an operator in both ways of writing
---
## The state, before any basis

A city is the same on the map in Portuguese and on the map in Japanese. The quantum state too exists before anyone chooses how to write it. In 1939 Paul Dirac created a symbol for that state without clothes [@dirac1939]: the [[ket]] $|\psi\rangle$. Inside the ket goes any label that helps: $|\psi\rangle$, $|{\uparrow}\rangle$, $|n = 3\rangle$, $|\text{cat}\rangle$.

Each ket has a partner, the [[bra]] $\langle\psi|$, which is the machine that measures along its direction [@zw805bk]. A bra meets a ket and the bracket closes: $\langle\phi|\psi\rangle$ is a complex number. *Bra-c-ket*: hence the names.

## The dictionary

| Dirac | Matrices | Wave functions |
| --- | --- | --- |
| $\lvert\psi\rangle$ | column $\boldsymbol\psi$ | $\psi(x)$ |
| $\langle\psi\rvert$ | row $\boldsymbol\psi^\dagger$ | $\psi^*(x)$, waiting for an integral |
| $\langle\phi\vert\psi\rangle$ | $\boldsymbol\phi^\dagger\boldsymbol\psi$ | $\int\phi^*\psi\,dx$ |
| $\hat A\lvert\psi\rangle$ | $A\boldsymbol\psi$ | $\hat A\psi(x)$ |
| $\langle\phi\rvert\hat A\lvert\psi\rangle$ | $\boldsymbol\phi^\dagger A\,\boldsymbol\psi$ | $\int\phi^*\hat A\psi\,dx$ |
| $\lvert\phi\rangle\langle\psi\rvert$ | $\boldsymbol\phi\boldsymbol\psi^\dagger$, a matrix | $\phi(x)\,\psi^*(x')$ |
| $\langle n\vert\psi\rangle$ | component $\psi_n$ | $\int u_n^*\psi\,dx$ |
| $\langle x\vert\psi\rangle$ | one component per point | the value $\psi(x)$ |

The last row ties everything together: **the wave function is the list of components of the ket in the basis of positions**.

:::sim kets

Move $\theta$ and $\varphi$. The ket is a single thing, the arrow. The three pairs of bars are three ways of decomposing it. Notice that turning $\varphi$ changes nothing in the $z$ basis: the relative phase only shows when one looks through another basis.

## The identity in the middle

An orthonormal basis obeys $\langle m|n\rangle = \delta_{mn}$ and the completeness relation. In this notation, it is the trick that solves half of the problems [@zw805la]:

:::eq dirac-identity

Want the components? Insert the identity before the ket: $|\psi\rangle = \sum_n|n\rangle\langle n|\psi\rangle$. Want the matrix of an operator? Insert two, one on each side:

:::eq matrix-element

The number $A_{mn} = \langle m|\hat A|n\rangle$ answers: "starting from state $n$, how much does the operator carry to $m$?". The first column of the matrix is what it does to the first basis state, the same rule as in the chapter {ch:matrices}.

:::steps The same calculation in both ways
1. **Dirac.** An electron can be on two atoms, $|1\rangle$ and $|2\rangle$, and hop between them: $\hat H = -t\,(|1\rangle\langle2| + |2\rangle\langle1|)$.
? Read from right to left: $|1\rangle\langle2|$ takes the electron from 2 and puts it on 1.
2. Try $|+\rangle = \tfrac{1}{\sqrt2}(|1\rangle + |2\rangle)$: $\hat H|+\rangle = -\tfrac{t}{\sqrt2}(|2\rangle + |1\rangle) = -t\,|+\rangle$.
? It is an eigenstate, with energy $-t$. The difference, $|-\rangle$, has energy $+t$.
3. **Matrices.** $H = \begin{pmatrix}0&-t\\-t&0\end{pmatrix}$, and $\begin{pmatrix}0&-t\\-t&0\end{pmatrix}\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = -t\,\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$.
? $H_{12} = \langle1|\hat H|2\rangle = -t$, because $\langle1|1\rangle\langle2|2\rangle = 1$.
4. **Spectral form.** $\hat H = -t\,|+\rangle\langle+| + t\,|-\rangle\langle-|$.
? In the basis of eigenstates the matrix is diagonal. It is the simplest chemical bond there is.
:::

## Changing basis

Changing basis is another identity inserted in the right place. The new components are $\langle a|\psi\rangle = \sum_n\langle a|n\rangle\langle n|\psi\rangle$. The table $\langle a|n\rangle$ is a unitary matrix, because both bases are orthonormal:

:::eq basis-change

The most famous of all links position and momentum. The component of the state of momentum $p$ at position $x$ is a plane wave, $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$, and the "change-of-basis matrix" between the two is the Fourier transform. The chapter {ch:position-momentum} starts from there.

## Adjoints without fear

To take the adjoint of any expression, reverse the order and replace each piece by its partner: $|\psi\rangle \leftrightarrow \langle\psi|$, $\hat A \leftrightarrow \hat A^\dagger$, $c \leftrightarrow c^*$. For example:

$$\left(c\,\hat A\hat B\,|\psi\rangle\right)^\dagger = c^*\,\langle\psi|\,\hat B^\dagger\hat A^\dagger, \qquad \langle\phi|\hat A|\psi\rangle^* = \langle\psi|\hat A^\dagger|\phi\rangle$$

:::care Common mistakes
**The bra of $c|\psi\rangle$ is $c^*\langle\psi|$**, not $c\langle\psi|$. **What goes inside the ket is a name, not a number**: $|2x\rangle$ is not $2|x\rangle$. **$|\psi\rangle\langle\phi|$ is not $\langle\phi|\psi\rangle$**: the first is a matrix and the second a number. **Two kets side by side**, $|a\rangle|b\rangle$, only make sense for two different systems: that is the tensor product.
:::

## A crystal in this notation

The tight-binding model of a chain fits in one line:

$$\hat H = \sum_n \varepsilon\,|n\rangle\langle n| + t\sum_n\big(|n\rangle\langle n{+}1| + |n{+}1\rangle\langle n|\big), \qquad |k\rangle = \frac{1}{\sqrt N}\sum_n e^{ikna}|n\rangle$$

And the calculation of the band, in one more: $\hat H|k\rangle = (\varepsilon + te^{ika} + te^{-ika})|k\rangle$. Compare with the $N \times N$ matrix of the chapter {ch:eigenvalues}: it is the same calculation, without drawing the table. That economy is why the notation won.

## Exercises

1. With $|\psi\rangle = \tfrac{1}{5}(3|1\rangle + 4i|2\rangle)$, calculate $\langle\psi|\psi\rangle$ and write $\langle\psi|$ as a row.
2. Write $\hat\sigma_y$ with kets and bras.
3. Show that $\hat P = |\psi\rangle\langle\psi|$ obeys $\hat P^2 = \hat P$.
4. Calculate $\langle\psi|\hat H|\psi\rangle$ for the state of exercise 1 and the two-atom $\hat H$.

:::deep Answers
1. $(9 + 16)/25 = 1$, and $\langle\psi| \to \tfrac15(3, -4i)$.
2. $-i|{\uparrow}\rangle\langle{\downarrow}| + i|{\downarrow}\rangle\langle{\uparrow}|$.
3. $|\psi\rangle\langle\psi|\psi\rangle\langle\psi| = |\psi\rangle\langle\psi|$, because the bracket in the middle equals 1.
4. $-\tfrac{t}{25}\,(3\cdot4i - 4i\cdot3) = 0$. With a relative phase of $i$, the two terms cancel.
:::

## Test what stayed

:::quiz
? What is $|a\rangle\langle b|$?
- A number | That is ⟨b|a⟩, with the bra in front.
+ An operator, which takes b to a | Right. Column times row gives a matrix.
- A state of two particles | That would take two kets, |a⟩|b⟩.
? What is the wave function $\psi(x)$ in Dirac notation?
+ $\langle x|\psi\rangle$ | Exactly. The component of the ket in the position basis.
- $|\psi\rangle$ | The ket does not depend on any basis.
- $\langle\psi|x|\psi\rangle$ | That is the average position.
? What is the adjoint of $i\hat A|\psi\rangle$?
- $i\langle\psi|\hat A^\dagger$ | The i has to be conjugated.
- $-i\hat A^\dagger\langle\psi|$ | The order is reversed too.
+ $-i\langle\psi|\hat A^\dagger$ | Yes. Conjugate, swap and reverse.
:::
