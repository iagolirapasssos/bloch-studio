---
lead: En 1925, un estudiante de doctorado resolvió el modelo de imán que le dio su director y llegó a un resultado decepcionante: no funciona como imán. El estudiante era Ernst Ising. La decepción se convirtió en el modelo más estudiado de la física estadística, y su solución cabe en una matriz de dos filas.
- escribir la energía del modelo de Ising
- calcular la función de partición con la matriz de transferencia
- explicar, con energía y entropía, por qué la cadena no se ordena
- medir la longitud de correlación y decir qué significa
---
## El modelo

Pon un espín en cada punto de una red. Cada uno vale $+1$ o $-1$. Los vecinos iguales ahorran energía, y un campo externo puede favorecer uno de los lados:

:::eq ising

Eso es todo. El [[ising]] parece demasiado simple para ser útil, y es útil precisamente por ser simple. El "espín" puede ser un momento magnético sujeto a un eje, pero también un sitio lleno o vacío en un cristal, un átomo A o B en una aleación, una neurona activa o callada. Lo que importa es que haya dos opciones y una preferencia por coincidir con el vecino.

Este capítulo resuelve el caso de una fila. Las dos dimensiones quedan para {ch:ising-2d}.

## Sumar dos elevado a N términos

La función de partición suma $e^{-E/k_BT}$ sobre todas las disposiciones. Para 100 espines, son $2^{100} \approx 10^{30}$. Ningún ordenador hace eso término a término. Pero la fila tiene una estructura: cada espín solo habla con el vecino de la derecha y el de la izquierda. La suma se puede hacer de espín en espín.

Llama $K = J/k_BT$ y $H = h/k_BT$. La contribución de un enlace depende solo de dos espines, y cabe en una tabla de 2 × 2:

| | derecha $+1$ | derecha $-1$ |
|---|---|---|
| izquierda $+1$ | $e^{K+H}$ | $e^{-K}$ |
| izquierda $-1$ | $e^{-K}$ | $e^{K-H}$ |

Es la [[transfer-matrix]]. Sumar sobre el espín del medio de dos enlaces es exactamente multiplicar las dos matrices. Cierra la fila en un anillo y toda la suma se vuelve la traza de la matriz elevada a $N$. Y la traza de una potencia es la suma de las potencias de los autovalores:

:::eq transfer

En una fila larga, $\lambda_-^N$ desaparece frente a $\lambda_+^N$, y la energía libre por espín es $-k_BT\ln\lambda_+$. Un problema de $10^{30}$ términos se volvió una ecuación de segundo grado [@tongstat].

:::idea Autovalores, otra vez
El capítulo sobre {ch:matrices} prometió que casi toda pregunta de este libro termina en una matriz. Aquí hay una sin nada de mecánica cuántica. El vínculo es profundo: la matriz de transferencia de un sistema clásico en $d$ dimensiones es pariente del operador que hace avanzar en el tiempo a un sistema cuántico de $d - 1$ dimensiones.
:::

## La cadena no se ordena

Deriva la energía libre respecto al campo y sale la magnetización exacta. Con $h = 0$, es cero a cualquier temperatura por encima de cero. No hay transición.

La razón es una disputa que ya conoces. Parte de la fila toda alineada e invierte todo a la derecha de un punto. Eso crea una [[domain-wall]]. ¿Cuánto cuesta y cuánto rinde?

:::steps Energía contra entropía, por pared
1. La pared cambia un enlace satisfecho por uno insatisfecho: cuesta $2J$.
? El coste no depende de cuántos espines se invirtieron. Solo paga la frontera.
2. Puede estar en cualquiera de los $N$ enlaces. La entropía ganada es $k_B\ln N$.
? Son $N$ disposiciones con la misma energía.
3. La energía libre de la pared es $\Delta F = 2J - k_BT\ln N$.
? Para $N$ grande, el segundo término gana siempre, por baja que sea la temperatura. Aparecen paredes hasta acabar con el orden.
4. En dos dimensiones, una pared que rodea una región de lado $L$ cuesta unos $2J$ por enlace a lo largo de todo el contorno.
? El coste crece ahora con el tamaño de la región, y la entropía del contorno crece con él, en la misma proporción. A baja temperatura, la energía puede ganar. Por eso hay orden en dos dimensiones.
:::

