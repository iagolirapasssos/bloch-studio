---
lead: ¿Cuánto calor cabe en un sólido? La física clásica daba una respuesta única para todos, y los cristales fríos la desmentían. La explicación, de 1907, fue la primera vez que la mecánica cuántica entró en la materia sólida.
- explicar la ley de Dulong y Petit y por qué falla en frío
- deducir las fórmulas de Einstein y de Debye
- separar la parte de los electrones y la de las vibraciones en datos reales
- calcular el calor específico a partir de los fonones de un material
---
## Veinticinco para todos

Calienta un mol de átomos de plomo, de aluminio o de wolframio un grado, a temperatura ambiente. El coste es casi el mismo: cerca de 25 julios. Pierre Dulong y Alexis Petit notaron la regla en 1819. La física clásica la explica en una línea: cada átomo oscila en tres direcciones, cada dirección guarda $k_BT$, mitad en movimiento y mitad en los muelles.

$$C = 3N_Ak_B = 3R = 24{,}94\ \mathrm{J/(mol\,K)}$$

No entra la masa, ni el muelle, ni el material. Y ahí está el problema: a 100 K el plomo todavía guarda 24,4, pero el silicio, solo 7,3 [@janaf]. La regla clásica no tiene ningún mando que girar para explicarlo.

## Einstein: escalones

En 1907, Albert Einstein llevó la idea de Planck de la luz a los átomos [@einstein1907]. Supón que todos oscilen con la misma frecuencia, y que la energía solo cambie en escalones de $\hbar\omega$. Si el escalón es mucho mayor que $k_BT$, casi ningún oscilador consigue subir el primero. Se **congela**: no recibe calor.

:::steps La fórmula de Einstein
1. Cada oscilador guarda, en promedio, $\dfrac{\hbar\omega}{e^{\hbar\omega/k_BT}-1}$, además del punto cero.
? Es la energía de un escalón por el número medio de escalones.
2. Deriva respecto a $T$ y multiplica por $3N_A$ osciladores.
? El calor específico es cuánto crece la energía por grado.
3. Con $x = \theta_E/T$ y $\theta_E = \hbar\omega/k_B$: $C = 3R\,\dfrac{x^2e^x}{(e^x-1)^2}$.
? En caliente, $x \to 0$ y queda $3R$. En frío, cae como $e^{-\theta_E/T}$.
:::

Los átomos ligeros sujetos por enlaces duros tienen una $\omega$ grande y se congelan pronto. Por eso el diamante, incluso a temperatura ambiente, está "frío".

## Debye: ondas de todos los tamaños

Muy cerca del cero absoluto, la curva de Einstein cae demasiado rápido. El error está en darles a todos la misma frecuencia. Las ondas largas tienen frecuencia casi cero, y para ellas **ningún** frío es bastante frío. Peter Debye lo arregló en 1912 [@debye1912]: trató el cristal como un medio elástico, con $\omega = vk$, y dejó de contar al llegar a $3N$ modos.

:::eq debye-cv

:::steps De dónde sale el cubo
1. En frío, solo están despiertos los modos con $\hbar\omega \lesssim k_BT$.
? Los otros están congelados, como en Einstein.
2. Son los que caben en una esfera de radio $k = k_BT/\hbar v$.
? Porque $\omega = vk$.
3. Su número crece con $k^3 \propto T^3$, y cada uno guarda cerca de $k_BT$.
? La energía va con $T^4$, y su derivada, con $T^3$.
:::

:::sim cvsolid

La [[debye-temperature]] resume la rigidez de un material en un número. Fíjate en el aluminio caliente: los puntos pasan de $3R$. No es un error. Las tablas dan el calor a **presión** constante, que incluye el trabajo de dilatar, y en los metales entran también los electrones.

## Leer un metal con una regla

En un metal muy frío se suman dos contribuciones: la de los electrones, proporcional a $T$ (capítulo {ch:sommerfeld}), y la de las vibraciones, a $T^3$.

:::eq low-t-cv

El truco es dividir entre $T$ y hacer el gráfico contra $T^2$. Se vuelve una recta. He aquí el wolframio, con valores de referencia [@white1984]:

