---
lead: Before calculating a material, find out who has already measured it, who has already calculated it and what they kept. Open databases changed the start of a research project: the structure that took a month to find now takes a minute. And they brought a new mistake, that of trusting without reading the label.
- find the structure of a material and judge whether it will do
- read the energy above the hull
- know which error each database carries
- download data with a program, and not with the mouse
---
## Measured or calculated?

This is the first question, and the most forgotten.

| database | what it keeps | origin |
| --- | --- | --- |
| COD | more than 500 thousand published structures, in the public domain | measured |
| Materials Project | structure, energy, bands, elasticity | DFT, PBE |
| OQMD | formation energies and phase diagrams | DFT, PBE |
| C2DB | one-layer materials | DFT |

Sources: [@cod2012; @codweb; @mp2013; @mpfaq; @oqmd2015; @haastrup2018].

The Materials Project itself warns: PBE underestimates gaps systematically, and lattices come out 1 to 3% larger than measured for most crystals, with more error between the layers of layered materials [@mpfaq]. The data are not wrong. They answer another question.

## Reading a structure

A CIF file brings the cell, the space group, the positions and, if it was measured, how. Before using it, check:

1. **Temperature and pressure** of the measurement. The material may have another phase in your case.
2. **Partial occupancy.** A site with 0.5 Fe and 0.5 Co is an average, and an ordinary DFT calculation asks for whole atoms. Build a larger cell with both, or use a method made for mixtures, such as the virtual crystal.
3. **Hydrogens.** X-rays hardly see them, and sometimes they are missing from the file ({ch:diffraction}).
4. **Distances.** Two atoms at 0.8 Å are an error in reading the file.

**VESTA** shows all this in 3D, and charge densities too. It is free for non-commercial use [@vesta2011; @vestaweb].

## The convex hull

You invented a material. Does it exist? Comparing with the pure elements is not enough. It has to beat **any mixture** of the neighbouring compounds:

:::eq formation

:::sim hull

With the candidate at −0.16 eV per atom it loses to the mixture of A₃B and AB by 73 meV. Lower the slider and watch the line bend when it starts to win.

Being above the hull is not a verdict. In 2016, Wenhao Sun and colleagues looked at 29,902 phases that **have already been made**: half of them are metastable, with a median of 15 meV per atom above the hull, and one in ten is above 67 [@sun2016]. Diamond is one of them.

:::care Two million new materials
In 2023, a learning model pointed out 2.2 million structures below the known hull, 736 of which had already been made by other groups [@gnome2023]. Cheetham and Seshadri examined the list and found little that was at once new, plausible and useful [@cheetham2024]. A prediction of stability at 0 K is the beginning of a material. The end is someone making it.
:::

## Asking with a program

Clicking works for one material. For a hundred, use a program, and keep it: it is the exact list of what you asked for.

```
from ase.build import bulk
from ase.io import write
si = bulk("Si", "diamond", a=5.431, cubic=True)
write("si.cif", si)
print(si.get_all_distances(mic=True)[0].round(3))   # 2.352 Å
```

**ASE** creates and converts structures [@ase2017]. **pymatgen** finds symmetries, builds phase diagrams and talks to the Materials Project [@pymatgen2013]. And **OPTIMADE** is an agreement between the databases: the same question, written once, works for all of them [@optimade2021].

:::steps From the database to your calculation
1. Find the material in both types of database, measured and calculated.
? If the lattices differ by more than 3%, be suspicious: another phase, or an error. The exception is the distance between layers of a layered material, which PBE gets very wrong.
2. Write down the identifier, the date and the version of the database.
? Databases are recalculated. Today's number may change.
3. Relax with **your** functional before any other calculation.
? The lattice of another functional arrives strained in yours.
4. Cite the database **and** the original paper of the structure.
? Whoever made the crystal deserves the credit.
:::

:::vello Opening a CIF
Under **Structure > Files**, open the CIF, POSCAR or XYZ that you downloaded. The ruler measures any distance or angle in 3D, and serves for the checks in the list above. See whether there is a published model for the pair of elements. If there is not, **extended Hückel** works with 62 elements, and gives a first guess [@vellotb].
:::

## Exercises

1. On the screen, how low must A₂B go to be on the hull? Do the calculation with A₃B (−0.18 at 1/4) and AB (−0.34 at 1/2).
2. A database gives gap 0 for germanium. The measured one is 0.66 eV at 300 K. Who got it wrong?
3. You want transparent insulators among 10 thousand materials. How do you use a database whose gap comes out low?

:::deep Answers
1. At 1/3, the line is at $-0.18 - 0.16/3 = -0.233$ eV per atom.
2. Nobody: PBE closes the gap of germanium. The database reports what PBE gives.
3. Ask for a loose cut, such as a PBE gap above 1.5 eV, and recalculate only the ones that remain with a hybrid.
:::

## Test what stayed

:::quiz
? A compound has a formation energy of −0.5 eV per atom. Is it stable?
- Yes, because it is negative | It only says that it beats the pure elements.
+ It cannot be known without the neighbouring compounds | Right.
- No, it would have to pass −1 | There is no such limit.
? The candidate is 20 meV per atom above the hull. What should you say?
- That it does not exist | Half of the known materials are above it.
- That it is stable | Not according to the calculation.
+ That it may be made, and that the error of DFT is of the same size | Exactly.
? Which piece of information cannot be missing when citing data from a database?
+ The identifier, the date, the method and the original source | Yes.
- A screenshot | Nobody can redo it from that.
- Only the name of the database | It has millions of entries.
:::
