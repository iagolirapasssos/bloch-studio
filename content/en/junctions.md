---
lead: Put p-type silicon against n-type silicon. By itself, the border creates an electric field, lets current pass one way only, turns light into electricity and electricity into light. Almost all electronics is made of that border.
- explain where the barrier of a p-n junction comes from
- calculate the width and field of the depletion region
- explain the LED, the solar cell and the limit of its efficiency
- say how a transistor turns on and why there is a limit to the voltage
---
## The border arranges itself

On one side there are spare electrons; on the other, holes. At the contact they spread and cancel out. But the donors and acceptors do not move: positive charges are left behind on the n side and negative ones on the p side. They create a field that pushes the carriers back. Equilibrium arrives when the push equals the spreading.

:::idea A single level
In equilibrium, the Fermi level is the same everywhere, like water in connected vessels. On the p side it is near the valence; on the n side, near the conduction. To align it, the bands must bend. The height of that bend is the barrier.
:::

:::eq pn-width

:::steps Where the width comes from
1. In the [[depletion-region]] there are only ionized dopants, and the field grows in a straight line up to the junction: $E_{\max} = eN_ax_p/\varepsilon = eN_dx_n/\varepsilon$.
? It is Gauss's law with a constant charge. The equality says that the charges on both sides balance.
2. The barrier is the area of the triangle: $V_{bi} - V = \tfrac12E_{\max}(x_n+x_p)$.
? The potential is the integral of the field.
3. Combine both and solve for $W = x_n + x_p$.
? With $N_a = 10^{17}$ and $N_d = 10^{16}$: $V_{bi} = 0.77$ V, $W = 0.33$ µm and 47 kV/cm. It is a huge field, made by no one.
:::

:::sim pnjunc

## A one-way street

How many electrons go over the barrier? A fraction $e^{-e(V_{bi}-V)/k_BT}$. Lowering the barrier by $V$ multiplies this current by $e^{eV/k_BT}$. In the opposite direction, the current does not depend on the barrier: only the rare minority carriers that reach it slide down. The difference is William Shockley's equation, of 1949 [@shockley1949].

:::eq diode-eq

With $k_BT/e = 25.9$ mV, each extra 60 mV multiplies the current by ten. At 0.6 V it is $10^{10}$ times the reverse one.

:::care What the ideal diode forgets
A real diode has recombination inside the depletion region, series resistance and leakage at the edge. That is why one writes $e^{eV/nk_BT}$, with $n$ between 1 and 2 taken from the plot. And the reverse voltage does not grow for ever: near $3\times10^5$ V/cm silicon breaks down.
:::

## Light going out

Under forward bias, electrons and holes meet at the junction. In a direct-gap crystal, each meeting can release a photon with the energy of the gap. This is the **LED**. The colour is the gap: 1240 nm·eV divided by it.

:::story The missing blue
Red had existed since the 1960s. Blue required a wide gap, and gallium nitride was hard to grow and seemed impossible to dope with holes. Isamu Akasaki, Hiroshi Amano and Shuji Nakamura kept at it for years, and by the early 1990s there were bright blue LEDs [@nakamura1994]. With a powder that converts part of the blue into yellow, white light comes out. LED lamps of 2014 gave up to 300 lumens per watt, against 16 for an incandescent bulb [@nobel2014].
:::

## Light coming in

The reverse: a photon creates a pair at the junction, the field separates the electron from the hole, and a current appears. This is the **solar cell**. How much can it yield? Shockley and Hans Queisser answered in 1961, with thermodynamics alone [@sq1961]. Photons below the gap pass through. Those far above it lose the excess as heat. And a cell that absorbs must also emit.

:::sim squeisser

Our Sun is a black body, and the maximum comes out as 30%. With the real spectrum that reaches the ground, already filtered by the atmosphere, it is close to 33%, for gaps around 1.1 to 1.4 eV [@guillemoles2019; @ruhle2016]. Silicon has another brake, Auger recombination, which lowers its ceiling to 29.4% [@richter2013]. The best silicon cells are already above 27% [@longi2024].

The limit holds for **one** gap. Stack two materials, one for blue light and one for red, and it rises. A perovskite cell on top of silicon reached 34.85% in 2025, with a measurement certified by the American laboratory NREL [@longitandem].

## The transistor

In December 1947, Bardeen and Walter Brattain pressed two gold contacts against a block of germanium and saw a small signal control a larger one [@bardeen1948; @nobel1956]. Today's transistor is another one, the field-effect type. Two n-type islands in p-type silicon form two opposed diodes: nothing passes. Over the space between them there is a thin insulator and a metal, the **gate**. A voltage on the gate attracts electrons to the surface, and a channel appears.

:::steps Why the voltage stopped falling
1. In 1974, Robert Dennard showed how to shrink: divide sizes and voltages by the same factor [@dennard1974].
? The field stays the same, the transistor gets faster and the power per area does not rise.
2. But switching off is a barrier, and the current over it falls at most 10 times for every $\ln(10)\,k_BT/e = 60$ mV.
? It is the same exponential as in the diode. It depends on the temperature, not on the engineering.
3. For an off current $10^5$ times smaller, 0.3 V is needed, however small the transistor.
? That is why voltages settled below 1 V, and power came to limit the chips.
:::

The ways out under study change the shape, with gates that wrap the channel, the materials, and the principle itself, with tunnelling instead of a barrier [@cao2023].

## Exercises

1. Which gap gives blue light of 450 nm? Why is silicon no good for an LED, even with another gap size?
2. Double both dopings. What happens to $W$ and to the maximum field, if $V_{bi}$ hardly changes?
3. Does cooling a processor to 77 K allow a lower voltage? What is the limit per decade there?

:::deep Answers
1. $1240/450 = 2.76$ eV. The problem of silicon is the indirect gap: electron and hole have different $k$, and the photon hardly ever comes out.
2. $W \propto 1/\sqrt N$: it falls 1.41 times. The field, $2V_{bi}/W$, rises 1.41 times.
3. It does: the limit falls to $60\times77/300 = 15$ mV per decade. The cost is keeping everything at 77 K.
:::

## Test what stayed

:::quiz
? Why does the junction region end up without carriers?
+ Electrons and holes met there, and the field of the dopants keeps the others away | Right.
- Because there are no dopants there | There are, and ionized. They make the field.
- Because the crystal is broken at the border | It is usually a single crystal, with different dopings.
? A solar cell with a very small gap yields little because...
- it absorbs little light | It absorbs almost everything.
+ it gives a lot of current, but at low voltage: the rest becomes heat | Exactly.
- the photons are too weak | That happens with a large gap.
? Where does the limit of 60 mV per decade come from?
- From the size of the silicon atom | It holds for any material.
- From the quality of the factory | Improving the factory only gets closer to the limit.
+ From the energy distribution of the electrons, set by the temperature | Yes.
:::