| $T$ (K) | $C$ (mJ/mol K) | $C/T$ | $T^2$ |
| --- | --- | --- | --- |
| 1 | 1,04 | 1,040 | 1 |
| 2 | 2,29 | 1,145 | 4 |
| 4 | 6,25 | 1,563 | 16 |
| 5 | 9,37 | 1,874 | 25 |

:::steps Dos números de una recta
1. Pendiente entre 1 y 4 K: $\beta = (1{,}563-1{,}040)/15 = 0{,}0348\ \mathrm{mJ/(mol\,K^4)}$.
? Entre 2 y 5 K da 0,0347. Los puntos están de verdad en una recta.
2. $\theta_D = \left(\dfrac{12\pi^4R}{5\beta}\right)^{1/3} = 382\ \mathrm{K}$.
? Es la temperatura de Debye del frío, la que conoce la velocidad del sonido.
3. Cruce en $T = 0$: $\gamma = 1{,}040 - 0{,}035 = 1{,}005\ \mathrm{mJ/(mol\,K^2)}$.
? Son los electrones. A 1 K, responden por el 97% del calor específico del wolframio.
:::

:::care Una temperatura, dos valores
En el laboratorio, la curva entera del wolframio pide una $\theta_D$ cercana a 315 K, y no 382. Los dos valores son correctos. El frío solo ve las ondas largas; el calor ve todos los modos, y la curva real se aplana antes que la recta de Debye. Al citar una temperatura de Debye, di en qué franja se obtuvo.
:::

## Hoy: sumar los fonones de verdad

Con las frecuencias del capítulo {ch:phonons} no hace falta suponer nada. Suma la fórmula de Einstein sobre todos los modos, cada uno con su frecuencia. Para el silicio calculado en este libro:

| $T$ (K) | fonones calculados | Debye, 645 K | NIST-JANAF |
| --- | --- | --- | --- |
| 100 | 7,52 | 5,71 | 7,27 |
| 200 | 15,76 | 15,60 | 15,64 |
| 300 | 19,89 | 20,01 | 20,05 |

Ningún número experimental entró en la primera columna. Salió del número atómico y de la masa del silicio, de la LDA y de la mecánica cuántica.

## Ejercicios

1. Estima $\theta_D$ del silicio por la velocidad del sonido, $\theta_D = (\hbar v/k_B)(6\pi^2n)^{1/3}$, con $v = 6{,}35$ km/s y $n = 5{,}0\times10^{28}\ \mathrm{m^{-3}}$.
2. ¿A qué temperatura contribuyen por igual los electrones y las vibraciones del wolframio?
3. En un cristal de dos dimensiones, con $\omega = vk$, ¿qué potencia de $T$ aparece en frío?

:::deep Respuestas
1. Cerca de 700 K. El valor habitual, 645, es de otro promedio de las velocidades y los modos.
2. $\gamma T = \beta T^3$, luego $T = \sqrt{\gamma/\beta} = \sqrt{1{,}005/0{,}0348} = 5{,}4$ K.
3. $T^2$: los modos despiertos caben en un círculo, y no en una esfera.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué el silicio guarda menos calor que el plomo a 100 K, por mol de átomos?
- Porque tiene menos átomos | La comparación es por mol.
+ Porque sus modos tienen frecuencias más altas, y muchos siguen congelados | Correcto.
- Porque no es un metal | Los electrones casi no cuentan a 100 K.
? ¿Qué cambió Debye respecto a Einstein?
- Usó la mecánica clásica | Los dos usan escalones de energía.
- Incluyó los electrones | Eso vino después, con Sommerfeld.
+ Dio a cada onda su frecuencia, empezando desde cero | Eso es. Son las ondas largas las que salvan el frío.
? En un gráfico de $C/T$ contra $T^2$, ¿qué indica una recta que pasa por el origen?
+ Que no hay electrones libres: es un aislante | Sí. El cruce es la parte electrónica.
- Que el cristal no vibra | Entonces la recta sería horizontal.
- Que la medida falló | Es lo que se espera del silicio puro.
:::
