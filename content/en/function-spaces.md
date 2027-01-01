---
lead: A function is a vector with infinitely many components. With that sentence, everything you learned about arrows and matrices becomes valid for waves, Fourier series and the wave function of an electron.
- treat functions as vectors, with an inner product and a basis
- write derivatives and potentials as matrices
- use the Dirac delta without fear
- say what a Hilbert space is and why it has to be complete
---
## From list to graph

Measure the height of a string at 5 points: 5 numbers, a vector with 5 components. Measure at 1000 points: a vector with 1000. In the limit, the index $i$ becomes the position $x$, and the component $v_i$ becomes $f(x)$. Adding functions means adding point by point, as vectors are added.

The whole dictionary:

| Vectors | Functions |
| --- | --- |
| index $i$ | position $x$ |
| $\sum_i v_i^*w_i$ | $\int f^*(x)\,g(x)\,dx$ |
| matrix $A_{ij}$ | kernel $A(x, x')$ |
| $\delta_{ij}$ | $\delta(x - x')$ |
| eigenvector | eigenfunction |
| orthonormal basis | sines and cosines, polynomials, orbitals |

The inner product of functions i [@zw805la]s

:::eq inner-functions

## A basis of waves

On an interval of length $L$, with fixed ends, the functions $u_n(x) = \sqrt{2/L}\,\sin(n\pi x/L)$ are orthonormal. Check it with an integral:

$$\frac{2}{L}\int_0^L \sin\frac{m\pi x}{L}\,\sin\frac{n\pi x}{L}\,dx = \delta_{mn}$$

And every reasonable function is a sum of them, with coefficients that come from the inner product, $c_n = \int u_n^*(x)\,f(x)\,dx$, like the shadow of a vector on an axis. For a function of period $a$, the waves $e^{i2\pi nx/a}$ are used, and it is customary to put the $1/a$ in the coefficient:

:::eq fourier-coef

:::sim modes

The squared length is the same in any basis, $\|f\|^2 = \sum_n|c_n|^2$. It is Pythagoras’ theorem with infinitely many sides, and it is called Parseval’s equality. The simulation shows how much of it the terms in use have already recovered.

:::steps The coefficients of a step
1. Take $f(x) = 1$ between $0$ and $L$. Then $c_n = \sqrt{2/L}\int_0^L \sin(n\pi x/L)\,dx = \sqrt{2/L}\,\dfrac{L}{n\pi}\,(1 - \cos n\pi)$.
? It is the projection of the function onto wave $n$.
2. For even $n$, $\cos n\pi = 1$ and $c_n = 0$. For odd $n$, $c_n = 2\sqrt{2L}/(n\pi)$.
? Even waves are antisymmetric about the middle, and the function is symmetric.
3. Parseval: $L = \dfrac{8L}{\pi^2}\left(1 + \tfrac19 + \tfrac1{25} + \cdots\right)$.
? The first wave alone carries $8/\pi^2 = 81\%$ of the squared length. As a bonus, the sum of the series is $\pi^2/8$.
:::

## Derivatives are matrices

Divide the interval into points separated by $h$. The second derivative at a point depends on it and its two neighbours:

:::eq second-difference

It is the same matrix as that of the springs and of the chain of atoms. So a free electron on a fine grid **is** a tight-binding model, with hopping $t = -\hbar^2/(2mh^2)$. A potential $V(x)$ is a diagonal matrix, with $V(x_i)$ at each position. Add the two, diagonalize, and you have a program that solves the Schrödinger equation in one dimension for any potential. It is already at work in the simulators of this book.

```python
import numpy as np
N, L = 400, 1.0                    # caixa de 1 nm
h = L / (N + 1); x = h * np.arange(1, N + 1)
c = 0.0380998                      # ħ²/2m em eV nm²
V = 0 * x                          # troque pelo potencial que quiser
H = np.diag(2*c/h**2 + V) - c/h**2 * (np.eye(N, k=1) + np.eye(N, k=-1))
E, u = np.linalg.eigh(H)
print(E[:3])                       # 0.376  1.504  3.384 eV
```

The first derivative, on its own, is anti-Hermitian: integration by parts changes the sign. Multiplied by $-i\hbar$, it becomes Hermitian, and it is the momentum operator. That is what the $i$ of quantum mechanics is there for.

## The Dirac delta

Which function plays the role of $\delta_{ij}$, that is, of "everything at a single point"? An infinitely thin and tall pile, with area 1. It is the [[delta-function]], and what defines it is what it does inside an integral:

:::eq delta-eq

The second equality says that adding waves of all $k$, with the same weight, gives a pile at one point. It is the completeness relation of plane waves [@zw805bk].

The delta is not a vector of our space: the integral of its square is infinite. Plane waves are not either. They work as rulers for writing the real vectors, and that is why their "norms" are deltas instead of 1.

## Hilbert space

A [[hilbert-space]] is a vector space with an inner product in which nothing is missing: every sequence of vectors that get closer and closer to each other arrives at a vector **of the space itself**. This is called completeness [@axler2024].

Rational numbers show the defect to be avoided: $1;\ 1.4;\ 1.41;\ 1.414\ldots$ are all rational and approach $\sqrt2$, which is not. Continuous functions have the same defect: sums of continuous waves can approach a step. The right space is that of square-integrable functions, $L^2$, which includes steps. In finite dimension, every inner-product space is already complete, and that is why the subject did not come up earlier.

:::care What changes in infinite dimension
Not everything carries over without care. A Hermitian operator may have no eigenvector inside the space: position and momentum are like that, and their spectrum is continuous. The trace of a commutator, which is zero for matrices, no longer is: $[x, p] = i\hbar$ is impossible with finite matrices. And not every symmetric operator is self-adjoint, because the boundary conditions count too. This book uses the rules with the usual care of physicists and warns where they fail.
:::

## Exercises

1. Show that $f(x) = x$ and $g(x) = 1$ are orthogonal on $[-1, 1]$, and not on $[0, 1]$.
2. Calculate $\int x^2\,\delta(x - 3)\,dx$ and $\int x^2\,\delta(2x)\,dx$.
3. Apply Gram-Schmidt to $1, x, x^2$ on $[-1, 1]$. Which famous polynomials appear?

:::deep Answers
1. $\int_{-1}^1 x\,dx = 0$, and $\int_0^1 x\,dx = 1/2$. Orthogonality depends on the interval.
2. $9$ and $0$. In general, $\delta(2x) = \tfrac12\delta(x)$.
3. $1$, $x$ and $x^2 - \tfrac13$: the Legendre polynomials, up to a factor. With $x = \cos\theta$, they are the angular part of the hydrogen orbitals that are symmetric about the $z$ axis.
:::

## Test what stayed

:::quiz
? What plays the role of the sum $\sum_iv_i^*w_i$ for functions?
- The derivative of the product | It gives another function, and we want a number.
+ The integral of $f^*g$ | Right. The sum over the index became a sum over positions.
- The value of the product at the origin | That looks at a single point.
? Which matrix represents the second derivative on a grid?
+ $-2$ on the diagonal and $1$ at the neighbours, all divided by $h^2$ | Exactly. It is the matrix of the chain of atoms.
- A diagonal with the values of $f''$ | That would already be the answer, not the operator.
- The identity | The identity does not change the function.
? Why is the plane wave $e^{ikx}$ on the whole line not a vector of Hilbert space?
- Because it is complex | Complex vectors are welcome.
- Because it is not continuous | It is continuous everywhere.
+ Because the integral of its squared modulus is infinite | Yes. Only packets, which add many waves, have a finite norm.
:::
