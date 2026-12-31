---
lead: Nobody knows how the next coin will land, but everyone knows how a million of them will. Statistical physics lives in that difference. This chapter builds the three tools of the whole module (mean, variance and the bell curve) and ends with a law of nature, diffusion.
- calculate the mean and variance of a draw
- explain why the width of a sum grows as √N
- use the bell curve and recognize when it fails
- connect a random walk to the diffusion equation
---
## What a draw lets you predict

Toss a coin a hundred times. You will not guess the sequence, but you will guess the total: close to 50 heads, almost never 20. What can be predicted is not each result but the shape of the whole. Two numbers sum up that shape. The [[mean]] tells you where the centre is. The [[variance]] tells you how far the results spread around it:

:::eq mean-variance

The square root of the variance, $\sigma$, is called the standard deviation and has the same unit as $x$. For a coin worth $+1$ or $-1$ with equal chances, the mean is $0$ and $\sigma^2 = 1$.

Now add many draws. If they are [[independent]], that is, if one does not change the chances of another, a simple rule holds: means add up, and so do variances. Standard deviations do not. That difference is what makes statistical physics work.

:::idea The square root that saves the day
With $N$ equal draws, the sum grows as $N$ and the width as $\sqrt{N}$. The relative uncertainty falls as $1/\sqrt{N}$. With $N = 100$ it is around 10%. With the $10^{22}$ atoms of a grain of salt, it is one part in a hundred billion. That is why a table does not shake, although its atoms never stop shaking.
:::

## The random walk

Give each walker a coin. Heads, one step forward; tails, one step back. After $N$ steps, where are they? This is the [[random-walk]], and it turns up everywhere: a molecule in the air, a defect hopping in a crystal, a polymer chain, the swings of a price.

:::sim walk

Leave the chance at 0.5 and raise the number of steps from 100 to 400. The spot doubles in width; it does not quadruple. Now set the chance to 0.55. The centre starts to move, and with enough steps the drift always beats the spread.

Switch the kind of step from a coin to "any value up to √3". The draws are different, yet the final histogram is the same. That is no coincidence.

## Why the bell appears everywhere

Add many independent draws, of any kind, as long as the variance of each is finite. The total follows the [[gaussian]]:

:::eq clt

This is the central limit theorem [@nistnormal]. Every detail of the original draw disappears, and only $\mu$ and $\sigma^2$ remain. Keep the idea, because it returns in the chapter on {ch:renormalization}: seen from afar, almost everything stops mattering [@sethna].

:::steps Sixty heads in a hundred: is it suspicious?
1. The number of heads has mean $100\times\tfrac12 = 50$ and variance $100\times\tfrac14 = 25$. So $\sigma = 5$.
? A head is worth 1 or 0. Its variance is $\tfrac12 - \tfrac14 = \tfrac14$, and variances add up.
2. Sixty heads are $10/5 = 2$ standard deviations from the centre.
? Measuring distance in units of $\sigma$ is the first step of any statistical test.
3. From the bell curve, the chance of 60 or more is 0.0287. The exact sum, term by term, gives 0.0284.
? The area was counted from 59.5, because the number of heads is a whole number. Without that correction the bell would give 0.023.
4. A fair coin does this about once in 35 times.
? It is rare, but it proves nothing. Whoever runs 35 tests should expect to see one such case. This is the most common mistake in reading data.
:::

:::care When the bell fails
The theorem has two demands, and both fail in the real world. The first is finite variance. In the simulation, choose "unbounded jumps": now and then a single jump is larger than all the others combined, and the histogram never becomes a bell. The second is independence. Near a phase transition each atom comes to depend on all the others, and the sum stops being a bell. That is where the next chapters get interesting.
:::

## From the walk to diffusion

Replace one walker by a crowd. If each moves at random, more people leave a crowded place than an empty one, simply because there are more people there. Seen from afar, the result is a flow from full to empty. Nobody pushes anybody.

In numbers: a step of size $a$ every interval $\tau$ gives $\langle x^2\rangle = Na^2 = (a^2/\tau)\,t$. Add the conservation of the number of people, and an equation for the density comes out:

:::eq diffusion

with $D = a^2/2\tau$. This is the equation of [[diffusion]], and the first bridge in this module between the world of draws and the world of equations [@sethna]. In 1905 Albert Einstein used this reasoning for grains suspended in water and showed that measuring $\langle x^2\rangle$ under a microscope amounts to counting atoms [@einstein1905]. The chapter {ch:langevin} redoes the calculation.

:::steps How long a smell takes to cross a room
1. Assume $D = 10^{-5}\ \mathrm{m^2/s}$, the order of magnitude for a molecule in air.
? It is an input of this example. Each molecule has its own value, but the power of ten is this one.
2. To travel $x = 1\ \mathrm{m}$, $t = x^2/2D = 1/(2\times10^{-5}) = 5\times10^4\ \mathrm{s}$.
? It comes from $\langle x^2\rangle = 2Dt$, solved for time.
3. That is almost 14 hours. The smell of coffee arrives in seconds.
? So it is not diffusion that brings it; it is moving air. A calculation that disagrees with experience also teaches.
4. For $x = 1\ \mathrm{\mu m}$, the time falls a trillion times: $5\times10^{-8}\ \mathrm{s}$.
? Time goes as the square of distance. Diffusion is terrible in a bedroom and excellent inside a cell or a transistor.
:::

## What to take with you

Three sentences hold up the rest of the module. What adds up is variances. The sum of many independent parts is a bell. And chance, seen from afar, follows an equation with no chance in it at all. The question of the next chapter is where probabilities come from when the system is a piece of matter and not a coin.

## Test what stayed with you

:::quiz
? A walk of 100 steps spreads over 10 steps. How many steps are needed to spread over 30?
- 300 | The width does not grow in proportion to N.
+ 900 | Right. The width goes as √N: three times the width needs nine times the steps.
- 1000 | Close, but the exact sum is 30² = 900.
? What is needed for the sum of many draws to follow the bell curve?
- That each draw already follows a bell curve | A coin does not, and its sum does.
+ That they are independent and have finite variance | That is it. All other details disappear.
- That the mean is zero | The mean only shifts the centre.
? Diffusion takes particles from the crowded place to the empty one because...
- they repel each other | The model has no force between them at all.
- each one senses where there are fewer | Each one moves at random, knowing nothing of the others.
+ there are more particles to leave the crowded place | Yes. It is only counting.
:::
