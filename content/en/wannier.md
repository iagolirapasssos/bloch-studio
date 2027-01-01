---
lead: A tight-binding model is as good as its numbers. They may come from a fit, from a chemical recipe, from a first-principles calculation or, today, from a neural network. Each origin has a use and a risk. Here you will fit a model with your own hands and find out how a fit deceives.
- fit parameters and report the error honestly
- explain what a Wannier function is
- choose between a fit, Wannier, extended Hückel and DFTB
- recognize overfitting
---
## Fitting

The oldest road: choose the form of the model, compare with a reference, measured or calculated, and turn the numbers until they agree. The grade is the root mean square error:

:::eq rmse

:::sim fitbands

The reference is a published model of graphene with three shells of neighbours [@kundu2011]. Try to reproduce it with three numbers. Then press “Fit by itself” in the two options of error and compare with this table, calculated here:

| Model | Fitted on | Error near the cone | Error over the whole zone |
|---|---|---|---|
| Only $t = 2{,}57$ | cone | 49 meV | |
| Only $t = 2{,}92$ | whole zone | | 938 meV |
| $t$, $t'$ and $s$ | cone | 22 meV | **629 meV** |
| $t$, $t'$ and $s$ | whole zone | **123 meV** | 187 meV |

The last two lines are the same model, with the same three parameters. Fitted near the cone, it is excellent there and poor elsewhere. Fitted everywhere, it is fair everywhere and good nowhere. **There is no such thing as “the” value of $t$ of graphene: there is the best value for a question.** That is why serious papers use 2.7, 2.8 or 3.0 eV and none of them is wrong.

:::care Four rules of an honest fit
1. Say on which bands and at which $\mathbf{k}$ points the error was measured.
2. Give the mean error **and** the largest error.
3. Align the zero of energy before comparing, and say where it is.
4. Test on something that was not in the fit: another region, a mass, another ribbon width.
:::

With too many parameters, the fit copies the reference point by point and errs between the points. This is [[overfitting]]. A common sign: hoppings to distant neighbours larger than those to near ones. Physically, they should fall with distance.

## Taking the orbitals out of the bands

There is a road without fitting. The Bloch waves of a group of bands, added with the right phases, concentrate in one cell. The result is a [[wannier-function]]:

:::eq wannier

The hoppings are the integrals of the Hamiltonian between these functions, and the model that comes out reproduces the original bands, because it is the same information written another way. There is only one problem: each $\psi_{\mathbf{k}}$ may be multiplied by any phase, and the choice changes the shape of the orbital. Marzari and Vanderbilt proposed, in 1997, choosing the phases that make the functions as localized as possible [@marzari1997]. The 2012 review is the standard reading [@marzari2012], and the program Wannier90 does the calculation from the output of most DFT codes [@pizzi2020].

Good Wannier orbitals are small. If yours does not fit in the cell, be suspicious: either the chosen bands mix with others, or the starting point was wrong. And in one special case it is impossible: bands with a non-zero Chern number have no localized Wannier functions. The chapter {ch:topology} explains why.

## The chemical recipe

Extended Hückel calculates everything from the shape of the orbitals [@hoffmann1963]:

:::eq eht

There are a few numbers per **element**, and not per bond. This makes it useful when the geometry is complicated: a curved tube, a molecule on a surface. There is no new coupling to fit, because the overlap already knows about the distance and the angle. With parameters revised for bands, it gets the gaps of nanotubes right to hundredths of an electronvolt [@kienle2006].

DFTB starts from the same idea and calculates the tables of $H$ and $S$ with DFT, for each pair of elements, only once [@elstner1998]. It includes a repulsion energy, and with that it also predicts structures.

## Learning with machines

Since the late 2010s, neural networks have been trained to predict the matrix $H$ directly from the positions of the atoms, first in molecules. In 2022 the idea reached crystals. DeepH learns the DFT Hamiltonian and extends it to structures with thousands of atoms [@li2022]. DeePTB learns a Slater-Koster tight binding whose parameters depend on the environment, and has been used in simulations with temperature [@gu2024].

It is real progress and has the same limit as always: the network interpolates. Outside what it saw in training, it answers with the same confidence and no warning.

:::idea Which origin to choose
- **Understanding a mechanism:** few parameters, by hand.
- **Reproducing a material accurately:** Wannier, from DFT.
- **Irregular geometry, many elements:** extended Hückel or DFTB.
- **Thousands of atoms with DFT accuracy:** machine learning, with tests of your own.
:::

:::vello Bringing parameters from outside
Under **Model**, use **Paste values already calculated** for a list of hoppings, or open a file from Wannier90 (`_hr.dat`) or DFTB+ (`.skf`). The option **Work out the hoppings from the orbitals** is extended Hückel. And since the IDE has DFT, **Compare with DFT** puts the two sets of bands on the same plot, with the error calculated. The PythTB library, in Python, also reads Wannier90 files [@pythtb].
:::

## Test what stayed

:::quiz
? Two papers use $t = 2{,}7$ and $t = 3{,}0\ \mathrm{eV}$ for graphene. What to conclude?
- One of them is wrong | Not necessarily.
+ That they fitted different quantities or regions | Right. Look in the text for the reference they used.
- That graphene varies from sample to sample | The variation between samples is much smaller than that.
? A Wannier model reproduces the DFT bands with an error of 1 meV. Is it right?
- Yes, the error is tiny | It inherits the errors of DFT.
+ It is faithful to DFT, with its successes and its errors | Yes. If DFT gets the gap wrong, so does the model.
- No, because 1 meV is a lot | For this, it is excellent.
? Which sign suggests overfitting?
+ Distant hoppings larger than near ones | Yes. The fit is using numbers without physical meaning.
- An error different from zero | Every small model has an error.
- Few parameters | That protects against overfitting.
:::
