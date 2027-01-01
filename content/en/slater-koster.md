---
lead: In graphene, an orbital that is round in the plane spared us all the work with directions. In silicon there is no escape: p orbitals point, bonds are tilted, and the coupling depends on the angle. Two pages of trigonometry from 1954 solve the problem for any crystal.
- split a coupling into σ and π
- build a matrix with several orbitals per atom
- explain what the s* orbital is for
- be suspicious of a model that gets the gap right
---
## Orbitals that point

Put two p orbitals side by side, parallel. They touch lightly along their flanks: this is the π coupling. Now put them end to end, one pointing at the other. The contact is head-on, stronger and of opposite sign: σ. Between the two cases, tilt the bond little by little.

A p orbital behaves like a vector. It can be split into a part along the bond and another perpendicular to it. The first sees only σ, the second only π. John Slater and George Koster tabulated the result for s, p and d [@slater1954]:

:::eq slater-koster

:::sim skang

At 0° the coupling is $V_{pp\sigma}$, at 90° it is $V_{pp\pi}$, and at some angle in between it is **zero**. With s and p, it vanishes at 90°: what the positive lobe gives, the negative one takes away.

:::idea Four numbers in place of infinitely many
Without this rule, each direction would ask for a new parameter. With it, a crystal of a single element with s and p orbitals needs four integrals per distance: $V_{ss\sigma}$, $V_{sp\sigma}$, $V_{pp\sigma}$ and $V_{pp\pi}$. With two elements, there are five. Geometry does the rest. This is what made tight binding a practical method.
:::

## Building silicon

The cell has two atoms, each with $s, p_x, p_y, p_z$: an $8\times8$ matrix. Each atom has four neighbours, in the directions $(1,1,1)$, $(1,-1,-1)$, $(-1,1,-1)$ and $(-1,-1,1)$. The recipe holds for any crystal:

:::eq bloch-sum

:::steps One matrix element, in full
1. We want the coupling between $p_x$ of one atom and $p_x$ of the other, at $\Gamma$. The phases are 1.
? At another $\mathbf{k}$, each neighbour would enter with $e^{i\mathbf{k}\cdot\mathbf{d}}$.
2. In the direction $(1,1,1)$, $\cos\theta = 1/\sqrt3$, and $\cos^2\theta = 1/3$. The same holds for the four neighbours.
? The sign of the component does not matter in the square.
3. Each contributes $\tfrac13V_{pp\sigma} + \tfrac23V_{pp\pi}$. All four: $\tfrac43\left(V_{pp\sigma} + 2V_{pp\pi}\right)$.
? The formula of the box, with $\cos^2 = 1/3$ and $\sin^2 = 2/3$.
4. With $V_{pp\sigma} = 2{,}72$ and $V_{pp\pi} = -0{,}72\ \mathrm{eV}$, the result is $1{,}71\ \mathrm{eV}$.
? It is the parameter $V(x,x)$ published for silicon. Some papers give the integrals, others give these sums. Always check which is which before copying a number.
:::

## The fifth orbital

With s and p and nearest neighbours, the valence of silicon comes out very well, and the conduction terribly. Its bottom falls at $\Gamma$, and silicon becomes a semiconductor with a direct gap. Something is missing that pushes the band down near X. In the real crystal, it is the d orbitals.

In 1983, Vogl, Hjalmarson and Dow added a fictitious, higher s orbital, called s*, and fitted thirteen parameters for each of sixteen semiconductors [@vogl1983]. The model is small and the bands have the right shape.

:::sim semi

Turn off s* and watch the bottom of the conduction run to $\Gamma$. Turn it back on and go through the materials. The gap of silicon is 1.17 eV, indirect, at 0.73 of the way to X. Germanium has its bottom at L. Gallium arsenide, at $\Gamma$.

## Be suspicious of the right gap

| Quantity | sp³s* model | Measured at 300 K |
|---|---|---|
| Gap of silicon | 1.17 eV | 1.12 eV |
| Gap of germanium | 0.77 eV | 0.66 eV |
| Gap of gallium arsenide | 1.55 eV | 1.42 eV |
| Silicon, mass along the axis | 0.74 | 0.98 |
| Silicon, transverse mass | **1.62** | **0.19** |
| Gallium arsenide, mass | 0.12 | 0.063 |

The measurements are from [@ioffesi; @ioffege; @ioffegaas]; the model column was calculated here, with the published parameters. Part of the difference in the gaps is temperature: that of germanium rises to 0.74 eV near absolute zero [@ioffege]. But look at the transverse mass. The model is wrong by a factor of eight.

:::care Matching what was fitted proves nothing
The gap is right because the parameters were chosen for that. The mass was not in the fit, and there the model fails. If your question is about quantum wells or transport, where the mass decides, this model will not do. The sp³d⁵s*, with the five d orbitals, was fitted with an eye on the masses [@boykin2004]. **Every [[empirical-model]] has a use-by date: find out what it is before you use it.**
:::

The same caution applies when the atoms move. The integrals change with distance, and the simplest law makes them fall with its square. Far from the crystal it was fitted to, a set of numbers may no longer hold. This is the question of [[transferability]], discussed in [@goringe1997].

:::vello Change the model and compare
**New > Silicon** uses the sp³d⁵s* of Boykin and collaborators and gives a gap of 1.131 eV. For the model of this page there are ready projects: [gallium arsenide](https://iagolirapasssos.github.io/vello-tb/#project=vogl-gaas) and [gallium phosphide](https://iagolirapasssos.github.io/vello-tb/#project=vogl-gap). Under **Model**, look at the list of integrals. Turn on **Gap and masses** in both and compare the masses, not only the gap.
:::

## Test what stayed

:::quiz
? An s orbital and a p orbital, with the bond perpendicular to the axis of p. The coupling is...
- largest | The largest happens with p pointing at s.
+ zero | Right. The two lobes contribute with opposite signs.
- equal to $V_{pp\pi}$ | That integral is between two p orbitals.
? What does the s* orbital do in Vogl’s model?
+ It pushes the conduction down near X | Yes. It imitates the effect of the d orbitals.
- It holds the inner electrons of the atom | They are not even in the model.
- It corrects the valence | That already came out well without it.
? A model reproduces the measured gap to three figures. What can be concluded about the masses?
- That they are right too | The table of this chapter shows the opposite.
- That they are wrong | They may be right.
+ Nothing, until you calculate them and compare | Yes. The gap was in the fit, the mass perhaps not.
:::
