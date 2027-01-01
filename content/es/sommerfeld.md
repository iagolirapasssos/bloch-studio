---
lead: Cambia una sola pieza del modelo de Drude, la estadística, y casi todo encaja. Los electrones son fermiones y llenan los estados de abajo arriba. El último de ellos se mueve a unos mil kilómetros por segundo, incluso en el cero absoluto, y solo participan los del borde.
- calcular la energía, la temperatura y la velocidad de Fermi de un metal
- explicar por qué los electrones casi no guardan calor
- separar electrones y vibraciones en una medida de calor específico
- decir lo que el gas cuántico todavía no explica
---
## Un piso para cada electrón

En 1928, Arnold Sommerfeld rehízo las cuentas de Drude con la estadística que Fermi y Dirac acababan de proponer [@sommerfeld1928; @fermi1926]. Los electrones siguen libres dentro de una caja. La diferencia es el principio de Pauli: cada onda acepta como máximo dos, uno de cada [[spin]].

Las ondas que caben en la caja son puntos de una cuadrícula en el espacio de los $\mathbf{k}$. Los electrones ocupan los puntos de menor energía, y el conjunto lleno es una bola. La cáscara de esa bola es la [[fermi-surface]], y su energía, la [[fermi-energy]]:

:::eq fermi-energy

Solo entra la densidad de electrones. El capítulo {ch:quantum-gases} llegó a la misma fórmula por otro camino.

:::steps El cobre otra vez
1. Con $n = 8{,}47\times10^{28}\ \mathrm{m^{-3}}$, la energía de Fermi es $7{,}03\ \mathrm{eV}$.
? La energía térmica a 300 K es $k_BT = 0{,}026\ \mathrm{eV}$, 270 veces menor.
2. Dividiendo entre $k_B$, la temperatura de Fermi es $82\,000\ \mathrm{K}$.
? Es la temperatura a la que el gas empezaría a parecer clásico. El cobre funde a 1358 K: para los electrones, todo metal sólido está helado.
3. La velocidad en la cáscara es $v_F = \sqrt{2E_F/m} = 1{,}57\times10^6\ \mathrm{m/s}$.
? Trece veces la térmica clásica, y prácticamente igual a cualquier temperatura.
4. El recorrido libre medio es $v_F\tau = 39\ \mathrm{nm}$.
? Con el mismo $\tau$ de antes. Es la corrección prometida en el capítulo anterior.
:::

## Solo se mueve el borde

La [[density-of-states]] dice cuántos lugares hay en cada energía:

:::eq dos-free

:::sim fermigas

Lleva el cobre de 0 a 10 000 K. El área llena apenas cambia. Un electrón del fondo no puede ganar $k_BT$, porque los estados justo encima ya tienen dueño. Solo los que están a pocos $k_BT$ del borde tienen adónde ir, y son una fracción del orden de $T/T_F$: a 300 K, menos de uno de cada cien.

Esto resuelve un misterio que persiguió a los físicos durante décadas. En la cuenta clásica, los electrones de un metal deberían sumar $\tfrac32R$ al calor específico, un 50% más que los átomos solos. Nada parecido se mide a temperatura ambiente. La contribución existe, pero es cien veces menor, y crece en línea recta con la temperatura:

:::eq gamma-el

:::idea Cómo ver los electrones
Enfría el metal hasta pocos kelvins. La parte de las vibraciones cae con $T^3$, la de los electrones solo con $T$, y en algún momento gana. Divide la medida entre $T$ y represéntala frente a $T^2$: sale una recta. **Donde corta el eje está el $\gamma$ de los electrones**, y la pendiente es el $A$ de las vibraciones.
:::

## La prueba, metal por metal

| Metal | $E_F$ (eV) | $\gamma$ libre (mJ/mol K²) | $\gamma$ medido | Razón |
|---|---|---|---|---|
| Sodio | 3,24 | 1,09 | 1,38 | 1,26 |
| Potasio | 2,12 | 1,67 | 2,08 | 1,25 |
| Cobre | 7,03 | 0,50 | 0,695 | 1,38 |
| Plata | 5,50 | 0,64 | 0,646 | 1,00 |
| Aluminio | 11,67 | 0,91 | 1,35 | 1,48 |
| Berilio | 14,35 | 0,49 | 0,17 | 0,34 |

Las energías y los $\gamma$ libres se calcularon aquí; las medidas están en [@wikigamma]. Para una teoría que ignora los átomos por completo, es un acierto notable. La razón entre lo medido y lo calculado suele leerse como la masa del electrón dentro del metal, en unidades de la masa libre. Reúne el efecto del cristal, de las vibraciones y de la repulsión entre electrones.

Con la velocidad y el calor correctos, la razón de Wiedemann-Franz pasa a $2{,}44\times10^{-8}$, la línea cuántica de la tabla del capítulo {ch:drude}.

:::check
¿Cuánto calor guardan los electrones del cobre a 300 K? $\gamma T = 0{,}695\times10^{-3}\times300 = 0{,}21\ \mathrm{J/(mol\,K)}$. Las vibraciones guardan cerca de $3R = 24{,}9$. Los electrones son menos del 1% del total.
:::

## Lo que sigue sin respuesta

El gas de Sommerfeld arregla el calor, la velocidad y la razón de Lorenz. Aun así, quedan en pie cuatro preguntas simples:

- ¿Por qué el diamante no conduce, si tiene más electrones por volumen que el cobre?
- ¿Por qué se invierte el signo del efecto Hall en el berilio y, en campo fuerte, en el aluminio?
- ¿Por qué el electrón recorre 39 nm sin tropezar con los átomos?
- ¿Por qué el berilio guarda solo un tercio del calor previsto?

Las cuatro tienen la misma respuesta. Falta volver a poner los átomos donde están: en una red. Es el próximo capítulo.

:::deep Cuando los electrones se vuelven pesados
En algunos compuestos de cerio, uranio e iterbio, el $\gamma$ medido es cientos de veces mayor que el del sodio, como si el electrón pesara cientos de veces más. Son los fermiones pesados. Nacen de la interacción entre electrones, que este capítulo despreció, y son uno de los campos en que la teoría de bandas simple no basta. El capítulo {ch:correlation} vuelve al tema.
:::

## Comprueba lo que quedó

:::quiz
? ¿Por qué la mayoría de los electrones de un metal no participa en el calor específico?
- Porque están atados a los átomos | En el modelo todos son libres.
+ Porque los estados justo encima de ellos ya están ocupados | Correcto. El principio de Pauli bloquea a quien está lejos del borde.
- Porque son demasiado ligeros | La masa no es el motivo.
? Comprimes un metal y la densidad de electrones sube un 10%. La energía de Fermi...
+ sube cerca de un 6,6% | Eso es. Crece con $n^{2/3}$, y $1{,}1^{2/3} = 1{,}066$.
- sube un 10% | El exponente es 2/3, no 1.
- no cambia | Depende solo de la densidad.
? En el gráfico de $C/T$ frente a $T^2$, ¿qué es el punto en que la recta corta el eje vertical?
- La temperatura de Fermi | Es mucho mayor que cualquier punto del gráfico.
- El coeficiente de las vibraciones | Ese es la pendiente.
+ El coeficiente $\gamma$ de los electrones | Sí. Es proporcional a la densidad de estados en el nivel de Fermi.
:::
