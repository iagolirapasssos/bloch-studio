---
lead: The minimal model has one hopping per bond and nothing else. Each new term costs parameters and answers a different question. This chapter is a catalogue: what each one does, how much it changes and when it is worth the work. At the end, a magnetic field turns a simple band into a fractal.
- decide which terms a problem asks for
- solve a problem with orbitals that overlap
- estimate the effect of spin-orbit coupling
- put a magnetic field in the hoppings
---
## Start with the question

| If the question involves... | Add | Cost |
|---|---|---|
| Energies far from the Fermi level | Overlap and second neighbours | A few numbers |
| Heavy elements, spin, topology | Spin-orbit | One number per element; the matrix doubles |
| A magnetic field | A phase in the hoppings | No parameter |
| An electric field, doping | The energy of each atom | None or few |
| Different atoms, polar edges | Self-consistent charges | Solving several times |
| Magnetism, very localized states | Repulsion on the same atom | One number, and great care |
| Atoms out of place | Distance laws | Fitted or published |

Adding everything does not improve a model. Each parameter that you cannot justify is a place to hide a mistake.

## Orbitals that overlap

Orbitals of neighbouring atoms partly occupy the same space. The integral of their product is the [[overlap]], $S$. With it the equation gains a matrix on the right side:

:::eq gen-eig

:::steps The effect on two atoms
1. Without overlap: $E = \varepsilon \mp |t|$. Symmetric.
? What bonding goes down, antibonding goes up.
2. With it: $E = (\varepsilon \mp |t|)/(1 \pm s)$. With $\varepsilon = 0$, $|t| = 2{,}7$ and $s = 0{,}1$: $-2{,}45$ and $+3{,}00\ \mathrm{eV}$.
? The antibonding state rises more than the bonding one falls.
3. In graphene, at $\Gamma$, the three neighbours add up: $-8{,}1/1{,}3 = -6{,}2$ and $8{,}1/0{,}7 = 11{,}6\ \mathrm{eV}$.
? The same values as in the simulation of the chapter {ch:graphene}.
4. At K, the sum of the phases is zero, and overlap does nothing.
? That is why the orthogonal model is so good near the cone.
:::

## Spin tied to the orbit

Near a heavy nucleus, the electron moves at a fraction of the speed of light, and relativity ties its spin to its rotation. The term is $\lambda\,\mathbf{L}\cdot\mathbf{S}$, inside each atom. This is the [[spin-orbit]].

In p orbitals, six equal states split into four, which rise by $\lambda/2$, and two, which fall by $\lambda$. The distance is $\tfrac32\lambda$. At the top of the valence of silicon it is 0.044 eV [@ioffesi], and in gallium arsenide, 0.34 eV [@ioffegaas]: eight times more, for atoms one row further down the periodic table.

:::deep Little can be a lot
In 2005, Charles Kane and Eugene Mele showed that, in graphene, a tiny spin-orbit coupling would be enough to change the kind of material: it would open a gap in the interior and leave conducting channels at the edge, one for each spin [@kane2005]. In carbon the gap is too small to use. The idea, however, created the search for topological insulators, and heavier atoms kept the promise. The chapter {ch:topology} tells the rest.
:::

## A magnetic field, with no parameter at all

The field does not change the size of the hoppings. It changes their **phase**: on going around a closed loop, the electron gains a phase of $2\pi$ times the flux inside it, measured in units of $h/e$, the [[flux-quantum]].

:::eq peierls

If the flux per cell is a fraction $p/q$, the repetition only returns after $q$ cells. The zone shrinks, and the band breaks into $q$ pieces [@tongqhe]. In 1976, Douglas Hofstadter drew the energies for all the fractions and found a figure that contains copies of itself [@hofstadter1976].

:::sim butterfly

Highlight 1/5: five sub-bands, with the bottom at −2.966. Raise the denominator, and the wings grow wings. A rational number and its irrational neighbour have similar spectra, but completely different counts of bands.

:::steps Can this be seen in the laboratory?
1. A flux quantum is $h/e = 4136\ \mathrm{T\,nm^2}$. In a crystal with $a = 0{,}25\ \mathrm{nm}$, the cell has $0{,}0625\ \mathrm{nm^2}$.
? The sum asks for 66 thousand tesla.
2. The largest continuous fields available to users are about 45 T [@maglab].
? A factor of a thousand is missing. It is not a matter of waiting for better magnets.
3. So make the cell larger. Graphene on boron nitride forms a [[moire]] with a period of up to about 13 nm.
? The two lattices are almost equal, and the difference repeats only once in a while.
4. With 13 nm, one quantum per cell costs 28 T.
? In 2013 three groups saw the first signs of the butterfly in this system; one of them is [@dean2013].
:::

In ordinary graphene, in a weak field, the same phase gives the Landau levels. They are not equally spaced: $E_n = v_F\sqrt{2e\hbar Bn}$. With 10 T, the first one is at 0.10 eV [@castroneto2009], four times $k_BT$ at room temperature. That is why the quantum Hall effect of graphene survives outside extreme cold.

## Letting the charge settle

If the edge of a ribbon has different atoms, the charge moves, and the energy of each atom moves with it. You solve the model, calculate the charges, correct the energies and repeat until nothing changes. The SCC-DFTB method made this systematic, with parameters taken from DFT [@elstner1998]. The same idea of a cycle returns in the chapter {ch:kohn-sham}.

:::vello Where to turn on each term
Under **Model**: **Orbitals that overlap**, **Spin-orbit coupling**, **Self-consistent charges (SCC)** and **Hubbard U**. Under **Fields and charge**: electric field, magnetic field and doping. Turn on **one at a time** and note what changed. The project **MoS2 with spin-orbit** shows a case in which the term is essential, and **Magnetic zigzag ribbon**, the role of $U$.
:::

## Test what stayed

:::quiz
? You want the speed of the electrons of graphene near the Fermi level. Which correction can be left out?
+ The overlap | Right. At K the sum of the phases is zero, and it hardly acts.
- The value of the hopping | It sets the speed.
- The distance between the atoms | It enters the formula.
? A magnetic field enters a tight-binding model...
- by multiplying the hoppings by a smaller number | Their size does not change.
+ as a phase in each hopping | Yes. What counts is the flux in each closed loop.
- as a force on the atoms | The nuclei do not enter this calculation.
? Why is spin-orbit coupling essential in gallium arsenide and negligible in graphene?
- Because gallium arsenide has a gap | The gap has nothing to do with it.
- Because graphene is flat | The shape helps, but the main reason is another.
+ Because it grows fast with the charge of the nucleus | Yes. Carbon has 6 protons; gallium and arsenic, more than 30.
:::
