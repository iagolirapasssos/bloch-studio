---
lead: Almost no real problem has an exact solution. What one does is start from a similar one that does, and correct it. This chapter teaches the two ways of correcting, perturbation and the variational method, and shows how each can mislead.
- calculate first- and second-order energy corrections
- handle degenerate levels
- use the variational method on the helium atom
- reduce a large matrix to a small one by eliminating distant states
---
## One correction at a time

Write $\hat H = \hat H_0 + \lambda\hat V$. You know everything about $\hat H_0$: the states $|n\rangle$ and the energies $E_n$. The idea is to suppose that the energy and the state are series in $\lambda$ and to match terms of the same power [@zw806c1]. The result:

:::eq pt-energy

Read each term. **First order**: the average of the perturbation in the old state, a diagonal element of the matrix. **Second order**: each of the other states pushes yours, with strength $|V_{mn}|^2$ divided by the distance in energy. It is the usual [[avoided-crossing]], state by state: neighbours above push down, and neighbours below push up. For the ground state, second order is always negative.

:::deep Derivation of the two orders
Put $|\psi\rangle = |n\rangle + \lambda|1\rangle' + \cdots$ and $E = E_n + \lambda E^{(1)} + \lambda^2E^{(2)} + \cdots$, with $|1\rangle'$ perpendicular to $|n\rangle$.

At order $\lambda$: $(\hat H_0 - E_n)|1\rangle' = (E^{(1)} - \hat V)|n\rangle$. Close with $\langle n|$: the left side is zero, and $E^{(1)} = V_{nn}$. Close with $\langle m|$: $\langle m|1\rangle' = V_{mn}/(E_n - E_m)$.

At order $\lambda^2$, close with $\langle n|$: $E^{(2)} = \langle n|\hat V|1\rangle' = \sum_{m \neq n}|V_{mn}|^2/(E_n - E_m)$.
:::

:::steps The same calculation with numbers
1. $H = \begin{pmatrix}1&0.2\\0.2&3\end{pmatrix}$: $\hat H_0$ is the diagonal, and $V$ is the $0.2$.
? The perturbation has no diagonal, so first order is zero.
2. Second order: $E_1 \approx 1 + \dfrac{0.04}{1 - 3} = 0.980$.
? The other level, by symmetry, goes up to 3.020.
3. Exact: $2 - \sqrt{1 + 0.04} = 0.9802$.
? Right to the third decimal. The rule holds when $|V| \ll |E_n - E_m|$: here, 0.2 against 2.
:::

## When levels coincide

If two states have the same energy, second order divides by zero. The formula warns that the question was wrong: among states equal in energy, any combination will do, and it is the perturbation that chooses. The rule: **build the matrix of $\hat V$ only among the degenerate states and diagonalize it**. The eigenvalues are the first-order corrections.

This is how the gap of a crystal opens. The waves $k = \pi/a$ and $k = -\pi/a$ have the same free energy. The potential of the lattice links them, and the matrix $\begin{pmatrix}0&V_G\\V_G^*&0\end{pmatrix}$ gives $\pm|V_G|$.

## The series that never converges

:::sim quartic

Add a term $\lambda x^4$ to the oscillator. With $\lambda = 0.05$, third order is off by less than 0.2%. Now raise it. At $\lambda = 0.2$, third order is **worse** than first order. Carl Bender and Tai Tsun Wu showed that the coefficients grow so fast that the series has zero radius of convergence [@zw806c1]: for any $\lambda$, adding terms helps up to a point and then spoils. Such series are called asymptotic, and quantum electrodynamics, the most precise theory there is, is believed to use one.

The dotted line of the simulation is the other way out: build the matrix of $\hat H$ with $N$ states and diagonalize it. It only improves as $N$ grows, and always stays above the exact value. Why?

## The variational method

Because the average energy of **any** state is a ceiling for that of the ground state, as you proved in the chapter {ch:spectral}:

:::eq variational

Choose a family of functions with a knob, calculate the energy and turn the knob to the minimum. If the family is a linear combination of fixed functions, turning all the knobs at once **is** solving the eigenvalue problem $H\mathbf{c} = ES\mathbf{c}$. All of computational chemistry and tight binding come from there.

