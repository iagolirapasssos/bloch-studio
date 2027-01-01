---
lead: There are dozens of DFT programs, and the good news is that they agree. The choice is not about who is right. It is about what your problem requires, what your computer can take and who will answer when you get stuck.
- sort the programs by type of basis and core
- choose one, with a reason that you can write down
- take the same calculation from one program to another
- know what can and what cannot be compared
---
## Three questions that sort everything

They all solve the equations of the chapter {ch:kohn-sham}. What changes is how they write the wavefunctions, and how they treat the inner electrons.

- **Is the basis made of waves or of atoms?** Plane waves improve with a single number, the cutoff, and work for any crystal. Atomic orbitals use far fewer functions, and so reach larger systems, but the basis is converged by hand.
- **Do the core electrons enter the calculation?** With a [[pseudopotential]] or PAW, no. All-electron programs are the yardstick of the others, and cost more.
- **Can you read and change the code?** With open source, others redo your calculation without paying.

## Side by side

| program | basis | licence | when to think of it |
| --- | --- | --- | --- |
| Quantum ESPRESSO | plane waves | open, GPL | crystals, phonons, starting at no cost |
| ABINIT | plane waves | open, GPL | response to fields, GW |
| VASP | plane waves, PAW | paid, per group | your group already uses it |
| GPAW | waves, grid or atoms | open | everything in Python |
| SIESTA | atomic orbitals | open, GPL | hundreds or thousands of atoms, transport |
| CP2K | Gaussians and waves | open, GPL | liquids, molecular dynamics |
| WIEN2k | all electrons | paid | checking, heavy elements |
| FHI-aims | all electrons, orbitals | paid or academic | molecules and crystals with the same yardstick |

The descriptions come from the papers of the programs themselves [@qe2017; @abinit2020; @kresse1996; @gpaw2024; @siesta2020; @cp2k2020; @wien2k2020], and the licences, from the Wikipedia list and the official pages [@wikidft; @vasplic]. Licences change: check before deciding.

:::care The VASP licence belongs to the group
It is sold to a defined research group, in a single place, and not to individual students or to whole departments [@vasplic]. Using the copy of a friend from another group breaks the contract, and a journal or a reviewer may ask.
:::

## Do they agree?

In 2016, a large group compared 40 ways of doing the same PBE calculation, in 71 elements and 15 programs. Modern methods give practically equal curves of energy against volume, with differences of the size of those that separate careful experiments [@lejaeghere2016]. In 2024, the comparison was extended to 960 crystals, with an all-electron reference [@bosoni2024].

So, if your result differs from the published one, the cause is almost never the program. It is the functional, the pseudopotential, the mesh, the cutoff or the structure.

:::steps Taking a calculation from one program to another
1. Export the same structure, as CIF or POSCAR, with all the decimals.
? A lattice rounded to two decimals already changes the energy.
2. Use the same functional, down to the name: PBE and PBEsol are different.
? In silicon, the swap changes the lattice by about 0.04 Å.
3. Convert the units. 1 Ry is 13.606 eV, and 1 Hartree is 27.211 eV.
? The cutoff of Quantum ESPRESSO is given in Ry; that of VASP, in eV; that of ABINIT, in Hartree.
4. Converge **again** in the new program, and compare energy differences.
? The absolute total energy depends on the pseudopotential and is not comparable between programs.
:::

:::vello A DFT in the browser, and the files for the others
The IDE does DFT with plane waves and PBE, inspired by the open-source code [eminus](https://github.com/wangenau/eminus), with nothing to install. It is good for learning and for systems of a few atoms. When it is not enough, open the material, go to **Structure > Files**, and download the input files for SIESTA, Quantum ESPRESSO or VASP: the path of the bands goes along. Then bring the bands back and compare them with the tight binding, as in the chapter {ch:tb-vs-dft} [@vellotb].
:::

## A recommendation

If nobody around you uses DFT, start with **Quantum ESPRESSO**: it is open, has tutorials, and the SSSP library already gives the pseudopotential and the cutoff of each element [@sssp2018]. If someone next to you uses another, start with theirs. A person who answers is worth more than any difference in this table.

## Exercises

1. You want the adsorption energy of CO on a slab of 200 atoms. Which type of basis would you consider, and why?
2. A paper used VASP with a cutoff of 400 eV. How much is that in Ry, and why is copying the number not enough?
3. Two total energies, from two programs, differ by 300 eV. Is there an error?

:::deep Answers
1. Atomic orbitals cost less with a lot of vacuum, because vacuum has no basis functions. Beware of the basis set superposition error. Plane waves also work, with more computer.
2. 29.4 Ry. The right cutoff depends on the pseudopotential, and each program has its own.
3. No. The zeros are different. Compare a difference, such as the formation energy.
:::

## Test what stayed

:::quiz
? Your silicon gap with PBE is 0.6 eV, and the measured one, 1.1. What to do?
- Change programs | They all give 0.6 with PBE.
+ Change method: hybrid or GW | Right. The error belongs to the functional.
- Raise the cutoff until it gives 1.1 | It converges at 0.6.
? What is not comparable between two programs?
- The lattice constant | It is comparable, and usually matches.
- The energy difference between two phases | That is exactly what is compared.
+ The absolute total energy | Exactly. The zero depends on the treatment of the core.
? What is the best reason to choose a program?
+ It does what the problem needs, and there is someone to help | Yes.
- It is the most cited | Citations do not converge a calculation.
- It is the one that gives the expected value | Choosing by the result is fooling yourself.
:::
