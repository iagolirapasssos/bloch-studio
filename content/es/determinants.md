---
lead: Un solo número dice si una matriz puede deshacerse, cuánto estira los volúmenes y si un conjunto de vectores es independiente. El mismo número, escrito con orbitales en lugar de números, impide que dos electrones ocupen el mismo estado.
- calcular determinantes 2 × 2, 3 × 3 y mayores
- explicar el determinante como factor de volumen con signo
- usar las propiedades para evitar cuentas largas
- relacionar el determinante con el principio de Pauli
---
## Área con signo

Una matriz 2 × 2 lleva el cuadrado de lado 1 a un paralelogramo. Su área es el [[determinant]]:

:::eq det2

:::sim grid2d

Compara los ejemplos. La rotación tiene determinante 1: gira sin cambiar el área. La cizalla también, porque solo empuja. La reflexión tiene $-1$: el área es la misma, pero la letra F quedó al revés. En la proyección, el cuadrado se aplastó en un segmento, el área es cero y **no hay vuelta atrás**.

:::idea La pregunta que responde el determinante
$\det M \neq 0$ quiere decir, a la vez: $M$ tiene inversa, las columnas son independientes, el rango es máximo y $M\mathbf{x} = \mathbf{b}$ tiene una única solución. $\det M = 0$ lo niega todo de golpe.
:::

## Tres propiedades que lo definen todo

El determinante es la **única** función de las columnas que obedece tres reglas [@axler2024]:

- **Es lineal en cada columna.** Duplicar una columna duplica el volumen.
- **Cambia de signo cuando dos columnas intercambian su lugar.** Por eso es cero cuando dos columnas son iguales: intercambiarlas no cambia nada, y el único número igual a su opuesto es cero.
- **La identidad tiene determinante 1.** El cubo de lado 1 tiene volumen 1.

De ellas sale la fórmula general, una suma sobre todas las permutaciones $\pi$ de los números de 1 a $n$:

:::eq leibniz

El signo es $+1$ si la permutación se hace con un número par de intercambios y $-1$ si es impar. Para $n = 3$ son 6 términos. Para $n = 20$ son $2{,}4\times10^{18}$. Nadie lo calcula así, pero la fórmula reaparece entera en la física de los electrones.

## Cómo calcularlo

**Por cofactores**, para matrices pequeñas o con muchos ceros. Elige una fila, multiplica cada elemento por el determinante de lo que queda al tachar su fila y su columna, y alterna los signos $+\,-\,+$:

$$\begin{aligned}\det\begin{pmatrix}2&1&-1\\-3&-1&2\\-2&1&2\end{pmatrix} &= 2\begin{vmatrix}-1&2\\1&2\end{vmatrix} - 1\begin{vmatrix}-3&2\\-2&2\end{vmatrix} + (-1)\begin{vmatrix}-3&-1\\-2&1\end{vmatrix} \\ &= 2(-4) - (-2) - (-5) = -1\end{aligned}$$

**Por eliminación**, para todas las demás. Sumar a una fila un múltiplo de otra no cambia el determinante, intercambiar dos filas cambia el signo, y el determinante de una triangular es el producto de la diagonal:

:::check
En el capítulo {ch:linear-systems}, esta misma matriz se convirtió en una escalera con pivotes $2$, $\tfrac12$ y $-1$, sin intercambios. El producto es $-1$, igual que con los cofactores.
:::

## Qué hacer con productos y sumas

:::eq det-rules

La primera regla es casi obvia por geometría: si $B$ multiplica volúmenes por 3 y $A$ por 2, hacer las dos multiplica por 6. De ella salen las otras. La última merece atención: **no hay regla para la suma**, y $\det(A + B)$ no es $\det A + \det B$ [@hefferon].

:::steps Usar propiedades en vez de fuerza
1. Calcula $D = \det\begin{pmatrix}1&1&1\\a&b&c\\a^2&b^2&c^2\end{pmatrix}$.
? Es el determinante de Vandermonde. Aparece al ajustar un polinomio a puntos.
2. Si $a = b$, dos columnas quedan iguales y $D = 0$. Lo mismo vale para $a = c$ y $b = c$.
? Luego $D$ es divisible por $(b-a)$, por $(c-a)$ y por $(c-b)$.
3. $D$ tiene grado 3, y el producto de los tres factores también. Entonces $D = K(b-a)(c-a)(c-b)$.
? El término de la diagonal es $b\,c^2$, con coeficiente 1, y en el producto también aparece con 1. Luego $K = 1$.
:::

