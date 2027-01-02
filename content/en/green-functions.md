---
lead: So far each problem had its own trick. Now comes the method: solve once for a point source, with the boundaries that matter, and everything else becomes a sum. The same idea serves electrostatics, waves and the electrons of a solid.
- build the Green's function of a problem
- use spherical harmonics to separate source and observer
- understand where the condition of causality comes from
- recognize Green's functions in quantum mechanics
---
## One source at a time

Poisson's equation is linear. A charge distribution is a sum of points, and the response is the sum of the responses. The [[green-function]] is the response to a single point [@jacksonbook; @zangwill]:

:::eq green-def

In empty space, it is $G_0 = \dfrac{1}{4\pi|\mathbf{r} - \mathbf{r}'|}$, Coulomb's law. With boundaries, add to it a solution of Laplace's equation that gets the value on the surface right. That is exactly the image charge of {ch:boundary-problems}. With the function in hand, charges and voltages enter a single formula:

:::eq green-sol

:::deep Where the formula comes from
From Gauss's theorem applied to $\varphi\nabla G - G\nabla\varphi$. The volume gives $\int(\varphi\nabla^2G - G\nabla^2\varphi) = -\varphi(\mathbf{r}) + \tfrac{1}{\varepsilon_0}\int G\rho$. The surface gives $\oint(\varphi\,\partial_nG - G\,\partial_n\varphi)$, and the second term vanishes because $G = 0$ there. With another condition, $\partial_nG$ constant on the boundary, the formula uses the field on the surface instead of the potential. That is Neumann's.
:::

It has a useful symmetry: $G(\mathbf{r}, \mathbf{r}') = G(\mathbf{r}', \mathbf{r})$. Swapping source and detector does not change the signal. This **reciprocity** also holds for antennas, and it is broken only by a magnetic field or by materials that change in time.

:::steps A disc at V volts in a grounded plane
1. For the half-space above a plane, $G = \dfrac{1}{4\pi}\left(\dfrac{1}{|\mathbf{r} - \mathbf{r}'|} - \dfrac{1}{|\mathbf{r} - \mathbf{r}'_{\mathrm{im}}|}\right)$, with the image on the other side.
? It vanishes on the plane, as the condition demands.
2. On the plane, for an observer on the axis at height $z$, $-\dfrac{\partial G}{\partial n'} = \dfrac{z}{2\pi\,(s^2 + z^2)^{3/2}}$.
? $s$ is the distance to the centre of the disc.
3. With no charges in the volume, only the boundary is left: $\varphi(z) = V\displaystyle\int_0^a\frac{z\,s\,ds}{(s^2 + z^2)^{3/2}} = V\left(1 - \frac{z}{\sqrt{z^2 + a^2}}\right)$.
? The $2\pi$ of the ring cancels the one in the denominator.
4. Near the disc, $\varphi \to V$. Far away, $\varphi \approx Va^2/2z^2$, the potential of a dipole.
? No charge had to be calculated.
:::

## Separating source and observer

The potential $1/|\mathbf{r} - \mathbf{r}'|$ mixes the two points. In spherical coordinates, it separates [@jacksonbook; @stratton]:

:::eq addition-eq

For an observer far from all charges, $r_> = r$ and $r_< = r'$, and the whole multipole expansion comes out, with every term:

$$\varphi(\mathbf{r}) = \frac{1}{\varepsilon_0}\sum_{lm}\frac{q_{lm}}{2l + 1}\,\frac{Y_{lm}(\theta, \varphi)}{r^{l+1}}, \qquad q_{lm} = \int Y_{lm}^*\,r'^{\,l}\,\rho(\mathbf{r}')\,d^3r'$$

There are $2l + 1$ numbers per order: one for the charge, three for the dipole, five for the quadrupole. The same formula calculates the repulsion between two electrons in an atom, and it is how Slater integrals and crystal-field parameters appear in electronic structure codes.

## Waves, and the direction of time

For oscillating sources, the equation is Helmholtz's, $\left(\nabla^2 + \omega^2/c^2\right)G_\omega = -\delta^3(\mathbf{r})$. It has two solutions with spherical symmetry, $e^{+ikr}/4\pi r$ and $e^{-ikr}/4\pi r$. The first is a wave leaving the source. The second arrives at it from all sides, arranged in advance. Choosing the first is imposing [[causality]]:

:::eq green-ret

Maxwell's equations do not tell past from future. The initial conditions do: we never see waves converge by themselves onto a lamp that is off. In the calculation, the choice appears as a tiny imaginary part in the frequency, $\omega \to \omega + i0^+$. The same $i0^+$ runs through all of many-body theory.

## Modes, density of states and electrons

If the operator has eigenfunctions $u_n$ with eigenvalues $\lambda_n$, the Green's function is

$$G(\mathbf{r}, \mathbf{r}'; \lambda) = \sum_n\frac{u_n(\mathbf{r})\,u_n^*(\mathbf{r}')}{\lambda_n - \lambda}$$

