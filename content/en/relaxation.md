---
lead: So far the atoms were nailed down. If the energy changes when they move, there is a force, and the computer can follow it to the bottom of the valley. From that walk come the lattice, the stiffness and the vibration frequencies of the material.
- understand why forces come almost for free
- relax a structure and know when to stop
- get the lattice and the bulk modulus from an energy curve
- calculate a vibration frequency with three energies
---
## Forces without repeating the calculation

A cell with 50 atoms has 150 coordinates. If each component of the force required a new calculation, it would be hopeless. The theorem of Hellmann and Feynman saves the day: Richard Feynman published his version in 1939, still a student [@feynman1939].

:::steps Why the density need not respond
1. The energy depends on the position in two ways: $E(\lambda) = \langle\psi_\lambda\vert\hat H_\lambda\vert\psi_\lambda\rangle$.
? The operator changes, and the state changes with it.
2. Differentiate. The two terms with $\partial\psi$ add up to $E\,\partial_\lambda\langle\psi\vert\psi\rangle$.
? Because $\hat H\vert\psi\rangle = E\vert\psi\rangle$ on both sides.
3. The norm is always 1, and its derivative is zero.
? What is left is $dE/d\lambda = \langle\psi\vert\partial_\lambda\hat H\vert\psi\rangle$.
:::

Applied to the nuclei, this gives a force that is pure electrostatics: the cloud pulls, the other nuclei push.

:::eq hf-force

**All** the forces come from a single calculation, and that is why relaxing 50 atoms is possible. The same trick gives the stress, the derivative with respect to the size of the cell, in the form obtained by Ole Nielsen and Richard Martin in 1983 [@nielsen1983].

:::care When the basis moves too
If the basis functions are attached to the atoms, step 3 fails: moving the atom moves the basis. A correction appears, studied by Péter Pulay in 1969 [@pulay1969]. Plane waves do not have this term in the forces. But they do when the **cell** changes: with a fixed cutoff the number of waves changes, and the pressure comes out wrong. This is the Pulay stress, and the cure is to raise the cutoff and redo the calculation in the final cell.
:::

## Going down the valley

To relax is to repeat: calculate the forces, move the atoms a little along them, calculate again. Algorithms such as BFGS learn the curvature of the valley along the way. FIRE, by Erik Bitzek and colleagues, lets the atoms go like a ball with a clever brake, which stops it whenever it begins to climb [@bitzek2006].

Stop when the largest force falls below a limit, typically 0.01 to 0.03 eV/Å for energies, and ten times less for vibrations. And remember:

- **Zero force is not a minimum.** On top of a hill it is zero too. If you start from a symmetric position, symmetry prevents the atoms from leaving it.
- **The minimum is local.** Starting from different structures is a duty, not a whim.

:::try Push before letting go
Move the atoms by something like 0.02 Å at random before relaxing. If they come back to the symmetric position, it is stable. If they run away, you have just discovered a distortion.
:::

## The lattice and the stiffness

For a cubic crystal one curve is enough: the energy for several volumes. The form used to fit it comes from Francis Birch, a geophysicist interested in the interior of the Earth [@birch1947]:

:::eq birch

:::sim eosfit

The [[bulk-modulus]] $B_0$ measures how much pressure is needed to compress: it is the curvature at the bottom of the valley. Compare with experiment.

| Silicon | LDA | PBE | measured |
| --- | --- | --- | --- |
| $a_0$ (Å) | 5,402 | 5,476 | 5,431 |
| $B_0$ (GPa) | 94 | 87 | 98 |

LDA binds too strongly and shrinks the lattice by 0.5%. PBE binds too weakly and stretches it by 0.8%. This pair of signs appears in almost every solid, and the review by Jörg Neugebauer and Tilmann Hickel presents it as a rule of thumb [@neugebauer2013]. The measured values are those of the semiconductor database of the Ioffe Institute [@ioffesim].

:::care Zero kelvin and without vibrating
The calculation freezes the nuclei. The experiment is done at 300 K, with atoms that tremble even at absolute zero, which expands the lattice a little. When comparing at the 0.1% level, this correction counts.
:::

## Bending instead of squeezing