## Regla de Cramer y la inversa por cofactores

La solución de $A\mathbf{x} = \mathbf{b}$ puede escribirse solo con determinantes. Sea $A_i$ la matriz $A$ con la columna $i$ cambiada por $\mathbf{b}$:

:::eq cramer

La inversa también: $A^{-1} = C^T/\det A$, donde $C$ es la matriz de los cofactores. Son fórmulas excelentes para **demostrar** y pésimas para calcular: para $n = 10$, la eliminación es más de cien mil veces más rápida que Cramer por cofactores. Usa Cramer en 2 × 2, en 3 × 3 y cuando haya letras en vez de números.

:::deep Por qué funciona la regla de Cramer
Escribe $\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + \dots$, donde $\mathbf{a}_j$ son las columnas de $A$. Pon $\mathbf{b}$ en lugar de la columna 1 y usa la linealidad:

$$\det(\mathbf{b}, \mathbf{a}_2, \dots) = x_1\det(\mathbf{a}_1, \mathbf{a}_2, \dots) + x_2\det(\mathbf{a}_2, \mathbf{a}_2, \dots) + \dots = x_1\det A$$

Todos los términos menos el primero tienen dos columnas iguales y se anulan.
:::

## El determinante y los electrones

Aquí las matemáticas se encuentran con la química. Intercambiar dos electrones tiene que invertir el signo de la función de onda, y eso es el [[pauli-principle]]. El determinante lo hace gratis. Heisenberg y Dirac ya lo habían escrito en 1926. En 1929, John Slater hizo del determinante la herramienta para varios electrones, y se quedó con su nombre [@slater1929]:

:::eq slater2

Cada fila es un electrón, cada columna es un orbital. Intercambiar los electrones intercambia las filas, y el signo cambia. Poner los dos en el mismo orbital hace dos columnas iguales, y la función de onda es cero: la situación no existe. El capítulo {ch:identical-particles} usa esto todo el tiempo.

El volumen de la celda de un cristal también es un determinante, con los tres vectores de la red en las columnas: $V_c = |\det(\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3)|$.

## Ejercicios

1. Una matriz 3 × 3 tiene determinante 5. ¿Cuál es el de $2A$? ¿Y el de $A^{-1}$?
2. Muestra que una matriz ortogonal tiene determinante $\pm1$.
3. Los vectores primitivos de la red fcc son $\frac{a}{2}(0,1,1)$, $\frac{a}{2}(1,0,1)$ y $\frac{a}{2}(1,1,0)$. ¿Cuál es el volumen de la celda?

:::deep Respuestas
1. $2^3\cdot5 = 40$, porque cada una de las tres columnas se duplica. El de la inversa es $1/5$.
2. De $M^TM = I$ sale $(\det M)^2 = 1$. El signo $+$ es de una rotación, y el $-$, de una reflexión, sola o combinada con una rotación, como la inversión.
3. El determinante de los enteros vale 2, y el factor es $(a/2)^3$. Luego $V = a^3/4$: un cuarto del cubo, como se espera de cuatro puntos por cubo.
:::

## Prueba lo que quedó

:::quiz
? $\det A = 0$. ¿Qué se puede decir de $A\mathbf{x} = \mathbf{0}$?
- No tiene solución | El vector nulo siempre es solución.
- Solo tiene la solución nula | Eso vale cuando el determinante no es cero.
+ Tiene infinitas soluciones | Correcto. Es la condición que da las energías en cuántica.
? ¿Qué le hace al determinante intercambiar dos filas?
+ Cambia el signo | Eso es. Es la misma regla que obedece el intercambio de dos electrones.
- Nada | Eso ocurre al sumar a una fila un múltiplo de otra.
- Lo anula | Cero exigiría filas dependientes.
? $\det A = 2$ y $\det B = 3$, matrices 2 × 2. ¿Cuánto vale $\det(A + B)$?
- 5 | El determinante no respeta sumas.
- 6 | Ese es el del producto AB.
+ No se puede saber | Sí. Depende de las matrices, y no solo de sus determinantes.
:::
