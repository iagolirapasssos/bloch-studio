---
lead: Hasta aquí, los vectores no tenían longitud ni ángulo. El producto interno da las dos cosas, y con él vienen la proyección, los mínimos cuadrados y las matrices unitarias. Es también lo que convierte un estado cuántico en probabilidades.
- calcular productos internos reales y complejos
- construir una base ortonormal por Gram-Schmidt
- proyectar y resolver sistemas con más ecuaciones que incógnitas
- decir por qué las matrices unitarias conservan la probabilidad
---
## Longitud y ángulo

El [[inner-product]] de dos vectores es un número. Con componentes complejas, las del primero entran conjugadas:

:::eq inner

La conjugación no es un adorno. Sin ella, el vector $(1, i)$ tendría "longitud" $1 + i^2 = 0$. Con ella, $\langle v|v\rangle = |1|^2 + |i|^2 = 2$, siempre positivo. La notación $\langle u|v\rangle$ es la de Dirac, y el capítulo {ch:dirac-notation} explica de dónde viene.

Tres reglas definen un producto interno en cualquier espacio vectorial [@zw805la]: es lineal en el segundo vector, cambiar el orden conjuga el resultado, $\langle v|u\rangle = \langle u|v\rangle^*$, y $\langle v|v\rangle$ es positivo, y cero solo para el vector nulo. La longitud, o [[norm]], es $\|v\| = \sqrt{\langle v|v\rangle}$. Dos vectores son [[orthogonal|ortogonales]] cuando $\langle u|v\rangle = 0$.

:::eq schwarz

La desigualdad de Schwarz dice que el coseno del ángulo no pasa de 1, en ninguna dimensión. De ella sale el principio de incertidumbre.

:::deep Prueba de la desigualdad de Schwarz
Quita de $v$ la parte que apunta en la dirección de $u$: $w = v - \dfrac{\langle u|v\rangle}{\langle u|u\rangle}\,u$. Entonces $\langle u|w\rangle = 0$, y el cuadrado de la longitud de $w$ no puede ser negativo:

$$0 \le \langle w|w\rangle = \langle v|v\rangle - \frac{|\langle u|v\rangle|^2}{\langle u|u\rangle}$$

Multiplica por $\langle u|u\rangle$. La igualdad solo ocurre cuando $w = 0$, es decir, cuando los vectores son paralelos.
:::

## Bases ortonormales

Una base es [[orthonormal]] cuando cada vector tiene longitud 1 y es perpendicular a los demás: $\langle e_i|e_j\rangle = \delta_{ij}$. La ganancia es enorme. En una base cualquiera, hallar las componentes exige resolver un sistema. En una ortonormal, basta un producto interno por componente:

:::eq expansion

Para fabricar una base así a partir de cualquier otra, se usa el proceso de [[gram-schmidt]]: quita de cada vector su sombra sobre los anteriores y normaliza lo que quede [@axler2024].

:::steps Gram-Schmidt con tres vectores
1. Empieza con $a_1 = (1, 1, 0)$, $a_2 = (1, 0, 1)$ y $a_3 = (0, 1, 1)$. El primero solo hay que normalizarlo: $e_1 = (1, 1, 0)/\sqrt2$.
? La longitud es $\sqrt{1 + 1 + 0} = \sqrt2$.
2. $\langle e_1|a_2\rangle = 1/\sqrt2$. Quita la sombra: $a_2 - \tfrac12(1, 1, 0) = (\tfrac12, -\tfrac12, 1)$, y normaliza: $e_2 = (1, -1, 2)/\sqrt6$.
? Comprueba: $(1, 1, 0)\cdot(1, -1, 2) = 0$.
3. De $a_3$, quita las sombras sobre $e_1$ y $e_2$: queda $(-\tfrac23, \tfrac23, \tfrac23)$, y $e_3 = (-1, 1, 1)/\sqrt3$.
? $a_3 - \tfrac12(1,1,0) - \tfrac16(1,-1,2) = (-\tfrac23, \tfrac23, \tfrac23)$. Es perpendicular a los dos.
:::

Guardar los factores usados da la factorización $A = QR$: $Q$ tiene las columnas ortonormales, y $R$ es triangular. Los programas de DFT lo hacen en cada paso con las funciones de onda, y en sistemas grandes es una de las partes más caras de la cuenta [@polizzi2019].

## Proyectar

:::sim project

Busca con la vista el punto de la recta más cercano a $v$. Es la sombra, y lo que sobra es perpendicular a la recta. En símbolos, la sombra es $e\,\langle e|v\rangle$. Si quitas la $v$, queda la matriz que proyecta:

:::eq projector

