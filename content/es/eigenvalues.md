---
lead: Una matriz puede girar, estirar y mezclarlo todo. Pero existen direcciones en las que solo estira. Hallarlas es descubrir las notas de una cuerda, los modos de un edificio, la página más importante de internet y las energías de un electrón.
- hallar autovalores y autovectores de matrices 2 × 2 y 3 × 3
- diagonalizar una matriz y usarla para calcular potencias
- resolver osciladores acoplados con matrices
- reconocer una matriz que no puede diagonalizarse
---
## Direcciones especiales

En general la matriz cambia la dirección del vector. En las direcciones de los [[eigenvector|autovectores]] solo estira, y el factor de cada uno es su [[eigenvalue|autovalor]]:

:::eq eigen

:::sim eigen

Gira el vector despacio hasta que el ángulo entre $\mathbf{v}$ y $M\mathbf{v}$ sea cero. Has hallado un autovector. Fíjate en que los dos autovectores son perpendiculares: eso ocurre porque la matriz de la simulación es simétrica, y no vale para cualquiera.

La longitud de un autovector no importa. Si $\mathbf{v}$ sirve, $5\mathbf{v}$ y $-\mathbf{v}$ también. La costumbre es elegir longitud 1.

## La ecuación característica

Reescribe la ecuación como $(M - \lambda I)\mathbf{v} = \mathbf{0}$. Un vector distinto de cero solo es llevado a cero si la matriz $M - \lambda I$ no tiene inversa, es decir, si su [[determinant]] es nulo:

:::eq secular

Es un polinomio de grado $n$ en $\lambda$, y por eso hay $n$ autovalores, contando repetidos y complejos. Para 2 × 2 siempre es $\lambda^2 - (\mathrm{tr}\,M)\lambda + \det M = 0$. Dos comprobaciones valen para cualquier tamaño:

:::eq trace-det

:::steps Una matriz 3 × 3 de principio a fin
1. Toma $M = \begin{pmatrix}2&-1&0\\-1&2&-1\\0&-1&2\end{pmatrix}$, la matriz de tres masas iguales unidas por muelles iguales entre dos paredes.
? Es también el hamiltoniano de tres átomos en fila, con energía 2 y salto $-1$.
2. Con $x = 2 - \lambda$, $\det\begin{pmatrix}x&-1&0\\-1&x&-1\\0&-1&x\end{pmatrix} = x(x^2 - 1) - x = x(x^2 - 2)$.
? Cofactores de la primera fila. Dar un nombre a $2 - \lambda$ evita una cúbica fea.
3. Luego $x = 0, \pm\sqrt2$, y $\lambda = 2 - \sqrt2,\ 2,\ 2 + \sqrt2$, o $0{,}586$, $2$ y $3{,}414$.
? La suma es 6, igual a la traza. El producto es $2(4 - 2) = 4$, igual al determinante.
4. Para $\lambda = 2 - \sqrt2$, la primera fila da $\sqrt2\,v_1 = v_2$, y la tercera, $\sqrt2\,v_3 = v_2$. El autovector es $(1, \sqrt2, 1)/2$.
? Todas las masas van hacia el mismo lado. Es el modo más lento. Los otros son $(1, 0, -1)/\sqrt2$ y $(1, -\sqrt2, 1)/2$, con uno y dos nodos.
:::

:::care Para matrices grandes, nadie usa el determinante
Las raíces de un polinomio de grado alto son inestables: cambiar un coeficiente en la décima cifra puede mover las raíces en la primera. Además, a partir del grado 5 no hay fórmula. Los programas hacen el camino inverso: hallan los autovalores con transformaciones sucesivas de la matriz, como cuenta el capítulo {ch:numerical-la} [@golub2000].
:::

## Diagonalizar

Si hay $n$ autovectores independientes, ponlos en las columnas de una matriz $B$. El cambio de base del capítulo {ch:linear-maps} deja la matriz diagonal:

:::eq diagonalize

Los autovectores de autovalores distintos siempre son independientes, así que $n$ autovalores distintos garantizan la diagonalización. El premio llega al repetir la matriz muchas veces: en $M^k$, los $B^{-1}B$ del medio se cancelan, y solo la diagonal se eleva a la potencia.

:::steps Adónde va un proceso que se repite
1. Cada día, el 10% de los electrones atrapados en un nivel A pasa a B, y el 20% de los de B vuelve a A. La matriz es $W = \begin{pmatrix}0{,}9&0{,}2\\0{,}1&0{,}8\end{pmatrix}$.
? Cada columna suma 1, porque ningún electrón desaparece. Es una matriz estocástica.
2. La traza es $1{,}7$ y el determinante $0{,}7$: $\lambda^2 - 1{,}7\lambda + 0{,}7 = 0$ da $\lambda = 1$ y $\lambda = 0{,}7$.
? Toda matriz estocástica tiene el autovalor 1.
3. El autovector de $\lambda = 1$ obedece $0{,}1\,a = 0{,}2\,b$. Normalizado para sumar 1, es $(2/3, 1/3)$.
? Es el estado final, sea cual sea el comienzo.
4. La diferencia con el final se encoge $0{,}7$ por día. Después de 10 días queda $0{,}7^{10} = 2{,}8\%$.
? El segundo autovalor dice la prisa. Es la misma idea del capítulo {ch:master-equation}.
:::

## Osciladores acoplados

