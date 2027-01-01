---
lead: Redoing a paper is the best training there is. You already have the right answer, and find out, line by line, what the text does not say. The example here is a Brazilian work from 2017, on carbon ribbons put together from pieces of opened C60. We will repeat the bands, the gaps and the trend with the width.
- extract from a paper everything a calculation requires
- set up the calculation turning on only what is needed
- compare numbers so that the comparison says something
- classify a difference before accusing anyone
---
## The paper

Carbon forms C60, a ball of 60 atoms with hexagons and pentagons. Open the ball, lay it flat, and join several copies side by side: new ribbons and sheets appear. F. I. Lira Passos and collaborators calculated the electronic structure of several of them in 2017 with DFT, and used a tight binding with one orbital per atom to understand the results [@lira2017].

It is a good choice for training. The system is unusual, so you cannot copy the answer from a book. The model is simple. And there are two comparisons to make: yours with the tight binding of the paper, and the tight binding with DFT.

## Before calculating: the record card

| What I need to know | What the paper gives |
|---|---|
| Structure | Ribbons of opened C60, with names such as l-AB, t-AB, o-AA and o-AB |
| Edges | Closed with hydrogen ([[passivation]]) |
| Model | One $\pi$ orbital per carbon, hopping of $-3\ \mathrm{eV}$ between nearest neighbours |
| Does hydrogen enter the model? | No: it has no $\pi$ orbital |
| What to compare | Gap, kind of gap, shape of the bands, gap against width |

Fill in this card for any paper. If a line stays empty, look in the supplementary material, then in the references, and only then write to the authors. **The empty line is often the reason why the result does not match.**

## What to turn on and what to turn off

:::steps Bands and states of a ribbon
1. **New > Ribbon of opened C60**. The project opens with the l-AB ribbon, the narrowest: $\mathrm{C_{20}H_8}$, 28 atoms.
? Count: 20 carbons, and therefore 20 orbitals and 20 bands. If another number appears, it is not this structure.
2. Under **Model**, check the hopping of $-3\ \mathrm{eV}$ and the range of nearest neighbours.
? The standard model of graphene uses 2.7. It will not do here: we are redoing the paper, not improving it.
3. Under **Study**, turn on **Bands** and **States on the atoms**. Turn off **Sweep of the gap**.
? They are the two things that the figure of the paper shows.
4. **Run**.
? Here it took 2.4 seconds: a gap of 1.247 eV, direct, at $\Gamma$. The tight binding of the paper gives 1.27 eV, and the cause of the 0.02 eV was not found: write it down. Fermi level at $-0{,}261\ \mathrm{eV}$.
:::

:::steps The gap against the width
1. In the same project, turn on **Sweep of the gap**: the width, from 1 to 10, step 1.
? They are ten calculations in a row, shared by the cores of your computer.
2. Turn off **Light**, **Conductance** and **Density of states**.
? None of them enters the comparison, and all of them cost time.
3. Repeat for the other ribbons, changing the kind under **Structure > Shape > Opened C60**.
? Write down the name of each as the paper does.
4. For the sheets, use **New > Sheet of opened C60**, with **Bands** and **Map of the zone**.
? Compare the **path** in the zone too. The letters of the paper may not be those of the program.
:::

## Comparing

Gaps in electronvolts. The upper line of each pair is the tight binding redone here; the lower one, the DFT of the paper:

| Ribbon | Width 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| l-AB, tight binding | 1.25 | 0.51 | 0.23 | 0.13 |
| l-AB, DFT | 1.30 | 0.48 | 0.17 | 0.05 |
| o-AA, tight binding | 0.68 | 0.23 | 0.07 | 0.003 |
| o-AA, DFT | 0.74 | 0.18 | 0.01 | |
| t-AB (α-β), tight binding | 1.12 | 0.87 | 0.76 | 0.71 |
| t-AB (α-β), DFT | 1.23 | 1.05 | 0.96 | 0.91 |
| t-AB (β-β), tight binding | 1.12 | 0.99 | 0.93 | 0.89 |
| t-AB (β-β), DFT | 1.23 | 0.99 | 0.90 | 0.85 |