:::steps The helium atom in five lines
1. Two electrons, a nucleus with $Z = 2$. Without the repulsion between them, each would have $-4 \times 13.6\ \mathrm{eV}$: a total of $-108.8\ \mathrm{eV}$. Measured: $-79.0\ \mathrm{eV}$.
? The sum of the two ionization energies, 24.6 and 54.4 eV.
2. **First order:** the average repulsion in the $1s^2$ state is $\tfrac54Z \times 13.6 = 34.0\ \mathrm{eV}$. Total: $-74.8\ \mathrm{eV}$.
? A 5% error, with a single integral [@tongtqm2].
3. **Variational:** let the charge of the orbital be a knob, $\zeta$. $E(\zeta) = 2\left[\zeta^2 - 2Z\zeta + \tfrac58\zeta\right] \times 13.6\ \mathrm{eV}$.
? Kinetic energy, attraction of the nucleus and repulsion, in this order.
4. The minimum is $\zeta = Z - \tfrac{5}{16} = 1.69$, and $E = -2\zeta^2 \times 13.6 = -77.5\ \mathrm{eV}$.
? The number 1.69 makes sense: each electron hides a little of the nucleus from the other. That is screening.
5. With functions that depend on the distance between the electrons, Chaim Pekeris reached $-2.903724375$ hartree, $-79.01\ \mathrm{eV}$, in 1959 [@pekeris1959].
? The 1.5 eV missing in step 4 is mostly correlation: the electrons avoid each other. DFT spends almost all of its effort on that piece.
:::

:::care A good energy does not guarantee a good state
The error of the energy is quadratic in the error of the state. A mediocre wave function may give an excellent energy and be far off in another quantity, such as the density far from the nucleus. Always compare the property you want, not only the energy.
:::

## Shrinking a matrix

Often only a few states near one energy matter. The others, far away, can be eliminated, and their effect returns as a correction to the small matrix. It is the partitioning that Löwdin formulated in 1951 [@lowdin1951]:

:::eq lowdin-partition

It is second order in matrix form, and it appears everywhere: the magnetic exchange $4t^2/U$, the effective mass of semiconductors, the hoppings between second neighbours that go through an atom in the middle.

## Exercises

1. An electron in a box of width $L$ feels a weak electric field, $V = eFx$, with the box from 0 to $L$. Find first order.
2. Use the trial $\psi = e^{-bx^2}$ in the potential $\tfrac12m\omega^2x^2$. What comes out?
3. Eliminate the second state of $\begin{pmatrix}0&t\\t&U\end{pmatrix}$ near $E = 0$.

:::deep Answers
1. $eFL/2$ for all levels, because $\langle x\rangle = L/2$. The real change, polarization, is in second order.
2. $E(b) = \tfrac{\hbar^2b}{2m} + \tfrac{m\omega^2}{8b}$, a minimum at $b = m\omega/2\hbar$, with $E = \hbar\omega/2$. The result is exact because the family contains the answer.
3. $H_{\mathrm{eff}} = 0 + t\,\tfrac{1}{0 - U}\,t = -t^2/U$.
:::

## Test what stayed

:::quiz
? First order is not zero, and second order gave a larger correction than it. What to do?
- Add more orders until it converges | It may never converge.
+ Distrust the expansion and look for nearby levels | Right. Diagonalize the nearby states together.
- Accept it, because second order is more precise | Only if the terms are shrinking.
? A variational calculation with more basis functions gave a **higher** energy. What happened?
- The new basis is better | A basis that contains the old one can only go lower.
- It is normal | The variational principle forbids it, if the old basis is inside the new one.
+ There is a numerical error, or the new basis does not contain the old one | Exactly. It is a good sanity check.
? How to treat two levels of the same energy under a perturbation?
+ Diagonalize the matrix of the perturbation between the two | Yes. The right states come out along with the energies.
- Use the second-order formula | It divides by zero.
- Ignore one of them | The perturbation mixes them, however small it is.
:::
