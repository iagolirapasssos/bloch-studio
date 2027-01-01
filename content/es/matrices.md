---
lead: Pregunta a un programa de estructura electrónica qué hace, y la respuesta honesta es corta: arma una matriz y trabaja con ella. Este capítulo explica qué es una matriz, cómo se hacen cuentas con ella y qué tipos vas a encontrar, cada uno con su nombre y su utilidad.
- leer una matriz por sus columnas y por sus filas
- multiplicar matrices y decir por qué importa el orden
- usar traspuesta, adjunta, traza e inversa
- reconocer los tipos especiales de matriz y dónde aparecen en física
---
## Una máquina que transforma vectores

Una [[matrix]] $m \times n$ es una tabla con $m$ filas y $n$ columnas. Recibe un [[vector]] de $n$ componentes y devuelve uno de $m$:

:::eq matvec

La cuenta puede leerse de dos maneras, y vale la pena practicar ambas.

- **Por filas.** La componente $i$ de la salida es la fila $i$ por el vector. El elemento $M_{ij}$ es "cuánto de $j$ va a parar a $i$". Si $M_{ij} = 0$, los dos no se hablan. En tight binding, $M_{ij}$ será la facilidad con que el electrón salta del átomo $j$ al átomo $i$.
- **Por columnas.** La salida es una combinación de las columnas, con pesos dados por el vector. En particular, $M(1, 0, \dots)$ es la primera columna. **Las columnas de una matriz dicen adónde van los vectores de la base.**

$$\begin{pmatrix}2&1\\1&3\end{pmatrix}\begin{pmatrix}4\\5\end{pmatrix} = 4\begin{pmatrix}2\\1\end{pmatrix} + 5\begin{pmatrix}1\\3\end{pmatrix} = \begin{pmatrix}13\\19\end{pmatrix}$$

:::sim grid2d

Recorre los seis ejemplos. Las rectas siguen rectas, las paralelas siguen paralelas y el origen no se mueve: eso es ser [[linear-map|lineal]]. En símbolos, $M(\alpha\mathbf{u} + \beta\mathbf{v}) = \alpha M\mathbf{u} + \beta M\mathbf{v}$. Por eso basta saber el destino de dos vectores para saber el del plano entero.

## Multiplicar es hacer una cosa después de otra

Aplica $B$ y después $A$. El resultado también es una matriz, y se llama $AB$:

:::eq matmul

El producto solo existe si el número de columnas de $A$ es igual al número de filas de $B$: una $m \times n$ por una $n \times p$ da una $m \times p$.

:::steps El orden importa
1. Toma $A = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$, que gira 90°, y $B = \begin{pmatrix}1&0\\0&-1\end{pmatrix}$, que refleja en el eje $x$.
? Lee las columnas: $A$ lleva $(1,0)$ a $(0,1)$ y $(0,1)$ a $(-1,0)$.
2. Elemento 1,1 de $AB$: fila 1 de $A$ por columna 1 de $B$, $0\cdot1 + (-1)\cdot0 = 0$. Haciendo los cuatro, $AB = \begin{pmatrix}0&1\\1&0\end{pmatrix}$.
? Reflejar y luego girar es reflejar en la diagonal $y = x$.
3. En el otro orden, $BA = \begin{pmatrix}0&-1\\-1&0\end{pmatrix}$, que es otra reflexión.
? Ponerse el calcetín y luego el zapato no es lo mismo que al revés.
4. La diferencia $AB - BA = \begin{pmatrix}0&2\\2&0\end{pmatrix}$ se llama [[commutator]], $[A, B]$.
? En mecánica cuántica, es el conmutador el que decide si dos magnitudes pueden conocerse a la vez.
:::

El producto no conmuta, pero es asociativo, $(AB)C = A(BC)$, y distribuye sobre la suma. Dos trampas no existen con números y sí aquí: $AB$ puede ser cero sin que $A$ o $B$ sea cero, y $AB = AC$ no permite cancelar $A$.

$$\begin{pmatrix}0&1\\0&0\end{pmatrix}\begin{pmatrix}0&1\\0&0\end{pmatrix} = \begin{pmatrix}0&0\\0&0\end{pmatrix}$$

