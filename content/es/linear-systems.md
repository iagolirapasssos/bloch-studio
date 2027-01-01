---
lead: Hallar las corrientes de un circuito, las fuerzas en un puente o los coeficientes de un orbital es siempre la misma tarea: resolver un sistema de ecuaciones lineales. Aquí aprendes a escribirlo como una sola ecuación matricial, a resolverlo a mano y a decir, antes de terminar, si la solución existe.
- escribir un sistema como $A\mathbf{x} = \mathbf{b}$
- resolver por eliminación de Gauss
- prever por el rango si hay una, ninguna o infinitas soluciones
- resolver ecuaciones en las que la incógnita es una matriz
---
## Muchas ecuaciones en una sola

Este sistema tiene tres ecuaciones y tres incógnitas:

$$\begin{aligned} 2x + y - z &= 8\\ -3x - y + 2z &= -11\\ -2x + y + 2z &= -3 \end{aligned}$$

Separa los coeficientes, las incógnitas y el lado derecho, y se vuelve una línea:

:::eq axb

Hay dos maneras de mirarlo [@strang]. **Por filas**, cada ecuación es un plano, y la solución es el punto donde se cruzan los tres planos. **Por columnas**, la pregunta es: ¿qué combinación de las columnas de $A$ da $\mathbf{b}$? La segunda es la más útil. Dice enseguida que **existe solución exactamente cuando $\mathbf{b}$ está en lo generado por las columnas**.

## Eliminación de Gauss

Tres operaciones sobre las filas no cambian la solución: intercambiar dos filas, multiplicar una fila por un número distinto de cero y sumar a una fila un múltiplo de otra [@hefferon]. Con ellas, convierte la matriz en una escalera, con ceros debajo. Después sube resolviendo.

:::sim elim

:::steps El sistema de arriba, a mano
1. Escribe la matriz ampliada $\left(\begin{array}{rrr|r}2&1&-1&8\\-3&-1&2&-11\\-2&1&2&-3\end{array}\right)$.
? Las letras no participan en la cuenta. Solo importan los números, cada uno en su sitio.
2. Suma 3/2 de la fila 1 a la fila 2, y suma la fila 1 a la fila 3: $\left(\begin{array}{rrr|r}2&1&-1&8\\0&\tfrac12&\tfrac12&1\\0&2&1&5\end{array}\right)$.
? El número 2 de la esquina es el primer [[pivot]]. Los factores se eligieron para anular lo que está debajo.
3. Resta 4 veces la fila 2 de la fila 3: $\left(\begin{array}{rrr|r}2&1&-1&8\\0&\tfrac12&\tfrac12&1\\0&0&-1&1\end{array}\right)$.
? La escalera está lista. La última fila tiene una sola incógnita.
4. Sube: $z = -1$; $\tfrac12y + \tfrac12z = 1$ da $y = 3$; $2x + y - z = 8$ da $x = 2$.
? Se llama sustitución hacia atrás. Compruébalo con la segunda ecuación original: $-6 - 3 - 2 = -11$.
:::

En la simulación, abre "Pivote cero". El primer elemento es 0, y no se puede dividir por él. La salida es cambiar de fila. Los programas siempre cambian, eligiendo el mayor número de la columna, porque un pivote minúsculo amplifica los errores de redondeo.

:::care Un pivote pequeño arruina la cuenta
Resuelve $10^{-4}x + y = 1$ y $x + y = 2$ guardando solo tres cifras. La respuesta correcta es $x \approx 1$ e $y \approx 1$. Usando $10^{-4}$ como pivote, el factor es $10^4$, la segunda fila queda $-10^4y = -10^4$, sale $y = 1$ y, volviendo, $x = 0$. Un error del 100%. Si se intercambian antes las filas, todo sale bien.
:::

## Una, ninguna o infinitas

El número de pivotes es el [[rank]] de la matriz, $r$. Cuenta cuántas ecuaciones dicen algo nuevo y, junto con el lado derecho, lo decide todo:

