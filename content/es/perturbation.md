---
lead: Casi ningún problema real tiene solución exacta. Lo que se hace es partir de uno parecido que sí la tiene y corregir. Este capítulo enseña las dos maneras de corregir, la perturbación y el método variacional, y muestra cómo puede engañar cada una.
- calcular correcciones de energía de primer y segundo orden
- tratar niveles degenerados
- usar el método variacional en el átomo de helio
- reducir una matriz grande a una pequeña, eliminando estados lejanos
---
## Una corrección a la vez

Escribe $\hat H = \hat H_0 + \lambda\hat V$. Conoces todo de $\hat H_0$: los estados $|n\rangle$ y las energías $E_n$. La idea es suponer que la energía y el estado son series en $\lambda$ e igualar los términos de la misma potencia [@zw806c1]. El resultado:

:::eq pt-energy

Lee cada término. **Primer orden**: la media de la perturbación en el estado antiguo, un elemento de la diagonal de la matriz. **Segundo orden**: cada uno de los otros estados empuja el tuyo, con fuerza $|V_{mn}|^2$ dividida entre la distancia en energía. Es el [[avoided-crossing|anticruce]] de siempre, estado por estado: los vecinos de arriba empujan hacia abajo, y los de abajo, hacia arriba. Para el estado fundamental, el segundo orden siempre es negativo.

:::deep Deducción de los dos órdenes
Pon $|\psi\rangle = |n\rangle + \lambda|1\rangle' + \cdots$ y $E = E_n + \lambda E^{(1)} + \lambda^2E^{(2)} + \cdots$, con $|1\rangle'$ perpendicular a $|n\rangle$.

En orden $\lambda$: $(\hat H_0 - E_n)|1\rangle' = (E^{(1)} - \hat V)|n\rangle$. Cierra con $\langle n|$: el lado izquierdo es cero, y $E^{(1)} = V_{nn}$. Cierra con $\langle m|$: $\langle m|1\rangle' = V_{mn}/(E_n - E_m)$.

En orden $\lambda^2$, cierra con $\langle n|$: $E^{(2)} = \langle n|\hat V|1\rangle' = \sum_{m \neq n}|V_{mn}|^2/(E_n - E_m)$.
:::

:::steps La misma cuenta con números
1. $H = \begin{pmatrix}1&0{,}2\\0{,}2&3\end{pmatrix}$: $\hat H_0$ es la diagonal, y $V$ es el $0{,}2$.
? La perturbación no tiene diagonal, así que el primer orden es cero.
2. Segundo orden: $E_1 \approx 1 + \dfrac{0{,}04}{1 - 3} = 0{,}980$.
? El otro nivel, por simetría, sube a 3,020.
3. Exacto: $2 - \sqrt{1 + 0{,}04} = 0{,}9802$.
? Correcto hasta la tercera cifra. La regla vale cuando $|V| \ll |E_n - E_m|$: aquí, 0,2 frente a 2.
:::

## Cuando los niveles coinciden

Si dos estados tienen la misma energía, el segundo orden divide entre cero. La fórmula avisa de que la pregunta estaba mal: entre estados iguales en energía, sirve cualquier combinación, y es la perturbación la que elige. La regla: **monta la matriz de $\hat V$ solo entre los estados degenerados y diagonalízala**. Los autovalores son las correcciones de primer orden.

Así se abre el gap de un cristal. Las ondas $k = \pi/a$ y $k = -\pi/a$ tienen la misma energía libre. El potencial de la red las une, y la matriz $\begin{pmatrix}0&V_G\\V_G^*&0\end{pmatrix}$ da $\pm|V_G|$.

## La serie que nunca converge

:::sim quartic

Suma un término $\lambda x^4$ al oscilador. Con $\lambda = 0{,}05$, el tercer orden falla menos del 0,2%. Ahora auméntalo. En $\lambda = 0{,}2$, el tercer orden es **peor** que el primero. Carl Bender y Tai Tsun Wu mostraron que los coeficientes crecen tan deprisa que la serie tiene radio de convergencia cero [@zw806c1]: para cualquier $\lambda$, sumar términos mejora hasta cierto punto y después estropea. Esas series se llaman asintóticas, y se cree que la electrodinámica cuántica, la teoría más precisa que existe, usa una.

La línea de puntos de la simulación es la otra salida: monta la matriz de $\hat H$ con $N$ estados y diagonaliza. Solo mejora cuando $N$ crece, y queda siempre por encima del valor exacto. ¿Por qué?

## El método variacional

Porque la energía media de **cualquier** estado es un techo para la del estado fundamental, como probaste en el capítulo {ch:spectral}:

:::eq variational

Elige una familia de funciones con un mando, calcula la energía y gira el mando hasta el mínimo. Si la familia es una combinación lineal de funciones fijas, girar todos los mandos a la vez **es** resolver el problema de autovalores $H\mathbf{c} = ES\mathbf{c}$. De ahí salen toda la química computacional y el tight binding.