:::deep Otras tres lecturas del producto
- **Columnas:** la columna $j$ de $AB$ es $A$ aplicada a la columna $j$ de $B$.
- **Columna por fila:** $AB = \sum_k (\text{columna } k \text{ de } A)(\text{fila } k \text{ de } B)$, una suma de matrices de rango 1. Es la lectura que da la SVD y, en Dirac, la relación de completitud.
- **Bloques:** divide las matrices en bloques de tamaños compatibles y multiplica como si cada bloque fuera un número, respetando el orden. Los programas lo usan para aprovechar la memoria rápida.
:::

:::story
Por la definición, multiplicar dos matrices 2 × 2 cuesta 8 multiplicaciones. En 1969, Volker Strassen mostró que bastan 7 [@strassen1969]. Usado en bloques, el truco hace que el costo de matrices grandes crezca como $N^{2{,}81}$ en vez de $N^3$. En 2022, un programa de aprendizaje por refuerzo halló recetas aún más cortas para algunos tamaños, como 4 × 4 en aritmética de dos elementos [@fawzi2022]. Nadie sabe cuál es el menor exponente posible.
:::

## Traspuesta, adjunta y traza

Tres operaciones sobre una sola matriz aparecen en todas partes.

- La **traspuesta** $M^T$ cambia filas por columnas: $(M^T)_{ij} = M_{ji}$.
- La [[adjoint]] $M^\dagger$ hace eso y además conjuga: $(M^\dagger)_{ij} = M_{ji}^*$. Es la traspuesta correcta para números complejos.
- La [[trace]] es la suma de la diagonal: $\mathrm{tr}\,M = \sum_i M_{ii}$.

Todas invierten o giran el orden de un producto:

:::eq adjoint-rules

:::deep Prueba: la traza es cíclica
$\mathrm{tr}(AB) = \sum_i\sum_k A_{ik}B_{ki} = \sum_k\sum_i B_{ki}A_{ik} = \mathrm{tr}(BA)$. Solo cambiamos el orden de dos sumas de números.

Una consecuencia: $\mathrm{tr}[A, B] = 0$ para matrices finitas. Entonces la relación $[x, p] = i\hbar$, cuyo lado derecho tiene traza distinta de cero, **no puede** ser obedecida por matrices finitas. Posición y momento exigen dimensión infinita.
:::

## La inversa

La [[inverse-matrix]] $M^{-1}$ deshace lo que hizo $M$: $M^{-1}M = MM^{-1} = I$, donde $I$ es la identidad, con 1 en la diagonal y 0 en el resto. Solo las matrices cuadradas pueden tener inversa, y no todas la tienen: una que aplasta el plano en una recta no se puede deshacer. En el caso 2 × 2 hay una fórmula que vale la pena memorizar:

:::eq inverse2

Intercambia la diagonal, cambia el signo del resto y divide por el [[determinant]]. La inversa de un producto también invierte el orden, $(AB)^{-1} = B^{-1}A^{-1}$: para deshacer, empieza por el último paso.

:::check
La inversa de $\begin{pmatrix}2&1\\1&1\end{pmatrix}$ es $\begin{pmatrix}1&-1\\-1&2\end{pmatrix}$, porque el determinante vale $2 - 1 = 1$. Comprueba la fila 1 por la columna 1: $2\cdot1 + 1\cdot(-1) = 1$. Fila 1 por columna 2: $2\cdot(-1) + 1\cdot2 = 0$.
:::

## El diccionario de las matrices

Vuelve a esta tabla siempre que aparezca un nombre. Las pruebas de las propiedades están en los próximos capítulos.

| Tipo | Definición | Qué garantiza | Dónde aparece |
| --- | --- | --- | --- |
| Diagonal | $M_{ij} = 0$ si $i \neq j$ | los autovalores son la propia diagonal | el hamiltoniano en la base correcta |
| Triangular | cero debajo (o encima) de la diagonal | el determinante es el producto de la diagonal | eliminación de Gauss, LU |
| Simétrica | $M^T = M$ | si es real, autovalores reales | muelles, tensiones, inercia |
| Hermítica | $M^\dagger = M$ | autovalores reales, base ortonormal | magnitudes que se miden |
| Antisimétrica | $M^T = -M$ | diagonal nula | rotaciones pequeñas, campo magnético |
| Ortogonal | $M^TM = I$ | conserva longitudes y ángulos | rotaciones y reflexiones de un cristal |
| Unitaria | $M^\dagger M = I$ | conserva la probabilidad | evolución en el tiempo, cambio de base |
| Proyector | $P^2 = P = P^\dagger$ | autovalores 0 y 1 | medida, estados ocupados |
| Permutación | un único 1 por fila y columna | es ortogonal | partículas idénticas |
| Nilpotente | $M^k = 0$ para algún $k$ | todos los autovalores son 0 | operadores que crean y destruyen electrones |
| Definida positiva | $\mathbf{v}^\dagger M\mathbf{v} > 0$ para todo $\mathbf{v} \neq \mathbf{0}$ | autovalores positivos | solapamiento $S$, estabilidad |
| Tridiagonal | solo tres diagonales | autovalores rápidos de hallar | cadena de átomos, pozo en una malla |
| Circulante | cada fila es la anterior desplazada | las ondas planas son los autovectores | anillo de átomos, teorema de Bloch |
| Estocástica | elementos $\ge 0$, las columnas suman 1 | un autovalor es 1 | cadenas de Markov |
| Dispersa | casi todo es cero | el costo crece con $N$, no con $N^2$ | tight binding con muchos átomos |

