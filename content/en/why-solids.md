---
lead: A copper wire and a piece of quartz glass are made of the same kind of stuff: nuclei and electrons. One of them conducts electricity tens of septillions of times better than the other. Explaining why is what this book is about.
- explain what a crystalline solid is and what solid state physics asks
- use orders of magnitude to compare materials
- estimate how many atoms a grain holds and how many of them sit on the surface
- study this book in the way that teaches the most, rather than only reading it
---
## A question that fits in a wall socket

Strip a wire. Inside there is copper, and around it there is plastic. The copper carries the current, and the plastic protects your hand. Nobody had to put "conducting parts" into the copper: it is made of neutral atoms, each with a nucleus and 29 electrons. The plastic is made of neutral atoms too.

What measures the difference is the [[resistivity]]. That of silver, the lowest among common metals, is $1.59\times10^{-8}\ \Omega\,\mathrm{m}$. That of fused quartz reaches $7.5\times10^{17}\ \Omega\,\mathrm{m}$ [@hyperres]. The ratio of the two is close to $5\times10^{25}$. Few quantities in nature vary so much from one object in your kitchen to another.

:::sim resist

Look at silicon in the graph. It is not a point, it is a range: its resistivity depends on how many foreign atoms are inside. The graph shows only part of it: when very pure, silicon exceeds 3000 Ω·m. A material whose conduction can be chosen is a [[semiconductor]], and it was with semiconductors that Shockley, Bardeen and Brattain discovered the transistor effect, which earned the 1956 Nobel Prize [@nobel1956].

## What a solid is, after all

In a gas, each atom travels alone. In a solid, each atom has fixed neighbours and only vibrates around its place. When those places are ordered over enormous distances, the solid is a [[crystal]]. Salt, sugar, snow, iron and silicon are crystals. Glass is the famous exception: its atoms are held in place, but with no long-range order.

The definition that crystallographers use today says exactly that: a solid is a crystal when its atoms form, on average, a long-range ordered arrangement [@iucrcrystal]. The word is "ordered", not "repeated", for a good reason that appears in the chapter {ch:symmetry}.

:::idea Why order helps so much
One cubic millimetre of copper holds close to $10^{20}$ atoms. Following each of them is impossible. But if the arrangement repeats, it is enough to know one small piece and the rule of repetition. Order turns an impossible problem into a small one. Almost everything in this book uses that trick.
:::

## More is different

If we know the laws that govern an electron and a nucleus, why not calculate everything at once? Philip Anderson answered in 1972, in a four-page paper called *More is different* [@anderson1972]. Knowing the laws at the bottom is not enough, by itself, to rebuild what happens at the top. When many particles come together, behaviours appear that none of them has: rigidity, magnetism, superconductivity. A single iron atom is not a fridge magnet, and a single copper atom does not "conduct".

This appearance has a name, [[emergence]], and it is why solid state physics has its own concepts. You will soon meet three of them:

- **Energy bands:** the ranges of energy that an electron can have inside a crystal. They decide whether the material conducts.
- **Phonons:** the collective vibrations of the atoms. They store almost all the heat and, in insulators, also carry it.
- **Broken symmetry:** when the whole settles in a state less symmetric than the laws that govern it. This is what happens when a liquid freezes or when a magnet points one way.

:::story
The phrase "solid state physics" began to spread in the mid-1930s, and the American Physical Society created its solid state division in 1947, the same year as the transistor. In time the name became "condensed matter", to include quantum liquids and liquid crystals. It is now the largest branch of physics in the United States and in most countries [@cohen2006].
:::

## How many atoms, and how many on the surface

One calculation is worth doing now, because it explains where the word "nano" gets its power.

