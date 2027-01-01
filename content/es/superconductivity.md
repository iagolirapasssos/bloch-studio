---
lead: Por debajo de cierta temperatura, algunos metales pierden la resistencia. No casi: toda. Una corriente puesta a girar en un anillo sigue durante años sin batería. Es la mecánica cuántica del tamaño de tu mano.
- decir por qué un superconductor es más que un conductor perfecto
- explicar el par de Cooper y el gap de la teoría BCS
- usar el cuanto de flujo y el efecto Josephson
- evaluar con cuidado un anuncio de nuevo superconductor
---
## Dos hechos

**Resistencia cero.** Heike Kamerlingh Onnes la vio en 1911, en el mercurio, cerca de 4 K [@nobel1972].

**Campo expulsado.** Walther Meissner y Robert Ochsenfeld descubrieron en 1933 que, al enfriarse en un campo magnético, el metal echa el campo hacia fuera [@meissner1933]. Un conductor perfecto no haría eso: solo congelaría el campo que ya estuviera dentro. El [[meissner-effect]] muestra que se trata de un estado de la materia, con su propio equilibrio.

:::steps Lo que dedujeron los hermanos London
1. Supón que los electrones estén todos en una misma función de onda, rígida, que un campo débil no deforma [@london1935].
? El momento $m\mathbf v + q\mathbf A$ queda en cero, y sobra $\mathbf j = -\dfrac{nq^2}{m}\mathbf A$.
2. Ponlo en las ecuaciones de Maxwell: $\nabla^2\mathbf B = \mathbf B/\lambda^2$.
? La única solución que no explota dentro del metal decae desde la superficie.
3. $\lambda = \sqrt{m/\mu_0nq^2}$, decenas de nanómetros.
? Una corriente en esa piel cancela el campo en el interior. Es ella la que hace levitar el imán.
:::

## Cómo se juntan dos electrones

Los electrones se repelen. Pero un electrón que pasa tira de los iones, que son pesados y tardan en volver. El siguiente electrón encuentra ahí un exceso de carga positiva. Hay una atracción, con retraso. La pista de que los iones participan llegó en 1950: los isótopos más pesados del mercurio se vuelven superconductores a temperaturas algo menores [@maxwell1950].

Leon Cooper mostró en 1956 que, sobre un mar de Fermi lleno, **cualquier** atracción une dos electrones, por débil que sea [@cooper1956]. Es el [[cooper-pair]]: espines opuestos, momentos opuestos, tamaño de cientos de átomos. Al año siguiente, con John Bardeen y Robert Schrieffer, escribió el estado en que todos los pares se forman juntos [@bcs1957].

:::eq bcs-eq

El exponente tiene $1/(N_0V)$: ningún desarrollo en potencias de $V$ llega ahí. Por eso llevó 46 años.

:::idea Por qué la corriente no muere
Romper un par cuesta $2\Delta$. Desviar un par sin romperlo lo sacaría del estado común en que están miles de millones de otros. Una impureza o un fonón frío no tiene esa energía. Así que los choques no frenan a nadie.
:::

## Ver el gap

En 1960, Ivar Giaever puso una película aislante finísima entre dos metales y midió la corriente túnel [@giaever1960]. Con uno de ellos superconductor, no pasaba casi nada hasta que la tensión llegaba a $\Delta/e$.

:::sim bcsgap

La teoría predice $2\Delta(0) = 3{,}53\,k_BT_c$ para cualquier metal. Las medidas por efecto túnel lo confirman en muchos metales. El plomo, sin embargo, da cerca de 4,3 [@townsend1962]. En él la atracción es fuerte, y hace falta una teoría que se tome en serio el retraso, la de Gerasim Eliashberg.

## Una sola onda

Todos los pares tienen la misma fase. En un anillo tiene que cerrar la vuelta, y por eso el flujo magnético solo entra en múltiplos de $h/2e$. El 2 es la firma del par.

En 1962, Brian Josephson, con 22 años, predijo que los pares atraviesan una barrera fina **sin** ninguna tensión, con una corriente que depende de la diferencia de fase entre los lados [@josephson1962].

:::eq josephson-eq

:::sim squid

- Con tensión, la corriente oscila a 483,6 MHz por microvoltio [@codata2022]. Así se mantiene el voltio en los laboratorios de metrología.
- Dos uniones en un anillo, el SQUID, miden campos miles de millones de veces menores que el de la Tierra.
- Una unión con un condensador es un átomo artificial, y la base de muchos ordenadores cuánticos [@krantz2019].

