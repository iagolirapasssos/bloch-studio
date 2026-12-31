---
lead: En vez de preguntar "¿dónde está el electrón número 7?", pregunta "¿cuántos electrones hay en este estado?". Ese cambio de pregunta simplifica tanto la física de muchas partículas que casi todo artículo del área empieza por él.
- usar operadores de creación y destrucción de fermiones
- leer y escribir un hamiltoniano de tight binding en segunda cuantización
- resolver el modelo de Hubbard con dos átomos
- explicar de dónde viene el antiferromagnetismo
---
## Contar en vez de nombrar

El determinante de Slater numera los electrones y después baraja los números para borrarlos. Es trabajo tirado. Basta decir qué estados están ocupados: $|1, 0, 1, 1, 0, \ldots\rangle$ quiere decir "un electrón en el estado 1, ninguno en el 2, uno en el 3, uno en el 4". Ese es el [[fock-space]], con un rótulo $n_i$ para cada estado [@mora]. Para fermiones, $n_i$ es 0 o 1.

El operador $\hat c_i^\dagger$ pone un electrón en el estado $i$, y $\hat c_i$ lo quita. Son los $\hat a^\dagger$ y $\hat a$ del oscilador, con una diferencia: el orden cambia el signo, como manda Pauli. Pascual Jordan y Eugene Wigner hallaron la regla en 1928 [@jordan1928]:

:::eq anticomm

Las llaves son el anticonmutador, $\{A, B\} = AB + BA$. Con $i = j$, la segunda da $\hat c_i^\dagger\hat c_i^\dagger = 0$: crear dos veces en el mismo estado da cero. El principio de Pauli se volvió una línea de álgebra.

| | Bosones | Fermiones |
| --- | --- | --- |
| ocupación | $0, 1, 2, 3, \ldots$ | $0, 1$ |
| regla | $[\hat a_i, \hat a_j^\dagger] = \delta_{ij}$ | $\{\hat c_i, \hat c_j^\dagger\} = \delta_{ij}$ |
| intercambiar dos | $\hat a_1^\dagger\hat a_2^\dagger = \hat a_2^\dagger\hat a_1^\dagger$ | $\hat c_1^\dagger\hat c_2^\dagger = -\hat c_2^\dagger\hat c_1^\dagger$ |
| contar | $\hat n_i = \hat a_i^\dagger\hat a_i$ | $\hat n_i = \hat c_i^\dagger\hat c_i$ |

:::steps En matrices
1. Con un solo estado, la base es $|0\rangle, |1\rangle$, y $c = \begin{pmatrix}0&1\\0&0\end{pmatrix}$, $c^\dagger = \begin{pmatrix}0&0\\1&0\end{pmatrix}$.
? Comprueba: $cc^\dagger + c^\dagger c = I$ y $c^2 = 0$.
2. Con dos estados, $c_1 = c \otimes I$ y $c_2 = \sigma_z \otimes c$.
? La $\sigma_z$ cuenta si hay alguien en el estado 1 y cambia el signo. Sin ella, los operadores conmutarían en vez de anticonmutar.
3. $c_1c_2 = c\sigma_z \otimes c$ y $c_2c_1 = \sigma_zc \otimes c$. Como $\sigma_zc = -c\sigma_z$, la suma es cero.
? Es la transformación de Jordan-Wigner, usada hasta hoy para poner electrones en computadoras cuánticas.
:::

## Todo operador en esta escritura

Un operador que actúa en un electrón a la vez, como la energía cinética, se vuelve "saca de $j$ y pon en $i$, con amplitud $h_{ij}$". La repulsión involucra dos: saca dos y pone dos.

:::eq second-h

El número $h_{ij}$ es el mismo elemento de matriz de siempre. La novedad es que la fórmula vale para **cualquier** número de electrones, sin cambiar una coma.

El tight binding del grafeno, por ejemplo, se escribe $\hat H = t\sum_{\langle ij\rangle\sigma}(\hat c_{i\sigma}^\dagger\hat c_{j\sigma} + \hat c_{j\sigma}^\dagger\hat c_{i\sigma})$, donde $\langle ij\rangle$ quiere decir "vecinos" y $\sigma$ es el espín. Sin repulsión, basta diagonalizar la matriz pequeña $h_{ij}$ y llenar los niveles de abajo arriba.