:::steps A 1 mm grain of copper
1. Copper crystallises in cubes with edge $a = 0.3615\ \mathrm{nm}$, measured with X-rays [@nbs539v1]. Each cube holds 4 atoms.
? The 4 atoms come from the face-centred cubic structure, counted in the chapter on lattices. For now, accept the number.
2. The volume of one cube is $a^3 = 0.3615^3 = 0.0472\ \mathrm{nm^3}$.
? We use nanometres because they are the natural scale: numbers stay near 1 and slips become visible.
3. In $1\ \mathrm{mm^3} = 10^{18}\ \mathrm{nm^3}$ there is room for $10^{18}/0.0472 = 2.12\times10^{19}$ cubes. Times 4, that is $8.5\times10^{19}$ atoms.
? A millimetre has $10^6$ nanometres, and the cube of that is $10^{18}$.
4. Now the surface. Each square $a^2$ of a face has 2 atoms. The 6 faces add up to $6 \times 2 \times (10^6/0.3615)^2 = 9.2\times10^{13}$ atoms.
? The number of little squares on a face is the side of the grain divided by $a$, squared.
5. The share on the surface is $9.2\times10^{13}/8.5\times10^{19} \approx 10^{-6}$: one atom in a million.
? That is why, in an ordinary object, the surface hardly matters to the properties of the bulk.
6. Repeat for a grain $10\ \mathrm{nm}$ wide: it has $8.5\times10^{4}$ atoms, of which $9.2\times10^{3}$ are on the surface. The share rises to 11%.
? Volume falls with the cube of the side and area with the square. As things shrink, the surface wins. This change is what makes a nanometre-sized material behave differently.
:::

## The path of the book

The book has eleven parts. They are in order, and each uses the ones before it.

1. **Tools.** Waves, matrices, quantum mechanics and statistics, from scratch.
2. **Structure.** Where the atoms are and how we know it.
3. **Statistical physics, vibrations and electrons.** What many bodies do together.
4. **[[tight-binding|Tight binding]] and [[dft|DFT]].** The two methods with which materials are calculated today.
5. **Simulators and research.** Which program to use, how to ask a question and how to publish the answer.

You do not need calculus to begin. When a derivative or an integral appears, the text will say what it means. What you need is patience with small calculations.

:::care A model is not the material
Every calculation in this book uses a [[model]]: a simplified version of reality, good for some questions and bad for others. A model that gets the colour of a crystal right may get its hardness wrong. Always keep two questions in mind: what was left out, and what measurement was the result compared with?
:::

## How to study with this book

An analysis that brought together hundreds of studies on learning techniques found two that stand out: testing yourself and spreading study over several days [@donoghue2021]. Rereading and underlining give much less. The book was built around that:

- **Tap the "?".** Each term, formula and control has a short explanation with the definition, the unit and what changes when the value changes.
- **Play before reading the conclusion.** Try to predict what the simulation will do, and only then move the control.
- **Answer the questions at the end.** Getting one wrong and reading why teaches more than getting it right the first time.
- **Come back days later.** The contents page shows what you have read. Redo the questions of an old chapter before opening a new one.

:::vello A preview of the destination
[VelloTB](https://iagolirapasssos.github.io/vello-tb/) is a free IDE that calculates materials in the browser. Open the project [A nanotube from its orbitals](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals) and press Run. You cannot read the result yet, and that is fine: by the end of the tight-binding part, you will be able to redo this kind of calculation by hand.
:::

## Test what stayed

:::quiz
? Why does the order of a crystal make it possible to calculate its properties?
- Because ordered atoms do not move | They vibrate all the time, even at absolute zero. What helps is the repetition, not stillness.
+ Because it is enough to know one repeating piece and the rule of repetition | Exactly. The problem of 10²⁰ atoms becomes the problem of a small cell.
- Because crystals have few atoms | A 1 mm grain has close to 10²⁰ atoms.
? What does the phrase "more is different" mean?
- That the laws of physics change when there are many particles | The laws at the bottom still hold. What appears are new behaviours of the whole.
- That larger materials are always stronger | The paper is not about mechanical strength.
+ That the whole has behaviours not seen in the parts, and needs concepts of its own | Right. Rigidity, magnetism and superconductivity are examples.
? A copper cube shrinks from 100 nm to 10 nm wide. What happens to the share of atoms on the surface?
+ It becomes about 10 times larger | Yes. The share goes as area divided by volume, that is, as 1 over the side.
- It becomes about 100 times larger | The area falls 100 times, but the volume falls 1000. What matters is the ratio of the two.
- It does not change, because the material is the same | The material is the same, but the geometry changed.
:::
