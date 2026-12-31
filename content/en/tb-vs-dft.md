---
lead: You now know both trades: fitting a model and solving the equations of the density. The mature researcher does not take sides. They ask which of the two answers today's question, and use the other one to be suspicious.
- decide between tight binding and DFT for a concrete question
- measure the error of a model, and say over which range it holds
- recognize parameters that the fit does not determine
- combine both in a research project
---
## Two maps of the same place

A subway map does not show streets, and that is why it is great for taking the subway. Tight binding is like that: it keeps the orbitals that matter and a few numbers. DFT is the satellite map: it shows almost everything, takes time to load, and still distorts certain heights.

| Question | Tight binding | DFT |
| --- | --- | --- |
| Where do the numbers come from? | from a fit | from the laws and a functional |
| Matrix size per atom | 1 to 10 | tens to thousands |
| Atoms on an ordinary computer | thousands | tens |
| New structure, new bonds | risky | it is its job |
| Understanding **why** | direct | needs analysis |
| Absolute gap | that of the fit | underestimated in LDA and GGA |

## How much fits in one number

We calculated the $\pi$ bands of graphene with PBE and fitted the simplest model there is. Try to do better by hand before pressing the button.

:::sim tbdft

:::steps Reading the fit as a researcher
1. Over the whole range, a single hopping gives $t = 2.57$ eV, with an error of 0.29 eV.
? The points go from $-7.7$ to 4.5 eV. One number gets everything with an error close to 2% of that width.
2. Only near the Fermi level, $t = 2.35$, with an error of 0.11 eV.
? The value changed because the question changed. There is no "the" $t$ of graphene: there is one $t$ for each energy range.
3. With three hoppings, over the same narrow range: $t = 3.36$, $t_2 = 0.22$, $t_3 = 0.42$, and the error falls to 0.024 eV.
? Four times better. It looks like victory.
4. Use **those** numbers over the whole range: the error goes to 2.5 eV.
? Near K, only the combination $t - 2t_3$ matters, and it is 2.52. Many pairs $(t, t_3)$ give the same cone. The fit chose one of them with no way to know.
:::

Stephanie Reich and colleagues did this carefully in 2002: with hoppings and overlaps up to third neighbours, a fit reaches 4 meV in the optical range, but exceeds 1 eV outside it [@reich2002]. **A fitted parameter is a property of the fit, not of the material.**

:::care Count the parameters
A good fit does not prove that the model is right. Keep data that the fit has never seen: another direction, another strain, a ribbon. If the model predicts them, it learned physics. If not, it learned the table.
:::

## From DFT to the model, without a fit

The chapter {ch:wannier} showed the way: turning the Bloch waves of DFT into localized Wannier functions [@marzari1997]. The hoppings then come from integrals, not from a fit. The program Wannier90 does this connected to almost every DFT code [@pizzi2020], and the review by Nicola Marzari and colleagues is the way in [@marzari2012].

A middle ground is DFTB: a tight binding whose tables of hoppings were calculated with DFT for each pair of elements, with a loop for the charges [@elstner1998]. It relaxes thousands of atoms, with whatever accuracy the tables have.

## A route that works

:::steps Both, in the right order
1. **DFT on small systems.** Relax the cell and two or three narrow ribbons.
? Here it is irreplaceable: nobody knows the distances yet.
2. **Minimal model.** Start with one orbital and one hopping. Add a term only when you can say which error it corrects.
? It is the term that you will explain in the paper.
3. **Test outside the fit.** Predict with the model a ribbon it has not seen, and only then run its DFT.
? Order matters. A prediction made afterwards is a description.
4. **Go where DFT does not go.** Large widths, rare defects, disorder, magnetic field, transport.
? This is where the model pays for itself.
:::

This was the path of the study of the opened C60 structures, in the chapter {ch:vellotb-paper}: DFT gave the geometry and the bands of the narrow ribbons, and a one-orbital tight binding explained why the gap closes when they widen [@lira2017].

:::vello Six experiments for one afternoon
In **Study**, choose **Both, compared** and note the error of each case: graphene with the hopping of the book; graphene with a fitted $t$; boron nitride; an armchair ribbon of 7 lines; the same ribbon with **Relax the atoms with the DFT first**; and the same with hydrogen at the edges. In which of them does the model fail first? The answer is a good start for a project.
:::

:::care Agreeing with each other is not being right
A tight binding fitted to PBE misses the gap together with PBE. Two methods serve as witnesses for each other only when their errors have different origins. The final judge is still the experiment.
:::

## Exercises

1. For each question, choose the method: (a) the distance between two layers of a new material; (b) the conductance of a ribbon with 50 thousand atoms and random vacancies; (c) which orbital forms the conduction edge.
2. Diagonalization costs $N^3$. If 100 orbitals take 1 ms, how long do 10 thousand take?
3. In the lab, fit $t$, $t_2$ and $t_3$ only in the narrow range. Change $t$ by 0.2 and correct $t_3$ to keep $t - 2t_3$. Did the error in the range change much?

:::deep Answers
1. (a) DFT with a dispersion correction. (b) Tight binding, with many random draws. (c) Either: DFT with projection on the orbitals, the model if it has the right orbitals.
2. $100^3 = 10^6$ times more: 1000 s, about 17 minutes, per $\mathbf k$ point.
3. It changes little. It is the sign that the data do not separate the two parameters.
:::

## Test what stayed

:::quiz
? One paper uses $t = 2.35$ eV for graphene and another, $t = 2.7$. Is one of them wrong?
- Yes, nature has a single value | The hopping is a parameter of the model, not a direct measurement.
+ Not necessarily: they may have been fitted to different data or ranges | Right. Look in the paper for what it was fitted to.
- No, $t$ influences nothing | It sets the whole energy scale.
? The model with three hoppings has an error of 24 meV over the fitted range. What remains to be shown?
+ That it predicts something that did not go into the fit | Yes. Outside the range, this very model was off by 2.5 eV.
- Nothing, 24 meV is excellent | It is excellent where it was trained.
- That a fourth hopping improves it | More parameters always improve the fit.
? You want the geometry of an edge that nobody has studied. Where to start?
- With tight binding, which is faster | Its parameters assume distances that you do not know.
- With the most similar paper, copying the angles | It serves as an initial guess, not as a result.
+ With DFT in a small cell, relaxing the atoms | Exactly. Then the model takes the result to large systems.
:::