:::steps El átomo de helio en cinco líneas
1. Dos electrones, núcleo con $Z = 2$. Sin la repulsión entre ellos, cada uno tendría $-4 \times 13{,}6\ \mathrm{eV}$: total $-108{,}8\ \mathrm{eV}$. Medido: $-79{,}0\ \mathrm{eV}$.
? La suma de las dos energías de ionización, 24,6 y 54,4 eV.
2. **Primer orden:** la media de la repulsión en el estado $1s^2$ es $\tfrac54Z \times 13{,}6 = 34{,}0\ \mathrm{eV}$. Total: $-74{,}8\ \mathrm{eV}$.
? Error del 5%, con una sola integral [@tongtqm2].
3. **Variacional:** deja que la carga del orbital sea un mando, $\zeta$. $E(\zeta) = 2\left[\zeta^2 - 2Z\zeta + \tfrac58\zeta\right] \times 13{,}6\ \mathrm{eV}$.
? Energía cinética, atracción del núcleo y repulsión, en este orden.
4. El mínimo es $\zeta = Z - \tfrac{5}{16} = 1{,}69$, y $E = -2\zeta^2 \times 13{,}6 = -77{,}5\ \mathrm{eV}$.
? El número 1,69 tiene sentido: cada electrón oculta un poco del núcleo al otro. Es el apantallamiento.
5. Con funciones que dependen de la distancia entre los electrones, Chaim Pekeris llegó en 1959 a $-2{,}903724375$ hartree, $-79{,}01\ \mathrm{eV}$ [@pekeris1959].
? El 1,5 eV que falta en el paso 4 es sobre todo correlación: los electrones se evitan. La DFT gasta casi todo su esfuerzo en ese pedazo.
:::

:::care Una buena energía no garantiza un buen estado
El error de la energía es cuadrático en el error del estado. Una función de onda mediocre puede dar una energía excelente y fallar mucho en otra magnitud, como la densidad lejos del núcleo. Compara siempre la propiedad que quieres, y no solo la energía.
:::

## Encoger una matriz

Muchas veces solo interesan pocos estados cerca de una energía. Los otros, lejos, pueden eliminarse, y su efecto vuelve como una corrección en la matriz pequeña. Es la partición que Löwdin formuló en 1951 [@lowdin1951]:

:::eq lowdin-partition

Es el segundo orden en forma de matriz, y aparece en todas partes: el intercambio magnético $4t^2/U$, la masa efectiva de los semiconductores, los saltos entre segundos vecinos que pasan por un átomo del medio.

## Ejercicios

1. Un electrón en una caja de anchura $L$ siente un campo eléctrico débil, $V = eFx$, con la caja de 0 a $L$. Halla el primer orden.
2. Usa la prueba $\psi = e^{-bx^2}$ en el potencial $\tfrac12m\omega^2x^2$. ¿Qué sale?
3. Elimina el segundo estado de $\begin{pmatrix}0&t\\t&U\end{pmatrix}$ cerca de $E = 0$.

:::deep Respuestas
1. $eFL/2$ para todos los niveles, porque $\langle x\rangle = L/2$. El cambio de verdad, la polarización, está en el segundo orden.
2. $E(b) = \tfrac{\hbar^2b}{2m} + \tfrac{m\omega^2}{8b}$, mínimo en $b = m\omega/2\hbar$, con $E = \hbar\omega/2$. El resultado es exacto porque la familia contiene la respuesta.
3. $H_{\mathrm{ef}} = 0 + t\,\tfrac{1}{0 - U}\,t = -t^2/U$.
:::

## Prueba lo que quedó

:::quiz
? El primer orden no es cero, y el segundo dio una corrección mayor que él. ¿Qué hacer?
- Sumar más órdenes hasta que converja | Puede que nunca converja.
+ Desconfiar de la expansión y buscar niveles cercanos | Correcto. Diagonaliza juntos los estados cercanos.
- Aceptar, porque el segundo orden es más preciso | Solo si los términos se van encogiendo.
? Un cálculo variacional con más funciones de base dio una energía más **alta**. ¿Qué pasó?
- La base nueva es mejor | Una base que contiene la antigua solo puede bajar.
- Es normal | El principio variacional lo prohíbe, si la base vieja está dentro de la nueva.
+ Hay un error numérico, o la base nueva no contiene la antigua | Eso es. Es una buena prueba de cordura.
? ¿Cómo tratar dos niveles de la misma energía bajo una perturbación?
+ Diagonalizar la matriz de la perturbación entre los dos | Sí. Los estados correctos salen junto con las energías.
- Usar la fórmula del segundo orden | Divide entre cero.
- Ignorar uno de ellos | La perturbación los mezcla, por pequeña que sea.
:::
