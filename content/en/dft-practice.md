---
lead: This is the chapter to read with the terminal open. Two text files, two commands and ten seconds give the bands of silicon. The rest of the chapter is what separates those who pressed the button from those who know what came out.
- write the input of a self-consistent and of a bands calculation
- read the output and know which lines matter
- extract the gap with a short program and check it
- repeat the comparison in the browser, with VelloTB
---
## What to install

**Quantum ESPRESSO** is a set of free plane-wave programs, maintained by an international community [@qe2009; @qe2017]. On Linux it comes in the repositories of the distribution. **PySCF** is a Python library for molecules and crystals, with localized orbitals [@pyscf2020].

```bash
sudo apt install quantum-espresso     # Debian, Ubuntu, Mint
python3 -m venv dft && . dft/bin/activate && pip install pyscf
```

On Ubuntu 24.04, package 6.7 has a defect and stops with `buffer overflow detected`. Your input is not to blame: use a newer version of the program. If `venv` is missing, install the package `python3-venv`.

One file is missing: the pseudopotential. Download `Si.pz-vbc.UPF` from the [legacy table of Quantum ESPRESSO](https://pseudopotentials.quantum-espresso.org/legacy_tables/original-qe-pp-library/si) and put it in a folder `pseudo` [@qepseudo]. It is old and simple, great for learning. For research, use the tested libraries of the chapter {ch:plane-waves}.

## First file: the density

Save as `si.scf.in`:

```text
&control
  calculation = 'scf'
  prefix      = 'si'
  outdir      = './tmp'
  pseudo_dir  = './pseudo'
/
&system
  ibrav     = 2
  celldm(1) = 10.2076
  nat       = 2
  ntyp      = 1
  ecutwfc   = 40
/
&electrons
  conv_thr = 1e-9
/
ATOMIC_SPECIES
  Si 28.0855 Si.pz-vbc.UPF
ATOMIC_POSITIONS alat
  Si 0.00 0.00 0.00
  Si 0.25 0.25 0.25
K_POINTS automatic
  8 8 8  0 0 0
```

Each line is a decision you already know how to make:

| Line | What it decides | Where you learned it |
| --- | --- | --- |
| `ibrav = 2` | face-centred cubic lattice | {ch:lattices} |
| `celldm(1)` | $a$ in Bohr radii: the minimum of the LDA energy curve | {ch:relaxation} |
| `ecutwfc` | how many plane waves, in Ry | {ch:plane-waves} |
| `conv_thr` | when the loop stops | {ch:kohn-sham} |
| `K_POINTS` | the grid, with or without a shift | {ch:convergence} |

The functional does not appear: it is written in the pseudopotential. There is no `ecutrho` and no smearing, so the program uses the default: four times the cutoff, right for this kind of pseudopotential, and fixed occupations, right for an insulator [@qeinput].

```bash
pw.x -in si.scf.in > si.scf.out
grep -E '^!|highest|convergence has' si.scf.out
```

```text
     highest occupied level (ev):     6.2066
!    total energy              =     -15.85297004 Ry
     convergence has been achieved in   7 iterations
```

:::care Read before celebrating
The line with `!` appears only when the loop converges. Without it, any number in the file is provisional. Also check the number of electrons, the warnings in the middle of the text and whether the symmetry found is the one you expected.
:::

## Second file: the bands

With the density ready, the potential is fixed. It is enough to solve the equation once at each $\mathbf k$ point of a path. Copy the file as `si.bands.in` and change three passages:

```text
&control
  calculation = 'bands'
  verbosity   = 'high'
  ...
&system
  nbnd      = 8
  ...
K_POINTS crystal_b
4
  0.500 0.500 0.500  30
  0.000 0.000 0.000  40
  0.500 0.000 0.500  10
  0.625 0.250 0.625   1
```

These are the points L, $\Gamma$, X and U, with 30, 40 and 10 divisions between them. The `nbnd = 8` is mandatory: without it the program calculates only the 4 occupied bands of an insulator, and there is no gap to measure.

:::care Order matters
The bands calculation reads the density from `outdir`. If you change the lattice or the cutoff, redo **both**. A bands calculation on the wrong density runs without complaint.
:::

## Getting the gap from the output

A short program reads the blocks of energies and looks for the edges. Save as `gap.py`:

```python
import re
text = open("si.bands.out").read()
blocks = re.findall(r"k =(.*?)\(.*?bands \(ev\):\n\n(.*?)\n\n", text, re.S)
points = [(k.strip(), [float(x) for x in re.findall(r"-?\d+\.\d+", e)])
          for k, e in blocks]
filled = 4  # 8 / 2
top = max(points, key=lambda p: p[1][filled - 1])
bottom = min(points, key=lambda p: p[1][filled])
print(len(points), "k points")
print("top of valence     ", top[1][filled - 1], "eV at", top[0])
print("bottom of conduction", bottom[1][filled], "eV at", bottom[0])
print("gap", round(bottom[1][filled] - top[1][filled - 1], 3), "eV")
```

```bash
pw.x -in si.bands.in > si.bands.out
python3 gap.py
```

```text
81 k points
top of valence      6.2065 eV at 0.0000 0.0000 0.0000
bottom of conduction 6.7053 eV at -0.8500 0.0000 0.0000
gap 0.499 eV
```

:::sim sibands

:::steps Checking against what is known
1. The top of the valence band is at $\Gamma$, and the bottom of the conduction band at 85% of the way to X.
? It is the indirect gap of the chapter {ch:semiconductors}, in the right place.
2. The gap of 0.50 eV is less than half of the measured one.
? Expected: it is LDA, and the chapter {ch:gap-problem} says why.
3. The valence band is about 12 eV wide.
? The occupied ones usually come out well. If they gave 5 or 30, there would be an input mistake.
4. The level 6.2065 means nothing on its own.
? In an infinite crystal the zero of energy is arbitrary. Publish differences.
:::

## A molecule in twelve lines

How much does it cost to take water apart into atoms? PySCF answers in seconds:

```python
from pyscf import gto, dft

def energy(atoms, spin):
    mol = gto.M(atom=atoms, basis="def2-tzvp", spin=spin, verbose=0)
    calc = dft.UKS(mol)
    calc.xc = "pbe"
    return calc.kernel()

water = energy("O 0 0 0.1173; H 0 0.7572 -0.4692; H 0 -0.7572 -0.4692", 0)
parts = energy("O 0 0 0", 2) + 2 * energy("H 0 0 0", 1)
print("atomization energy:", round((parts - water) * 27.2114, 2), "eV")
```

```text
atomization energy: 10.0 eV
```

The `spin` is the number of unpaired electrons: 2 in oxygen, 1 in hydrogen. Forgetting it is the most common mistake, and it spoils the energy of the free atom, not that of the molecule. Change `"pbe"` to `"pbe0"`, `"scan"` or `"hf"` and repeat the comparison of the chapter {ch:functionals}.

## The same habit in the browser

[VelloTB](https://iagolirapasssos.github.io/vello-tb/) has a plane-wave DFT inside the page, written after the open program [eminus](https://github.com/wangenau/eminus) and checked against its reference energies [@vellotb; @vellotbval; @eminus2025]. It serves for small systems, and has a teaching advantage: it does the DFT and the tight binding of the **same** structure, with the same grid.

:::steps Graphene by both methods
1. **New > Graphene**, tab **Study**, and at the top choose **Both, compared**.
? The panel shows 2794 plane waves, 8 electrons and the $15\times15\times1$ grid. Tight binding has a $2\times2$ matrix.
2. Under **Options of the DFT** are the functional, PBE or LDA, the cutoff and the vacuum. Leave them on automatic and press **Run**.
? When we did this calculation, it took 77 seconds on one core. DFT used 71 of them.
3. In **Results**, see **Difference from DFT**.
? Root mean square error of 0.39 eV: 0.16 in the valence and 0.53 in the conduction band. The next chapter explains where it comes from.
4. Ask for **Script with these settings**.
? It downloads a Python file that repeats the calculation in eminus or PySCF. It is your second opinion.
:::

## When it goes wrong

| Symptom | Likely cause | What to do |
| --- | --- | --- |
| the loop oscillates and does not converge | a metal treated as an insulator, or strong mixing | smearing; smaller `mixing_beta` |
| absurd energy | overlapping atoms, wrong unit | draw the structure and measure the bonds |
| zero gap in an insulator | too few bands, or the functional | count the electrons; look at the occupations |
| forces that do not add up to zero | low cutoff | raise the cutoff |

## Exercises

1. Repeat both calculations with `ecutwfc` of 12, 20 and 30. Does the gap converge before or after the total energy?
2. Write a loop that varies `celldm(1)` from 9.8 to 10.7 and fit the curve. What lattice do you get?
3. Which lines must change to calculate aluminium, a metal with one atom per cell?

:::deep Answers
1. Before. It is a difference between levels of the same calculation, and part of the error cancels.
2. Around 10.208 Bohr radii, or 5.402 Å.
3. `nat`, the species and the mass, `celldm(1)`, the positions, a denser grid and, in `&system`, `occupations = 'smearing'` with `smearing` and `degauss`.
:::

## Test what stayed

:::quiz
? Why are two calculations needed to get the bands?
+ The first finds the density on a grid, and the second uses that potential along a line | Right. A line of points would not give a correct density.
- Because they are different functionals | The functional is the same.
- To check the result | The second does not check the first: it depends on it.
? The output has no line with the exclamation mark. What to do?
- Use the last energy written | It is not the result.
+ Find out why the loop did not converge | Exactly. Nothing after that is reliable.
- Run the bands anyway | They would inherit the error.
? What must you keep so that someone else can redo your calculation?
- Only the graph | Nothing can be redone from it.
- Only the outputs | They help, but the input is what defines the calculation.
+ The inputs, the pseudopotentials, the version of the program and `gap.py` | Yes. They are a few kilobytes, and they are worth the paper.
:::