| Situación | Señal en la escalera | Soluciones |
| --- | --- | --- |
| rango igual al número de incógnitas, sin contradicción | un pivote en cada columna | una |
| fila $0 = c$, con $c \neq 0$ | el lado derecho contradice las filas | ninguna |
| columnas sin pivote, sin contradicción | $n - r$ incógnitas libres | infinitas |

Compara "Infinitas" y "Ninguna" en la simulación: la matriz es la misma, y solo el último número del lado derecho cambia de 5 a 6.

Cuando hay infinitas soluciones, siempre tienen la misma forma: **una solución particular más todas las soluciones de $A\mathbf{x} = \mathbf{0}$** [@strang1993].

:::eq general-solution

:::check
En el caso "Infinitas", la escalera final dice $x - z = 2$ e $y + z = 1$. Con $z$ libre, $(x, y, z) = (2, 1, 0) + z\,(1, -1, 1)$. El vector $(1, -1, 1)$ resuelve el sistema con ceros en el lado derecho. Compruébalo en la primera fila: $1 - 2 + 1 = 0$.
:::

:::idea El sistema con cero a la derecha es el que importa en cuántica
$A\mathbf{x} = \mathbf{0}$ siempre tiene la solución $\mathbf{x} = \mathbf{0}$, que no sirve de nada. Solo tiene otra si $A$ no tiene inversa. La ecuación de Schrödinger en forma matricial es $(H - E)\mathbf{c} = \mathbf{0}$, así que las energías permitidas son los valores de $E$ que **estropean** la matriz $H - E$. El capítulo {ch:eigenvalues} parte de ahí.
:::

## Resolver sin invertir

Si $A$ tiene inversa, la solución es $\mathbf{x} = A^{-1}\mathbf{b}$. En el papel queda bien. En la práctica casi nunca se calcula la inversa, porque cuesta más y se equivoca más. Lo que se guarda son los pasos de la eliminación. Forman dos matrices triangulares:

:::eq lu

$U$ es la escalera. $L$ guarda los factores usados, con 1 en la diagonal. Para nuestro sistema:

$$\begin{pmatrix}2&1&-1\\-3&-1&2\\-2&1&2\end{pmatrix} = \begin{pmatrix}1&0&0\\-\tfrac32&1&0\\-1&4&1\end{pmatrix}\begin{pmatrix}2&1&-1\\0&\tfrac12&\tfrac12\\0&0&-1\end{pmatrix}$$

Con $L$ y $U$ listas, cada lado derecho nuevo cuesta solo dos sustituciones: baja en $L\mathbf{y} = \mathbf{b}$, sube en $U\mathbf{x} = \mathbf{y}$. Factorizar cuesta cerca de $\tfrac23n^3$ operaciones, y cada solución, cerca de $2n^2$. Para $n = 1000$, son 670 millones contra 2 millones.

## Ecuaciones en las que la incógnita es una matriz

El mismo razonamiento resuelve ecuaciones con matrices enteras. La regla es una sola: **multiplica siempre por el mismo lado, en los dos miembros**.

| Ecuación | Solución | Cuidado |
| --- | --- | --- |
| $AX = B$ | $X = A^{-1}B$ | $BA^{-1}$ está mal |
| $XA = B$ | $X = BA^{-1}$ | es $A^TX^T = B^T$ disfrazada |
| $AXB = C$ | $X = A^{-1}CB^{-1}$ | cada inversa de su lado |
| $X = A + BX$ | $X = (I - B)^{-1}A$ | junta las $X$ a la izquierda |
| $AX + XB = C$ | sistema de $n^2$ ecuaciones (Sylvester) | no se puede aislar $X$ |

