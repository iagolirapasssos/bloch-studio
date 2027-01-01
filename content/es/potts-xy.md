---
lead: ¿Y si un espín pudiera tener tres colores, o diez? ¿Y si fuera una flecha que gira? Dos cambios pequeños en el modelo de Ising cambian el tipo de transición. En uno, el orden salta. En el otro, la transición ocurre sin que exista ningún orden, y valió un premio Nobel.
- calcular la temperatura crítica del modelo de Potts para cualquier q
- reconocer una transición de primer orden en un histograma
- explicar qué es un vórtice y por qué se sueltan
- decir qué tiene de distinto una transición topológica
---
## Más de dos opciones

En el modelo de Potts, cada sitio tiene uno de $q$ colores. Los vecinos del mismo color ahorran $J$, y los colores distintos son todos igual de distintos:

:::eq potts

Con $q = 2$ es el Ising disfrazado. Con $q = 3$ describe, por ejemplo, átomos posados en grafito que pueden elegir entre tres posiciones equivalentes. El modelo recibió una larga revisión de F. Y. Wu en 1982 [@wu1982], aún hoy la puerta de entrada. Fuera de la física, la misma idea sirve para simular granos en un metal, células en un tejido y regiones en una imagen.

La temperatura crítica exacta viene de la dualidad, como en el Ising. Atención al factor 2: por la definición, el $T_c$ de $q = 2$ aquí es 1,1346, la mitad del valor 2,269.

## El quinto color lo cambia todo

Con más colores, hay más maneras de estar desordenado, y solo $q$ de estar ordenado. La entropía gana fuerza. Para $q$ grande, el paso deja de ser continuo y el sistema salta.

En la red cuadrada se conoce la frontera: continua hasta $q = 4$, de primer orden desde $q = 5$. Los físicos lo saben desde los años 1970. Las demostraciones matemáticas completas son recientes: Hugo Duminil-Copin y colaboradores mostraron la continuidad para $q$ de 1 a 4 [@duminil2017] y el salto para $q > 4$ [@duminil2016]. El primer autor recibió la Medalla Fields en 2022.

:::sim potts

Con $q = 3$ en $T_c$, el histograma de la energía es una colina ancha. Cambia a $q = 10$ y pulsa "Mezclar". La red sigue desordenada, y la colina queda a la derecha de la línea discontinua. Ahora pulsa "Un solo color" a la misma temperatura: el sistema sigue ordenado, y la colina aparece a la izquierda. En $T_c$ las dos situaciones son igual de buenas, y cada una es estable durante mucho tiempo. Las dos colinas son las dos fases. Con paciencia, verás la red saltar de una a otra.

:::steps ¿Qué tan fuerte es el salto?
1. Con $q = 10$, $T_c = 1/\ln(1 + \sqrt{10}) = 0{,}7012$.
? El logaritmo crece despacio: cinco veces más colores bajan $T_c$ de 1,13 a 0,70.
2. La media entre las energías de las dos fases en $T_c$ es exacta: $-(1 + 1/\sqrt{q})J$. Para $q = 10$, $-1{,}316J$.
? También viene de la dualidad. Es la línea discontinua del gráfico.
3. La simulación con $q = 10$ queda de un lado u otro de esa línea, y casi nunca encima de ella.
? Un valor medio que nunca ocurre es la señal más clara de primer orden.
4. Para $q = 5$ el salto existe, pero la longitud de correlación llega a miles de sitios.
? Crece como $\exp(\pi^2/\sqrt{q-4})$ cuando $q$ se acerca a 4 [@duminil2016]. En $q = 5$ eso es del orden de $e^{9{,}9} \approx 2\times10^4$, salvo una constante delante. En cualquier red que quepa en tu pantalla, la transición parece continua. **Aquí, la simulación engaña.**
:::

## Flechas que giran

Ahora deja que el espín sea una flecha en el plano, con cualquier ángulo. Es el modelo XY:

:::eq xy

Describe imanes en que los espines quedan tumbados en un plano, películas de helio superfluido y superconductores finos, porque en los tres el estado lo da un ángulo.

Si cada flecha gira un poquito respecto a la vecina, el coste es minúsculo. Existen ondas largas de rotación a cualquier temperatura y, en dos dimensiones, bastan para destruir el orden. El teorema de Mermin y Wagner dice que la magnetización es cero a cualquier temperatura por encima de cero [@tongsft]. Parecía el final de la historia: sin orden, sin transición.

## Remolinos

