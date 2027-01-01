---
lead: Un gato vivo y muerto a la vez nunca se ha visto, pero electrones en dos lugares son rutina. Lo que separa los dos casos es una matriz, y lo que pasa con sus números fuera de la diagonal.
- escribir la matriz densidad de estados puros y mezclados
- reconocer y medir el entrelazamiento
- explicar qué prueba la violación de Bell
- describir la decoherencia con T1 y T2
---
## Cuando no conoces el estado

Un horno suelta espines al azar: mitad ↑, mitad ↓. Eso es distinto del estado $\tfrac{1}{\sqrt2}(|\uparrow\rangle + |\downarrow\rangle)$. Medidos en $z$, los dos dan mitad y mitad. Medidos en $x$, el segundo da siempre $+$, y el primero sigue mitad y mitad. Hace falta un objeto que describa los dos casos, y John von Neumann lo creó: la [[density-operator|matriz densidad]].

:::eq density-def

| | $\hat\rho$ | $\mathrm{Tr}\,\hat\rho^2$ |
| --- | --- | --- |
| estado puro $\tfrac{1}{\sqrt2}(\vert\uparrow\rangle + \vert\downarrow\rangle)$ | $\begin{pmatrix}\tfrac12&\tfrac12\\\tfrac12&\tfrac12\end{pmatrix}$ | $1$ |
| mezcla mitad y mitad | $\begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$ | $\tfrac12$ |
| equilibrio térmico | $e^{-\hat H/k_BT}/Z$ | entre los dos |

La diagonal guarda las probabilidades. Los números fuera de ella, las **coherencias**, guardan la capacidad de interferir. Un estado puro tiene $\hat\rho^2 = \hat\rho$, y la matriz es un proyector.

:::check
Para cualquier magnitud, $\langle A\rangle = \mathrm{Tr}(\hat\rho\hat A)$. Con $\sigma_x$: la primera matriz da $\tfrac12 + \tfrac12 = 1$, y la segunda, $0$. Es la diferencia que mostró la medida en $x$.
:::

La evolución sale de la de Schrödinger en una línea, $i\hbar\,\dfrac{d\hat\rho}{dt} = [\hat H, \hat\rho]$, con el signo cambiado respecto a la de Heisenberg.

## Un pedazo de un estado puro

La mezcla también aparece sin ninguna ignorancia. Toma dos espines en el singlete, un estado perfectamente conocido, y mira solo el primero. Suma sobre todo lo que el segundo podría estar haciendo, con la [[partial-trace]]:

:::eq reduced-density

:::steps El singlete visto desde un solo lado
1. $|s\rangle = \tfrac{1}{\sqrt2}(|\uparrow\downarrow\rangle - |\downarrow\uparrow\rangle)$. Escribe los coeficientes como matriz: fila, el primer espín; columna, el segundo: $C = \tfrac{1}{\sqrt2}\begin{pmatrix}0&1\\-1&0\end{pmatrix}$.
? Todo estado de dos partes cabe en una matriz así.
2. $\rho_A = CC^\dagger = \begin{pmatrix}\tfrac12&0\\0&\tfrac12\end{pmatrix}$.
? La suma sobre el índice de la columna es la traza parcial.
3. El todo es puro, y cada parte es la mezcla máxima.
? Eso no tiene paralelo clásico: saberlo todo del conjunto y nada de las partes. Es la definición de [[entanglement]].
4. La descomposición en valores singulares de $C$ da una base especial en cada lado, y los valores al cuadrado, $p_i$, miden el entrelazamiento: $S = -\sum_ip_i\log_2p_i = 1$ bit.
? Es la misma SVD que comprime fotos, con el nombre de descomposición de Schmidt [@tongtqm5].
:::

## La prueba de Bell

Quizá los espines ya salen con las respuestas acordadas, como un par de guantes en cajas separadas. John Bell mostró en 1964 que esa idea tiene una consecuencia medible. La versión usada en los laboratorios, de Clauser, Horne, Shimony y Holt, es de 1969. Alice elige entre dos ángulos, $a$ o $a'$. Bob, lejos, entre $b$ y $b'$. Cada respuesta es $\pm1$.

:::eq chsh

