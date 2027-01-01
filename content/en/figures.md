---
lead: Whoever receives your paper looks at the figures before reading a word, and often only at them. A good figure is not decoration: it is the argument. And there are ways for it to lie without any number being wrong.
- choose the graph by the question
- choose colours that everyone can read
- recognize an axis that deceives
- export at the size and in the format of the journal
---
## One figure, one sentence

Before drawing, write what the reader should conclude, in one sentence. "The gap of the 13-row ribbon closes near 6% strain." Now remove from the figure everything that does not help that sentence. It is the spirit of the ten rules of Rougier and colleagues: know whom you are talking to and what you are saying [@rougier2014].

## What the eye measures well

In 1984, William Cleveland and Robert McGill tested how accurately people read graphs [@cleveland1984]. From the best to the worst reading:

1. position along a common scale
2. length, direction, angle
3. area
4. volume, and last the lightness and strength of colour

So what matters goes to position, and colour is left to separate groups. Pies ask for angles, and 3D bars ask for volumes: the reader gets it wrong, and the graph is to blame.

| you want to show | use | |
| --- | --- |
| how one quantity changes with another | dots, and a line only as a guide or model |
| calculation against experiment | one against the other, with the diagonal |
| few values, one per material | dots with error, or a table |
| a quantity on a plane | colour map whose lightness only rises |
| distribution | all the points, and not only the mean |

The last row has a reason: very different datasets may give exactly the same bar and the same error [@weissgerber2015].

## The cut axis

:::sim cutaxis

Three materials with gaps of 1.20, 1.27 and 1.34 eV differ by 12%. With the axis starting at 1.0, the largest bar looks 70% taller. Bars start at zero, always. If the zero hides the difference, do not use bars: use dots, which may start anywhere, with the error bar.

## The colour that lies

:::sim cmaps

The rainbow scale is pretty, and bad. Yellow and cyan are light, and show up as steps that are not in the data. The maximum and the minimum are both dark. Those who cannot tell red from green lose the order. Crameri, Shephard and Heron ask for it to be abandoned, and give ready alternatives [@crameri2020].

- **From little to much:** a scale whose lightness only rises, such as *viridis*.
- **With a zero in the middle**, such as magnetization: two colours, and white at zero.
- **Groups:** few colours, and also a different symbol or dash for each.

The screen imitates vision without the green cone with the model of Machado, Oliveira and Fernandes [@machado2009].

## Ready for the journal

:::steps Six minutes that avoid a return
1. Draw at the final size: about 8.5 cm for one column, 17 cm for two.
? Shrinking later makes the letters unreadable.
2. Letters of the size of the paper's caption, about 8 points.
? Print it and read it at arm's length.
3. Axes with name, symbol and unit: "Energy, $E - E_F$ (eV)".
? In band plots, say where the zero is.
4. Curves in vector format, PDF or SVG. Photographs and fine maps, at 300 dots per inch or more.
? The vector one does not lose sharpness at any size.
5. A caption that can be understood alone: what it is, with what method, what to notice.
? Many people read only that.
6. Save the script and the data along with it.
? The reviewer will ask for "the same figure, with one more curve".
:::

```
import numpy as np, matplotlib.pyplot as plt
e, gap = np.loadtxt("data/clean/agnr13.csv", delimiter=",", unpack=True)
fig, ax = plt.subplots(figsize=(3.35, 2.4), layout="constrained")   # 8.5 cm
ax.plot(e, gap, "o-", ms=4, lw=1)
ax.set(xlabel="Strain (%)", ylabel="Gap (eV)", ylim=(0, None))
fig.savefig("figures/gap.pdf")
```

:::vello Figures from the IDE
In **Results**, each chart has a download button, as SVG, PNG or with the numbers in CSV. In **Figures**, structures and orbitals come out at up to 1200 dots per inch. And the paper exported to LaTeX already brings the charts as editable code, and not as images [@vellotb].
:::

## Exercises

1. Take a figure from any paper and write the sentence that it defends. Did you manage? What would you remove from it?
2. A bar goes from 2.0 to 2.1 on an axis that starts at 1.9. How many times larger than the 2.0 one does it look?

:::deep Answer to the second
$(2.1 - 1.9)/(2.0 - 1.9) = 2$. Twice, for a difference of 5%.
:::

## Test what stayed

:::quiz
? You have five calculated points and draw a smooth curve through them. What do you do?
- Show only the curve, prettier | The reader thinks there are hundreds of calculations.
+ Show the points, and say that the curve is only a guide | Right.
- Show nothing | Five points may be enough.
? Which scale for a charge density map, which goes from zero to a lot?
+ One in which lightness only rises | Exactly.
- Rainbow | It creates false steps.
- Blue and red with white in the middle | It works when the zero is in the middle.
? Why does a bar axis start at zero?
- It is a tradition | There is a reason.
- To use less ink | It uses more.
+ Because the eye compares lengths | Yes.
:::
