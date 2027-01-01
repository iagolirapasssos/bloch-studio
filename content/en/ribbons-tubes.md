---
lead: Graphene has no gap, and without a gap no transistor can switch off. There are two remedies, and both use only geometry. Cut a narrow ribbon, or roll the sheet into a tube. The waves that do not fit across the width disappear, and with them the point K may vanish.
- predict whether a nanotube is metallic from its two numbers
- estimate the gap of a tube from its diameter
- explain the three families of armchair ribbons
- say where the simple model fails, and why
---
## Rolling

A [[nanotube]] is a strip of graphene closed into a cylinder. Its name is two numbers: $(n, m)$ are the steps, along the two lattice vectors, that take an atom to the one it will coincide with. After going around, the wave must come back equal. Only the $\mathbf{k}$ for which a whole number of wavelengths fits around the circumference will do:

:::eq tube

This condition cuts $\mathbf{k}$ space into parallel lines. The bands of the tube are those of graphene read along them. The trick is called [[zone-folding]].

:::sim rolltube

:::steps The rule of three
1. The tube is metallic if one of the lines goes through K, where graphene has no gap.
? On the other lines, the smallest energy is that of the cone at the distance from the line to K.
2. At K, the phases of the two lattice steps are $2\pi/3$ and $-2\pi/3$, up to whole turns.
? That is where the 120° of the chapter {ch:graphene} come from.
3. The phase of one trip around is $2\pi(n - m)/3$. It is a multiple of $2\pi$ only if $n - m$ is a multiple of 3.
? So one third of the tubes are metallic, and two thirds are semiconductors.
4. If it is not, the nearest line passes at one third of the spacing. From the cone, $E_g = 2|t|d_0/d$.
? The spacing between lines is $2/d$. The gap falls as the inverse of the diameter, and does not depend on the angle.
:::

The result was predicted in 1992 by two groups [@hamada1992; @saito1992], when nobody could measure a single tube. In 1998, Cees Dekker’s group made both measurements on the same tube, with a tunnelling microscope: the shape of the hexagons and the gap. The semiconducting ones had gaps of 0.5 to 0.6 eV, and the values followed the formula with $|t| = 2{,}7 \pm 0{,}1\ \mathrm{eV}$ [@wildoer1998]. A one-line theory, confirmed six years later.

## Where the rule fails

The model treats the sheet as flat. In a thin tube the bonds bend, the orbitals are no longer parallel, and the three bonds of an atom become different from one another. The cone moves a little and leaves the line. Zigzag tubes such as $(9,0)$, “metallic” by the rule, have a small gap. Only the armchair $(n,n)$ escape, by symmetry.

| Tube | Equal hopping | With curved orbitals |
|---|---|---|
| (9,0) | 0 | 0.075 eV |
| (10,0) | 0.95 eV | 0.91 eV |
| (13,0) | 0.74 eV | 0.71 eV |
| (16,0) | 0.60 eV | 0.59 eV |

The second column was calculated here with $t = 2{,}7\ \mathrm{eV}$. The third is from [@kienle2006], with extended Hückel, which calculates each coupling from the shape of the orbitals.

## Cutting

In a [[nanoribbon]] the wave need not come back equal; it must **vanish** outside the edge. The cut defines the kind. At the armchair edge, the allowed lines of $k$ also form a grid, and the gap depends on the remainder of the width $N$ divided by 3.

:::sim ribbon

Go through $N$ from 3 to 30. The gaps fall along three curves, and that of $N = 3p + 2$ stays at zero. Switch to the zigzag edge: two flat bands appear at the Fermi level. They are states that live on the edge, predicted by Nakada and collaborators in 1996 [@nakada1996].

:::care What DFT changes
In real ribbons, **none** of the armchair families is metallic. The bonds at the edge are a little shorter than those in the middle, which the single hopping ignores, and this opens a gap in $N = 3p + 2$ too. In the zigzag ones, the flat band gathers so many states at a single energy that the electrons organize themselves: the spins line up along each edge, in opposite directions on the two, and another gap appears. This is the result of Son, Cohen and Louie [@son2006]. The first effect is mended with a larger hopping at the edge. The second requires the repulsion between electrons.
:::

## Making a ribbon with atomic precision

Cutting with lithography leaves rough edges, and a single atom out of place changes the family. The way out came from chemistry: in 2010, chosen molecules were deposited on gold, joined and heated until they became armchair ribbons of 7 lines, all equal [@cai2010]. In 2016 came the zigzag edge [@ruffieux2016]. The width became a choice, and the junction between widths too. That is how the SSH chains of the chapter {ch:chain-tb} are made.

:::vello Two methods side by side
The project **New > Ribbon of 7 rows: tight binding and DFT** calculates the same ribbon in both ways, inside the IDE. Compare the gaps and ask where the difference comes from. For the tubes, open [A nanotube from its orbitals](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals), the $(10,0)$ of the table, and see the curvature enter the calculation.
:::

:::check
What is the gap of a $(17,0)$ tube? $17 - 0$ is not a multiple of 3: a semiconductor. The diameter is $0{,}246\times17/\pi = 1{,}33\ \mathrm{nm}$, and $E_g = 2\times2{,}7\times0{,}142/1{,}33 = 0{,}58\ \mathrm{eV}$. It falls in the range measured in 1998.
:::

## Test what stayed

:::quiz
? The (12, 3) tube is...
+ metallic | Right. $12 - 3 = 9$, a multiple of 3.
- semiconducting | Work out $n - m$.
- impossible to know without measuring | The rule decides, up to the small effect of the curvature.
? A semiconducting tube has twice the diameter of another. Its gap is...
- equal | The gap depends on the diameter.
+ half | Yes. $E_g$ varies as $1/d$.
- double | It is the opposite: wider means closer to graphene.
? In the model with a single hopping, the armchair ribbon of 8 lines has no gap. DFT finds one. What is the model missing?
- Second neighbours | They shift the bands, but hardly open a gap. Third neighbours do help too.
+ Different bonds at the edge | Yes. A larger hopping at the edge already opens the gap.
- d orbitals of carbon | They play no part near the Fermi level.
:::
