---
lead: Almost no real device has a solution on paper. Phone antennas, chips for light and aircraft invisible to radar come out of the computer. This chapter shows how the calculation works inside and, more importantly, how to know whether it is right.
- write an FDTD program in one dimension
- choose the grid and the time step
- absorb waves at the edge of the grid
- choose between FDTD, finite elements and other methods
---
## Maxwell on a board

In 1966 Kane Yee found the arrangement that is still used [@yee1966]. Put $E$ on the nodes of the grid and $H$ in the middle of the cells. Do the same in time: $E$ at whole instants, $H$ at half ones. Each derivative becomes centred, with a second-order error, and each field advances using only its neighbours:

:::eq yee-eq

This is the finite-difference time-domain method, FDTD for short [@inan; @meep2010]. There is no linear system and no matrix. In three dimensions, the components of $\mathbf{E}$ sit on the edges of each cube and those of $\mathbf{H}$ on the faces, and $\nabla\cdot\mathbf{B} = 0$ keeps itself, up to rounding.

:::sim emfdtd

The whole program fits in twenty lines, in units with $c = \Delta x = 1$:

```python
import numpy as np

N, n, S = 800, 2.0, 0.5
eps = np.ones(N + 1)
eps[N // 2:] = n**2
eps[N // 2] = (1 + n**2) / 2      # average at the boundary
x = np.arange(N + 1)

def pulse(x):
    return np.exp(-((x - 200) / 20)**2)

E = pulse(x)
H = pulse(x[:-1] + 0.5 + S / 2)   # half a step ahead
before = (E[:400]**2 + H[:400]**2).sum()

for step in range(900):
    E[1:-1] -= S / eps[1:-1] * (H[1:] - H[:-1])
    H -= S * (E[1:] - E[:-1])

after = (E[:400]**2 + H[:400]**2).sum()
print(after / before, ((n - 1) / (n + 1))**2)
```

It prints 0.1110 against 0.1111 from Fresnel's formula.

## The step that cannot be large

In one time step, information moves one cell on the grid. If light moves farther than that, the program cannot keep up, and the error blows up:

:::eq courant-eq

This is the [[courant-number]]. In the simulation, set 1.05 and wait.

The grid also changes the speed of light. A plane wave on the grid obeys

:::eq numdisp-eq

With $S = 0.5$ and 10 points per wavelength, the wave moves 1.2% slower. With 20 points, 0.3%. The error falls as the square, and it accumulates: after a hundred wavelengths, 0.3% is already a third of a wave of delay. In two or three dimensions, it also depends on the direction.

:::steps How much does a 5 μm cube of silicon cost?
1. With light of 1.55 μm and index 3.5, 20 points per wave inside the material require $\Delta x = \dfrac{\lambda}{20\,n} = \dfrac{1550}{20\times3.5} = 22\ \mathrm{nm}$.
? What counts is the wave in the material, not in vacuum.
2. That is $(5000/22)^3 \approx 1.2\times10^7$ cells, with six fields of 8 bytes: 0.6 GB.
? It fits in an ordinary computer.
3. The step is $\Delta t = \dfrac{0.5\,\Delta x}{c} = 3.7\times10^{-17}\ \mathrm{s}$. One picosecond is 27 thousand steps.
? A resonance with a high $Q$ rings for much longer than that, and this is where FDTD suffers.
4. Halving $\Delta x$ multiplies the cost by 16.
? Eight times more cells and twice as many steps.
:::

## The edge that swallows the wave

The grid ends, and space does not. A simple edge is a mirror. Jean-Pierre Berenger showed in 1994 how to build a layer that absorbs without reflecting [@berenger1994]. The clearest reading is that of a coordinate that becomes complex [@johnsonpml]:

:::eq pml-eq

The wave does not notice the change, because the solution is still the same function, seen at other points. It only decays. This is the [[matched-layer]].

:::care It is perfect in the equations, not on the grid
On the grid, a small reflection remains, which shrinks if the absorption is turned on gradually. And the PML fails when the structure enters it in a periodic pattern, such as a cut photonic crystal, or with waves in which phase and energy travel in opposite directions [@johnsonpml].
:::

## Other ways

| Method | How it works | Good for |
|---|---|---|
| FDTD | advances in time on a grid | broadband response, pulses, nonlinear materials |
| Finite elements | mesh of tetrahedra, one frequency at a time | curved shapes, metals, resonances |
| Plane waves | eigenvalues in a repeating cell | bands of photonic crystals [@mpb2001] |
| Integral equations | only the surface, with Green's functions | antennas and large objects in free space |

Finite elements start from an integral form of the equation, multiplied by a test function $\mathbf{w}$:

$$\int\left[\frac{1}{\mu_r}(\nabla\times\mathbf{w})\cdot(\nabla\times\mathbf{E}) - \frac{\omega^2}{c^2}\,\varepsilon_r\,\mathbf{w}\cdot\mathbf{E}\right]dV = i\omega\mu_0\int\mathbf{w}\cdot\mathbf{J}\;dV$$

The field becomes a sum of simple functions in each tetrahedron, and the integral, a sparse matrix. The functions used live on the **edges**, not on the vertices. With vertex functions, false solutions with the wrong divergence appear. It is the same care as Yee's, in another language.

## How to know whether it is right

1. **Converge.** Repeat with a finer grid and watch the number change. If it did not, good; if it did, go on. See {ch:convergence}.
2. **Compare with an exact solution.** Fresnel for layers, Mie for spheres. The simulation of {ch:scattering} serves as an answer key.
3. **Check the energy.** Reflection, transmission and absorption must add up to 1.
4. **Swap source and detector.** In reciprocal media, the signal is the same.
5. **Move the edge away.** If the result changes, the absorption is not good.

At a step in the index, the order of the error falls from two to one, because the boundary passes through the middle of a cell. Serious programs take a careful average of $\varepsilon$ there to recover the precision. The line "average at the boundary" in the code above is its simplest version.

## Exercises

1. Show that the dispersion relation of the grid gives exactly $\omega = ck$ when $S = 1$.
2. Why is $S = 1$ not always used?
3. A metal has $\varepsilon_r = -20$. What happens if you put this number straight into FDTD?

:::deep Answers
1. $\sin(\omega\Delta t/2) = \sin(k\Delta x/2)$ with $\Delta x = c\Delta t$.
2. In 2D and 3D the limit is below 1, and inside a material of index $n$ the wave moves $S/n$ cells per step, not one.
3. The calculation blows up. A negative $\varepsilon$ exists only together with dispersion: the polarization must be calculated too, with the spring equation of {ch:scattering}.
:::

## Test what stayed

:::quiz
? You halve the grid without changing the time step. The program blows up. Why?
- Memory ran out | It would stop with another message.
+ The Courant number doubled and went over the limit | Right. Cut the time too.
- A fine grid is less accurate | It is more accurate.
? The sum R + T came out as 1.04 in a lossless material. This
- is acceptable | Energy does not come from nothing.
- shows gain in the material | There is no gain in the model.
+ warns of an error: normalization, short time or a bad edge | That's it. Look for it before going on.
? Which method would you use for the response of an antenna at a hundred frequencies at once?
+ FDTD, with a short pulse and a Fourier transform | Right. One run gives them all.
- Plane waves | They are for periodic structures.
- Finite elements with one frequency | It works, but it is a hundred calculations.
:::
