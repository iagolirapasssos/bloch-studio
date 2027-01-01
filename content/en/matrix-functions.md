---
lead: What is $e$ raised to a matrix? It is the answer to every equation in which the rate of change depends linearly on the state: circuits, populations, rotations and the Schrödinger equation. Here you learn to solve systems of differential equations with matrices.
- calculate the exponential of a matrix in three ways
- solve $\dot{\mathbf{x}} = A\mathbf{x}$ and classify the motion
- use the Pauli matrices as a basis of the 2 × 2 matrices
- say why $e^{A+B}$ is not $e^Ae^B$ in general
---
## A function applied to a matrix

We already know how to add and multiply matrices, so we can compute polynomials of them. A power series is an endless polynomial, and the most important one defines the [[matrix-exponential]]:

:::eq matexp

If the matrix is diagonalizable, there is a shortcut that works for **any** function: apply the function to the eigenvalues and go back to the original basis.

:::eq function-of-matrix

This is how one calculates $\sqrt{S}$, in Löwdin’s method, or the Fermi occupation of a Hamiltonian, $f(H)$.

:::steps The same exponential, by three routes
1. Take $J = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$ and calculate $e^{\theta J}$. **By the series:** $J^2 = -I$, $J^3 = -J$, $J^4 = I$, and the cycle repeats.
? The matrix $J$ plays the role of the number $i$.
2. Gather the even and the odd powers: $e^{\theta J} = I\cos\theta + J\sin\theta = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
? It is Euler’s formula with matrices: the exponential of $J$ is a rotation.
3. **By the eigenvalues:** they are $\pm i$, and become $e^{\pm i\theta}$. The trace is $2\cos\theta$, equal to that of the result.
? The determinant is $e^{i\theta}e^{-i\theta} = 1$.
4. **By many small steps:** $(I + \theta J/n)^n \to e^{\theta J}$. With $\theta = 1$ and $n = 1000$, the first element gives $0.5406$, against $\cos 1 = 0.5403$.
? A finite rotation is an infinity of tiny pushes.
:::

## Systems of differential equations

Differentiate the series of $e^{At}$ with respect to time and out comes $A\,e^{At}$. So [@mit1803]:

:::eq linear-ode

:::sim flow

Each eigenvalue governs a piece of the motion. The real part says whether it grows or dies, and the imaginary part says at what frequency it turns. Go through the five examples and compare:

| Eigenvalues | Motion | Physical example |
| --- | --- | --- |
| real, negative | everything returns to rest | door with a strong damper |
| real, opposite signs | saddle: almost everything runs away | pencil on its tip |
| purely imaginary | turns forever | frictionless pendulum, quantum state |
| complex, negative real part | inward spiral | string that sounds and falls silent |

A second-order equation fits here too. In $m\ddot x = -Kx - b\dot x$, call the velocity $v$ and write

$$\frac{d}{dt}\begin{pmatrix}x\\v\end{pmatrix} = \begin{pmatrix}0&1\\-K/m&-b/m\end{pmatrix}\begin{pmatrix}x\\v\end{pmatrix}$$

If there is a constant push, $\dot{\mathbf{x}} = A\mathbf{x} + \mathbf{b}$, first find the point at rest, $\mathbf{x}^* = -A^{-1}\mathbf{b}$, and then apply the exponential to the difference.

:::check
With $m = 1$, $K = 5$ and $b = 2$, the matrix has trace $-2$ and determinant $5$. The eigenvalues are $-1 \pm 2i$: it oscillates with frequency 2 and dies as $e^{-t}$.
:::

## The exponential of a Hermitian matrix is unitary

The Schrödinger equation is $i\hbar\,\dot{\boldsymbol\psi} = H\boldsymbol\psi$. It is our equation, with $A = -iH/\hbar$:

:::eq propagator

Since $H$ is Hermitian, the eigenvalues of $A$ are purely imaginary. Nothing grows or dies, it only turns. And $U^\dagger = e^{+iHt/\hbar} = U^{-1}$, so $U$ is [[unitary]] and probability is conserved. The two families match: **the Hermitian matrix is the generator, the unitary one is the motion** [@zw805dyn].

## The Pauli matrices

Every 2 × 2 Hermitian matrix is a real combination of four: the identity and the three [[pauli-matrices]]:

:::eq pauli

