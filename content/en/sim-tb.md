---
lead: A tight-binding model fits in twenty lines of code. So why use a program? Because it has already made the mistakes for you: the signs, the units, the phases. And because each one was made for a different question.
- choose the program by the question
- write your own, to have something to check against
- tell a fitted model, DFTB and xTB apart
- move a model from one program to another
---
## First, twenty lines

Before installing anything, do graphene by hand. This program gives the bands at one point, and serves as a judge for all the others:

```
import numpy as np
t = -2.7                                   # eV
a = 2.46                                   # Å
a1 = a * np.array([1, 0])
a2 = a * np.array([0.5, np.sqrt(3) / 2])
def H(k):
    f = 1 + np.exp(-1j * k @ a1) + np.exp(-1j * k @ a2)
    return np.array([[0, t * f], [np.conj(t * f), 0]])
K = np.array([4 * np.pi / (3 * a), 0])
print(np.linalg.eigvalsh(H(np.zeros(2))))  # [-8.1  8.1]
print(np.linalg.eigvalsh(H(K)))            # [0  0]
```

A real program has to repeat these numbers: $\pm8.1$ eV at $\Gamma$ and zero at K. If it does not, you misunderstood one of its conventions, and it is better to find out here.

## Who does what

| program | what it does best | how it is used |
| --- | --- | --- |
| VelloTB | real materials with published parameters, from the drawing to the paper | browser, nothing to install |
| PythTB | models and topology: Berry phases, Chern numbers | Python |
| Kwant | transport: attach wires to a device and calculate the conductance | Python |
| WannierTools | topology from Wannier: Fermi arcs, surface states | text files |
| KITE | billions of orbitals, with disorder | Python and C++ |
| DFTB+ | energy, forces and dynamics, with parameters taken from DFT | text files |
| xTB | geometry of large molecules, almost the whole periodic table | command line |

Sources: [@vellotb; @pythtb; @kwant2014; @wanniertools2018; @kite2020; @dftbplus2020; @gfn2]. All of them are open.

## Three things with the same name

"Tight binding" today means at least three things, and the difference matters when deciding whether to believe a number.

- **Fitted model.** The hoppings come from measured or calculated bands ({ch:wannier}). It works for the bands, light and transport of the material it was fitted to. It does not know the total energy.
- **DFTB.** The integrals are calculated once with DFT, kept in tables per pair of elements, and added to a fitted repulsion [@elstner1998]. It gives forces, and so geometry and dynamics, some hundred times faster than DFT [@dftbweb]. It works only for pairs that have a table.
- **xTB.** Parameters per element, and not per pair, chosen to get the geometries, vibrations and weak interactions of molecules right [@gfn2]. The gap it gives is not its strong point.

:::steps Choosing in four questions
1. Do you need forces, to relax or to heat? Then DFTB+ or xTB.
? A bands-only model does not know where the atoms want to be.
2. Does the system have wires, contacts, or does it not repeat? Kwant.
? It solves the scattering without building a huge cell.
3. Is the question an integer, a phase, a surface state? PythTB or WannierTools.
? The first for paper models, the second for a material with Wannier functions.
4. Is it a material or a nanostructure, and do you want bands, light, conductance and defects? VelloTB.
? It already brings the parameters, with the paper they came from.
:::

## Passing a model on

The common format is the `_hr.dat` of Wannier90: each line gives the neighbouring cell, the two orbitals and the hopping, real and imaginary part [@pizzi2020]. PythTB, WannierTools and VelloTB read it. For DFTB, the format is `.skf`.

:::care Where the numbers get lost
Four conventions change from program to program: the sign of $t$; whether the phase uses the position of the atom or only that of the cell; the unit of $\mathbf k$, in fractions or in Å⁻¹; and the factor 2 of spin. The bands do not change with the second, but the Berry curvature point by point does.
:::

:::vello The same test in the IDE
Open **New > Graphene**, press **Run**, and compare with the twenty lines: $\pm8.1$ eV at $\Gamma$. Then go to the **VelloScript** tab, under **Examples**, and run **Gap and width of ribbons**: 18 ribbons in a few seconds, and the three families of the chapter {ch:ribbons-tubes} appear. The library is the same one the program uses, with the table of checks in [validation.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/validation.md) [@vellotbval].
:::

## Exercises

1. Run the twenty lines at M, which is at $(\pi/a)(1, 1/\sqrt3)$. What comes out?
2. Add energy $+\Delta$ on the first atom and $-\Delta$ on the second. How large is the gap? Which material does this imitate?
3. You want the conductance of a nanotube with a vacancy. Name two programs in the table that will do.

:::deep Answers
1. $\pm2.7$ eV: at M, $|f| = 1$.
2. $2\Delta$, at K. It imitates boron nitride.
3. Kwant and VelloTB, which calculate the Landauer conductance. DFTB+ also does transport.
:::

## Test what stayed

:::quiz
? Can a $p_z$ model fitted to the bands of graphene tell the position of an adsorbed atom?
- Yes, by minimizing the band energy | The repulsion between atoms is missing.
+ No: it has no forces | Right. Use DFT or DFTB.
- Only with more k-points | It is not a matter of mesh.
? Two programs give the same bands and different Berry curvatures at each k. Most likely...
- one of them is wrong | Before that, read the conventions.
+ a different phase convention | Exactly. The sum over the zone should agree.
- lack of convergence | The model is exact at each k.
? What is the point of writing the twenty lines, if there are ready programs?
+ To have a known result with which to test any of them | Yes.
- To calculate faster | The programs are faster.
- To avoid having to cite anyone | The source of the method and parameters is always cited.
:::