Es una columna por una fila: un número se vuelve una matriz solo por cambiar el orden. Proyectar dos veces es lo mismo que proyectar una, y por eso $P^2 = P$. Para proyectar en un subespacio con base ortonormal $e_1, \dots, e_k$, suma los proyectores. Si la base es la de todo el espacio, la suma es la identidad:

:::eq completeness

Esta es la [[completeness|relación de completitud]]. Permite meter una identidad en medio de cualquier cuenta, y es el truco más usado de la mecánica cuántica.

## Más ecuaciones que incógnitas

Mediste 15 puntos y quieres una recta. Son 15 ecuaciones y 2 incógnitas, y no hay solución. Pregunta entonces por la mejor aproximación: la que deja el error $\|A\mathbf{x} - \mathbf{b}\|$ lo más pequeño posible. ¡Es una proyección! El error tiene que ser perpendicular a todas las columnas de $A$, es decir, $A^T(\mathbf{b} - A\mathbf{x}) = \mathbf{0}$:

:::eq normal-eq

:::sim fitpoly

:::steps Una recta por tres puntos
1. Los puntos son $(0, 6)$, $(1, 0)$ y $(2, 0)$. Queremos $y = c + dx$. Entonces $A = \begin{pmatrix}1&0\\1&1\\1&2\end{pmatrix}$ y $\mathbf{b} = (6, 0, 0)$.
? Cada fila de $A$ es un punto: 1 para la constante y $x$ para la pendiente.
2. $A^TA = \begin{pmatrix}3&3\\3&5\end{pmatrix}$ y $A^T\mathbf{b} = \begin{pmatrix}6\\0\end{pmatrix}$.
? El sistema 3 × 2 sin solución se volvió uno 2 × 2 con solución.
3. Resolviendo, $c = 5$ y $d = -3$. La recta es $y = 5 - 3x$, y los errores son $1$, $-2$ y $1$.
? El vector $(1, -2, 1)$ es perpendicular a las columnas $(1, 1, 1)$ y $(0, 1, 2)$. Comprueba: $1 - 2 + 1 = 0$ y $0 - 2 + 2 = 0$.
:::

:::care Errar poco en los puntos no es acertar
Sube el grado del polinomio hasta 14. El error en los puntos va a cero, y la curva enloquece entre ellos. El error frente a la curva verdadera tiene un mínimo cerca del grado 3, que es el grado con que se generaron los puntos. Es el [[overfitting]], y aparece igual al ajustar parámetros de tight binding.
:::

## Matrices unitarias

Una matriz es [[unitary]] cuando $U^\dagger U = I$. Sus columnas forman una base ortonormal, y la inversa sale gratis: es la adjunta. La propiedad que interesa es esta:

:::eq unitary-keeps

No cambian ni las longitudes ni los ángulos. Si $|\psi|^2$ es una probabilidad, todo cambio que la naturaleza hace en un estado aislado tiene que ser unitario; si no, la suma de las probabilidades dejaría de ser 1. Las rotaciones son el caso real.

## Ejercicios

1. Calcula $\langle u|v\rangle$ y $\langle v|u\rangle$ para $u = (1, i)$ y $v = (2, 1)$.
2. Escribe el proyector en la dirección $(1, i)/\sqrt2$.
3. Si $P$ es un proyector, ¿qué es $I - P$?

:::deep Respuestas
1. $\langle u|v\rangle = 1\cdot2 + (-i)\cdot1 = 2 - i$. El otro es el conjugado, $2 + i$.
2. $\frac12\begin{pmatrix}1\\i\end{pmatrix}\begin{pmatrix}1&-i\end{pmatrix} = \frac12\begin{pmatrix}1&-i\\i&1\end{pmatrix}$. La traza es 1.
3. También es un proyector, en el subespacio perpendicular: $(I - P)^2 = I - 2P + P^2 = I - P$.
:::

## Prueba lo que quedó

:::quiz
? ¿Cuál es la longitud del vector $(3, 4i)$?
+ 5 | Correcto: $\sqrt{9 + 16}$, porque $|4i|^2 = 16$.
- $\sqrt{-7}$ | Eso olvida conjugar.
- 7 | Las longitudes no se suman así.
? En la solución de mínimos cuadrados, el vector de errores es
- cero | Solo si los puntos ya estuvieran en la curva.
+ perpendicular a todas las columnas de A | Eso es. Es la condición de proyección.
- paralelo a b | El error es lo que queda de b después de la proyección.
? ¿Por qué la evolución de un estado cuántico aislado es unitaria?
- Porque la matriz es pequeña | El tamaño no importa.
- Porque las energías son reales | Eso es consecuencia de que H sea hermítica.
+ Porque la probabilidad total tiene que seguir siendo 1 | Sí. Solo las unitarias conservan la norma de todo vector.
:::
