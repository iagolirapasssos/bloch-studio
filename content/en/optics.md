---
lead: Why is glass transparent, gold yellow and silicon grey? The three answers are in the bands. The colour of a solid is the list of energies that its electrons accept, with one surprise: electron and hole attract each other.
- predict the colour of a semiconductor from its gap
- explain why an indirect gap absorbs little
- estimate the energy and size of an exciton
- get a gap from a spectrum without being fooled
---
## Three fates for light

Part of the light returns at the surface. Part is absorbed on the way. The rest comes out on the other side. Two numbers describe this, and both change with the colour: the refractive index $n$ and the [[absorption-coefficient]].

:::eq beer-lambert

Silicon reflects about a third of orange light, because it has $n = 3.94$ at 600 nm [@pvsi]. That is where the metallic grey comes from, and why every solar cell carries an antireflection layer. What enters is absorbed over very different distances:

| light | $\alpha$ (cm⁻¹) | $1/\alpha$ |
| --- | --- | --- |
| 400 nm, violet | 95,200 | 0,1 µm |
| 600 nm, orange | 4140 | 2,4 µm |
| 1000 nm, infrared | 64 | 160 µm |
| 1100 nm, infrared | 3,5 | 2,9 mm |

Source: values at 300 K [@pvsi].

## The gap chooses the colour

A photon is absorbed only if there is an empty state at the right distance. Below the gap there is none, and the crystal is transparent. Glass has a gap larger than all visible light. Cadmium sulfide, with 2.4 eV, eats the blue and is yellow. Silicon, with 1.1 eV, eats everything we see.

:::sim gapcolor

:::care Not every colour comes from the gap
Ruby is aluminium oxide, with a huge gap, and its red comes from a few chromium ions. Impurities, defects and transitions inside an atom paint crystals that would be transparent.
:::

## Straight up

:::steps Why the transition is vertical
1. A 2 eV photon has $k = 2\pi/\lambda \approx 0.01\ \mathrm{nm^{-1}}$. The zone edge of silicon is at $2\pi/a = 11.6\ \mathrm{nm^{-1}}$.
? The photon brings much energy and almost no momentum.
2. So the electron goes up without changing $k$: a vertical line in the band diagram.
? It is the conservation of crystal momentum.
3. Near a direct gap, the number of available pairs grows as $\sqrt{\hbar\omega - E_g}$.
? It is the density of states of a particle in three dimensions, with the reduced mass of the pair.
:::

In silicon the bottom of the conduction is at another $k$. To get there a phonon is needed as well, to bring the momentum. Three bodies must meet, and that is rare. That is the reason for the table above: near the gap, it takes millimetres to absorb the light. Gallium arsenide, with a direct gap, does the same in about a micrometre [@sturge1962].

## The pair that does not let go

An electron in the conduction and a hole in the valence have opposite charges. They attract and can circle each other. This is the [[exciton]], described by Gregory Wannier in 1937 [@wannier1937]. Once more the hydrogen atom, with the mass and permittivity of the crystal.

:::eq exciton-eq

This creates states **below** the gap, and narrow lines in the spectrum. Roger Elliott showed in 1957 that the attraction enhances absorption even above it [@elliott1957].

:::sim excit

| crystal | binding | at 300 K |
| --- | --- | --- |
| GaAs | 4 meV | undone by heat |
| Cu₂O | about 150 meV | survives |
| WS₂ sheet | 320 meV [@chernikov2014] | rules the spectrum |

:::story A two-micrometre atom
In 2014, Tomasz Kazimierczuk and colleagues saw excitons in copper oxide with quantum numbers up to $n = 25$. The largest of them exceeds 2 micrometres from end to end: an "atom" the size of a bacterium, with hundreds of billions of real atoms inside [@kazimierczuk2014].
:::

In sheets one atom thick the binding grows a lot, because the pair is confined to a plane and there is less material to screen it. It is no longer the hydrogen series: the screening depends on the distance [@chernikov2014].

## Metals and gold

In a metal there are free electrons to follow the light and throw it back, up to the plasma frequency, which we saw in {ch:drude}. In aluminium it is at 15 eV, far beyond the visible: it is a mirror. Gold would also be silvery, if that were all. But in it the $d$ electrons absorb already from the blue on, and what returns is yellow. Relativity is to blame: near a nucleus with 79 protons electrons are fast, the $6s$ orbital shrinks and comes closer to the $5d$ [@pyykko2012].

And there is the cleanest case of all: a sheet of graphene absorbs $\pi e^2/(4\pi\varepsilon_0\hbar c) = \pi/137 = 2.3\%$ of visible light, of any colour [@nair2008]. No number of the material comes in.

## Measuring and calculating

The most common method is the Tauc plot: draw $(\alpha\hbar\omega)^2$ against the energy, extend the straight part and read the gap on the axis. For an indirect gap, use $(\alpha\hbar\omega)^{1/2}$.

:::care Three gaps with the same name
The **optical gap** already has the exciton binding taken off. The **fundamental gap** is that of freeing electron and hole, measured by direct and inverse photoemission, or by tunnelling. The **Kohn-Sham gap** is that of an ordinary DFT calculation, and is usually the smallest (chapter {ch:gap-problem}). In a WS₂ sheet the first two differ by 0.3 eV. Always say which one is in your table.
:::

To calculate a spectrum with excitons, the recipe has three storeys: DFT, then GW to correct the gap, then the Bethe-Salpeter equation, which lets electron and hole attract each other [@rohlfing2000]. It is expensive, and it is what can be compared with the laboratory.

## Exercises

1. What thickness of silicon absorbs 90% of the 600 nm light that enters it? And of the 1000 nm light?
2. Estimate the exciton binding of GaAs, with $\mu = 0.058\,m$ and $\varepsilon_r = 12.9$. And its radius?
3. How many stacked graphene sheets let only half of the light through?

:::deep Answers
1. $d = \ln(10)/\alpha$: 5.6 µm and 360 µm. A silicon cell is 100 to 200 µm thick and uses tricks to trap the light.
2. $13.6\times0.058/12.9^2 = 4.7$ meV and $0.053\times12.9/0.058 = 12$ nm.
3. $0.977^N = 0.5$, so $N = 30$, or 10 nm of graphite.
:::

## Test what stayed

:::quiz
? A pure crystal is orange. Its gap is close to...
- 1.1 eV | That one absorbs all the visible.
+ 2.2 eV | Right. Green and blue are kept, and red and yellow pass.
- 3.4 eV | That one lets all visible light through.
? Why does silicon need a phonon to absorb 1.2 eV light?
+ Because momentum is missing, and the photon does not bring it | Exactly.
- Because energy is missing | 1.2 eV is already above the gap.
- Because the phonon has charge | It has none.
? You measure absorption in a WS₂ sheet and find a peak at 2.0 eV. The fundamental gap is...
- exactly 2.0 eV | The peak belongs to the exciton.
- smaller | The binding moves the peak below the gap.
+ larger, by some three tenths of an electronvolt | Yes: add the binding energy.
:::
