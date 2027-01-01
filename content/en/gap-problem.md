---
lead: DFT gets lattices and vibrations right within a few per cent, and misses the gap of silicon by more than half. This chapter explains why that is not a defect of the program, and what to do about it.
- tell apart the Kohn-Sham, the fundamental and the optical gap
- explain the error with the energy of half an electron
- choose between hybrids, mBJ, DFT+U and GW
- write about a calculated gap without promising too much
---
## The scandal in numbers

Our silicon gave 0.50 eV in LDA and 0.64 in PBE. The measured value, close to absolute zero, is 1.17. Germanium comes out metallic in many calculations of this kind. John Perdew and Mel Levy already wrote in 1983 that LDA gaps are about 40% below the measured ones [@perdewlevy1983].

The first reaction is to look for the mistake. The second, more productive, is to ask: **which gap are we talking about?**

## Three gaps with the same name

- **Fundamental:** the cost of removing an electron from one place and adding one far from there. It is measured with direct and inverse photoemission.
- **Optical:** the smallest photon that the material absorbs. The electron and the hole still attract each other, and the gap is smaller by that binding energy.
- **Kohn-Sham:** the distance between the last occupied and the first empty level of the auxiliary system, the one of non-interacting electrons.

:::eq fund-gap

The fundamental gap is defined by ground-state total energies, with one electron more and one less. Exact DFT would give each of them correctly. The trouble is that the **Kohn-Sham** gap is another thing.

## Half an electron

What energy does an atom with 1.5 electrons have? The question seems meaningless, but it has an answer: it is the average over time between having 1 and having 2. John Perdew, Robert Parr, Mel Levy and Jose Balduz showed in 1982 that the exact energy is made of **straight lines** between the integers [@pplb1982].

:::sim fracn

:::steps What the slopes tell
1. James Janak showed that the slope of $E(N)$ is the energy of the last level: $\partial E/\partial f_i = \varepsilon_i$ [@janak1978].
? It holds for any functional, exact or approximate.
2. In the exact energy, the slope to the left of an integer is $-I$, and to the right, $-A$.
? The **kink** at the integer is the fundamental gap.
3. LDA gives a smooth curve. In helium, it passes 2.9 eV below its own chord at $N = 1.5$.
? It finds it advantageous to spread half an electron here and half there. It is the [[self-interaction]] error seen from another angle.
4. Result: the LDA 1s level lies at $-15.5$ eV, when the energy to remove the electron is 24.6.
? The curve is too shallow on one side of the integer and too steep on the other.
:::

There is a second part. Even with the **exact** functional, the Kohn-Sham gap would not be the fundamental one. When one more electron comes in, the exchange-correlation potential jumps by a constant. Perdew and Levy, and Lu Jeu Sham and Michael Schlüter, published this side by side in 1983 [@perdewlevy1983; @shamschluter1983]:

:::eq xc-disc

LDA and the GGAs have no jump at all.

:::idea The summary in one sentence
You asked a model of independent electrons, made to get the density right, for the energy of an experiment that adds and removes electrons.
:::

## Climbing the ladder of remedies

**The scissors.** Raise all the empty bands by the measured difference. It serves for drawing spectra. It predicts nothing: you already need to know the answer.

**Hybrids.** Mixing exact exchange straightens the $E(N)$ curve. With HSE, we estimate 1.16 eV for our silicon (the calculated distance from $\Gamma$ to X, minus the drop to the bottom of the conduction band, taken from PBE). The price is tens of times more time.

:::care The trap that almost caught us
In the first attempt with HSE, the distance from $\Gamma$ to X was 1.73 eV. Exact exchange has its own sum over $\mathbf q$ points, and we were using $2\times2\times2$. With $4\times4\times4$ it fell to 1.30. The error was larger than the effect sought, and the program gave no warning.
:::

**mBJ.** A potential, not an energy functional, shaped for gaps. It costs as much as a GGA. In a test with 472 solids and 12 functionals, Pedro Borlido and colleagues found it the best on average, followed by HSE [@borlido2019]. It gives no reliable forces or lattices.

**DFT+U.** In transition-metal oxides, the d electrons are tied to the atom, and LDA spreads them out. The correction charges for fractional occupations:

:::eq hubbard-u

