---
lead: Enough sums by hand. This chapter is a script for the computer beside you: open a free IDE, calculate graphene, check each number against what you already know, and only then spoil an atom to see what happens. The habit that matters is not pressing the button. It is not believing it.
- do a complete calculation, from the structure to the report
- check a result with three independent tests
- study a defect with a supercell
- repeat a calculation with a program
---
## Before you open it

[VelloTB](https://iagolirapasssos.github.io/vello-tb/) runs in the browser, with nothing to install and without sending your data to a server. It is open source, and the repository has the table of validation against published values [@vellotb; @vellotbval]. The tabs follow the order of the reasoning: **Structure**, **Model**, **Study**, **Results**, **Figures** and **Article**.

:::idea Write the prediction first
Before running, write down what you expect: is there a gap? How large? How many bands? A calculation without a prediction can only be accepted. With a prediction, it can be **tested**.
:::

## The first calculation

:::steps Graphene, from beginning to end
1. **New > Graphene**. Under **Structure**, check: honeycomb lattice, $a = 2{,}46\ \mathrm{\AA}$, two atoms.
? If the structure is wrong, nothing that follows matters. Look at the drawing and count the neighbours.
2. Under **Model**, read what is chosen: one $p_z$ orbital per atom, hopping of $2{,}7\ \mathrm{eV}$ between nearest neighbours [@castroneto2009].
? The paper that the numbers came from is named under each model. It is your citation.
3. Under **Study**, leave everything on **Auto** and press **Run** (Ctrl + Enter).
? In automatic mode, each part runs only if it makes sense for the structure.
4. Under **Results**, compare with your prediction.
? When I did this calculation, it took 10 seconds on a single core.
:::

What came out, and where you already know each number from:

| Result | Value | Where to check it |
|---|---|---|
| Orbitals | 2 | Two atoms, one orbital each |
| Gap | 0 | Chapter {ch:graphene}: the phases cancel at K |
| Levels at $\Gamma$ | $\pm8{,}1\ \mathrm{eV}$ | $\pm3t$ |
| Fermi velocity | $0{,}875\times10^6\ \mathrm{m/s}$ | $\sqrt3\,a\,t/2\hbar = 0{,}874\times10^6$ |
| Area of the cell | $5{,}22\ \mathrm{\AA^2}$ | $\sqrt3\,a^2/2 = 5{,}24$ |

The last line does not match exactly. The area in the table is the one at **rest**, calculated from the total energy, and your sum used the $a$ that was in the structure. They are different questions with the same name. Learning to notice this is worth more than the calculation.

:::care Three tests for any result
1. **A known limit.** Does the model have a case in which the answer is exact? Run it first.
2. **[[convergence|Convergence]].** Double the $\mathbf{k}$ points. If the number changes, it is not a result yet.
3. **Another road.** Change the model, or use **Compare with DFT**. What both say alike is safer than what only one says.
:::

## Spoiling an atom

Now a miniature research question: what does a vacancy do to graphene?

:::steps A vacancy in a supercell
1. Under **Structure > Multiply the cell**, use $5\times5$.
? Avoid multiples of 3. With them, the point K falls on $\Gamma$ of the smaller zone, and the cone mixes with the effect of the defect.
2. Under **Remove atoms**, take away a single one. 49 are left.
? If it belonged to [[sublattice]] A, there are 24 of A and 25 of B.
3. **Prediction:** a state with zero energy appears, living only on B.
? With hopping only between A and B, there are more unknowns on B than equations to zero them. Algebra guarantees at least one solution with zero energy, at every $\mathbf{k}$.
4. Turn on **Bands** and **States on the atoms**, turn off **Light** and **Conductance**, and run.
? Turning off what does not answer the question saves time and avoids distraction.
5. Look for the flat band at zero and see on which atoms it lives.
? In an independent calculation, the state stays at zero at every $\mathbf{k}$, with 100% of the weight on B. The next level starts at 0.67 eV with $5\times5$ and at 0.42 eV with $7\times7$, at the K point of the smaller zone: that interval depends on the size of the cell, and so it is **not** a property of an isolated vacancy.
:::

The calculation ignores that the atoms around the hole move, and that a half-filled state at zero energy tends to become magnetic. Write that next to the result. An honest calculation comes with the list of what was left out.

## Repeating with a program

Pressing buttons ten times gives ten chances of a mistake. The **VelloScript** tab runs the same study inside a loop. This program, adapted from the project’s guide, calculates the gap of thirteen nanotubes and draws the plot:

```
let gaps = []
for n in 4..=16 {
  let r = await study({
    model: {use: "graphene-pz", frames: "scalar"},
    structure: {build: {kind: "nanotube", n: n, m: 0, cells: 1}},
    study: {optics: false, transport: false, energy: false}
  })
  gaps.push(r.gap.value)
}
plot("Gap of (n, 0) tubes", {"n": Array.from({length: 13}, (_, i) => i + 4), "Gap (eV)": gaps}, {dots: true})
```

You already know what to expect: values close to zero at 6, 9, 12 and 15, and the others falling as $1/n$. If that is not what you see, the fault lies with the program, the model or your prediction, and finding out which of the three is the work. Then remove the option `frames`, which here switches the curvature off, and see what changes.

## Keeping

A result that cannot be redone is not a result. Save the project file, and not only the figure: it holds the structure, the model and all the options. Note the version of the program. The data leave as CSV, JSON or HDF5, and the **Article** tab writes a draft with the methods, equations and references of what was calculated. It is a draft: the final text and the responsibility are yours.

:::check
Run the cases $n = 9$ and $n = 10$ of the loop and compare with the chapter {ch:ribbons-tubes}. With $t = 2{,}7\ \mathrm{eV}$ and a flat sheet, the values are 0 and 0.95 eV. Without programming, they ask for **Model > Axes of the orbitals** set to **no angles**. On automatic, the orbitals follow the surface, and this model, which has no σ part, exaggerates the curvature: it gives about 0.20 and 0.75 eV.
:::

## Test what stayed

:::quiz
? You doubled the number of k points, and the gap changed from 0.50 to 0.43 eV. What to do?
- Publish 0.43, the more precise one | You do not know whether it has stopped changing.
+ Double again, until it stops changing | Right. Only then is there a result.
- Use the average | An average of unconverged numbers is nothing.
? Why avoid a $6\times6$ supercell for a vacancy in graphene?
+ Because K folds onto Γ, and the cone mixes with the effect of the defect | Yes. Compare sizes of the same family.
- Because it is too large | The size is not the problem.
- Because the program does not accept it | It does. The problem is the interpretation.
? The program gives an area of the cell different from the one you calculated with the $a$ of the structure. The most likely cause is...
- a bug in the program | Possible, but do not start there.
- rounding | 0.3% is too large for that.
+ that it reports the area at rest, and not that of the given structure | Yes. Read the label before comparing.
:::
