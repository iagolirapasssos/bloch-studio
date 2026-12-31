---
lead: An electron is neither a little ball nor an infinite wave. It is a packet, which travels, spreads and, facing a wall, splits in two. In this chapter position and momentum become two bases of the same space, and the Schrödinger equation moves on your screen.
- go from the wave function in $x$ to the wave function in $p$
- write $\hat x$ and $\hat p$ in both bases
- calculate the speed and the spreading of a packet
- estimate the chance of going through a barrier
---
## A basis with a ket for each point

Spin has two possible results. Position has infinitely many, one for each point. Sums become integrals and the Kronecker delta becomes the [[delta-function]]; the rest stays the same [@zw805bk]:

:::eq position-basis

| | Two states | Position | Momentum |
| --- | --- | --- | --- |
| component | $\langle n\vert\psi\rangle$ | $\langle x\vert\psi\rangle = \psi(x)$ | $\langle p\vert\psi\rangle = \tilde\psi(p)$ |
| identity | $\sum_n\lvert n\rangle\langle n\rvert$ | $\int\lvert x\rangle\langle x\rvert\,dx$ | $\int\lvert p\rangle\langle p\rvert\,dp$ |
| $\hat x$ | none | multiply by $x$ | $i\hbar\,d/dp$ |
| $\hat p$ | none | $-i\hbar\,d/dx$ | multiply by $p$ |

Notice the symmetry of the last two rows. Each operator is simple in its own basis, and a derivative in the other.

The bridge between them is $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$. Insert an identity, and the Fourier transform appears [@zw805unc]:

:::eq momentum-wf

:::deep The most famous commutator, and why it does not fit in finite matrices
Apply both orders to a function: $\hat x\hat p f = -i\hbar xf'$, and $\hat p\hat xf = -i\hbar(xf)' = -i\hbar f - i\hbar xf'$. The difference is $[\hat x, \hat p]f = i\hbar f$.

With $N \times N$ matrices, the trace of $AB - BA$ is always zero, and that of $i\hbar I$ is $i\hbar N$. There is no solution. When a program uses a finite grid, the rule holds for smooth functions and fails at the edges.
:::

## Momentum is the generator of motion

The operator $\hat T(a) = e^{-i\hat pa/\hbar}$ pushes the whole state by a distance $a$. The proof is the Taylor series: $e^{-a\,d/dx}f(x) = f(x) - af'(x) + \tfrac{a^2}{2}f''(x) - \cdots = f(x - a)$. Momentum is to space what energy is to time.

In a crystal, only translations by a lattice vector leave everything the same. Their eigenvalues are $e^{-ika}$, and that is where the number $k$ of Bloch’s theorem comes from.

## A packet that travels and widens

Start with a bell of width $\sigma$ in position. In momentum it is also a bell, of width $\hbar/2\sigma$: the product is $\hbar/2$, the smallest possible. Free of forces, each component $p$ turns at the frequency $p^2/2m\hbar$. The exact result:

:::eq packet-spread

The centre travels at the group velocity, $p_0/m$, like an ordinary particle. The width grows because the components have different speeds. The tighter at the start, the faster it spreads.

:::check
An electron with $\sigma = 1\ \mathrm{nm}$: $\hbar/(2m) = 0.0579\ \mathrm{nm^2/fs}$, and the width grows by 41% in $\sigma^2/(\hbar/2m) = 17\ \mathrm{fs}$. A 1 g ball with $\sigma = 1\ \mathrm{\mu m}$ would take $2\times10^{19}\ \mathrm{s}$, longer than the age of the universe.
:::

## Against the wall

:::sim tunnelpack

The packet arrives, interferes with itself as it hits, and splits in two: one that goes back and one that got through. The electron did not divide. A measurement finds it whole, on one side **or** the other, with the probabilities that the simulation shows.

For a single energy, matching the waves on both sides gives an exact result:

:::eq barrier-t

:::steps What decides the passage
1. Electron with $E = 0.6\ \mathrm{eV}$, wall of $0.8\ \mathrm{eV}$ and $0.5\ \mathrm{nm}$. $\kappa = \sqrt{0.2/0.0381} = 2.29\ \mathrm{nm^{-1}}$.
? $\hbar^2/2m = 0.0381\ \mathrm{eV\,nm^2}$ for the electron.
2. $\sinh(\kappa w) = \sinh 1.146 = 1.41$. $T = 1/\left(1 + \dfrac{0.64\times1.99}{4\times0.6\times0.2}\right) = 0.27$.
? The simulation, with a 2.5 nm packet, gives the same to within 0.2 points.
3. With twice the width, $T = 0.030$. With four times, $0.0003$.
? For wide walls, $T \propto e^{-2\kappa w}$. That sensitivity is what lets the tunnelling microscope see atoms [@zwiebachw].
:::

## Exercises

1. Show that $\langle\hat p\rangle = 0$ for any real wave function.
2. What does $e^{ikx}$ do to the average momentum when it multiplies $\psi(x)$?
3. In the simulation, set the height to $-1$ eV. Why does part of the packet still go back?

:::deep Answers
1. $-i\hbar\int\psi\psi'\,dx = -\tfrac{i\hbar}{2}[\psi^2] = 0$ at the ends. A real wave is an equal sum of waves going and coming.
2. It adds $\hbar k$, because the derivative of the factor brings $ik$. That is how the simulation launches the packet.
3. The wave reflects at any sudden change of the medium, even when the medium gets "better", like light on glass.
:::

## Test what stayed

:::quiz
? What is $\tilde\psi(p)$?
- Another wave function, of another state | The state is the same; the basis changed.
+ The components of the same ket in the momentum basis | Right. It is the Fourier transform of ψ(x).
- The derivative of ψ(x) | The derivative shows up in the operator, not in the change of basis.
? Two free-electron packets start at 1 nm and 5 nm. Which one spreads faster?
+ The 1 nm one | Exactly. A tight position needs many speeds.
- The 5 nm one | It has a sharper momentum, and holds together.
- Both the same | The typical time grows as σ².
? After hitting the wall, 27% of the packet is on the other side. What does a detector there see?
- 27% of an electron | A fraction of an electron is never measured.
- An electron with 27% of the energy | The energy of what got through is the same.
+ A whole electron, in 27% of the repetitions | Yes. It is the Born rule.
:::
