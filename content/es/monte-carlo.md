---
lead: Casi ningún modelo interesante tiene solución exacta. La salida es sortear. Un algoritmo de 1953, con cinco líneas, permite calcular propiedades de sistemas con millones de partículas, y aún se usa todos los días. Más difícil que escribirlo es saber el tamaño del error del resultado. Este capítulo enseña las dos cosas.
- explicar por qué sortear funciona donde sumar es imposible
- deducir la regla de Metropolis a partir del balance detallado
- calcular el error de una media con medidas correlacionadas
- reconocer una simulación que aún no llegó al equilibrio
---
## Sumar es imposible, sortear no

Una red de $10\times10$ espines tiene $2^{100} \approx 1{,}3\times10^{30}$ disposiciones. Listar mil millones por segundo llevaría más que la edad del universo. Pero casi todas esas disposiciones tienen un peso despreciable. La idea del método de [[monte-carlo]] es visitar solo las que importan, con la frecuencia correcta.

Si conseguimos una secuencia de disposiciones en que cada una aparece en proporción a su peso de Boltzmann, la media de cualquier magnitud es solo la media simple a lo largo de la secuencia. El problema cambia de "sumarlo todo" a "producir esa secuencia".

## Una cadena con la memoria justa

La secuencia se construye paso a paso. La próxima disposición se sortea a partir de la actual, y solo de ella: es una [[markov-chain]]. Para que llegue a la distribución de Boltzmann bastan dos condiciones [@walter2015]:

- **[[ergodicity|Ergodicidad]]:** desde cualquier disposición se puede llegar a cualquier otra.
- **[[detailed-balance|Balance detallado]]:** en el equilibrio, cada paso se compensa con el paso contrario.

:::eq balance

El secreto está en dividir los dos lados. Queda $w(A\to B)/w(B\to A) = p_B/p_A = e^{-(E_B - E_A)/k_BT}$. La función de partición, que no sabemos calcular, desapareció. Solo queda la diferencia de energía, que en general depende de media docena de vecinos.

En 1953, Nicholas Metropolis, Arianna y Marshall Rosenbluth, y Augusta y Edward Teller propusieron una solución simple para esa razón [@metropolis1953]: propón un cambio pequeño y acéptalo con probabilidad

:::eq metropolis

Si la energía baja, se acepta siempre. Si sube, a veces. En 1970, W. K. Hastings generalizó la regla a propuestas que no son simétricas [@hastings1970].

:::steps El algoritmo, para el modelo de Ising
1. Elige un espín al azar.
? Cualquier cambio sirve como propuesta, siempre que proponer la vuelta sea igual de probable.
2. Calcula $\Delta E = 2 s_i(J\sum_{vec} s_j + h)$.
? Solo entran los vecinos. El coste no depende del tamaño de la red.
3. Sortea $u$ entre 0 y 1. Si $u < e^{-\Delta E/k_BT}$, invierte el espín.
? Si $\Delta E \le 0$, la exponencial es mayor o igual que 1, y la inversión ocurre siempre.
4. Si se rechazó, **cuenta la disposición antigua otra vez** en la media.
? Este es el error más común de quien programa por primera vez. El rechazo también es información: dice que la disposición actual pesa mucho.
5. Repite. $N$ intentos forman un barrido, la unidad de tiempo de la simulación.
? Es solo una unidad para contar. El tiempo del algoritmo no es el de un reloj de laboratorio.
:::

En código, para una red de lado $L$ sin campo, con $J = k_B = 1$:

```
repetir N veces:
    i = sortea un sitio
    dE = 2 * s[i] * (s[derecha] + s[izquierda] + s[arriba] + s[abajo])
    si dE <= 0 o sorteo() < exp(-dE / T):
        s[i] = -s[i]
```

## Míralo funcionar donde se conoce la respuesta

Antes de confiar en un programa, pruébalo donde se conoce la respuesta. Aquí, una única partícula en un potencial de dos valles. La curva exacta se calcula con una integral.

:::sim mcmc

Con un salto de 0,05 casi todo se acepta, pero la partícula se arrastra y tarda mucho en conocer los dos valles. Con un salto de 4, la mayor parte se rechaza: pasa menos de una propuesta de cada cinco. En medio hay un valor bueno, y una tasa de aceptación entre un cuarto y la mitad suele ser un punto de partida razonable. Mira la lectura del tiempo de autocorrelación mientras cambias el salto.