Deform the cell, read the stress, and the ratio between the two is an elastic constant. A cubic crystal has three. We did silicon in LDA, with strains of 0.4%:

| Constant (GPa) | calculated | measured |
| --- | --- | --- |
| $C_{11}$ | 160 | 166 |
| $C_{12}$ | 61 | 64 |
| $C_{44}$, atoms held | 104 | |
| $C_{44}$, atoms free | 77 | 80 |

The last two rows are the lesson. Under shear, the two atoms of the cell settle inside it and relieve the stress. Forgetting to relax them gives an error of 30%. A cubic crystal is stable when $C_{11} > \vert C_{12}\vert$, $C_{11}+2C_{12} > 0$ and $C_{44} > 0$. Félix Mouhat and François-Xavier Coudert listed the right conditions for the other symmetries, where the literature carries wrong versions [@mouhat2014].

## A vibration with three energies

Near the bottom every valley is a parabola, and a parabola is a spring. Displace the atoms along a vibration mode, measure the curvature, and you have the frequency. It is the **frozen phonon** method.

:::eq frozen-phonon

:::steps The optical phonon of silicon, by hand
1. We changed the distance between the atoms by $u = \pm0.01871\ \mathrm{\AA}$ along the bond. The energy rose by 2.296 meV on stretching and 2.384 meV on compressing.
? Stretching and compressing do not cost the same. Adding both sides removes the cubic term.
2. $K = (2.384 + 2.296)\times10^{-3}/0.01871^2 = 13.37\ \mathrm{eV/\AA^2} = 214\ \mathrm{N/m}$.
? Each side is worth $\tfrac12Ku^2$, and both together, $Ku^2$.
3. The mass is the reduced one: $\mu = 28.09/2$ atomic mass units $= 2.332\times10^{-26}\ \mathrm{kg}$.
? The two atoms move in opposite directions.
4. $\omega = \sqrt{K/\mu} = 9.58\times10^{13}\ \mathrm{s^{-1}}$, or 15.3 THz, or 509 cm⁻¹.
? Raman scattering measures 520 cm⁻¹ at 300 K [@parker1967]. We are off by 2%.
:::

:::check Two calculations, one number
We repeated it along an unrelated path: perturbation theory, which calculates the response of the density to the displacement [@baroni2001]. It gave 509.6 cm⁻¹, against 508.8 from the frozen phonon. When two different methods agree, typing and unit mistakes are ruled out.
:::

For vibrations of any wavelength there are two roads: linear response, in the review by Stefano Baroni and colleagues [@baroni2001], and supercells with displaced atoms, which programs such as Phonopy automate [@togo2015]. If some frequency comes out **imaginary**, the curvature is negative: you are on top of a hill.

## Exercises

1. A relaxation ended with a maximum force of 0.005 eV/Å and an imaginary frequency. What happened?
2. With $B_0 = 98$ GPa, what pressure shrinks the volume of silicon by 1%?
3. The same spring with germanium, of mass 72.6: what frequency do you predict?

:::deep Answers
1. Symmetry held the atoms at a saddle point. Displace them along that mode and relax again.
2. About $98\times0.01 = 0.98$ GPa, ten thousand atmospheres.
3. $509\times\sqrt{28.09/72.6} = 317$ cm⁻¹. The difference from the measured value tells how much softer the spring of germanium is.
:::

## Test what stayed

:::quiz
? Why do forces come from a single calculation?
- Because they are small | Size does not matter.
+ Because the change of the state does not contribute to first order | Right. It is the Hellmann-Feynman theorem.
- Because the nuclei are classical | That would not give them all at once.
? Your PBE gave a lattice 0.8% larger than measured. Is the calculation wrong?
+ Probably not: it is the typical error of the functional | Exactly. Check convergence and report it.
- Yes, more cutoff is needed | If converged, more cutoff changes nothing.
- Yes, use the measured lattice and hide it | Using the measured one is legitimate; hiding is not.
? What does an imaginary frequency say?
- That the program failed | It may be lack of convergence, but usually there is physics there.
- That the mode does not exist | The mode exists, and the structure escapes along it.
+ That the structure is not a minimum | Yes. The energy goes down along that mode.
:::
