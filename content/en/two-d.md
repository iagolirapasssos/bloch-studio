---
lead: Peel off a sheet one atom thick, stack it on another, turn it by one degree. Each of these gestures creates a material that did not exist. It has never been so simple to design a solid.
- explain what changes when a crystal has a single layer
- calculate the period of a moiré
- explain why the magic angle flattens the bands
- use databases of 2D materials critically
---
## One layer is not a thin crystal

Graphene, from the chapter {ch:graphene}, came out of graphite with adhesive tape [@novoselov2004]. It works because inside the sheet the bonds are covalent, and between sheets there is only the weak Van der Waals attraction. There are many crystals like that. On reaching one layer, three things change at once:

- **The bands.** In thick MoS₂ the gap is indirect. In one layer it becomes direct, and the sheet emits light a thousand times better [@mak2010; @splendiani2010].
- **The screening.** The field lines go out into the vacuum, and charges feel each other more. Hence the strong excitons of the chapter {ch:optics}.
- **The control.** A gate voltage goes through the whole sheet and changes the number of electrons at will. A transistor of one MoS₂ layer was made in 2011 [@radisavljevic2011].

And they are tough: graphene was the strongest material ever measured when Changgu Lee and colleagues pierced membranes of it with the tip of a microscope, in 2008 [@lee2008].

## Stacking

Since there are no bonds between the sheets, they need not match. You can put a metal on an insulator on a semiconductor, layer by layer, like building blocks [@geim2013]. The step that made the field take off was modest: replacing the silicon oxide support, rough and full of charges, with hexagonal boron nitride, which is smooth. The mobility of graphene rose a great deal [@dean2010].

:::story How it is done
The crystal is stuck to a tape, folded and unfolded several times, and pressed on a transparent polymer. With an optical microscope one looks for the palest patches, which are the thinnest. Then the polymer becomes a stamp: it is aligned over the target with micrometer screws, brought into contact and peeled off very slowly, and the sheet stays. The dry method was described in detail by Andres Castellanos-Gomez and colleagues in 2014 [@castellanos2014]. It fits in a teaching laboratory.
:::

## Turning

Two almost equal lattices, one on top of the other, draw a third, much larger: the [[moire]].

:::eq moire-eq

:::sim moirelat

At 1.1° the period is 13 nm, with more than ten thousand atoms per cell. For the electrons it is a new crystal, with a tiny Brillouin zone. And a large cell needs few electrons to fill a band.

## The magic angle

:::steps How to flatten a cone
1. Turning by $\theta$ separates the Dirac cones of the two sheets by $k_\theta = 2K\sin(\theta/2)$.
? They cross at an energy close to $\hbar v k_\theta/2$.
2. Hopping from one sheet to the other is worth $w \approx 0.1$ eV, and opens gaps at the crossings.
? It is the avoided crossing of the chapter {ch:perturbation}.
3. Reduce the angle until $w$ compares with $\hbar v k_\theta$. The velocity at the K point goes to zero.
? Rafi Bistritzer and Allan MacDonald predicted this in 2011 [@bistritzer2011]. The first magic angle is near 1.1° [@cao2018].
:::

We redid this calculation for the book, with the parameters of Mikito Koshino and colleagues, in which the hopping between sheets is a little smaller where atoms sit on top of each other [@koshino2018]. The width of the two central bands falls from 554 meV, at 3°, to 1.1 meV, at 1.08°.

:::sim magic

In such a narrow band the electrons have almost no kinetic energy, and repulsion rules. In 2018, Pablo Jarillo-Herrero's group measured devices at 1.1° and found an insulator where band theory would give a metal [@cao2018b], and, next to it, superconductivity up to 1.7 K, with only some $10^{11}$ carriers per cm², counted from the insulator [@cao2018].

:::care What this calculation lacks
The continuum model ignores the repulsion, which at the magic angle is larger than the band width. It also ignores that the sheets deform and that the angle varies within the same sample. It says **where** to look. What is found there needs another theory.
:::

In sheets of WSe₂ on WS₂, the moiré exists even without turning, because the lattices have different sizes. There, in 2020, a Mott insulator was measured on a triangular lattice: a solid-state simulator of the Hubbard model [@tang2020].

## How many there are

In 2018, Nicolas Mounet and colleagues started from more than a hundred thousand known crystals, picked out by geometry some 5600 made of layers, ran those through DFT and found 1036 that exfoliate easily [@mounet2018]. The open database C2DB has structure, stability, bands and responses of thousands of sheets, real or imagined [@haastrup2018].

Before choosing a material from a database, check three columns: the energy above the most stable phase, the absence of phonons with imaginary frequency (chapter {ch:phonons}) and the functional used for the gap (chapter {ch:gap-problem}).

## Exercises

1. Calculate the moiré period of graphene at 1.08° and at 5°.
2. Graphene on boron nitride, with no turn, with lattices that differ by 1.8%. What is the period?
3. In a DFT calculation of a sheet, why is vacuum left in the cell? And how much?

:::deep Answers
1. $0.246/(2\sin 0.54°) = 13.1$ nm and $0.246/(2\sin2.5°) = 2.8$ nm.
2. $a(1+\delta)/\delta = 0.246\times1.018/0.018 = 13.9$ nm.
3. The program repeats the cell in three dimensions, and the sheets must not feel each other. Start with 15 to 20 Å and increase until the result stops changing, as in {ch:convergence}.
:::

## Test what stayed

:::quiz
? Why can sheets with very different lattices be stacked?
- Because they melt at the interface | Nothing melts.
+ Because between them there are no chemical bonds to match | Right.
- Because the atoms change places | Each sheet almost keeps its lattice.
? Reducing the angle between two graphene sheets makes the moiré period...
+ grow | Exactly: it goes as the inverse of the angle.
- shrink | It is the opposite.
- stay the same | Only if the lattices already differed a lot.
? An almost flat band is interesting because...
- electrons move faster | They almost stop.
- it absorbs all light | That is not the effect.
+ the repulsion between electrons comes to decide what happens | Yes.
:::
