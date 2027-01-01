---
lead: In 1928, Paul Dirac wanted a quantum equation that respected relativity. Out of it came, unasked, spin, the magnetism of the electron and antimatter. Almost eighty years later, it reappeared inside a pencil.
- build the Dirac equation with matrices
- show that spin and the factor g = 2 come out of it
- derive spin-orbit coupling and the fine structure
- say when a calculation of a solid needs relativity
---
## A square root made of matrices

Relativity says $E^2 = p^2c^2 + m^2c^4$. The Schrödinger equation needs $E$, not $E^2$. Dirac looked for a root **linear** in momentum [@dirac1928]:

:::eq dirac-h

Square it. For the cross terms to vanish and the rest to come out right, one needs $\alpha_i\alpha_j + \alpha_j\alpha_i = 2\delta_{ij}$, $\alpha_i\beta + \beta\alpha_i = 0$ and $\beta^2 = 1$. Numbers cannot do that. Matrices can. The three Pauli matrices anticommute among themselves, but a fourth is missing, and there is no fourth in $2\times2$. The smallest size that works is $4\times4$:

$$\alpha_i = \begin{pmatrix}0&\sigma_i\\\sigma_i&0\end{pmatrix}, \qquad \beta = \begin{pmatrix}I&0\\0&-I\end{pmatrix}$$

The wave function has gained four components. Two are the spin. The other two correspond to negative energies, $E = -\sqrt{p^2c^2 + m^2c^4}$, and were read, after some struggle, as the antiparticle of the electron. Carl Anderson photographed the positron in 1932.

:::check
$\hat H^2$ in blocks: the diagonal is $c^2(\boldsymbol\sigma\cdot\mathbf{p})^2 + m^2c^4 = p^2c^2 + m^2c^4$, and off it $mc^3(\boldsymbol\sigma\cdot\mathbf{p} - \boldsymbol\sigma\cdot\mathbf{p}) = 0$.
:::

## Back to low speeds

Electrons in solids almost always move far below $c$. In that case, the two lower components are small, and can be eliminated with the same Löwdin partitioning as in the chapter {ch:perturbation}.

:::steps From four components to two
1. Write the state as $(\chi, \eta)$, with the energy measured from $mc^2$: $E\chi = V\chi + c\,\boldsymbol\sigma\cdot\mathbf{p}\,\eta$ and $(E - V + 2mc^2)\,\eta = c\,\boldsymbol\sigma\cdot\mathbf{p}\,\chi$.
? They are the two rows of the block matrix.
2. Since $2mc^2 = 1.02\ \mathrm{MeV}$ is enormous, $\eta \approx \dfrac{\boldsymbol\sigma\cdot\mathbf{p}}{2mc}\chi$.
? It is of the order of $v/2c$: that is why it is called the small component.
3. Back in the first: $E\chi = \left[\dfrac{(\boldsymbol\sigma\cdot\mathbf{p})^2}{2m} + V\right]\chi$.
? Without a magnetic field, $(\boldsymbol\sigma\cdot\mathbf{p})^2 = p^2$, and there is Schrödinger.
4. With a field, $\mathbf{p}$ becomes $\boldsymbol\pi = \mathbf{p} + e\mathbf{A}$, and $(\boldsymbol\sigma\cdot\boldsymbol\pi)^2 = \pi^2 + e\hbar\,\boldsymbol\sigma\cdot\mathbf{B}$.
? The components of $\boldsymbol\pi$ do not commute with each other, and what is left is the field. The new term, $\tfrac{e\hbar}{2m}\boldsymbol\sigma\cdot\mathbf{B}$, is a magnet with $g = 2$. The measured value is 2.0023, and the difference comes from quantum electrodynamics.
:::

One step further in the expansion, three corrections appear [@simonsdirac]:

:::eq fw-h

The first correction says that mass grows with speed. The last, Darwin’s, exists only where the potential is strongly curved: for a nucleus, it affects s states. The middle one is [[spin-orbit]]. One way of seeing it: in the frame of the electron, the electric field of the nucleus looks partly magnetic, and that field acts on the spin. A factor of 2 in this simple picture must be corrected, and the Dirac equation already has it right.

## The fine structure

Together, the three corrections give a result that depends only on $n$ and $j$:

:::eq fine-structure

:::sim finestructure

