---
lead: Una transformación lineal es una acción, y la matriz es la descripción de esa acción en una base. Cambiar la base cambia la matriz sin cambiar la acción. Este capítulo separa las dos cosas, muestra qué borra una transformación y qué alcanza, y da la fórmula que usarás para diagonalizarlo todo.
- escribir la matriz de una transformación en cualquier base
- hallar el núcleo y la imagen de una matriz
- usar el teorema del núcleo y la imagen
- cambiar de base y decir qué no cambia
---
## La acción y su descripción

Una [[linear-map|transformación lineal]] $T$ lleva vectores a vectores y respeta las combinaciones: $T(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha T\mathbf{u} + \beta T\mathbf{v}$. "Girar 30°" es una. "Derivar" es otra, porque la derivada de una suma es la suma de las derivadas.

Para obtener la matriz, elige una base y pregunta adónde va cada uno de sus vectores. La respuesta, escrita en la misma base, es una columna.

:::steps La derivada es una matriz
1. En el espacio de los polinomios de grado hasta 2, usa la base $\{1, x, x^2\}$. El polinomio $5 + 4x + 3x^2$ es el vector $(5, 4, 3)$.
? Elegida la base, un polinomio se convierte en una lista de números.
2. Deriva cada vector de la base: $1 \to 0$, $x \to 1$, $x^2 \to 2x$. Las columnas son $(0,0,0)$, $(1,0,0)$ y $(0,2,0)$.
? Columna $j$ = destino del vector $j$ de la base, siempre.
3. Luego $D = \begin{pmatrix}0&1&0\\0&0&2\\0&0&0\end{pmatrix}$, y $D\begin{pmatrix}5\\4\\3\end{pmatrix} = \begin{pmatrix}4\\6\\0\end{pmatrix}$, que es $4 + 6x$.
? Correcto: la derivada de $5 + 4x + 3x^2$ es $4 + 6x$. Y $D^3 = 0$, porque derivar tres veces lo borra todo.
:::

En mecánica cuántica, el momento es un operador que deriva, y la energía cinética es un operador que deriva dos veces. Una vez elegida una base, los dos se vuelven matrices con esta misma receta.

## Lo que se borra y lo que se alcanza

Dos subespacios resumen una transformación.

- El [[null-space]] es el conjunto de vectores llevados a cero. Es la información que la matriz **pierde**.
- La [[range-space]] es el conjunto de todo lo que sale. Es lo generado por las columnas, y su dimensión es el [[rank]].

Las dos dimensiones se completan, y esta cuenta es el teorema central del tema [@axler2024; @zw805la]:

:::eq rank-nullity

Léelo como una ley de conservación: cada dimensión de entrada o sobrevive en la salida, o se borra. En el ejemplo de la derivada, $3 = 1 + 2$: se borran las constantes, y sale todo polinomio de grado hasta 1.

:::deep Prueba
Toma una base $\mathbf{u}_1, \dots, \mathbf{u}_k$ del núcleo y complétala hasta una base de todo el espacio, con $\mathbf{w}_1, \dots, \mathbf{w}_r$. Entonces $k + r = n$.

Los vectores $M\mathbf{w}_j$ generan la imagen, porque los $M\mathbf{u}_i$ son cero. Y son independientes: si $\sum c_jM\mathbf{w}_j = \mathbf{0}$, entonces $\sum c_j\mathbf{w}_j$ está en el núcleo, luego es combinación de los $\mathbf{u}$. Como juntos forman una base, todos los $c_j$ son cero. Por tanto la imagen tiene dimensión $r$.
:::

## Los cuatro subespacios

Toda matriz real $m \times n$ de rango $r$ organiza dos espacios, el de entrada y el de salida, en dos partes perpendiculares cada uno. Con números complejos, cambia $M^T$ por $M^\dagger$. Gilbert Strang lo llama el teorema fundamental del álgebra lineal [@strang1993]:

| Subespacio | Vive en | Dimensión | Perpendicular a |
| --- | --- | --- | --- |
| espacio de las filas | entrada | $r$ | núcleo |
| núcleo | entrada | $n - r$ | espacio de las filas |
| espacio de las columnas | salida | $r$ | núcleo de $M^T$ |
| núcleo de $M^T$ | salida | $m - r$ | espacio de las columnas |

La primera perpendicularidad es inmediata: $M\mathbf{x} = \mathbf{0}$ dice que cada fila por $\mathbf{x}$ da cero. Y la tabla esconde una sorpresa: el número de filas independientes siempre es igual al de columnas independientes.

:::idea Núcleo y átomos que sobran
En una red con $N_A$ átomos de un tipo y $N_B$ del otro, en la que cada átomo solo salta al tipo opuesto y todos tienen la misma energía, tomada como cero, el hamiltoniano se resume en un bloque $N_A \times N_B$ y su adjunta. Por el teorema, sobran al menos $|N_A - N_B|$ estados de energía cero. Así ganó su estado la vacante del grafeno, del capítulo {ch:tb-beyond}: quitar un átomo desequilibra la cuenta en 1.
:::

## Cambiar de base

Pon los vectores de la base nueva en las columnas de una matriz $B$. Entonces $B$ traduce de lo nuevo a lo viejo: si $\mathbf{c}$ son las componentes nuevas, $\mathbf{v} = B\mathbf{c}$. Para aplicar $M$ a un vector escrito en la base nueva, traduce, aplica y traduce de vuelta:

:::eq similarity

Léelo de derecha a izquierda. Dos matrices unidas así son [[similar-matrices|semejantes]]: son la misma acción vista desde dos lugares.

:::steps Una base en la que la matriz queda diagonal
1. Toma $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ y la base $(1, 1)$, $(1, -1)$. Entonces $B = \begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
? Los vectores de la base nueva son las columnas.
2. $\det B = -2$, y $B^{-1} = \tfrac12\begin{pmatrix}1&1\\1&-1\end{pmatrix}$.
? Es la fórmula 2 × 2: intercambia la diagonal, invierte los signos, divide por $-2$.
3. $MB = \begin{pmatrix}3&1\\3&-1\end{pmatrix}$, y $B^{-1}MB = \begin{pmatrix}3&0\\0&1\end{pmatrix}$.
? Vista desde esta base, la matriz solo estira cada eje. Hallar bases así es el tema del capítulo de autovalores.
:::

Lo que **no** cambia con la base es lo que tiene sentido físico: la [[trace]], el [[determinant]], el [[rank]] y los [[eigenvalue|autovalores]]. La prueba de la traza cabe en una línea: $\mathrm{tr}(B^{-1}MB) = \mathrm{tr}(MBB^{-1}) = \mathrm{tr}\,M$.

:::care Vectores y matrices cambian de maneras distintas
Las componentes de un vector cambian con $B^{-1}$, y la matriz, con $B^{-1}$ de un lado y $B$ del otro. Confundir $B$ con $B^{-1}$ es el error más común en los cambios de base. La prueba rápida: aplicada a la primera columna de la identidad, $B$ tiene que devolver el primer vector de la base nueva, escrito en la vieja.
:::

## Ejercicios

1. Halla el núcleo de $\begin{pmatrix}1&2&1\\2&5&3\\1&3&2\end{pmatrix}$.
2. Una matriz 4 × 7 tiene rango 4. ¿Cuántas dimensiones borra?
3. Escribe la matriz de la rotación de 90° en la base $(1, 1)$, $(1, -1)$.

:::deep Respuestas
1. La recta generada por $(1, -1, 1)$. La matriz tiene rango 2, y $3 - 2 = 1$.
2. Tres: $7 - 4$.
3. La rotación lleva $(1,1)$ a $(-1, 1) = -\mathbf{b}_2$ y $(1,-1)$ a $(1, 1) = \mathbf{b}_1$. La matriz es $\begin{pmatrix}0&1\\-1&0\end{pmatrix}$. La traza sigue siendo 0 y el determinante sigue siendo 1.
:::

## Prueba lo que quedó

:::quiz
? Una matriz 5 × 5 tiene un núcleo de dimensión 2. ¿Cuál es su rango?
+ 3 | Correcto. Las dos dimensiones suman 5.
- 2 | Esa es la dimensión de lo que se borra.
- 5 | Solo si el núcleo fuera únicamente el cero.
? ¿Cuál de estas magnitudes depende de la base?
- La traza | Es invariante.
- El determinante | También es invariante.
+ El elemento $M_{12}$ | Eso es. Cambia con la elección, y por eso no se mide directamente.
? ¿Qué hay en las columnas de la matriz de cambio de base $B$?
- Los vectores de la base vieja escritos en la nueva | Esa es la inversa.
+ Los vectores de la base nueva escritos en la vieja | Sí. Por eso $\mathbf{v} = B\mathbf{c}$.
- Los autovalores | Aparecen en la matriz transformada, si la base es la correcta.
:::
