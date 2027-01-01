---
lead: A number without uncertainty is not a measurement, it is an opinion. In calculations the error does not come from a trembling needle, and so many people think it does not exist. It does, and there are at least four of them.
- tell apart errors of bookkeeping, convergence, model and statistics
- give an error bar to a simulation average
- write a result with the right number of digits
- validate before predicting
---
## Four errors, four remedies

| error | question | remedy |
| --- | --- | --- |
| bookkeeping | Did I calculate what I wanted? | redo a known case |
| convergence | Did the number stop changing? | double each parameter ({ch:convergence}) |
| statistical | What if I drew again? | block averages, several seeds |
| model | Does nature do this? | compare with measurements of similar materials |

The first three you bring down with work. The fourth, no: no energy cutoff fixes the gap of PBE ({ch:gap-problem}). That is why they are reported separately.

## Writing a result

The international guide to uncertainty separates two ways of evaluating it: by the **statistics** of repetitions, and by **other information**, such as the specification of an instrument or the comparison with a table [@gum2008]. In both, the result comes with its uncertainty and its unit:

- $1.247 \pm 0.002$ eV, or $1.247(2)$ eV.
- The uncertainty takes one or two digits, and the value stops at the same place.
- Say what the ± means: one deviation, two, or the largest difference seen.

Independent errors add in squares:

:::eq combine-err

:::check Which error rules
Cutoff: 2 meV. Mesh: 5 meV. Vacuum: 1 meV. Together, $\sqrt{4 + 25 + 1} = 5.5$ meV. Removing the error of cutoff and vacuum only improves it from 5.5 to 5. Attack the mesh.
:::

## The average that deceives

A simulation gives 4096 measurements. The school formula divides the standard deviation by $\sqrt{4096} = 64$. But neighbouring measurements are almost equal, and measuring the same thing twice does not count twice.

:::sim blocking

:::steps The block method
1. Split the series into blocks and take the average of each.
? Averages of long blocks have already forgotten each other.
2. Calculate the error bar using the block averages as if they were the measurements.
? With small blocks it comes out too small.
3. Enlarge the blocks until the bar stops growing.
? The plateau is the answer, as Flyvbjerg and Petersen showed in 1989 [@flyvbjerg1989]. On the screen, with a memory of 20 steps, it is six times above the naive value.
:::

If there is never a plateau, the simulation is too short, and the honest answer is "I do not know yet".

## The error of the model

It is measured by comparison. Calculate, with the **same** method, five or ten similar materials whose measured value you know. The mean difference tells which way the method errs. The spread around it is your error bar for the new material.

Kurt Lejaeghere and dozens of colleagues did this at scale: 40 ways of solving the same PBE agree with each other far better than PBE agrees with experiment [@lejaeghere2016]. A precision of 1 meV is not an accuracy of 1 meV.

:::care You are easy to fool
Whoever expects 1.1 eV looks for errors when 0.9 comes out and stops looking when 1.1 does. Particle physicists solve this by hiding the answer from themselves until the analysis is ready [@klein2005]. You can do a simple version: decide the convergence criteria **beforehand**, and look for errors with the same effort when the number pleases you.
:::

:::vello A ready validation table
VelloTB publishes, model by model, the value of the source paper beside the value the program gives, in [validation.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/validation.md) [@vellotbval]. Copy the idea: make the same table for your work, with three to ten known cases, and put it in the supplementary material.
:::

## Exercises

1. Write correctly: a gap of 1.24738 eV, with uncertainty 0.0163 eV.
2. In six semiconductors, your method misses the gap by −0.45, −0.52, −0.38, −0.61, −0.49 and −0.55 eV. It gives 1.20 eV for a seventh, similar one. What do you predict?
3. On the screen, set memory 60 and 512 measurements. Can the error bar be trusted?

:::deep Answers
1. $1.247 \pm 0.016$ eV.
2. Mean error −0.50, spread 0.08. Prediction: $1.70 \pm 0.08$ eV, saying that it was corrected and how.
3. No. There are only some four independent memories: there is no plateau.
:::

## Test what stayed

:::quiz
? You doubled the cutoff and the gap changed by 1 meV. Is the gap right to 1 meV?
- Yes | Only the cutoff error has that size.
+ No: the calculation converged, the model may be off by much more | Right.
- It depends on the computer | No.
? The result came out as expected at the first try. What now?
- Publish | Errors also get it right by chance.
+ Check it as strictly as a strange result | Exactly.
- Tune the parameters until it improves | Then you are choosing the answer.
? The plateau of the blocks did not appear. What do you write?
+ That the simulation is short for this quantity | Yes.
- The last point of the curve | It is still rising.
- The naive error | It is the smallest and the most wrong.
:::
