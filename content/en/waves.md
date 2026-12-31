---
lead: Electrons, vibrations and X-rays have one thing in common: they are waves. This chapter teaches you to describe a wave, to add many of them, and to find out which waves a shape is made of.
- describe a wave by its wavenumber, frequency and phase
- use complex numbers to add waves without trigonometry
- tell phase velocity from group velocity
- break a periodic function into waves and see why that reveals a crystal
---
## A wave in four numbers

Shake the end of a rope. A ripple runs along it. Four numbers are enough to describe it: the height, the distance between two crests, the time between two crests, and where the wave was at the start.

:::eq wave

The distance between crests is the [[wavelength]] $\lambda$. The time between crests is the period $T_0$. In solid state physics $\lambda$ is rarely used directly. We use the [[wavenumber]] $k = 2\pi/\lambda$, which says how many radians the wave advances per metre, and the [[angular-frequency]] $\omega = 2\pi/T_0$, which says how many it advances per second.

:::steps The sound of a note
1. A sound of $1000\ \mathrm{Hz}$ travels through air at about $340\ \mathrm{m/s}$. The wavelength is $\lambda = 340/1000 = 0.34\ \mathrm{m}$.
? In one second 1000 crests go by, and the first has already travelled 340 m. The 1000 crests share that distance.
2. The wavenumber is $k = 2\pi/0.34 = 18.5\ \mathrm{rad/m}$.
? One full turn of the phase is $2\pi$ radians and takes up 0.34 m.
3. The angular frequency is $\omega = 2\pi\times1000 = 6283\ \mathrm{rad/s}$, and $\omega/k = 340\ \mathrm{m/s}$, as it had to be.
? Dividing "radians per second" by "radians per metre" gives metres per second. Checking units catches most mistakes.
:::

The combination $kx - \omega t + \varphi$ is the [[phase]]: it says at which point of the ripple we are. Two waves with equal phases reinforce each other. Two waves whose phases differ by $\pi$ cancel. All of diffraction, and much of quantum mechanics, comes out of that sentence.

## Complex numbers: an arrow that turns

Adding sines and cosines is hard work. There is a better way. Draw an arrow of length 1 turning in the plane. Its shadow on the horizontal axis is a cosine, and its shadow on the vertical axis is a sine. A [[complex-number]] stores both shadows at once:

:::eq euler

The letter $i$ is the number whose square is $-1$. You can think of it as just a label: "this part goes on the vertical axis". Multiplying by $e^{i\theta}$ turns the arrow by an angle $\theta$, and that is what makes the calculations short. Adding two waves becomes adding two arrows, tip to tail.

The length of the arrow is the modulus. If $z = a + ib$, then $|z|^2 = a^2 + b^2$, which is also $z$ times its conjugate $z^* = a - ib$. In quantum mechanics that square is a probability. In diffraction it is the brightness of a spot.

With this, a wave travelling in three dimensions has a compact form, the [[plane-wave]]:

:::eq plane-wave

The vector $\mathbf{k}$ points where the wave is going, and its size is $2\pi/\lambda$. You will see this expression hundreds of times from here on [@zwiebach4].

## Two velocities

Add two nearly equal waves. The result is a fine ripple inside a wide envelope, like the sound of two guitar strings slightly out of tune. The fine ripple moves at the phase velocity, $\omega/k$. The envelope moves at another velocity:

:::eq group-velocity

The derivative $d\omega/dk$ is just the slope of the graph of $\omega$ against $k$. That graph is called the [[dispersion]], and nearly every result in this book will be one of them.

:::sim packet

Compare the three rules. For sound, the straight line $\omega = vk$ has the same slope everywhere, and the two velocities agree. For a free electron, $\omega$ grows as $k^2$, and the envelope moves twice as fast as the ripple. It is the envelope that corresponds to the electron we see moving: for a free particle, the group velocity is exactly $p/m$ [@zwiebach4]. In the third option the wave lives on a row of atoms. Take $k$ to 12: the group velocity goes to zero. Keep that picture. It comes back as the "edge of the Brillouin zone".

## Building any shape from waves

Early in the nineteenth century, Joseph Fourier defended an idea that sounded exaggerated: every function that repeats can be written as a sum of simple waves. If the function repeats every distance $a$, the only waves that fit are those that also repeat every $a$:

:::eq fourier-series

The numbers $f_n$ say how much of each wave goes in. To find them, multiply the function by the matching wave and take the average over one period [@mitfourier]:

