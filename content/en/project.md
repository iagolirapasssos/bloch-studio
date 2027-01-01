---
lead: This is the last chapter, and it follows one whole study, small and honest: question, reading, program, comparison, a model that fails and what to do about it. You can repeat it in an afternoon, and go on from where it stops.
- take a question all the way to a manuscript
- run the study in VelloTB, with and without programming
- improve a model without cheating
- know what is missing to publish
---
## The question

**Does stretching a narrow graphene ribbon increase or decrease the gap?** It fits in one sentence, has a numerical answer and the three endings are interesting: increases, decreases, or it depends.

What is already known? Three readings are enough to start:

- Armchair ribbons have a gap, in three families according to the number of rows, and the edge bonds are about 12% stronger [@son2006].
- In whole graphene, opening a gap only by pulling takes more than 20% strain [@pereira2009].
- Sun and coworkers already answered our question with DFT: the gap makes a zigzag [@sun2008]. Lu and Guo studied it with tight binding [@lu2010].

So it is not new, and that is good: a first project should have a known answer. Our question becomes smaller and more useful: **does the simplest possible model, with one orbital per atom, get this right? If not, what is the smallest repair?**

## The plan, written beforehand

| decision | choice | why |
| --- | --- | --- |
| structure | armchair ribbons of 12, 13 and 14 rows | one of each family, and the same as the DFT |
| model | $t = 2.7$ eV, $t(d) = t\,e^{-3.37(d/d_0 - 1)}$ | that of stretched graphene in the literature [@pereira2009] |
| strain | from −8% to +10%, in steps of 1 | the range of the DFT |
| width | shrinks 0.17 times what the length grows | Poisson's ratio |
| test | position of the extremes and gaps at rest | published numbers [@sun2008] |

## Running

Without programming: in **Structure**, choose Ribbon, armchair, width 13. In **Model**, "Graphene pz, hoppings that follow the distance". In **Study**, a sweep of the gap with the strain along x. With programming, in the **VelloScript** tab:

```
let strain = []
for s in -8..=10 { strain.push(s) }
let curves = {"Strain (%)": strain}
for n in [12, 13, 14] {
  let gap = []
  for s in strain {
    let r = await study({
      model: "graphene-pz-strain",
      structure: {build: {kind: "ribbon", edge: "armchair", width: n, passivate: true},
        steps: [{op: "strain", e: [s / 100, 0 - 0.17 * s / 100, 0]}]},
      study: {dos: false, optics: false, transport: false, charges: false, masses: false,
        energy: false, eos: false, elastic: false, phonons: false}
    })
    gap.push(r.gap.value)
  }
  curves["N = {n}"] = gap
}
plot("Gap of stretched ribbons (eV)", curves, {dots: true})
```

:::vello What came out
We ran this study in VelloTB 1.10, in the browser, on 31 December 2026: a few seconds for the three ribbons. We redid the calculation with another program, written separately for this book, and the gaps agree to 0.001 eV. That second calculation is the one that drives the screen below [@vellotb].
:::

:::sim stretch

## Where the model fails

The shape is right: the zigzag appears in the three ribbons, and each family starts at a different point of it. The numbers at rest are not:

| gap at rest (eV) | 12 | 13 | 14 |
| --- | --- | --- | --- |
| simple model | 0.735 | 0.714 | 0.000 |
| with edges +12% | 0.607 | 0.858 | 0.123 |
| DFT [@sun2008] | 0.55 | 0.90 | 0.19 |

The simple model says that the 14-row ribbon is a metal. DFT says it is not. Here there are two paths.

**The wrong one:** tweaking $t$, the exponent and the Poisson ratio until the curves coincide. With three knobs you can fit almost anything, and learn nothing. **The right one:** asking which physics is missing. The answer was already in the reading: the bonds of the two edges are shorter, and so stronger, by 12% [@son2006]. This number did not come from our fit. It came from another work.

With it, the three gaps at rest lie at most 0.07 eV from DFT, and five of the six turning points come closer to its own:

| strain at the extreme | edges +12% | DFT |
| --- | --- | --- |
| 12, gap almost zero | −3.5% | −4.5% |
| 12, largest gap | +3.7% | +5.0% |
| 13, largest gap | −1.1% | −0.8% |
| 13, gap almost zero | +5.7% | +7.3% |
| 14, gap almost zero | +0.8% | +1.3% |
| 14, largest gap | +8.1% | +9.5% |