:::check
With $Z = 1$, the distance between $2p_{3/2}$ and $2p_{1/2}$ is $\alpha^4mc^2/32 = 45.3\ \mu\mathrm{eV}$, as in the hydrogen spectrum [@hyperfine]. At $Z = 32$, that of germanium, $Z^4$ is a million.
:::

According to Dirac, $2s_{1/2}$ and $2p_{1/2}$ have the same energy. In 1947, Willis Lamb and Robert Retherford measured a difference, now known to be 1057 MHz or 4 μeV [@hyperlamb]. It comes from the vacuum of the electromagnetic field, and explaining it gave rise to modern quantum electrodynamics.

## When a solid needs Dirac

Near the nucleus, the electron is fast: $v/c \approx Z/137$ in the 1s. In gold, with $Z = 79$, that is more than half the speed of light. The s shells shrink, the d shells move out, and the colour of gold changes because of it.

- **Light atoms (C, Si).** Relativity stays hidden in the pseudopotential. Spin-orbit coupling matters only in fine details, such as the top of the valence band.
- **Medium atoms (Ga, As, Mo).** Without spin-orbit coupling, gaps come out wrong by about a tenth of an eV, and the hole masses are wrong too.
- **Heavy atoms (W, Pb, Bi).** It can change the kind of material. Without it, bismuth selenide would not be a topological insulator.

## Dirac in graphene

Near the K point, the electrons of graphene obey $\hat H = v_F\,\boldsymbol\sigma\cdot\mathbf{p}$. It is the Dirac equation in two dimensions, without mass, with $v_F \approx c/300$ in place of $c$. But read with care: this $\boldsymbol\sigma$ is not the spin. It is the pseudospin, which says on which of the two atoms of the cell the electron is.

:::story The Klein paradox
In 1929, Oskar Klein noticed that, by the Dirac equation, a very high barrier becomes **transparent**, unlike Schrödinger’s. With ordinary electrons, an absurd field would be needed. In 2006, Mikhail Katsnelson, Kostya Novoselov and Andre Geim showed that in graphene ordinary barriers are enough: head on, transmission is 100% [@katsnelson2006]. The reason is the pseudospin: turning back would require flipping it, and a smooth potential does not do that. It is great for mobility and awful for anyone who wants a transistor that switches off.
:::

:::care Relativistic, but not because of speed
The electrons of graphene move 300 times slower than light. The equation is similar because of the lattice, not because of relativity. True relativity in graphene is the spin-orbit coupling, and it is tiny.
:::

## Exercises

1. Check that $\sigma_x\sigma_y + \sigma_y\sigma_x = 0$ and calculate $(\boldsymbol\sigma\cdot\mathbf{p})^2$.
2. In a p level, $\lambda\,\mathbf{L}\cdot\mathbf{S}/\hbar^2$ separates $j = 3/2$ from $j = 1/2$. Find the two energies.
3. Add $\Delta\sigma_z$ to the Hamiltonian of graphene. What energies come out, and what is $\Delta$?

:::deep Answers
1. $\sigma_x\sigma_y = i\sigma_z$ and $\sigma_y\sigma_x = -i\sigma_z$. The cross terms vanish, leaving $p^2I$.
2. $+\lambda/2$ for $j = 3/2$ (four states) and $-\lambda$ for $j = 1/2$ (two). The weighted sum is zero.
3. $E = \pm\sqrt{v_F^2p^2 + \Delta^2}$: $\Delta$ plays the role of $mc^2$, and the gap is $2\Delta$. This is what happens in boron nitride, where the two atoms are different.
:::

## Test what stayed

:::quiz
? Why does the Dirac equation need 4×4 matrices?
- Because spacetime has four dimensions | It is a coincidence: in two space dimensions 2×2 matrices are enough.
+ Because it is the smallest size with four anticommuting matrices | Right. In 2×2 there are only three.
- Because the electron has four spins | There are two spins and two signs of energy.
? In which of these calculations is spin-orbit coupling indispensable?
- Bond length of diamond | Carbon is light.
- π bands of graphene on the eV scale | The effect is tiny there.
+ Valence-band top of a semiconductor with bismuth | Exactly. The high Z makes the effect comparable to the gap.
? What does the symbol σ stand for in the Hamiltonian of graphene near K?
- The spin of the electron | The mathematics is the same, the meaning is not.
+ The weight of the wave on each of the two atoms of the cell | Yes. It is the pseudospin.
- The charge of the electron | Charge is not a matrix.
:::