Dos masas $m$, unidas entre sí y a las paredes por tres muelles iguales de constante $K$, obedecen dos ecuaciones mezcladas:

$$m\begin{pmatrix}\ddot u_1\\\ddot u_2\end{pmatrix} = -K\begin{pmatrix}2&-1\\-1&2\end{pmatrix}\begin{pmatrix}u_1\\u_2\end{pmatrix}$$

Busca movimientos en los que todo oscila con la misma frecuencia, $\mathbf{u}(t) = \mathbf{v}\cos\omega t$. Queda un problema de autovalores:

:::eq normal-modes

Los autovalores de la matriz son 1 y 3. En el [[normal-mode|modo normal]] lento, $\omega = \sqrt{K/m}$, las masas van juntas, $(1, 1)$, y el muelle del medio ni se entera. En el rápido, $\omega = \sqrt{3K/m}$, van en sentidos opuestos, $(1, -1)$. Todo movimiento, por confuso que parezca, es una suma de los dos. Con $10^{23}$ átomos en lugar de dos masas, los modos son los [[phonon|fonones]] del capítulo {ch:chains}.

## Un anillo de átomos, sin calculadora

Ahora un truco que vale por un capítulo entero. Pon $N$ átomos iguales en un anillo. Cada uno tiene energía $\varepsilon$ y está unido a los dos vecinos por un acoplamiento $t$. La matriz es $N \times N$. Prueba como autovector una onda, $c_n = e^{ikna}$. La fila $n$ de la ecuación queda

:::eq ring

El factor $e^{ikna}$ desaparece, y la onda sirve para todas las filas a la vez. Para que el anillo cierre, $e^{ikNa} = 1$, luego $k = 2\pi m/(Na)$, con $m$ entero: son exactamente $N$ valores, uno para cada autovalor. La matriz grande se resolvió sola porque la onda ya "sabe" que los átomos son iguales. Es el teorema de Bloch en su forma más simple, y la fórmula del anillo es tu primera [[band|banda de energía]].

## Cuando no se puede diagonalizar

La matriz $\begin{pmatrix}2&1\\0&2\end{pmatrix}$ tiene el autovalor 2 dos veces, pero un solo autovector, $(1, 0)$. Falta uno para formar la base, y la matriz se llama [[defective-matrix|defectiva]]. El número de veces que $\lambda$ aparece en el polinomio es la multiplicidad **algebraica**. El número de autovectores independientes es la **geométrica**, y nunca es mayor.

Lo mejor que se consigue es la [[jordan-form]]: bloques con $\lambda$ en la diagonal y 1 justo encima. Toda matriz compleja puede llevarse a ella [@axler2024]. Las matrices defectivas no aparecen como hamiltonianos, porque las hermíticas nunca son defectivas. Aparecen en sistemas con ganancia y pérdida, en los llamados puntos excepcionales.

:::story
Arthur Cayley notó en 1858 que toda matriz obedece su propia ecuación característica: cambia $\lambda$ por $M$ en el polinomio, y el resultado es la matriz nula [@cayley1858]. Para 2 × 2, $M^2 - (\mathrm{tr}\,M)M + (\det M)I = 0$. Una consecuencia útil: la inversa sale sin eliminación, $M^{-1} = [(\mathrm{tr}\,M)I - M]/\det M$.
:::

## Ejercicios

1. Halla los autovalores de la rotación de 90°, $\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, y explica por qué no son reales.
2. La sucesión de Fibonacci obedece $\begin{pmatrix}F_{n+1}\\F_n\end{pmatrix} = \begin{pmatrix}1&1\\1&0\end{pmatrix}\begin{pmatrix}F_n\\F_{n-1}\end{pmatrix}$. ¿A qué valor tiende $F_{n+1}/F_n$?
3. Comprueba la fórmula del anillo con $N = 3$.

:::deep Respuestas
1. $\lambda^2 + 1 = 0$, luego $\lambda = \pm i$. Ninguna dirección del plano real queda fija en una rotación de 90°. Los autovectores son $(1, \mp i)$.
2. Al mayor autovalor, $\lambda^2 - \lambda - 1 = 0$: $(1 + \sqrt5)/2 = 1{,}618$, la razón áurea.
3. $ka = 0$ y $\pm2\pi/3$ dan $\varepsilon + 2t$ y $\varepsilon - t$, dos veces. La suma es $3\varepsilon$, igual a la traza.
:::

## Prueba lo que quedó

:::quiz
? Una matriz 2 × 2 tiene traza 6 y un autovalor 0,5. ¿Cuál es el otro?
- 4,5 | La suma tiene que dar 6.
+ 5,5 | Correcto. La suma de los autovalores es la traza.
- 12 | Esa es la traza dividida entre el autovalor.
? Un proceso tiene autovalores 1 y 0,99. ¿Qué dice eso?
+ Llega al estado final muy despacio | Eso es. En cada paso queda el 99% de la diferencia.
- Llega en un paso | Eso pediría un segundo autovalor igual a cero.
- Crece sin parar | Haría falta un autovalor mayor que 1.
? ¿Por qué la onda plana resuelve la matriz de un anillo con cualquier número de átomos?
- Porque el acoplamiento es pequeño | La fórmula vale para cualquier t.
- Porque la computadora es rápida | La cuenta se hizo a mano.
+ Porque todos los átomos son equivalentes, y la misma cuenta sirve para todas las filas | Sí. La simetría hace el trabajo.
:::