:::deep Por qué el límite clásico es 2
Si las respuestas ya existen, cada par lleva cuatro números, $A, A', B, B'$, todos $\pm1$. Entonces $AB - AB' + A'B + A'B' = A(B - B') + A'(B + B')$. O $B = B'$, y desaparece el primer paréntesis, o $B = -B'$, y desaparece el segundo. Lo que queda vale $\pm2$. La media de números entre $-2$ y $2$ no pasa de 2.

Cuántico: $E(a, b) = -\cos(a - b)$ para el singlete. Con $a = 0°$, $a' = 90°$, $b = 45°$, $b' = 135°$, cada término aporta $-\tfrac{\sqrt2}{2}$, y $|S| = 2\sqrt2 = 2{,}83$.
:::

:::sim bell

Juega con la pureza del par y busca la franja en la que el entrelazamiento existe pero la prueba de Bell ya no lo revela. Son preguntas distintas.

En 2015, un grupo en Delft hizo la prueba con dos espines de electrones en diamantes a 1,3 km uno del otro, demasiado lejos para que la luz llevara un recado a tiempo. En 245 rondas, halló $S = 2{,}42 \pm 0{,}20$, con una probabilidad del 3,9% de que un modelo clásico hiciera lo mismo [@hensen2015]. Otros grupos lo repitieron ese mismo año con muchos más datos.

:::care El entrelazamiento no envía mensajes
Lo que hace Bob no cambia $\rho_A$. Alice ve caras y cruces al azar, pase lo que pase al otro lado. La correlación solo aparece cuando los dos comparan las listas, y eso exige una llamada común.
:::

## Por qué no vemos gatos así

Ningún sistema está aislado. Si el aire de alrededor choca con un objeto y queda distinto según esté a la izquierda o a la derecha, objeto y aire se entrelazan. Suma sobre el aire, y las coherencias del objeto desaparecen. Es la [[decoherence]] [@zurek2003]. No elige un resultado: solo convierte la superposición en algo que se comporta como mezcla. Por qué vemos **un** resultado es una pregunta de interpretación todavía abierta.

En un [[qubit]], el daño se resume en dos tiempos. $T_1$: cuánto tarda en caer el nivel de arriba. $T_2$: cuánto dura la coherencia. Perder la energía también borra la fase, y por eso $T_2 \le 2T_1$. La ecuación más general de ese tipo, sin memoria del pasado, la hallaron en 1976 Göran Lindblad y, de forma independiente, Gorini, Kossakowski y Sudarshan [@lindblad1976]:

:::eq lindblad-eq

El primer término es Schrödinger. Cada $\hat L_k$ describe un tipo de salto causado por el ambiente, como $\sqrt{1/T_1}\,|0\rangle\langle1|$. En la física del estado sólido, esa cuenta aparece en los tiempos de espín, en la emisión de puntos cuánticos y en las computadoras cuánticas.

## Ejercicios

1. Una matriz densidad es $\begin{pmatrix}0{,}7&0{,}3\\0{,}3&0{,}3\end{pmatrix}$. ¿Es pura? ¿Cuánto vale $\langle\sigma_z\rangle$?
2. ¿Está entrelazado el estado $\tfrac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$?
3. Un qubit tiene $T_1 = 100\ \mu\mathrm{s}$ y $T_2 = 150\ \mu\mathrm{s}$. ¿Es posible? Tras $100\ \mu\mathrm{s}$, ¿cuánta coherencia queda?

:::deep Respuestas
1. $\mathrm{Tr}\,\rho^2 = 0{,}49 + 0{,}09 + 2 \times 0{,}09 = 0{,}76 < 1$: es mezcla. $\langle\sigma_z\rangle = 0{,}4$.
2. No: es $|+\rangle|+\rangle$. La matriz de los coeficientes tiene rango 1.
3. Sí, porque $T_2 \le 2T_1$. Queda $e^{-100/150} = 51\%$.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué distingue una superposición de una mezcla?
- Las probabilidades en la diagonal | Pueden ser idénticas.
+ Las coherencias, fuera de la diagonal | Correcto. Aparecen al medir en otra base.
- La traza de la matriz | Es 1 en los dos casos.
? ¿Qué excluye la violación de la desigualdad de Bell?
+ Respuestas ya acordadas en la salida, sin influencia a distancia | Eso es. Excluye el par realismo y localidad.
- La relatividad | No hay mensaje más rápido que la luz.
- La propia mecánica cuántica | Predice el resultado con exactitud.
? La decoherencia explica por qué no vemos superposiciones grandes porque
- destruye la energía del objeto | La fase desaparece mucho antes que la energía.
- obliga al objeto a elegir un lado | No elige, solo borra la interferencia.
+ reparte la fase por el ambiente, donde nadie la recupera | Sí. El todo sigue puro; el pedazo, no.
:::
