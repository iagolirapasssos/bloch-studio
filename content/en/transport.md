---
lead: We know which states exist and which are occupied. Now we set them in motion. Two short rules say how a Bloch electron responds to a field, and an accounting equation gathers it all into a conductivity. On the way, a strange result: without collisions, a constant force takes the electron nowhere.
- use the two semiclassical equations
- predict the Bloch oscillation and say why it does not show in a wire
- calculate the conductivity from the bands
- separate what comes from the band from what comes from the collisions
---
## Two rules

A Bloch electron with a well-defined $\mathbf{k}$ is spread over the whole crystal. To speak of position, add states of nearby $\mathbf{k}$ and form a packet, as in the chapter {ch:waves}. The packet moves with the group velocity, and the fields push its $\mathbf{k}$:

:::eq semiclassical

The first equation reads the velocity from the slope of the band. The second looks like Newton’s, but only the **external** forces enter. The force of the ions is already inside $E(\mathbf{k})$. It is called *semiclassical* because it treats the packet as a particle, although the band is quantum. It holds when the fields change little within the packet and are not strong enough to make it jump to another band [@tongssp].

## Push and return

Apply a constant field. $k$ grows without stopping, reaches the edge of the zone and reappears on the other side. Meanwhile the velocity, which is the slope of the band, rises, falls, becomes negative and returns to zero. The electron advances, stops, goes back and starts over. It is the [[bloch-oscillation]].

:::eq bloch-period

:::sim blochosc

With “never”, the back and forth is perfect. Choose collisions every 0.3 ps, less than one period, and the electron is returned to the bottom of the band before completing the lap. A drift appears. **It is the collisions that allow a steady current.**

:::steps Why this does not happen in a copper wire
1. In an ordinary wire, the field is well below $1\ \mathrm{V/m}$. Even with $1\ \mathrm{V/m}$ and $a = 0.3\ \mathrm{nm}$, the period would be $T_B = 13{,}8\ \mathrm{\mu s}$.
? $h/e = 4{,}14\times10^{-15}\ \mathrm{V\,s}$, divided by $3\times10^{-10}\ \mathrm{V}$.
2. The time between collisions is $2{,}5\times10^{-14}\ \mathrm{s}$.
? The electron covers a piece of $2\times10^{-9}$ of the zone before starting over.
3. Raise the period of the lattice to 10 nm, by stacking two semiconductors in layers, and the field to $10^6\ \mathrm{V/m}$. Now $T_B = 0{,}41\ \mathrm{ps}$.
? It is a superlattice. The zone becomes thirty times smaller, and cold samples have collisions rarer than that.
4. The oscillating electron emits waves of about 2 THz.
? In 1993 this emission was detected, with a frequency tuned by the field from 0.5 to more than 2 THz [@waschke1993].
:::

Three years later, the back and forth was seen with cold caesium atoms in a lattice made of light, with the force applied by accelerating the lattice [@bendahan1996]. There are no vibrations or impurities there, and Bloch’s theorem appears pure.

## Boltzmann’s accounting

A metal has too many electrons to follow one by one. The [[boltzmann-equation]] counts how many there are at each $\mathbf{k}$. The fields push the whole distribution, and the collisions bring it back in a time $\tau$. In the steady state, the Fermi ball stays displaced by $\delta k = -e\mathcal{E}\tau/\hbar$. Almost everything cancels, and the shell is left:

:::eq boltzmann-sigma

The derivative $-\partial f/\partial E$ is a peak a few $k_BT$ wide around the Fermi level. It is what says that **only the electrons of the shell conduct**, and they do so at $v_F$, not at the drift velocity.

:::check The formula contains Drude’s
For free electrons, $g(E_F) = 3n/2E_F$ and $E_F = \tfrac12mv_F^2$. So $\tfrac13e^2\cdot\dfrac{3n}{2E_F}\cdot v_F^2\,\tau = \dfrac{ne^2\tau}{m}$. The result is the same, and the story is another: instead of all the electrons moving slowly, a few moving very fast.
:::

## What limits the free time

The sources of collision add up their rates: $1/\tau = 1/\tau_{\text{defects}} + 1/\tau_{\text{vibrations}}$. This is Matthiessen’s rule, a good approximation. The defects do not depend on temperature. The vibrations do: above room temperature their number is proportional to $T$, and the resistivity of metals grows in a straight line. In the cold they vanish, and a floor is left that measures the purity of the sample.

In pure semiconductors the story is reversed. The time between collisions also falls with heat, but the number of carriers grows as an exponential and wins.

## Calculating for real

The bands come from tight binding or DFT. From them come $v$ and $g(E)$ without any new parameter. $\tau$ is the weak link: calculating it requires the vibrations and their coupling to the electrons. Many people use a constant value, taken from a measurement, and programs such as BoltzTraP2 do this sum from a file of bands [@madsen2018]. With a constant $\tau$, some ratios do not depend on it. That is the case of the voltage that appears between the hot and cold ends of a material, the Seebeck effect.

:::care What may be claimed
With a constant $\tau$, a program delivers $\sigma/\tau$. Publishing $\sigma$ in siemens per metre requires saying where $\tau$ came from. A paper that does not say so cannot be reproduced.
:::

In a magnetic field, the second equation makes $\mathbf{k}$ go around on the [[fermi-surface]], in a plane perpendicular to the field, without changing energy. Counting those orbits in strong fields is the classic way of measuring its shape. And there is a term missing in the first equation, tied to the geometry of the waves $u_{\mathbf{k}}$. It is left for the chapter {ch:topology}.

## Test what stayed

:::quiz
? What is the velocity of a Bloch electron at the top of a band?
+ Zero | Right. At the top the slope is zero.
- Maximum | The maximum velocity is where the band is steepest, in the middle.
- Equal to $\hbar k/m$ | That holds only for the free electron.
? In a perfect crystal, without collisions, a constant electric field produces...
- a current that grows forever | That would be so for free electrons, without a lattice.
+ a back and forth without mean displacement | Yes. It is the Bloch oscillation.
- a constant current | For that, collisions are needed.
? You calculated $\sigma/\tau$ with a program. What is missing to get the conductivity?
- The gap | It is already in the bands.
- The mass of the electron | The bands already contain it.
+ A time between collisions, measured or calculated | Yes. And you must say where it came from.
:::
