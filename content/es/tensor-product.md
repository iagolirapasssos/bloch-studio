---
lead: Dos electrones no viven en dos espacios lado a lado. Viven en un solo espacio, mucho mayor, hecho del producto de los dos. Aquí nacen el entrelazamiento, la tabla de verdad de la computadora cuántica y la razón por la que la física de muchos electrones es tan difícil.
- calcular productos de Kronecker de vectores y matrices
- montar el hamiltoniano de dos sistemas juntos
- reconocer un estado entrelazado por la SVD
- calcular una traza parcial
---
## Bras: los vectores que miden

Antes del producto, una idea corta que la notación de Dirac usa todo el tiempo. Una fila de números es una máquina que recibe una columna y devuelve un número. El conjunto de esas máquinas lineales es el [[dual-space]], y tiene la misma dimensión que el original [@zw805bk].

Con un producto interno, cada vector gana su máquina: la columna $|v\rangle$ se vuelve la fila $\langle v|$, con los números conjugados, y aplicarla a $|w\rangle$ es calcular $\langle v|w\rangle$. En materia condensada, el par más famoso son los vectores de la red directa y los de la [[reciprocal-lattice|red recíproca]]: uno es el dual del otro.

## Juntar dos sistemas

Una moneda tiene dos resultados. Dos monedas tienen cuatro: CC, CX, XC, XX. Los números de posibilidades **se multiplican**. Con los espacios vectoriales es igual: si el primer sistema tiene base $e_i$, con $m$ vectores, y el segundo $f_j$, con $n$, el [[tensor-product]] tiene base $e_i \otimes f_j$, con $mn$ [@axler2024].

En números, se usa el producto de Kronecker: cada elemento de la primera matriz se multiplica por la segunda matriz entera.

:::eq kron

:::steps Dos vectores y dos matrices
1. $\begin{pmatrix}1\\2\end{pmatrix}\otimes\begin{pmatrix}3\\4\end{pmatrix} = \begin{pmatrix}1\cdot3\\1\cdot4\\2\cdot3\\2\cdot4\end{pmatrix} = \begin{pmatrix}3\\4\\6\\8\end{pmatrix}$.
? El orden importa: cambiar los dos da $(3, 6, 4, 8)$.
2. $\sigma_z \otimes I = \mathrm{diag}(1, 1, -1, -1)$ e $I \otimes \sigma_z = \mathrm{diag}(1, -1, 1, -1)$.
? La primera mide el primer espín e ignora el segundo. La segunda hace lo contrario.
3. Su producto es $\sigma_z \otimes \sigma_z = \mathrm{diag}(1, -1, -1, 1)$.
? Vale $+1$ cuando los espines coinciden: es la energía del modelo de Ising, con el signo contrario.
:::

Tres reglas bastan para casi todo:

:::eq kron-rules

La primera dice que cada matriz actúa en su lado. La última dice por qué dos partes que no interactúan tienen energías que se suman: si $H = H_1 \otimes I + I \otimes H_2$, los autovalores son $E_i + E'_j$.

:::idea Una red cuadrada es un producto
El electrón que salta en una red cuadrada puede moverse en $x$ o en $y$, sin que un movimiento estorbe al otro. La matriz es $H = T \otimes I + I \otimes T$, con $T$ la matriz de la cadena. Las energías son sumas: $E = 2t\cos k_xa + 2t\cos k_ya$. Acabas de resolver un cristal de dos dimensiones con una cuenta de una.
:::

## Estados que no se separan

No todo vector de $V \otimes W$ es un producto $a \otimes b$. Un producto tiene $m + n - 1$ números libres, y el espacio tiene $mn$. La mayoría de los estados son sumas de productos y no pueden escribirse de otra manera. Están [[entanglement|entrelazados]].

La prueba usa lo que ya sabes. Ordena los coeficientes $c_{ij}$ en una matriz y calcula la [[svd]]. El resultado es la descomposición de Schmidt [@tongtqm5]:

:::eq schmidt

Si solo un $\sigma$ es distinto de cero, el estado es un producto. Si hay dos o más, hay entrelazamiento, y es máximo cuando todos son iguales.

:::check
Para $\tfrac{1}{\sqrt2}(|00\rangle + |11\rangle)$, la matriz es $\tfrac{1}{\sqrt2}\begin{pmatrix}1&0\\0&1\end{pmatrix}$, con $\sigma = 0{,}71$ y $0{,}71$: entrelazamiento máximo. Para $\tfrac12(|00\rangle + |01\rangle + |10\rangle + |11\rangle)$, la matriz es $\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix}$, de rango 1: es solo $\tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$ dos veces, sin ningún entrelazamiento.
:::

## Mirar solo una parte

Si solo tienes acceso al primer sistema, suma sobre todos los estados del segundo. Es la [[partial-trace]]:

:::eq partial-trace-eq

Con el estado entrelazado de antes queda $\tfrac12I$: la mitad de probabilidad para cada resultado, sea cual sea la dirección de la medida. El par está en un estado perfectamente definido, y cada miembro, visto solo, parece puro azar. El capítulo {ch:density-matrix} saca de ahí la entropía de entrelazamiento.

## La pared exponencial

Diez espines piden $2^{10} = 1024$ números. Cincuenta piden $2^{50} \approx 10^{15}$, que no caben en la memoria de una supercomputadora común: a 16 bytes cada uno, son 18 petabytes. Con 300 habría más coeficientes que átomos en el universo visible.

Toda la parte de DFT de este libro, que empieza en {ch:many-body}, existe para rodear esa pared: en vez de la función de onda de todos los electrones, se usa la densidad, que vive en el espacio común de tres dimensiones.

## Ejercicios

1. Calcula $\sigma_x \otimes \sigma_x$ y di qué hace con $|00\rangle$.
2. ¿El estado $\tfrac{1}{\sqrt2}(|00\rangle + |01\rangle)$ está entrelazado?
3. $H_1$ tiene energías 0 y 1; $H_2$ tiene 0 y 3. ¿Cuáles son las energías del conjunto sin interacción?

:::deep Respuestas
1. Es la matriz 4 × 4 con 1 en la antidiagonal. Voltea los dos espines: $|00\rangle \to |11\rangle$.
2. No: es $|0\rangle \otimes \tfrac{1}{\sqrt2}(|0\rangle + |1\rangle)$.
3. 0, 1, 3 y 4.
:::

## Prueba lo que quedó

:::quiz
? Un sistema tiene 3 estados y otro tiene 4. ¿Cuántos números describen un estado del conjunto?
- 7 | Las dimensiones se multiplican, no se suman.
+ 12 | Correcto. Uno para cada par de estados.
- 81 | Eso sería 3 elevado a 4: cuatro sistemas de 3 estados.
? ¿Cómo saber si un estado de dos sistemas está entrelazado?
+ Por el rango de la matriz de coeficientes: mayor que 1, hay entrelazamiento | Eso es. Es la descomposición de Schmidt.
- Contando cuántos coeficientes no son cero | Cuatro coeficientes iguales dan un estado producto.
- Midiendo la energía | El entrelazamiento es una propiedad del estado, no de la energía.
? ¿Qué hace la matriz $I \otimes A$?
- Actúa en los dos sistemas | La identidad deja el primero como está.
- Actúa solo en el primero | Ese sería A ⊗ I.
+ Actúa solo en el segundo | Sí. La posición en el producto dice a quién se dirige.
:::