All the values, bands and states are on the [results page](https://iagolirapasssos.github.io/vello-tb/results/) of the project [@vellotb]. Read the table at three levels:

- **Trend:** the l and o families close the gap with the width, and the t family does not. The one-parameter model gets this right, but for t-AB (α-β) it lies up to 0.20 eV below DFT. The Greek letters say how neighbouring naphthalene units are linked: α-β closes a pentagon, β-β a hexagon.
- **Number:** for l-AB the typical difference is 0.06 eV. It is smaller than the uncertainty of DFT itself, which often misses gaps by much more.
- **Relative error:** at width 4, 0.13 against 0.05 is a factor of almost three. Near zero, a small absolute error hides a poor prediction.

:::care What this agreement proves
That the physics of these ribbons near the Fermi level lies in the $\pi$ orbitals and in the shape of the network of bonds. It does **not** prove that the measured gaps would be these. The DFT of the paper and the tight binding may err together, and DFT with common functionals underestimates gaps. Agreeing with another theory is not agreeing with nature.
:::

## When it does not match

Before saying that somebody made a mistake, go through this list, from the most common cause to the rarest:

1. **The quantity is another.** Direct gap or smallest gap? Per cell or per atom?
2. **The structure is another.** Relaxed or ideal? With which hydrogens?
3. **The model is another.** A sign, a unit, one more neighbour, a convention of $V(x,x)$ or of $V_{pp\sigma}$.
4. **It did not converge.** Yours, or theirs.
5. **There is a misprint.** It happens even in famous tables.
6. **There is a mistake in the physics.** Only now.

Hard cases exist. In the validation of VelloTB, one level of silicon at X in a table from 1983 is 1.13 eV in the paper and 1.63 in the calculation with the parameters **of the paper itself**, while sixteen materials agree at $\Gamma$ to 0.01 eV [@vogl1983; @vellotbval]. The calculation of this book also gives 1.63. The right road is to record the difference, say what was tested, and not choose the prettier number in silence.

:::idea Redoing is half of publishing
A paper redone, with the project file, the comparison table and the list of differences, is already the start of research. The next question appears by itself: what if I change an atom of the edge? What if I stretch the ribbon? Change **one** thing, and you have a result that nobody has. The last part of the book shows how to turn it into a paper.
:::

:::check
Calculate the root mean square error of the l-AB line. The differences are $-0{,}05$, $0{,}03$, $0{,}06$ and $0{,}08\ \mathrm{eV}$. The sum of the squares is $0{,}0134$, and the root of the mean, $0{,}058\ \mathrm{eV}$. The largest error is 0.08 eV. These are the two numbers that should go into the text.
:::

## Test what stayed

:::quiz
? The paper uses a hopping of $-3\ \mathrm{eV}$, and you prefer 2.7 because it is more common. When redoing the paper, use...
+ $-3\ \mathrm{eV}$ | Right. First reproduce, then change, and say that you changed.
- 2.7 eV | All the gaps would come out 10% smaller, and you would not know why.
- the average | It would correspond to no work at all.
? Your gap is 1.247 and that of DFT, 1.30. What to write?
- “Perfect agreement” | Give the number. The reader judges.
- “DFT is wrong” | Nothing in this comparison shows that.
+ “A difference of 0.05 eV, with a single parameter” | Yes. The size of the error and the cost of the model, together.
? The model and DFT agree on the trends. Does that guarantee the measured values?
- Yes, two independent methods agree | They share approximations, and both are theory.
- Yes, if the difference is below 0.1 eV | The size does not change the nature of the comparison.
+ No: both may err in the same way | Right. Only a measurement tests the values.
:::