The order is right in all six. Five of the six lie too close to rest, by about one percentage point. That is a **systematic** error, and the text must say so. The next repair, if someone makes it, should explain it.

:::care Two things that careful reading showed
The DFT paper gives two different positions for the same maximum of the 12-row ribbon: 5.0% in one passage, 9.5% in another. The other ribbons and the spacing of the zigzag point to 5.0%, and that is what we used. And PBE and its relatives get gaps wrong ({ch:gap-problem}): "close to DFT" is not "close to experiment". Write doubts like these in the notebook, and put them in the text.
:::

## Why the zigzag?

A good paper explains. A ribbon only accepts certain crosswise waves, like a string held at its ends: they are parallel lines in reciprocal space ({ch:ribbons-tubes}). The gap is the distance from the Dirac point to the nearest line. Stretching **shifts the Dirac point** sideways. It approaches a line and the gap closes; it passes it and the gap opens; it reaches the middle of the way, and the next line becomes nearer. A back and forth in straight lines, with sharp turns.

This explanation makes a prediction: wider ribbons have lines closer together, and therefore shorter and lower zigzags. Check it on the screen.

## From the result to the manuscript

:::steps What is missing, in order
1. Keep program, data and version in a repository, and the frozen copy on Zenodo.
? {ch:reproducible}. The two programs of this chapter are in [calculos](https://github.com/iagolirapasssos/bloch-studio/tree/main/calculos).
2. Give an error bar: repeat with exponent 3.0 and 3.7, Poisson 0 and 0.3, and edge 10% and 14%.
? We already did it for one point: changing one number at a time, the 13 ribbon closes between 5.2% and 6.7% strain. Changing the three together, between 4.6% and 7.7%. DFT says 7.3%, inside the larger range, but only with Poisson near zero: this test does not decide whether the difference is one of parameters or of physics ({ch:uncertainty}).
3. Three figures: the structure, the zigzags against DFT, and the lines with the Dirac point.
? {ch:figures}.
4. Five sentences of abstract, and then the text.
? {ch:writing} already has a version. The **Article** tab gives the draft of the methods.
5. Ask yourself what a reviewer will ask: "what is new?"
? As it stands, little: it is a reproduction with a repair. It is worth it as an exercise, an undergraduate research report or a class. To become a paper it needs the next step.
:::

:::try Five continuations that you can do
1. The same for ribbons with defects. Does the closing of the gap survive 1% of vacancies?
2. Shearing instead of stretching.
3. Ribbons of an opened C₆₀: there is an original study by the author of VelloTB, not yet peer reviewed, with open data and programs [@vellotbstrain].
4. Redo three points with DFT, with what you learned in {ch:dft-practice}.
5. Look in the literature for who measured this, and compare.
:::

## Exercises

1. On the screen, with the edge at 12%, find the smallest width of the 13 family (13, 16, 19, 22) that closes the gap before 4%.
2. Redo the table of extremes with the edge at 0%. Which of the six gets worse with the repair?
3. Write the paragraph of limitations of this study.

:::deep Answers
1. The one of 19, which closes at 3.9%. The one of 16 closes at 4.6%.
2. The closing of the 12 ribbon: without the repair it falls at −4.3%, almost on top of DFT; with it, at −3.5%. One isolated hit of the worse model does not make it better, but it has to appear in the text.
3. It must have, at least: one orbital per atom, with no curvature or ripples; a structure stretched by hand, without relaxing; comparison only with DFT, whose gap is also wrong; three widths.
:::

## Test what stayed

:::quiz
? The simple model got it wrong. Which repair teaches something?
- Fit all the parameters to the DFT curves | You copied the answer.
+ Add physics that another work has already measured or calculated | Right.
- Change the material | The question was about this one.
? Our model agrees with DFT to 0.07 eV. Does it agree with nature to 0.07 eV?
- Yes | DFT is not nature.
- No, so the study is useless | It answers another question.
+ It is not known: a comparison with measurements is missing | Exactly.
? And now?
+ Choose a question of your own, a small one, and start | Good research.
- Read ten more books first | You will read while you do.
- Wait for a brilliant idea | They arrive in the middle of the work.
:::