En 1973, John Michael Kosterlitz y David Thouless mostraron que hay una transición, y que no rompe ninguna simetría [@kosterlitz1973]. Vadim Berezinskii había hecho antes un trabajo parecido, y por eso se llama BKT. El personaje es el [[vortex]]: un punto alrededor del cual las flechas dan una vuelta completa. No se puede deshacer girando flechas poco a poco, igual que no se deshace un nudo solo tirando de la cuerda.

:::steps La cuenta que cabe en una servilleta
1. A una distancia $r$ del centro, las flechas giran $2\pi$ en un círculo de longitud $2\pi r$. El coste de un vórtice en un sistema de lado $L$ es $\pi J\ln(L/a)$.
? La energía por área cae como $1/r^2$, y la integral en el plano da un logaritmo. $a$ es el espaciado de la red.
2. Puede estar en $(L/a)^2$ lugares: la entropía es $2k_B\ln(L/a)$.
? Es el argumento de las paredes de dominio, ahora con un punto en dos dimensiones.
3. $\Delta F = (\pi J - 2k_BT)\ln(L/a)$.
? La energía y la entropía crecen con el **mismo** logaritmo. El signo del paréntesis lo decide todo.
4. Aparecen vórtices sueltos por encima de $k_BT = \pi J/2 = 1{,}57J$.
? El valor medido en simulaciones es $J/1{,}1199 = 0{,}893J$ [@hasenbusch2005]. La estimación falla porque los pares de vórtices ya presentes ablandan el sistema.
:::

Por debajo de la transición, los vórtices solo existen en pares de sentidos opuestos, muy juntos, que de lejos se cancelan. Por encima, los pares se separan y lo revuelven todo.

:::sim xy

Pulsa "Mezclar" en $T = 0{,}3$ y observa. Los vórtices nacen por docenas, encuentran a sus parejas y desaparecen. El último par a veces tarda mucho. Después lleva la temperatura a 1,2: los pares se sueltan y no dejan de nacer.

## La huella digital

¿Qué magnitud medir, si la magnetización es cero en los dos lados? La [[stiffness]] $\Upsilon$, el coste de torcer el sistema entero. Es positiva en la fase fría y cero en la caliente, y no llega a cero poco a poco. Salta, desde un valor fijado por la propia temperatura:

:::eq kt

Ninguna constante del material aparece en la razón. En una película de helio, $\Upsilon$ es proporcional a la densidad del superfluido, y el salto se midió en los años 1970. En la simulación, compara las dos últimas lecturas: en 0,85 la rigidez aún está por encima de la línea universal, y en 1,0 ya está por debajo. En una red infinita sería exactamente cero.

La fase fría también es extraña. Las correlaciones no quedan constantes, como en una fase ordenada, ni caen como una exponencial, como en una desordenada. Caen como una potencia, en todo el intervalo por debajo de la transición. Es como si el sistema entero se quedara parado en un punto crítico. Y la longitud de correlación, al llegar por arriba, diverge más deprisa que cualquier potencia, como $\exp(c/\sqrt{T - T_{KT}})$ [@tongsft].

:::story De una película de helio a un imán
Kosterlitz y Thouless compartieron el Nobel de 2016 con Duncan Haldane, por fases y transiciones topológicas. La idea de contar vueltas en vez de medir orden es la misma que organiza los materiales del capítulo {ch:topology}. En 2021, un grupo hizo crecer una capa de CrCl₃ en que los espines quedan en el plano y observó el comportamiento de un imán XY, con señales de una transición BKT de tamaño finito [@bedoya2021].
:::

## Comprueba lo que quedó

:::quiz
? El histograma de la energía tiene dos colinas separadas, y la red pasa mucho tiempo en cada una. ¿Qué indica?
+ Una transición de primer orden | Correcto. Son las dos fases conviviendo.
- Una transición continua | En ella el histograma es una sola colina ancha.
- Falta de muestras | Más muestras harían más nítidas las dos colinas.
? En el modelo XY en dos dimensiones, por debajo de la transición, la magnetización de un sistema infinito es...
- 1 | Solo en el cero absoluto.
- 1/8 | Ese número es un exponente del Ising.
+ cero | Eso es. Las ondas largas destruyen el orden, y aun así hay una transición.
? ¿Qué ocurre en la transición BKT?
- Los espines pasan a apuntar todos hacia el mismo lado | Nunca, a temperatura finita.
+ Los pares de vórtices se separan | Sí. La energía y la entropía de un vórtice crecen con el mismo logaritmo.
- El número de colores pasa de cuatro | Eso es del modelo de Potts.
:::