El mismo argumento, en otros casos, es la herramienta más rápida para saber si un orden sobrevive. Muestra por qué importa tanto la dimensión.

## Hasta dónde ve un espín

Sin orden de largo alcance, aún hay orden de corto alcance. La pregunta es cuánto sabe un espín de otro a distancia $r$. La respuesta también sale de la matriz:

:::eq corr-1d

La letra $\xi$ es la [[correlation-length]], la magnitud más importante de este módulo. En términos de los autovalores, $\xi = 1/\ln(\lambda_+/\lambda_-)$. Cuando los dos autovalores se acercan, el alcance se dispara. Aquí solo se igualan en $T = 0$.

:::sim spinchain

A temperatura $T = 1$, los tramos iguales tienen pocos espines. Llévala a $T = 0{,}3$ y ocupan la pantalla entera. Ahora da al campo un empujón mínimo: $h = 0{,}01$. La magnetización, que era cero, salta a casi 1. Los tramos largos se comportan como un espín gigante, y un campo minúsculo basta para convencerlos.

:::steps Tres temperaturas
1. En $k_BT = J$, $\tanh 1 = 0{,}762$ y $\xi = -1/\ln 0{,}762 = 3{,}67$ espines.
? Los enlaces insatisfechos son $(1 - \tanh K)/2 = 12\%$ del total, uno de cada 8 o 9.
2. En $k_BT = 0{,}5J$, $\xi = 27{,}3$.
? La aproximación $\xi \approx \tfrac12 e^{2K}$ ya da los mismos 27,3.
3. En $k_BT = 0{,}2J$, $\xi = 11\,013$.
? Un hilo con mil átomos a esa temperatura parece un imán perfecto. La longitud de correlación superó a la muestra. No es una fase ordenada, es una muestra pequeña.
:::

:::care El tamaño engaña
Este último paso es uno de los malentendidos más comunes en nanociencia. "Observamos orden a baja temperatura" puede querer decir solo que $\xi$ superó el tamaño de la muestra. La forma de distinguirlo es cambiar el tamaño y ver si el orden resiste.
:::

:::story Un nombre casi por azar
El modelo lo propuso Wilhelm Lenz, que se lo dio a Ising como tema de tesis. Ising publicó la solución en una dimensión en 1925 [@ising1925] y creyó que la respuesta sería la misma en dimensiones mayores. No lo era. En 1944, Lars Onsager resolvió el caso de dos dimensiones y encontró la transición [@onsager1944].
:::

## Comprueba lo que quedó

:::quiz
? ¿Por qué la matriz de transferencia simplifica tanto el problema?
- Porque desprecia las interacciones | Es exacta y las incluye todas.
+ Porque cada espín solo interactúa con los vecinos, y la suma puede hacerse de uno en uno | Correcto. Es una multiplicación de matrices.
- Porque la temperatura es baja | Vale a cualquier temperatura.
? ¿Qué impide que la cadena de Ising se ordene por encima del cero absoluto?
- Las paredes cuestan demasiada energía | Si costaran demasiado, habría orden.
+ Una pared cuesta un valor fijo y tiene muchos lugares donde estar | Sí. La entropía k_B ln N vence al coste 2J.
- Los espines no interactúan | Interactúan, con energía J.
? Una fila de 500 átomos tiene ξ = 11 000 átomos. ¿Qué se ve?
+ Casi siempre todos los espines alineados | Eso es, incluso sin una fase ordenada de verdad.
- Espines totalmente mezclados | Eso exigiría ξ mucho menor que 500.
- Una transición de fase | El sistema es pequeño, y la cadena no tiene transición.
:::
