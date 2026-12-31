---
lead: In 1927, two researchers fired electrons at a nickel crystal and saw the pattern that only waves produce. This chapter gives you the part of quantum mechanics that solids use: one equation, what it predicts, and how to solve it.
- calculate the wavelength of an electron
- read the Schrödinger equation and say what each term does
- explain why confining an electron creates energy levels
- estimate when tunnelling matters
---
## The electron is a wave too

Clinton Davisson and Lester Germer were measuring how electrons bounced off nickel. With 54 eV electrons, a strong peak appeared at 50° from the beam [@davisson1927; @hyperdg]. Little balls do not do that. Waves do, when the spacing of the atoms matches the wavelength.

The rule that links the two descriptions is Louis de Broglie's. The momentum of a particle fixes its wavelength:

:::eq debroglie

The constant $h$ is the [[planck-constant]], and $\hbar = h/2\pi$. In today's international system, $h$ has an exact value by definition: $6.62607015\times10^{-34}\ \mathrm{J\,s}$ [@codata2022].

:::steps The electron of Davisson and Germer
1. The kinetic energy is $E = p^2/2m$. With $E = 54\ \mathrm{eV} = 8.65\times10^{-18}\ \mathrm{J}$ and $m = 9.11\times10^{-31}\ \mathrm{kg}$, we get $p = \sqrt{2mE} = 3.97\times10^{-24}\ \mathrm{kg\,m/s}$.
? One electron-volt is the energy an electron gains by crossing 1 volt: $1.602\times10^{-19}\ \mathrm{J}$. Relativity does not matter here, because 54 eV is far less than the 511 keV of the electron's mass.
2. The wavelength is $\lambda = h/p = 1.67\times10^{-10}\ \mathrm{m} = 0.167\ \mathrm{nm}$.
? It is about the distance between atoms. That is why the crystal works as a grating for the electron.
3. The experiment, with planes $0.092\ \mathrm{nm}$ apart and an angle of 65° [@hyperdg], gives $\lambda = 2d\sin\theta = 0.167\ \mathrm{nm}$.
? This is Bragg's law, from the chapter on diffraction. The wave predicted by de Broglie and the one measured in the crystal are the same.
:::

A shortcut to keep: a 1 eV electron has $\lambda = 1.23\ \mathrm{nm}$, and the wavelength falls with the square root of the energy.

## The equation

If there is a wave, there is a wave equation. Erwin Schrödinger published it in 1926 [@schrodinger1926]. For an electron with a definite energy, in one dimension, it is

:::eq schrodinger

Read it as energy bookkeeping. The first term is the kinetic energy: the more the [[wavefunction]] $\psi$ bends, the faster the electron moves. The second is the [[potential-energy]] at that point. The sum must give the same energy $E$ everywhere. Where $V$ is low the wave bends a lot, and where $V$ is high it bends little.

The wave is not the electron spread out like jam. What it gives is a probability, the [[born-rule]]: the chance of finding the electron between $x$ and $x + dx$ is $|\psi(x)|^2\,dx$ [@tongqm]. An electron is always found whole.

:::idea It is an eigenvalue problem
The equation says: "an operation applied to $\psi$ gives back $\psi$ times a number". It is the same sentence as in the chapter on matrices. Divide space into 500 points, and the second derivative becomes a table that links each point to its two neighbours. The allowed energies are the eigenvalues. The simulation just below does exactly this on your device.
:::

## Confinement creates levels

Put the electron between two walls that it cannot cross, a distance $L$ apart. The wave must be zero at both walls, like a guitar string. Only whole numbers of half wavelengths fit, and each has its own energy:

:::eq box

:::sim well

Start with the infinite well at 1 nm. The levels are $0.376$, $1.50$, $3.38$ and $6.02\ \mathrm{eV}$, in the ratio $1 : 4 : 9 : 16$ [@zwiebach11]. Now narrow the well to 0.5 nm. Everything goes four times higher. Less space costs more energy, because the wave is forced to bend more. It is the quantitative version of "short in one place, wide in the other", from the chapter {ch:waves}.

Three lessons come out of this, and they hold for any potential that confines:

- **The energies are discrete.** Only some waves fit.
- **The lowest energy is not zero.** A confined electron is never at rest.
- **Each level has one more node than the one before.** Counting [[node|nodes]] is the quickest way to order states.