Ahora pon el salto en 0,5 y baja la temperatura a 0,08. La partícula se queda en un solo valle. El histograma parece bonito, liso, convergido. Y está mal en la mitad.

:::care El error que no aparece en el gráfico
Una simulación atrapada parece perfectamente estable. Ninguna barra de error calculada a partir de ella delata el problema, porque no sabe lo que no visitó. Defiéndete: parte de puntos muy distintos (todo alineado y todo mezclado) y acepta el resultado solo si los dos llegan al mismo lugar.
:::

## El tamaño del error

Una media sin error no es un resultado. El comienzo de la simulación aún recuerda la partida y hay que tirarlo: es la [[thermalization]]. Del resto sale la media. Pero las disposiciones seguidas se parecen, y mil medidas parecidas no valen mil. El [[autocorrelation]] $\tau$ dice cada cuántos pasos la simulación olvida dónde estaba, y corrige la cuenta [@walter2015]:

:::eq mc-error

:::steps Diez mil medidas que valen cien
1. Hiciste $N = 10\,000$ medidas de la magnetización, con desviación estándar $\sigma = 0{,}1$. La cuenta ingenua da $0{,}1/\sqrt{10\,000} = 0{,}001$.
? Supone que cada medida es independiente de las otras.
2. El tiempo de autocorrelación es $\tau = 50$. El número de medidas que cuentan es $N/2\tau = 100$.
? Suma la función de autocorrelación hasta que desaparezca en el ruido. Un método más simple es juntar las medidas en bloques cada vez mayores y ver crecer el error hasta que se estabiliza.
3. El error verdadero es $0{,}1\sqrt{2\times50/10\,000} = 0{,}01$.
? Diez veces mayor que el ingenuo. Un "efecto" de cinco desviaciones se vuelve uno de media desviación y desaparece.
:::

:::try Hazlo tú
Escribe el algoritmo de Ising en tu lenguaje preferido, para $L = 16$. Compara la energía por espín en $T = 2{,}5$ con $-1{,}133$, el valor para este tamaño con bordes pegados. En la red infinita es $-1{,}106$: la diferencia viene del tamaño, y no de un error tuyo. Después mide con bloques de 1, 10, 100 y 1000 barridos y mira crecer el error. Si nunca deja de crecer, tu simulación es demasiado corta.
:::

## Lo que vino después

El algoritmo de 1953 cambia un espín cada vez. Cerca de una transición, eso se vuelve muy lento, y la cura, con cúmulos enteros, está en {ch:criticality}. En otra dirección, la investigación reciente usa redes neuronales generativas, entrenadas para producir disposiciones independientes de una vez. Un ejemplo de 2019 usa redes autorregresivas y obtiene también la energía libre, que el Metropolis común no da [@wu2019]. El mismo principio de sortear con el peso correcto ajusta modelos en estadística, en aprendizaje automático [@carleo2019] y en el capítulo sobre {ch:uncertainty}.

## Comprueba lo que quedó

:::quiz
? ¿Por qué no hace falta conocer la función de partición en el algoritmo de Metropolis?
- Porque vale 1 | Es un número enorme.
+ Porque solo entra la razón entre dos pesos, y en ella Z se cancela | Correcto.
- Porque el algoritmo es aproximado | Con tiempo suficiente, muestrea la distribución exacta.
? ¿Qué hacer cuando la propuesta se rechaza?
- Intentar hasta aceptar, sin registrar nada | Eso distorsiona las medias.
+ Contar de nuevo la disposición actual | Sí. Forma parte de la regla.
- Volver a la disposición inicial | No hay motivo para eso.
? Dos simulaciones iguales dan 0,712 ± 0,001 y 0,745 ± 0,001. ¿Qué es lo más probable?
- El azar | Una diferencia de más de veinte desviaciones no es azar.
- El modelo tiene dos valores verdaderos | Antes de concluir eso, desconfía de los errores.
+ Los errores se calcularon sin tener en cuenta la autocorrelación, o falta equilibrio | Eso es. Es el primer lugar donde buscar.
:::