:::idea Toda matriz tiene una parte hermítica
Cualquier matriz cuadrada es una suma única $M = A + iB$, con $A = (M + M^\dagger)/2$ y $B = (M - M^\dagger)/2i$ hermíticas. Es el análogo de separar un número complejo en parte real y parte imaginaria. Las hermíticas hacen el papel de los números reales, y las unitarias, el de los números de módulo 1.
:::

## En la computadora

```python
import numpy as np
A = np.array([[0, -1], [1, 0]])
B = np.array([[1, 0], [0, -1]])
print(A @ B)              # produto de matrizes
print(A * B)              # cuidado: isto multiplica elemento a elemento
print(A.conj().T)         # adjunta
print(np.trace(A @ B), np.trace(B @ A))
print(np.linalg.inv(A))
```

El error más común es usar `*` en lugar de `@`. El programa no se queja, y el resultado sale mal en silencio.

## Ejercicios

1. Muestra que la matriz que gira $\theta$, con columnas $(\cos\theta, \sin\theta)$ y $(-\sin\theta, \cos\theta)$, es ortogonal.
2. Si $A$ y $B$ son hermíticas, ¿cuándo lo es también $AB$?
3. Calcula $\begin{pmatrix}1&1\\0&1\end{pmatrix}^{10}$.

:::deep Respuestas
1. El producto de la traspuesta por la matriz tiene en la diagonal $\cos^2\theta + \sin^2\theta = 1$ y fuera de ella $-\cos\theta\sin\theta + \sin\theta\cos\theta = 0$.
2. $(AB)^\dagger = B^\dagger A^\dagger = BA$. Solo es igual a $AB$ cuando las dos conmutan.
3. $\begin{pmatrix}1&10\\0&1\end{pmatrix}$. Escribe la matriz como $I + N$, con $N^2 = 0$: entonces $(I + N)^{10} = I + 10N$.
:::

:::story
La palabra "matriz" es de James Sylvester, y las reglas de cálculo las organizó Arthur Cayley en 1858 [@cayley1858]. En 1925, Werner Heisenberg llegó a una multiplicación extraña, en la que el orden importaba, al intentar calcular intensidades de luz [@heisenberg1925]. Max Born reconoció allí las matrices que había aprendido en la universidad, y con Pascual Jordan escribió la primera mecánica cuántica completa en ese lenguaje [@bornjordan1925].
:::

## Prueba lo que quedó

:::quiz
? La segunda columna de una matriz 2 × 2 es (3, 4). ¿Qué dice eso?
+ Que (0, 1) es llevado a (3, 4) | Correcto. Las columnas son los destinos de los vectores de la base.
- Que (3, 4) es un autovector | Eso depende de la matriz entera.
- Que el determinante es 12 | El determinante mezcla las dos columnas.
? ¿Cuál es la adjunta de $ABC$?
- $A^\dagger B^\dagger C^\dagger$ | El orden debe invertirse.
+ $C^\dagger B^\dagger A^\dagger$ | Eso es. Vale también para la traspuesta y la inversa.
- $CBA$ | Falta conjugar cada factor.
? Una matriz es a la vez hermítica y unitaria. ¿Qué autovalores puede tener?
- Cualquier número real | La parte unitaria exige módulo 1.
+ Solo 1 y −1 | Sí: reales y de módulo 1. Las matrices de Pauli son así.
- Solo 0 y 1 | Esos son los de un proyector.
:::