## Vórtices

Un campo demasiado fuerte destruye la superconductividad. En los materiales de **tipo I**, de una vez. En los de **tipo II**, Alexei Abrikosov mostró en 1957 que el campo entra en hilos finos, cada uno con un cuanto de flujo, y el material sigue siendo superconductor alrededor [@abrikosov1957]. Son esos los que soportan campos altos. Los imanes del LHC llegan a 8,3 teslas con una corriente de 11 080 amperios, sin calentarse [@cernmag]. Si los vórtices se mueven, hay resistencia. Por eso los hilos se hacen con defectos a propósito, para sujetarlos.

## La carrera de la temperatura

| año | material | $T_c$ (K) | presión |
| --- | --- | --- | --- |
| 1986 | La-Ba-Cu-O [@bednorz1986; @nobel1987] | 35 | ambiente |
| 1987 | Y-Ba-Cu-O [@wu1987] | 93 | ambiente |
| 1993 | Hg-Ba-Ca-Cu-O [@schilling1993] | 133 | ambiente |
| 2001 | MgB₂ [@nagamatsu2001] | 39 | ambiente |
| 2015 | H₃S [@drozdov2015] | 203 | millones de atm |
| 2019 | LaH₁₀ [@drozdov2019; @somayazulu2019] | 250 | millones de atm |
| 2023 | La₃Ni₂O₇ [@sun2023] | 80 | alta |
| 2026 | Hg-Ba-Ca-Cu-O [@deng2026] | 151 | ambiente, tras presión |

Los hidruros siguen la receta de BCS: el hidrógeno es ligero y vibra deprisa. Su temperatura fue **predicha por cálculo** antes de medirse. En los cupratos nadie se ha puesto de acuerdo sobre el pegamento, cuarenta años después. Nacen de aislantes de Mott, tema del capítulo {ch:correlation}.

:::care Cómo leer un anuncio
En 2020 *Nature* publicó un superconductor a 15 °C, bajo presión, y en 2022 lo retractó: los autores habían restado un fondo a los datos con un método que el artículo no describía [@snider2020; @snider2022]. En 2023 el LK-99 dio la vuelta al mundo como superconductor a temperatura ambiente. En semanas, otros grupos mostraron que las impurezas de sulfuro de cobre explicaban la caída de la resistencia [@zhu2023; @garisto2023]. Antes de creer, busca cuatro cosas: resistencia **cero** dentro del ruido, expulsión del campo al **enfriar** en el campo, una fracción grande del volumen, y otro laboratorio.
:::

## Ejercicios

1. El aluminio tiene $T_c = 1{,}18$ K y $\theta_D = 428$ K. ¿Qué valor de $N_0V$ pide la fórmula de BCS?
2. Si $T_c \propto M^{-1/2}$, ¿cuánto cambia el $T_c$ del mercurio, 4,15 K, al pasar de la masa 200 a la 204?
3. ¿Cuántos cuantos de flujo pone el campo de la Tierra, 50 µT, en un anillo de 1 mm²?

:::deep Respuestas
1. $1/N_0V = \ln(1{,}13\times428/1{,}18) = 6{,}0$, luego $N_0V = 0{,}17$. Una atracción débil, como supone la teoría.
2. Baja un 1%, o 0,04 K. Pequeño, pero fácil de medir.
3. $5\times10^{-5}\times10^{-6}/2{,}07\times10^{-15} = 24\,000$. Un SQUID distingue una millonésima de uno de ellos.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué experimento separa un superconductor de un conductor perfecto?
- Medir la resistencia | Los dos darían cero.
+ Enfriar ya dentro de un campo y ver si es expulsado | Correcto.
- Ver si un imán levita sobre él, puesto después de frío | Un conductor perfecto también lo haría.
? ¿Por qué el cuanto de flujo tiene $2e$, y no $e$?
+ Porque quienes llevan la corriente son pares | Eso es.
- Por los dos espines | El espín no cambia la carga.
- Por convención | Se mide.
? Un artículo muestra la resistencia cayendo mil veces a 280 K. ¿Es superconductor?
- Sí | Otras transiciones también hacen caer la resistencia.
- No, es imposible a esa temperatura | Ninguna ley conocida lo prohíbe.
+ No se puede decir: faltan el cero y la expulsión del campo | Sí.
:::