Its poles are the eigenvalues. Replace the operator by the Hamiltonian and you have $(E - \hat H)^{-1}$, up to a sign: the Green's function of quantum mechanics. Its imaginary part at $\mathbf{r} = \mathbf{r}'$ counts the states at that energy and at that place. For electrons, it is the local density of states that the tunnelling microscope measures. For light, it is the one that decides how fast an atom emits, in {ch:light-quanta}.

The function also turns a differential equation into an integral one. An object with $\varepsilon_r(\mathbf{r})$ scatters a wave $\psi_0$ like this, for a scalar field:

$$\psi = \psi_0 + \int G_\omega(\mathbf{r} - \mathbf{r}')\,\frac{\omega^2}{c^2}\left[\varepsilon_r(\mathbf{r}') - 1\right]\psi(\mathbf{r}')\,d^3r'$$

Replacing $\psi$ by $\psi_0$ inside the integral is the Born approximation. Repeating the replacement gives the whole series, which can be drawn with diagrams. It is the first step of scattering theory, from light to the X-rays of {ch:diffraction}.

:::care The value at the point itself
$G$ blows up at $\mathbf{r} = \mathbf{r}'$. For the energy of a charge in its own field, this is the infinity of {ch:electric-potential}. For the vector field, the singularity even depends on the shape of the excluded volume. People who program integral equations spend much of their time at this point.
:::

## Exercises

1. Find the Green's function of $-d^2/dx^2$ on $[0, L]$ with $G = 0$ at the ends.
2. Show, with the boundary formula, that the potential at the centre of a sphere with no charges is the average over the surface.
3. In two dimensions, what is the Green's function of the Laplacian?

:::deep Answers
1. $G = x_<(L - x_>)/L$. It is the shape of a string with fixed ends, pulled at one point.
2. With the source at the centre, $G = (1/r - 1/R)/4\pi$, and $-\partial_rG = 1/4\pi R^2$ is the same over the whole surface.
3. $-\ln|\mathbf{r} - \mathbf{r}'|/2\pi$. It is the potential of a wire.
:::

## Test what stayed

:::quiz
? What changes in the Green's function when you change the charges?
- Everything | It is the response to a charge of size 1.
+ Nothing | Right. It depends on the operator and on the boundaries.
- Only the distant part | Not even that.
? Why is $e^{+ikr}$ chosen, with $e^{-i\omega t}$?
- Because the other does not solve the equation | Both do.
+ Because it describes waves leaving the source | That's it. It is causality.
- Because it is smaller far away | Both fall as $1/r$.
? The poles of a Green's function, seen as a function of energy, are
+ the eigenvalues of the operator | Yes. That is how levels and quasiparticles are found.
- the positions of the charges | Those are singularities in space.
- errors of the approximation | They are the physics.
:::