:::story
In 2023, the Nobel Prize in Chemistry went to quantum dots, crystals so small that the electrons feel the walls. In cadmium selenide, the gap goes from about 1.8 eV in the large crystal to close to 3 eV in the smallest grains, a little over 1 nm across [@nobel2023]. The material is the same, and the colour changes with size alone. It is the well formula at work in a flask.
:::

## Real walls leak

Choose "Finite well" in the simulation, with 1 nm and 5 eV. The first level falls from $0.376$ to $0.272\ \mathrm{eV}$, because the wave goes a little way into the wall and has more room. Inside the wall, where $E < V$, it does not oscillate: it dies exponentially.

:::eq decay

If the wall is thin, the wave reaches the other side before dying. This is [[tunnelling]]. The chance of crossing a barrier of width $L$ falls as $e^{-2\kappa L}$ [@zwiebachw]:

:::eq tunnel

:::steps How much gets through a barrier
1. A $1\ \mathrm{eV}$ electron meets a $5\ \mathrm{eV}$ barrier. It is $4\ \mathrm{eV}$ short, and $\kappa = \sqrt{2m\times4\ \mathrm{eV}}/\hbar = 10.2\ \mathrm{nm^{-1}}$.
? The useful number is $\hbar^2/2m = 0.0381\ \mathrm{eV\,nm^2}$. With it, $\kappa = \sqrt{4/0.0381}$, with no powers of ten.
2. With $L = 0.3\ \mathrm{nm}$: $T \approx 16\cdot0.2\cdot0.8\cdot e^{-6.15} = 0.0055$.
? The fraction $E/V_0$ is 0.2, and $1 - E/V_0$ is 0.8. The exact result, without the thick-barrier approximation, is also 0.0055.
3. With $L = 0.6\ \mathrm{nm}$: $T \approx 1.2\times10^{-5}$.
? Doubling the thickness does not cut it in half, it cuts it almost 500 times. It is an exponential.
:::

That sensitivity is a tool. In the scanning tunnelling microscope, a tip sits less than a nanometre from a surface. For a metal with a 4.5 eV barrier, moving the tip away by $0.1\ \mathrm{nm}$ divides the current by about 9. Measuring current becomes measuring height, with the resolution of one atom.

## Two wells: the first molecule

Choose "Two wells" in the simulation. Each level of the single well splits into two, very close together. With 1 nm wells, a 5 eV wall and 0.3 nm between them, the lowest pair lies at $0.2690$ and $0.2745\ \mathrm{eV}$. Lower the wall and the splitting grows.

You have seen this before. These are two states of equal energy with a coupling $V$, and the splitting is $2V$, as in the chapter {ch:spectral}. The coupling was born from tunnelling. In the lower state the wave has the same sign in both wells, and in the upper one it has opposite signs, with a node in the middle. Replace "well" with "atom" and you have the chemical bond. Replace two wells with $10^{23}$ and you have a band.

## The quantum spring

The last potential in the simulation is a parabola, the energy of a spring. The levels are equally spaced [@tongqm]:

:::eq oscillator

Atoms in a crystal vibrate around their places like weights on springs. So the vibration of a solid only accepts energy packets of size $\hbar\omega$. They are called [[phonon|phonons]], and the part of the book on vibrations is all about them.

:::care What was left out
This chapter treats one electron at a time, without relativity. Two facts about many electrons will come in gradually: [[spin]], which gives each electron two internal states, and the [[pauli-principle]], which forbids two electrons from occupying the same state. Without them there would be no periodic table and no metals.
:::

## Test what stayed

:::quiz
? An electron is in an infinite well of width L. You cut the width in half. What happens to the ground state energy?
- It doubles | The dependence is on 1/L², not on 1/L.
+ It becomes four times larger | Right. Half the width forces the wave to bend four times more.
- It stays the same | The size of the box appears in the formula.
? What does |ψ(x)|² represent?
- The charge of the electron spread through space | The electron is always detected whole.
+ The probability density of finding the electron at x | Yes, it is the Born rule.
- The energy of the electron at x | The energy is the same at every point.
? Two equal wells are brought close together. What is seen in the energy levels?
+ Each level splits into two, and the splitting grows as they get closer | Exactly. It is the same mechanism as the chemical bond and the bands.
- All levels rise together | One of the two goes down, and that is why bonding exists.
- Nothing, because there is a wall in between | The wave crosses the wall by tunnelling.
:::