:::steps Why it opens a gap
1. With the occupation $n$ of an orbital, the correction is $\tfrac U2\,n(1-n)$.
? It is zero for $n=0$ and $n=1$, and largest in the middle: a penalty for those who split.
2. The derivative is $U\left(\tfrac12 - n\right)$.
? By Janak's theorem, it is how much the level moves.
3. The full level goes down by $U/2$, the empty one goes up by $U/2$. The distance grows by $U$.
? It is the repulsion energy that the Hubbard model charges.
:::

This simple form is that of Sergei Dudarev and colleagues, tested on nickel oxide [@dudarev1998]. The value of $U$ should not be chosen to give the right gap: Matteo Cococcioni and Stefano de Gironcoli showed how to calculate it with DFT itself, measuring the response of the occupations to a push [@cococcioni2005]. The review by Burak Himmetoglu and colleagues discusses when to trust the method [@himmetoglu2014].

**GW.** Here the question changes. Instead of the density, one calculates directly what happens to an electron that comes in: it pushes the others, surrounds itself with a cloud that screens it and becomes a **quasiparticle**. Lars Hedin wrote the equations in 1965 [@hedin1965]. The first-order correction starts from the DFT bands:

:::eq gw-eq

In 1986, Mark Hybertsen and Steven Louie obtained in this way the gaps of diamond, silicon, germanium and LiCl in good agreement with experiment [@hybertsen1986]. The guide by Dorothea Golze, Marc Dvorak and Patrick Rinke is a good starting point, open and modern [@golze2019].

## How much each one errs

A study with binary semiconductors compared the methods with 56 measured gaps [@abedi2022]. The mean error, without sign:

| Method | error (eV) | when to use |
| --- | --- | --- |
| PBEsol | 1,99 | lattices and forces, never gaps |
| HSE06 | 0,78 | gap and geometry together |
| $G_0W_0$ | 0,57 | the spectrum, with care and time |
| mBJ | 0,52 | gaps of many materials |

The numbers depend on the set chosen, which here includes wide-gap insulators. Read the table as an **order of magnitude** of the uncertainty, never as a guarantee for your material.

:::vello Compare before concluding
VelloTB offers LDA and PBE [@vellotb]. The gaps it shows in that mode are Kohn-Sham gaps. Use them for **trends**: how the gap changes with width, strain or doping. If a tight-binding model was fitted to these bands, it has inherited the error.
:::

## Exercises

1. With LDA, $E(\mathrm{He}) = -2.835$ and $E(\mathrm{He^+}) = -1.861$ hartree. Calculate the ionization energy from the difference and compare with the 1s level.
2. An oxide has a gap of 0.8 eV in PBE. With $U = 4$ eV applied to pure d orbitals, one full and one empty, what gap do you expect at most?
3. The weakest photon that a crystal absorbs has 2.0 eV, and the binding of the electron-hole pair is 0.3 eV. What is the fundamental gap?

:::deep Answers
1. $0.974$ hartree $= 26.5$ eV, against 24.6 measured. The 1s level said 15.5. Total energy differences are much better than levels.
2. $0.8 + 4 = 4.8$ eV. In practice it is less: the edges have oxygen mixed in, which $U$ does not push.
3. $2.0 + 0.3 = 2.3$ eV.
:::

## Test what stayed

:::quiz
? With the exact functional, would the Kohn-Sham gap be the measured one?
- Yes, by definition | Exactness holds for the density and the total energy.
+ No: the jump of the potential would be missing | Right. Only the sum of both is the fundamental gap.
- Only in metals | In metals there is no gap to discuss.
? Someone chose $U$ so that the gap would match experiment and announced that "the theory predicts the gap". What is wrong?
- Nothing, if the value is realistic | The number that went in cannot be the one that comes out.
- $U$ does not change gaps | It does, and a lot.
+ The gap was used in the fit, not predicted | Exactly. The test is in the quantities that did not go in.
? Which statement does a PBE calculation support best?
+ "The gap decreases when the ribbon widens" | Yes. The error is similar in both and the trend survives.
- "The gap is 0.64 eV" | As an absolute number, it is underestimated.
- "The material absorbs from 0.64 eV" | Absorption is the optical gap, another quantity, and this calculation does not give it.
:::