:::deep Cambiar de base cambia los operadores
Si $|k\rangle = \sum_n U_{nk}|n\rangle$, entonces $\hat c_k^\dagger = \sum_n U_{nk}\hat c_n^\dagger$: los operadores de creación se transforman como los kets. Para una cadena, $\hat c_k^\dagger = \tfrac{1}{\sqrt N}\sum_n e^{ikna}\hat c_n^\dagger$, y el hamiltoniano se vuelve $\sum_k E(k)\,\hat c_k^\dagger\hat c_k$. Diagonalizar es hallar los operadores en los que $\hat H$ solo cuenta. Las reglas de anticonmutación siguen valiendo porque $U$ es unitaria.
:::

## El modelo de Hubbard

Guarda de la repulsión solo el pedazo mayor, el de dos electrones en el mismo átomo. Quedan dos números, $t$ y $U$ [@hubbard1963]:

:::eq hubbard-eq

Parece inofensivo, y nadie sabe resolverlo en dos dimensiones. Con dos átomos y dos electrones, se puede hacer a mano.

:::steps Dos átomos, dos electrones
1. Con espín total cero hay tres estados: el singlete con un electrón en cada átomo, $|s\rangle$, y los dos con el par en un solo átomo, $|20\rangle$ y $|02\rangle$.
? El triplete no puede saltar, porque Pauli lo prohíbe. Su energía es cero.
2. Con $|+\rangle = (|20\rangle + |02\rangle)/\sqrt2$, la matriz entre $|s\rangle$ y $|+\rangle$ es $\begin{pmatrix}0&-2t\\-2t&U\end{pmatrix}$.
? El factor 2 viene de las dos maneras de saltar y de los dos términos del singlete.
3. $E = \tfrac12\left(U - \sqrt{U^2 + 16t^2}\right)$. Con $U = 4t$, $E = -0{,}83\,t$.
? Es la fórmula de los dos niveles.
4. Con $U \gg t$: $E \approx -4t^2/U$. El singlete queda por debajo del triplete en $J = 4t^2/U$.
? Solo espines opuestos pueden hacer la visita rápida al vecino que baja la energía. De ahí el antiferromagnetismo de tantos óxidos.
:::

:::sim dimer

Sigue la primera lectura mientras subes $U$. En $U = 0$, los electrones comparten el mismo átomo la mitad del tiempo. En $U = 12t$, menos del 3%. Dejaron de ser una nube compartida y se volvieron dos imanes, uno en cada átomo. En un cristal, ese paso convierte un metal en aislante: es el aislante de Mott, que la teoría de bandas sola no predice.

## Ejercicios

1. Muestra que $\hat n_i^2 = \hat n_i$ para fermiones.
2. ¿Qué es $\hat c_2^\dagger\hat c_1\,|1, 0\rangle$? ¿Y $\hat c_2^\dagger\hat c_1\,|1, 1\rangle$?
3. ¿Cuántos estados tiene el modelo de Hubbard con 16 átomos, y cuántos con 8 electrones ↑ y 8 ↓?

:::deep Respuestas
1. $\hat c^\dagger\hat c\hat c^\dagger\hat c = \hat c^\dagger(1 - \hat c^\dagger\hat c)\hat c = \hat c^\dagger\hat c$, porque $\hat c\hat c = 0$. Luego los autovalores son 0 y 1.
2. $|0, 1\rangle$, y cero: el estado 2 ya está ocupado.
3. $4^{16} \approx 4{,}3\times10^9$. Con los números fijos, $\binom{16}{8}^2 = 1{,}66\times10^8$. Está cerca del límite de lo que resuelve Lanczos en una buena computadora.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué hace el término $t\,\hat c_3^\dagger\hat c_2$?
- Crea un electrón en 2 y destruye en 3 | Al revés: lee de derecha a izquierda.
+ Lleva un electrón del estado 2 al 3 | Correcto. Si 2 está vacío o 3 está lleno, da cero.
- Cuenta los electrones en 2 y 3 | Contar pide el mismo índice en los dos.
? ¿Por qué dos espines vecinos opuestos tienen menor energía en el modelo de Hubbard?
+ Porque pueden saltar uno sobre el otro por un instante | Eso es. Con espines iguales, Pauli cierra la puerta.
- Porque se atraen como imanes | No hay fuerza magnética en el modelo.
- Porque U es negativo | U es una repulsión, positiva.
? ¿Cuándo basta la teoría de bandas?
- Siempre | Falla en los aislantes de Mott.
- Cuando U es mucho mayor que t | Ahí es donde falla.
+ Cuando la repulsión local es pequeña frente a la anchura de la banda | Sí. Es el caso del silicio y del grafeno, en buena aproximación.
:::
