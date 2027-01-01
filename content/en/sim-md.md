---
lead: So far the atoms almost always stayed still. Let them go. Molecular dynamics is the simplest idea in computational physics: calculate the force, move one femtosecond, repeat a million times. The hard part is knowing the force, and knowing when to stop.
- choose the time step and prove that it works
- choose the source of the forces: classical, learned or DFT
- separate what is thrown away from what is measured
- recognize when a potential is outside what it knows
---
## Newton, one step at a time

In 1964, Aneesur Rahman put 864 argon atoms in a computer and saw a liquid behave like a liquid [@rahman1964]. Three years later, Loup Verlet published the way of moving in time that we still use [@verlet1967]. This is the most common form, written later, which also keeps the velocities:

:::eq verlet

It looks too simple. Its virtue appears after a million steps: the energy error goes up and down, but does not pile up.

:::sim mdlj

:::steps Three one-minute experiments
1. Let the solid run, and read the energy error. Double the step.
? The error grows about four times: the method is second order. In a run of ours of 20 time units the largest error went from 0.0005 to 0.0019 per atom, from step 0.005 to 0.01.
2. Raise the step to 0.045.
? The atoms move so far that they run into each other. The force becomes huge and everything flies apart.
3. Go back to 0.005, choose the solid and set the bath to **Heat**.
? The order drops from 0.95 to about 0.77 and stops there: the atoms shake a lot, but do not change places. In this small, full box, the crystal does not melt. Now choose the liquid, near 0.5, and set the bath to **Cool**: the order rises to some 0.8 and gets stuck, with defects.
:::

The rule for the step: ten to twenty steps per fastest vibration. A carbon solid vibrates in 20 fs, and asks for 1 fs. With hydrogen, which vibrates in 10 fs, 0.5 fs.

## Where the force comes from

:::eq lennard-jones

The Lennard-Jones potential of the screen describes argon well, and nothing else with the same quality. Each class of material got its own:

- **Silicon:** Stillinger and Weber, in 1985, added a term that penalizes angles far from 109.5° [@stillinger1985].
- **Metals:** Daw and Baskes, in 1983 and 1984, made the energy depend on the density of electrons in which each atom is embedded [@daw1984].
- **Everything, slowly:** calculating the force with DFT at each step. This is *ab initio* dynamics, for hundreds of atoms and tens of picoseconds.

## Learned potentials

In 2007, Jörg Behler and Michele Parrinello joined the two ends: train a neural network with thousands of DFT calculations, and use the network in place of DFT [@behler2007]. The trick was to describe the neighbourhood of each atom in a way that does not change when the crystal is rotated. In 2010 came the potentials with Gaussian processes [@bartok2010].

Today there are **universal models**, already trained for almost the whole periodic table. MACE-MP, for example, runs liquids, solids and reactions with no new training, sometimes qualitatively right, sometimes quantitatively, and improves with a little data from your system [@mace2023]. The code is open, on the [project's GitHub](https://github.com/ACEsuit/mace). In a standard test of finding stable crystals, these models came ahead of the other learning methods [@matbench2023].

:::care It does not warn when it does not know
A network trained with crystals near equilibrium answers with the same confidence about a broken surface. And what it copied was the DFT of the training, with its errors. Before using it: take twenty snapshots of **your** simulation, calculate the forces with DFT and compare. Show that plot in the paper.
:::

## The programs

**LAMMPS** is the most used in materials: open, with hundreds of potentials, from the laptop to the supercomputer [@lammps2022; @lammpslic]. **ASE**, in Python, is the glue: it builds the structure and hands the work to a DFT program, a classical potential or a learned one, with the same lines [@ase2017]. To learn, start with it.

A complete simulation has four phases, and only the last one becomes a number:

1. **Relax**, to remove absurd forces from the start.
2. **Heat** with a thermostat, little by little. That of Bussi and coworkers gives the right fluctuations [@bussi2007]; the one that only rescales the velocities does not.
3. **Wait** until energy, pressure and volume stop drifting. Throw this away.
4. **Measure**, with an error bar that respects the memory of the series, as in {ch:uncertainty}.

## Exercises

1. How many 1 fs steps are there in 1 ns? At 50 steps per second, how long does it take?
2. On the screen, 0.005 units are 11 fs for argon. Where does this conversion come from? Use mass 39.9 u, $\sigma = 0.34$ nm and $\varepsilon/k_B = 120$ K.
3. Why does a very strong thermostat spoil the diffusion coefficient?

:::deep Answers
1. One million. 20 thousand seconds, or 5.6 hours.
2. The unit of time is $\sigma\sqrt{m/\varepsilon} = 2.15$ ps.
3. It changes the velocities, and diffusion depends on how long they remember themselves. Measure with the bath weak or off.
:::

## Test what stayed

:::quiz
? Without a thermostat, the total energy rises without stopping. What happened?
+ The step is large, or the forces are not the derivative of the energy | Right.
- The system is heating by itself, this is normal | Without a bath, the total energy has to stay put.
- There are too few atoms | It has nothing to do with size.
? A universal potential gives a nice diffusion for your material. Before publishing...
- run for longer | This shrinks the error bar, not the error of the model.
+ compare forces with DFT on snapshots of the simulation itself | Exactly.
- change the random seed | It helps the statistics, not the physics.
? Why is the start of the simulation thrown away?
- To save disk space | The reason is another.
- Because the step is still large | The step is the same.
+ Because it still remembers the initial position, which you made up | Yes.
:::
