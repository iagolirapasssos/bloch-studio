---
lead: Un electrón no es una bolita ni una onda infinita. Es un paquete, que avanza, se ensancha y, ante una pared, se divide en dos. En este capítulo, la posición y el momento se vuelven dos bases del mismo espacio, y la ecuación de Schrödinger se mueve en tu pantalla.
- pasar de la función de onda en $x$ a la función de onda en $p$
- escribir $\hat x$ y $\hat p$ en las dos bases
- calcular la velocidad y el ensanchamiento de un paquete
- estimar la probabilidad de atravesar una barrera
---
## Una base con un ket para cada punto

El espín tiene dos resultados posibles. La posición tiene infinitos, uno para cada punto. Las sumas se vuelven integrales y la delta de Kronecker se vuelve la [[delta-function]]; el resto sigue igual [@zw805bk]:

:::eq position-basis

| | Dos estados | Posición | Momento |
| --- | --- | --- | --- |
| componente | $\langle n\vert\psi\rangle$ | $\langle x\vert\psi\rangle = \psi(x)$ | $\langle p\vert\psi\rangle = \tilde\psi(p)$ |
| identidad | $\sum_n\lvert n\rangle\langle n\rvert$ | $\int\lvert x\rangle\langle x\rvert\,dx$ | $\int\lvert p\rangle\langle p\rvert\,dp$ |
| $\hat x$ | no hay | multiplicar por $x$ | $i\hbar\,d/dp$ |
| $\hat p$ | no hay | $-i\hbar\,d/dx$ | multiplicar por $p$ |

Fíjate en la simetría de las dos últimas filas. Cada operador es simple en su propia base, y una derivada en la otra.

El puente entre ellas es $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$. Mete una identidad, y aparece la transformada de Fourier [@zw805unc]:

:::eq momentum-wf

:::deep El conmutador más famoso, y por qué no cabe en matrices finitas
Aplica los dos órdenes a una función: $\hat x\hat p f = -i\hbar xf'$, y $\hat p\hat xf = -i\hbar(xf)' = -i\hbar f - i\hbar xf'$. La diferencia es $[\hat x, \hat p]f = i\hbar f$.

Con matrices $N \times N$, la traza de $AB - BA$ siempre es cero, y la de $i\hbar I$ es $i\hbar N$. No hay solución. Cuando un programa usa una malla finita, la regla vale para funciones suaves y falla en los bordes.
:::

## El momento es el generador del movimiento

El operador $\hat T(a) = e^{-i\hat pa/\hbar}$ empuja el estado entero una distancia $a$. La prueba es la serie de Taylor: $e^{-a\,d/dx}f(x) = f(x) - af'(x) + \tfrac{a^2}{2}f''(x) - \cdots = f(x - a)$. El momento es al espacio lo que la energía es al tiempo.

En un cristal, solo las traslaciones por un vector de la red dejan todo igual. Sus autovalores son $e^{-ika}$, y de ahí nace el número $k$ del teorema de Bloch.

## Un paquete que avanza y se ensancha

Empieza con una campana de anchura $\sigma$ en la posición. En el momento también es una campana, de anchura $\hbar/2\sigma$: el producto es $\hbar/2$, el menor posible. Libre de fuerzas, cada componente $p$ gira con la frecuencia $p^2/2m\hbar$. El resultado, exacto:

:::eq packet-spread

El centro avanza con la velocidad de grupo, $p_0/m$, como una partícula común. La anchura crece porque las componentes tienen velocidades distintas. Cuanto más apretado al comienzo, más deprisa se ensancha.

:::check
Un electrón con $\sigma = 1\ \mathrm{nm}$: $\hbar/(2m) = 0{,}0579\ \mathrm{nm^2/fs}$, y la anchura crece un 41% en $\sigma^2/(\hbar/2m) = 17\ \mathrm{fs}$. Una pelota de 1 g con $\sigma = 1\ \mathrm{\mu m}$ tardaría $2\times10^{19}\ \mathrm{s}$, más que la edad del universo.
:::

## Contra la pared

:::sim tunnelpack

El paquete llega, interfiere consigo mismo mientras choca, y se parte en dos: uno que vuelve y otro que pasó. El electrón no se dividió. Una medida lo encuentra entero, de un lado **o** del otro, con las probabilidades que muestra la simulación.

Para una sola energía, empalmar las ondas de los dos lados da un resultado exacto:

:::eq barrier-t

:::steps Qué decide el paso
1. Electrón con $E = 0{,}6\ \mathrm{eV}$, pared de $0{,}8\ \mathrm{eV}$ y $0{,}5\ \mathrm{nm}$. $\kappa = \sqrt{0{,}2/0{,}0381} = 2{,}29\ \mathrm{nm^{-1}}$.
? $\hbar^2/2m = 0{,}0381\ \mathrm{eV\,nm^2}$ para el electrón.
2. $\sinh(\kappa w) = \sinh 1{,}146 = 1{,}41$. $T = 1/\left(1 + \dfrac{0{,}64\times1{,}99}{4\times0{,}6\times0{,}2}\right) = 0{,}27$.
? La simulación, con un paquete de 2,5 nm, da lo mismo dentro de 0,2 puntos.
3. Con el doble de anchura, $T = 0{,}030$. Con el cuádruple, $0{,}0003$.
? Para paredes anchas, $T \propto e^{-2\kappa w}$. Esa sensibilidad es la que permite al microscopio de túnel ver átomos [@zwiebachw].
:::

## Ejercicios

1. Muestra que $\langle\hat p\rangle = 0$ para cualquier función de onda real.
2. ¿Qué hace $e^{ikx}$ con el momento medio cuando multiplica a $\psi(x)$?
3. En la simulación, pon la altura en $-1$ eV. ¿Por qué parte del paquete aún vuelve?

:::deep Respuestas
1. $-i\hbar\int\psi\psi'\,dx = -\tfrac{i\hbar}{2}[\psi^2] = 0$ en los extremos. Una onda real es una suma igual de ondas que van y que vuelven.
2. Suma $\hbar k$, porque la derivada del factor trae $ik$. Así lanza el paquete la simulación.
3. La onda se refleja en cualquier cambio brusco del medio, incluso cuando el medio es "mejor", como la luz en el vidrio.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué es $\tilde\psi(p)$?
- Otra función de onda, de otro estado | El estado es el mismo; cambió la base.
+ Las componentes del mismo ket en la base del momento | Correcto. Es la transformada de Fourier de ψ(x).
- La derivada de ψ(x) | La derivada aparece en el operador, no en el cambio de base.
? Dos paquetes de electrones libres empiezan con 1 nm y 5 nm. ¿Cuál se ensancha más deprisa?
+ El de 1 nm | Eso es. Una posición apretada pide muchas velocidades.
- El de 5 nm | Tiene un momento más definido, y se mantiene.
- Los dos igual | El tiempo típico crece con σ².
? Después de chocar con la pared, el 27% del paquete está al otro lado. ¿Qué ve un detector allí?
- El 27% de un electrón | Nunca se mide una fracción de electrón.
- Un electrón con el 27% de la energía | La energía de lo que pasó es la misma.
+ Un electrón entero, en el 27% de las repeticiones | Sí. Es la regla de Born.
:::