Each has trace 0, determinant $-1$, eigenvalues $\pm1$ and a square equal to the identity. Two different ones anticommute, and their product gives the third [@zw805spin]:

:::eq pauli-algebra

With them, any two-level problem becomes geometry. Write $H = a_0I + \mathbf{a}\cdot\boldsymbol\sigma$. The eigenvalues are $a_0 \pm |\mathbf{a}|$, and the exponential has a closed form:

:::eq pauli-exp

:::deep Proof of the closed form
From the algebra of the Pauli matrices, $(\hat{\mathbf{n}}\cdot\boldsymbol\sigma)^2 = |\hat{\mathbf{n}}|^2I = I$: the cross terms cancel because the matrices anticommute. So $\hat{\mathbf{n}}\cdot\boldsymbol\sigma$ behaves like a number whose square is 1, and the exponential series splits into even powers, which add up to $\cos$, and odd ones, which add up to $-i\sin$ times the matrix. It is the same calculation done with $J$.
:::

The half angle, $\theta/2$, has a strange consequence: turning a spin by 360° changes the sign of the state. Only at 720° does it return to the start.

## The order matters in the exponent too

With numbers, $e^{a+b} = e^ae^b$. With matrices, this is guaranteed only when they commute. In general, the [[bch-formula]] says

:::eq bch

The next terms bring commutators of commutators. If $[A, B]$ commutes with both, as for position and momentum, the formula stops at the second term.

Programs exploit the small error at short times. Split the Hamiltonian into kinetic energy $T$, easy in the basis of waves, and potential $V$, easy in the basis of positions, and alternate: $e^{-i(T+V)\Delta t} \approx e^{-iV\Delta t/2}e^{-iT\Delta t}e^{-iV\Delta t/2}$, with an error that falls as $\Delta t^3$. It is one of the most used methods for moving wave packets. The simulation of the chapter {ch:position-momentum} uses another, also with short steps: it alternates the real and imaginary parts of the wave.

:::story
Calculating $e^A$ well is harder than it looks. In 1978, Cleve Moler and Charles Van Loan wrote a paper entitled "Nineteen dubious ways to compute the exponential of a matrix", and in 2003 they returned to the subject, 25 years later [@moler2003]. The conclusion: some methods are better than others, and none suits everything. Adding the series term by term is among the worst: for $e^{-20}$, the terms exceed $10^7$ before cancelling.
:::

```python
import numpy as np
from scipy.linalg import expm
A = np.array([[0, 1], [-5, -2]])
print(np.linalg.eigvals(A))        # -1 ± 2i
print(expm(A * 0.5) @ [1, 0])      # posição e velocidade em t = 0,5
print(np.exp(A))                   # cuidado: exponencial de cada elemento, outra coisa
```

## Exercises

1. Calculate $e^N$ for $N = \begin{pmatrix}0&3\\0&0\end{pmatrix}$.
2. Show that $\det e^A = e^{\mathrm{tr}A}$.
3. Write $\begin{pmatrix}3&1-i\\1+i&1\end{pmatrix}$ with Pauli matrices and find the eigenvalues.

:::deep Answers
1. $N^2 = 0$, so the series stops: $e^N = I + N = \begin{pmatrix}1&3\\0&1\end{pmatrix}$.
2. The determinant is the product of the eigenvalues $e^{\lambda_i}$, which is $e^{\sum\lambda_i}$, and the sum of the eigenvalues is the trace.
3. $2I + \sigma_x + \sigma_y + \sigma_z$. The eigenvalues are $2 \pm \sqrt3$.
:::

## Test what stayed

:::quiz
? The eigenvalues of $A$ are $-0.1 \pm 3i$. How does the solution of $\dot{\mathbf{x}} = A\mathbf{x}$ move?
- It runs away in a straight line | The imaginary part makes it turn.
+ It turns many times while slowly shrinking | Right. The frequency is 3 and the decay 0.1.
- It turns forever with the same size | That would need a zero real part.
? When is $e^{A+B} = e^Ae^B$?
- Always | Only with numbers.
- When A and B are Hermitian | Two Hermitian matrices may not commute.
+ When A and B commute | Exactly. The first correction term is half the commutator.
? $H$ is Hermitian. What is $e^{-iHt/\hbar}$?
+ Unitary | Yes. That is why probability is conserved.
- Hermitian | Its adjoint has the opposite sign in the exponent.
- A projector | Projectors have no inverse, and this one does.
:::