:::steps Resolver $AX = B$ y hallar la inversa
1. Toma $A = \begin{pmatrix}1&2\\3&5\end{pmatrix}$ y busca $X$ con $AX = I$. Escribe $\left(\begin{array}{rr|rr}1&2&1&0\\3&5&0&1\end{array}\right)$.
? Son dos sistemas con la misma matriz. Las dos columnas de la derecha avanzan juntas en la eliminación.
2. Fila 2 menos 3 veces la fila 1: $\left(\begin{array}{rr|rr}1&2&1&0\\0&-1&-3&1\end{array}\right)$.
? El pivote $-1$ muestra que la matriz tiene inversa.
3. Cambia el signo de la fila 2 y réstala dos veces de la fila 1: $\left(\begin{array}{rr|rr}1&0&-5&2\\0&1&3&-1\end{array}\right)$.
? Cuando la izquierda se vuelve la identidad, la derecha es la inversa. La fórmula 2 × 2 da lo mismo, con determinante $-1$.
:::

## Un circuito, del dibujo a la respuesta

Dos mallas comparten una resistencia de $2\ \Omega$. La primera tiene además $4\ \Omega$ y una batería de $10\ \mathrm{V}$. La segunda tiene además $3\ \Omega$ y una batería de $5\ \mathrm{V}$ en sentido contrario a la corriente. La ley de mallas da

$$\begin{pmatrix}6&-2\\-2&5\end{pmatrix}\begin{pmatrix}I_1\\I_2\end{pmatrix} = \begin{pmatrix}10\\-5\end{pmatrix} \;\Rightarrow\; \begin{pmatrix}I_1\\I_2\end{pmatrix} = \frac{1}{26}\begin{pmatrix}5&2\\2&6\end{pmatrix}\begin{pmatrix}10\\-5\end{pmatrix} = \begin{pmatrix}1{,}54\\-0{,}38\end{pmatrix}\ \mathrm{A}$$

El signo negativo solo dice que la segunda corriente va al revés de lo supuesto. Fíjate en la forma de la matriz: en la diagonal, la suma de las resistencias de cada malla; fuera de ella, la resistencia compartida, con el signo cambiado. Es simétrica. El hamiltoniano de una molécula tiene el mismo aspecto, con energías de átomos en la diagonal y enlaces fuera de ella.

```python
import numpy as np, scipy.linalg as la
A = np.array([[2., 1, -1], [-3, -1, 2], [-2, 1, 2]])
b = np.array([8., -11, -3])
print(np.linalg.solve(A, b))          # [ 2.  3. -1.]
fator = la.lu_factor(A)               # fatora uma vez
print(la.lu_solve(fator, b))          # e reusa para cada b
print(np.linalg.matrix_rank(A))       # 3
```

## Ejercicios

1. ¿Para qué valor de $k$ el sistema $x + 2y = 3$, $2x + ky = 7$ no tiene solución?
2. Resuelve $x + y + z = 6$, $y + z = 5$, $x - z = -2$.
3. Despeja $X$ en $2X + AX = B$.

:::deep Respuestas
1. $k = 4$. La eliminación da $(k - 4)y = 1$, imposible cuando $k = 4$.
2. Primera menos segunda: $x = 1$. Tercera: $z = 3$. Segunda: $y = 2$.
3. $X = (2I + A)^{-1}B$. El número 2 se convierte en $2I$, porque no se suma un número con una matriz.
:::

## Prueba lo que quedó

:::quiz
? Un sistema tiene 5 incógnitas y rango 3, sin contradicción. ¿Cuántas incógnitas quedan libres?
+ 2 | Correcto. Son 5 − 3.
- 3 | Ese es el número de pivotes.
- Ninguna | Haría falta rango 5.
? Vas a resolver $A\mathbf{x} = \mathbf{b}$ para mil vectores $\mathbf{b}$. ¿Qué hacer?
- Rehacer la eliminación mil veces | Se recalcularían los mismos factores.
+ Factorizar A = LU una vez y hacer dos sustituciones por vector | Eso es. La parte cara se hace una sola vez.
- Calcular la inversa, que es más precisa | Cuesta más y suele ser menos precisa.
? En $XA = B$, con $A$ invertible, ¿quién es $X$?
- $A^{-1}B$ | Eso resuelve $AX = B$.
+ $BA^{-1}$ | Sí. La $A$ está a la derecha, y la inversa entra por la derecha.
- $B/A$ | La división de matrices no está definida, porque el lado importa.
:::