:::eq fourier-coef

:::idea Why this works
The average of $e^{i2\pi nx/a}$ over a period is zero unless $n = 0$: the arrow makes whole turns and points equally in every direction. When we multiply by the wave of index $n$ with the opposite sign, all the others keep turning and vanish in the average. Only the part that has stopped turning is left. It is like a filter that lets one note through.
:::

:::sim fourier

For the square shape, add 40 waves and look near the step. A spike insists on staying, about 9% of the size of the jump, however many waves are added. This is the Gibbs phenomenon [@mitgibbs]. It has a practical consequence that you will meet again in DFT: shapes with sharp corners need too many waves, and that is why programs replace the pointed potential of the nucleus with a smoother one.

Now choose "Peaks of a crystal". A row of atoms is a periodic function, and its Fourier coefficients appear at equally spaced positions, $k = 2\pi n/a$. An experiment that measures those coefficients measures the crystal. That is what a diffraction pattern does.

:::deep Derivation: the square wave
Take $f(x) = 1$ in the first half of the period and $-1$ in the second. The average is zero, so $f_0 = 0$. For $n \neq 0$:

$f_n = \frac{1}{a}\left[\int_0^{a/2} e^{-i2\pi nx/a}\,dx - \int_{a/2}^{a} e^{-i2\pi nx/a}\,dx\right] = \frac{1 - e^{-i\pi n}}{i\pi n}$.

Since $e^{-i\pi n} = (-1)^n$, even $n$ vanish and odd ones equal $2/(i\pi n)$. Joining $n$ and $-n$ leaves $f(x) = \frac{4}{\pi}\left[\sin\frac{2\pi x}{a} + \frac{1}{3}\sin\frac{6\pi x}{a} + \frac{1}{5}\sin\frac{10\pi x}{a} + \dots\right]$.

Check it in the simulation: for waves 1, 3 and 5, the bars are $4/\pi = 1.27$, $0.42$ and $0.25$.
:::

## Short in one place, wide in the other

To make a narrow pulse, many different waves must be added. If few are used, the pulse is wide. This is not a flaw of the method, it is a property of waves:

:::eq width-product

The product of the widths is a number of order one, and that comes from the mathematics of Fourier, not from quantum mechanics [@zwiebach7]. Quantum mechanics only adds that the momentum of a particle is $\hbar k$. With that, the relation becomes Heisenberg's uncertainty principle.

## When only points exist

In a crystal, the atoms are at positions $x = na$, with $n$ a whole number. If a wave only matters at those points, different waves can be impossible to tell apart:

:::eq alias

The factor $e^{i2\pi n}$ equals 1 for every whole $n$. So $k$ and $k + 2\pi/a$ describe the same situation. It is the effect that makes a car wheel seem to turn backwards in a film: the film only sees separate instants. Here the consequence is enormous. All the values of $k$ that matter fit in an interval of width $2\pi/a$, for example from $-\pi/a$ to $\pi/a$ [@tongssp]. That interval is the [[brillouin-zone|first Brillouin zone]] of a row of atoms.

:::check
A row has atoms every $0.25\ \mathrm{nm}$. Which wavenumber inside the first zone is equivalent to $k = 30\ \mathrm{rad/nm}$? The interval is $2\pi/0.25 = 25.1\ \mathrm{rad/nm}$. Subtracting once, $30 - 25.1 = 4.9\ \mathrm{rad/nm}$, which lies between $-12.6$ and $12.6$. Done.
:::

## Test what stayed

:::quiz
? The wavelength of a wave is cut in half. What happens to the wavenumber k?
+ It doubles | Right. Since k = 2π/λ, half the length gives twice as many radians per metre.
- It falls to half | k and λ go in opposite directions.
- It does not change | k depends only on λ, and λ changed.
? In the simulation of the two waves, which velocity corresponds to the motion of a free electron?
- The phase velocity, ω/k | That would be half the measured velocity of the electron.
+ The group velocity, dω/dk | Yes. The envelope is where the electron is likely to be found, and it moves at p/m.
- Both, because they are equal | They are only equal when ω is proportional to k, as for sound.
? Why are the values of k between −π/a and π/a enough for a row of atoms?
- Because shorter waves have too much energy | It is not a matter of energy.
+ Because adding 2π/a to k does not change the value of the wave at any atom | Exactly. At the points x = na the two waves are equal.
- Because the row has a finite size | The argument also holds for an infinite row.
:::
