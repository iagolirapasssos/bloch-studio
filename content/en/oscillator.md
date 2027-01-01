---
lead: Everything that swings a little around an equilibrium is a harmonic oscillator: a molecule, an atom in a crystal, light in a cavity. Dirac solved it without a single differential equation, with a trick you will use to the end of the book.
- solve the oscillator with algebra alone
- write $\hat a$, $\hat a^\dagger$, $\hat x$ and $\hat p$ as matrices
- explain zero-point energy
- describe a coherent state
---
## Factoring an energy

The energy is $\hat H = \hat p^2/2m + m\omega^2\hat x^2/2$. It is a sum of squares. With numbers, $u^2 + v^2 = (u - iv)(u + iv)$. Try the same here, with the two operators

:::eq ladder-def

Since $\hat x$ and $\hat p$ do not commute, a remainder is left, and that remainder does all the physics:

:::eq ladder-h

Everything comes down to finding the eigenvalues of $\hat N = \hat a^\dagger\hat a$.

:::steps The ladder, rung by rung
1. Let $\hat N|n\rangle = n|n\rangle$. From the commutator, $\hat N\hat a = \hat a(\hat N - 1)$. So $\hat N(\hat a|n\rangle) = (n - 1)\,\hat a|n\rangle$.
? The operator $\hat a$ goes down one rung. By the same calculation, $\hat a^\dagger$ goes up one.
2. $n = \langle n|\hat a^\dagger\hat a|n\rangle = \|\hat a|n\rangle\|^2 \ge 0$. The descent has to stop.
? A squared length is never negative.
3. It stops only if some rung obeys $\hat a|n\rangle = 0$, and that requires $n = 0$. So $n = 0, 1, 2, \ldots$
? If $n$ were 2.5, the descent would pass 0.5 and reach −0.5, which is forbidden.
4. The sizes: $\hat a|n\rangle = \sqrt n\,|n-1\rangle$ and $\hat a^\dagger|n\rangle = \sqrt{n+1}\,|n+1\rangle$.
? From step 2, the length of $\hat a|n\rangle$ is $\sqrt n$.
:::

The energies are $E_n = \hbar\omega(n + \tfrac12)$, equally spaced. And the bottom rung does not have zero energy. Sitting still at the bottom would need an exact position and an exact momentum at once. This [[zero-point-energy]] is real: because of it helium does not freeze at normal pressure, even near absolute zero [@enss].

## In matrices

In the basis $|0\rangle, |1\rangle, |2\rangle, \ldots$, the elements $\langle m|\hat a|n\rangle = \sqrt n\,\delta_{m,n-1}$ form an infinite matrix, with numbers only beside the diagonal:

:::eq ladder-matrix

The position is $\hat x = \sqrt{\hbar/2m\omega}\,(\hat a + \hat a^\dagger)$. It was with tables like these that Heisenberg, Born and Jordan created quantum mechanics in 1925, before Schrödinger wrote his equation [@heisenberg1925; @bornjordan1925].

```python
import numpy as np
N = 40
a = np.diag(np.sqrt(np.arange(1, N)), 1)     # a em ħ = m = ω = 1
x = (a + a.T) / np.sqrt(2); p = (a - a.T) / (1j * np.sqrt(2))
H = (p @ p + x @ x).real / 2
print(np.linalg.eigvalsh(H)[:4])             # 0.5 1.5 2.5 3.5
print((x @ p - p @ x)[:3, :3])               # i na diagonal
```

Change the potential in the `H` line and you can solve any imperfect oscillator, as the chapter {ch:perturbation} does.

## And the wave function?

The condition $\hat a|0\rangle = 0$, in the position basis, is $\psi_0' = -(m\omega/\hbar)\,x\,\psi_0$. The solution is a bell. The others come from applying $\hat a^\dagger$, which multiplies by $x$ and subtracts a derivative, as many times as needed:

:::eq ho-wave

## A quantum state that looks like a ball

A single rung does not move: its probability is still. To imitate a real spring, many rungs must be added with the right phases. The best are the eigenstates of the lowering operator, the [[coherent-state|coherent states]], which Roy Glauber used in 1963 to describe laser light [@glauber1963]:

:::eq coherent

:::sim ladder

The bell goes back and forth without changing shape, with $\Delta x\,\Delta p = \hbar/2$ all the time, and the classical dot goes along. The chances of the rungs form a Poisson distribution, of average $|\alpha|^2$ and width $|\alpha|$ [@zw805dyn]. Now choose "Cat": the sum of two opposite coherent states. When the two bells cross in the middle, fringes appear. They are the mark of a system that is in both places, and not in one of them by lot.

:::deep Why a coherent state stays coherent
Expand in rungs: $\hat a|\alpha\rangle = \alpha|\alpha\rangle$ requires $c_{n+1}\sqrt{n+1} = \alpha c_n$, and so $c_n = e^{-|\alpha|^2/2}\alpha^n/\sqrt{n!}$.

With time, each term gains $e^{-i(n + 1/2)\omega t}$. The factor $e^{-in\omega t}$ joins $\alpha^n$, and the state is the same with $\alpha$ replaced by $\alpha e^{-i\omega t}$. The complex number $\alpha$ turns, and its real part gives the average position, $\langle x\rangle = \sqrt{2\hbar/m\omega}\,\mathrm{Re}\,\alpha$.
:::

## From the oscillator to the phonon

A crystal with $N$ atoms has $3N$ normal modes, and each is an independent oscillator. The state of the crystal is a list of rungs: how many in each mode. Going up one rung in mode $q$ is "creating a [[phonon]]", and $\hat a^\dagger_q$ is what does it. The number $n$ is no longer a label and has become a count of particles. That is the idea of the chapter {ch:second-quantization}.

## Exercises

1. Calculate $\langle n|\hat x^2|n\rangle$ with the ladder operators.
2. An H₂ molecule vibrates with $\hbar\omega = 0.546\ \mathrm{eV}$. What is the zero-point energy, in the harmonic model [@nisth2]?
3. Why does the $4 \times 4$ matrix of $\hat a$ not obey $[\hat a, \hat a^\dagger] = I$?

:::deep Answers
1. $\tfrac{\hbar}{2m\omega}\langle n|\hat a\hat a^\dagger + \hat a^\dagger\hat a|n\rangle = \tfrac{\hbar}{m\omega}(n + \tfrac12)$. The terms $\hat a\hat a$ and $\hat a^\dagger\hat a^\dagger$ do not come back to $|n\rangle$.
2. $0.273\ \mathrm{eV}$, ten times $k_BT$ at room temperature.
3. The trace of a commutator of finite matrices is zero, and that of $I$ is 4. The last diagonal element comes out as $-3$: the table was cut there.
:::

## Test what stayed

:::quiz
? Why is the lowest rung $n = 0$?
+ Because $n$ is a squared length, and the descent only stops at zero | Right. It is an argument of pure algebra.
- By definition | It might have been otherwise; the calculation shows that it is so.
- Because the minimum energy is zero | The minimum energy is half of ħω.
? What does $\hat a^\dagger$ do to $|3\rangle$?
- It gives $\sqrt3\,|4\rangle$ | The factor is the root of the arrival rung.
+ It gives $2\,|4\rangle$ | Exactly. √(3 + 1) = 2.
- It gives $|2\rangle$ | The operator without the dagger goes down.
? What sets a coherent state apart from a rung $|n\rangle$?
- The coherent state has an exact energy | It is the rung that has it.
- The rung swings from side to side | A single rung has a still probability.
+ The coherent state swings like a classical spring and has no exact energy | Yes. It mixes many rungs.
:::
