---
lead: A crystal is equal to itself after certain turns, mirrors and shifts. That list of movements says, with no calculation at all, which properties the material can have and which it never will.
- name planes and directions with Miller indices
- calculate the distance between planes and the density of atoms in each
- recognise the symmetry operations of a structure
- explain why a lattice does not accept fivefold symmetry
---
## Giving planes a name

Cut a silicon crystal. Cut one way, it splits as smooth as glass. Another way, it resists. To speak of "one way" we need an address, and the address is given by the [[miller-indices]].

The recipe uses the points where the plane cuts the axes of the cell [@iucrmiller]:

:::steps Finding the indices of a plane
1. Write down where the plane cuts the three axes, in units of the edges. Example: $x = 1$, $y = 2$, and it never cuts $z$.
? A plane parallel to an axis cuts it "at infinity".
2. Invert the three numbers: $1$, $\frac12$, $0$.
? The inverse of infinity is zero, and the hard case becomes easy.
3. Multiply to reach the smallest whole numbers: $(2\,1\,0)$.
? This way, parallel planes of the same family get the same name.
:::

A negative index takes a bar on top: $(\bar1\,1\,0)$. Each type of bracket means something. $(hkl)$ is a plane, $\{hkl\}$ are all the planes equivalent by symmetry, $[uvw]$ is a direction, and $\langle uvw\rangle$ are all the equivalent directions.

:::sim miller

In a cubic crystal, the direction $[hkl]$ is perpendicular to the plane $(hkl)$, and the distance between neighbouring planes is

:::eq d-spacing

In a simple cubic lattice, the larger the indices, the closer the planes and the fewer atoms in each. In fcc and bcc there are also planes of atoms halfway: in copper, the $(100)$ ones are $a/2$ apart, and the fullest and most widely spaced are the $(111)$. A plane with many atoms is far from its neighbours and weakly bound to them. That is where many crystals open.

:::steps How many atoms are on each face of copper
1. In the $(111)$ plane, the atoms form triangles of side $d = 2.556\ \mathrm{\AA}$. Each takes up $\frac{\sqrt3}{2}d^2 = 5.66\ \mathrm{\AA^2}$: that is $17.7$ atoms per $\mathrm{nm^2}$.
? It is the tightest arrangement possible in a plane.
2. In the $(100)$ plane, there are 2 atoms per square of side $a = 3.615\ \mathrm{\AA}$: that is $15.3$ atoms per $\mathrm{nm^2}$.
? One atom in the centre, and four corners that count a quarter each.
3. In the $(110)$ plane, there are 2 atoms in a rectangle $a \times a\sqrt2$: that is $10.8$ atoms per $\mathrm{nm^2}$.
? The most open face. In surface chemistry these three faces react differently, although all of them are copper.
:::

## What a symmetry is

A symmetry operation is a movement after which the crystal looks untouched. There are few types:

- **Translation** by a lattice vector.
- **Rotation** by $360°/n$ about an axis.
- **Reflection** in a mirror.
- **Inversion**: replacing $\mathbf{r}$ with $-\mathbf{r}$.
- **Combinations**, such as turning and sliding half a step (screw axis) or reflecting and sliding (glide plane).

The operations that leave one point fixed form the [[point-group]]. There are 32 of them compatible with a lattice, already listed in the nineteenth century [@itahist]. Adding the translations gives the [[space-group]], and there are 230 types [@itspace]. Every crystal that repeats is in one of them. Diamond is number 227, $Fd\bar3m$. Copper is 225, $Fm\bar3m$.

:::idea Why this saves work
If two atoms are related by symmetry, calculating one is enough. If two directions are equivalent, measuring one is enough. In a band calculation of copper, the 48 operations of the cube let us solve only $\frac{1}{48}$ of the Brillouin zone. Symmetry is the only shortcut that costs no accuracy.
:::

## What symmetry forbids

In 1873 Franz Neumann was teaching a principle that bears his name: every physical property of a crystal has at least the symmetry of its point group [@neumann]. It sounds obvious, and it has teeth.

Take a crystal with an inversion centre, such as silicon. Inversion changes the sign of any vector. A spontaneous electric polarisation is a vector. If it existed, inversion would replace it with minus itself, but the crystal has not changed. The only way out is zero polarisation. No experiment is needed. For the same reason, a crystal with an inversion centre is not piezoelectric: squeezing it generates no voltage. Quartz and gallium arsenide do not have that centre, and they do generate one.

## The number five

:::sim rotations

Try to tile a floor with pentagons. A gap remains. With triangles, squares and hexagons it closes. The reason is a short calculation, and it holds for any lattice.

:::eq restriction

:::deep Derivation: why only 1, 2, 3, 4 and 6
A rotation by an angle $\theta$ that takes the lattice into itself takes lattice vectors to lattice vectors. Written in the basis $\mathbf{a}_1, \mathbf{a}_2$, its matrix has only whole numbers, because each rotated vector is a whole-number sum of the two. So the trace is a whole number.

But the trace does not depend on the basis (you saw this in the chapter on matrices). In perpendicular axes, the rotation matrix has trace $2\cos\theta$. So $2\cos\theta$ must be a whole number: $-2, -1, 0, 1$ or $2$. The angles are $180°$, $120°$, $90°$, $60°$ and $0°$. The pentagon would need $2\cos72° = 0.618$, which is not whole.
:::

The law looked like a final verdict. In April 1982, Dan Shechtman saw in the electron microscope an alloy of aluminium and manganese with a sharp diffraction pattern and tenfold symmetry, something no crystal could have. The paper came out in 1984 [@shechtman1984]. The alloy is ordered, but it does not repeat: it is a [[quasicrystal]]. The theorem is right, and it was the definition of crystal that was too narrow. The International Union of Crystallography changed it, and that is why the chapter {ch:why-solids} spoke of "ordered", not of "repeated".

:::story
Shechtman was told to go back and read the basic textbooks, and was asked to leave his research group. In 2011 he alone received the Nobel Prize in Chemistry [@nobel2011]. Both halves of the lesson are worth keeping. A clean measurement beats a famous rule. And it only convinced people because it had been checked for two years before publication.
:::

:::check
What is the distance between the $(220)$ planes of silicon? $d = 5.431/\sqrt{8} = 1.920\ \mathrm{\AA}$. And the $(111)$? $5.431/\sqrt3 = 3.136\ \mathrm{\AA}$. Keep these two numbers. They become angles in the chapter on diffraction.
:::

## Test what stayed

:::quiz
? A plane cuts the axes at x = 1, y = 1 and z = 1/2. What are the indices?
- (1 1 1/2) | You still have to invert, and indices are whole numbers.
+ (1 1 2) | Right. The inverses are 1, 1 and 2.
- (2 2 1) | That plane cuts at 1/2, 1/2 and 1.
? Why can pure silicon not have a spontaneous electric polarisation?
- Because it has no charges | It has nuclei and electrons, like everything.
+ Because it has an inversion centre, and no vector survives it | Yes. It is Neumann's principle at work.
- Because it is a semiconductor | There are polar semiconductors, such as zinc oxide.
? What did quasicrystals show?
- That the restriction theorem is wrong | The theorem holds for periodic lattices, and it still does.
+ That long-range order exists without periodic repetition | Exactly. It was the definition of crystal that changed.
- That pentagons tile the plane | Equal regular pentagons still leave gaps.
:::
