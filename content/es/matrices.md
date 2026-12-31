---
lead: Pregunta a un programa de estructura electrónica qué hace y la respuesta honesta es corta: construye una matriz y halla sus autovalores. Este capítulo explica qué quiere decir esa frase y por qué la respuesta es siempre una lista de energías.
- multiplicar una matriz por un vector y decir qué representa la cuenta
- hallar autovalores y autovectores de una matriz 2 × 2 a mano
- explicar por qué las matrices de la física cuántica tienen autovalores reales
- reconocer el anticruce, la semilla de todo gap
---
## Una máquina que transforma listas

Un [[vector]] es una lista de números. Puede ser una flecha en el plano, $(x, y)$, o los pesos de un electrón en cada átomo de una molécula, $(c_1, c_2, \dots, c_N)$. Una [[matrix]] es una tabla que recibe una lista y devuelve otra:

:::eq matvec

Léela por filas. La fila $i$ de la matriz dice cómo contribuye cada componente de entrada a la componente $i$ de la salida. El elemento $M_{ij}$ es, por tanto, "cuánto del $j$ va a parar al $i$". Cuando $M_{ij} = 0$, los dos no se hablan. Guarda esta lectura: en tight binding, $M_{ij}$ será la facilidad con que el electrón salta del átomo $j$ al átomo $i$.

:::check
Con $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$ y $\mathbf{v} = (1, 0)$, la salida es $(2\cdot1 + 1\cdot0,\ 1\cdot1 + 2\cdot0) = (2, 1)$. La flecha de entrada apuntaba a la derecha. La de salida está inclinada y es más larga.
:::

## Direcciones especiales

En general la matriz gira y estira el vector. Pero hay direcciones en las que solo estira. Son los [[eigenvector|autovectores]], y el factor de estiramiento de cada uno es su [[eigenvalue|autovalor]]:

:::eq eigen

:::sim eigen

Gira el vector despacio hasta que el ángulo entre $\mathbf{v}$ y $M\mathbf{v}$ sea cero. Has encontrado un autovector. Fíjate en dos cosas. Los dos autovectores son perpendiculares entre sí. Y, cuando el elemento fuera de la diagonal va a cero, vuelven a los ejes: sin acoplamiento, cada componente se ocupa de lo suyo.

Para hallar los autovalores en papel, reescribe la ecuación como $(M - \lambda I)\mathbf{v} = 0$, donde $I$ es la matriz identidad. Un vector distinto de cero solo puede ir a cero si la matriz "aplasta" el plano, y eso ocurre cuando el [[determinant]] es nulo:

:::eq secular

:::steps Una matriz 2 × 2 de principio a fin
1. Toma $M = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. La condición es $(2-\lambda)(2-\lambda) - 1\cdot1 = 0$.
? El determinante de una matriz 2 × 2 es el producto de la diagonal principal menos el producto de la otra diagonal.
2. Entonces $(2-\lambda)^2 = 1$, y $\lambda = 1$ o $\lambda = 3$.
? Una matriz 2 × 2 da una ecuación de segundo grado, con dos respuestas. Una N × N da N respuestas.
3. Para $\lambda = 3$, la primera fila dice $2v_1 + v_2 = 3v_1$, es decir, $v_1 = v_2$. El autovector es $(1, 1)/\sqrt2$.
? Dividir entre $\sqrt2$ deja la longitud igual a 1. En mecánica cuántica, eso quiere decir que la probabilidad total es 1.
4. Para $\lambda = 1$, sale $v_1 = -v_2$: el autovector es $(1, -1)/\sqrt2$.
? Las dos componentes tienen signos opuestos. En una molécula, este será el orbital con un nodo en medio.
5. Comprueba: la suma de los autovalores es $4$, igual a la suma de la diagonal, $2 + 2$.
? La suma de la diagonal se llama traza, y no cambia al cambiar de base. Es la comprobación más rápida que existe.
:::

## Por qué las energías salen reales

En física cuántica, la matriz que guarda las energías se llama [[hamiltonian]], $H$, y obedece una regla: el elemento $H_{ij}$ es el complejo conjugado de $H_{ji}$. Una matriz así es [[hermitian|hermítica]]. De esa regla salen tres garantías [@zwiebach9]:

- **Los autovalores son números reales.** Una energía medida nunca es un número complejo.
- **Los autovectores de energías distintas son perpendiculares.** Un estado no contiene nada del otro.
- **Los autovectores forman una base completa.** Cualquier estado puede escribirse como suma de ellos.

La última garantía es la que da sentido a la medida. Si el estado es $\psi = \alpha_1\psi_1 + \alpha_2\psi_2 + \dots$, la probabilidad de medir la energía $E_i$ es $|\alpha_i|^2$ [@zwiebach9].

:::deep Cuenta: por qué los autovalores son reales
Supón $H\mathbf{v} = \lambda\mathbf{v}$ y multiplica por la izquierda por el conjugado traspuesto $\mathbf{v}^\dagger$: $\mathbf{v}^\dagger H\mathbf{v} = \lambda\,|\mathbf{v}|^2$.

Toma ahora el complejo conjugado de los dos lados. A la derecha aparece $\lambda^*|\mathbf{v}|^2$. A la izquierda, $\left(\sum_{ij} v_i^* H_{ij} v_j\right)^* = \sum_{ij} v_j^* H_{ij}^* v_i = \sum_{ij} v_j^* H_{ji} v_i$, que es el mismo número de antes. Por tanto $\lambda = \lambda^*$, y $\lambda$ es real.
:::

## Dos niveles que no se cruzan

El caso más importante de este libro es también el más pequeño. Dos estados, con energías $E_1$ y $E_2$, unidos por un acoplamiento $V$:

:::eq twolevel

:::sim twolevel

Con $V = 0$, las energías se cruzan cuando $E_1 = E_2$. Con cualquier $V$ distinto de cero, se acercan y se separan. La menor distancia es $2|V|$. Es el [[avoided-crossing|anticruce]] [@mwcross]. Búscalo en el resto del libro. Es el enlace químico (dos orbitales de átomos vecinos), es el gap de un semiconductor (dos ondas que la red mezcla) y es el acoplamiento entre luz y vibración.

Fíjate también en lo que ocurre con los estados. Lejos del cruce, cada nivel es casi puro. En el cruce, cada uno es mitad de uno y mitad del otro.

:::check
Con $E_1 - E_2 = 0{,}6\ \mathrm{eV}$ y $V = 0{,}3\ \mathrm{eV}$, la distancia entre los niveles es $\sqrt{0{,}6^2 + 4\times0{,}3^2} = \sqrt{0{,}72} = 0{,}85\ \mathrm{eV}$. Compruébalo en la simulación, que se abre con esos valores.
:::

## Un anillo de átomos, sin calculadora

Ahora un truco que vale por un capítulo entero. Pon $N$ átomos iguales en un anillo. Cada uno tiene energía $\varepsilon$ y está unido a sus dos vecinos por un acoplamiento $t$. La matriz es $N \times N$, y hallar los autovalores de una tabla con $N = 1000$ parece trabajo de ordenador. No lo es, porque todos los átomos son equivalentes.

Prueba como autovector una onda del capítulo anterior, $c_n = e^{ikna}$. La fila $n$ de la ecuación queda

:::eq ring

El factor $e^{ikna}$ aparece en todos los términos y se cancela. La onda funciona para cualquier $n$ a la vez. Para que el anillo se cierre, $e^{ikNa} = 1$, luego $k = 2\pi m/(Na)$, con $m$ entero: son exactamente $N$ valores distintos, uno para cada autovalor.

:::idea Lo que acaba de ocurrir
La matriz grande se resolvió sola porque la onda plana ya "sabe" que los átomos son iguales. Este es el teorema de Bloch en su forma más simple, y la fórmula del anillo es tu primera [[band|banda de energía]]. El resto del libro refina esta cuenta.
:::

:::try Compruébalo con un anillo de tres
Para $N = 3$, la matriz tiene $\varepsilon$ en la diagonal y $t$ en todo lo demás. La fórmula da $ka = 0$ y $\pm2\pi/3$, con energías $\varepsilon + 2t$ y $\varepsilon - t$ (dos veces). Suma las tres: da $3\varepsilon$, igual a la traza. Y verifica que $(1, 1, 1)$ es autovector con $\varepsilon + 2t$.
:::

## Matrices grandes, en la práctica

Para una matriz cualquiera de tamaño $N$, el ordenador hace un número de operaciones que crece como $N^3$. Duplicar el número de átomos multiplica el tiempo por ocho. Es la pared con la que chocan los programas de DFT, y por eso los métodos de este libro se esfuerzan en mantener pequeñas las matrices: usando la simetría, como en el anillo, o pocos orbitales por átomo, como en tight binding. Para profundizar en álgebra lineal, las clases de Gilbert Strang son gratuitas [@strang].

## Prueba lo que quedó

:::quiz
? Una matriz hermítica 2 × 2 tiene diagonal 1 y 5. Uno de los autovalores es 0,5. ¿Cuál es el otro?
- 4,5 | La suma tiene que ser igual a la traza, 1 + 5 = 6.
+ 5,5 | Correcto. La traza vale 6, y 6 − 0,5 = 5,5.
- 6 | Haría falta que el primero fuera cero.
? Dos estados con la misma energía están unidos por un acoplamiento de 0,1 eV. ¿A qué distancia quedan los nuevos niveles?
- 0,1 eV | Cada nivel se desplaza 0,1 eV, uno hacia arriba y otro hacia abajo.
+ 0,2 eV | Eso es. En el cruce la distancia es 2V.
- Siguen juntos | Solo si el acoplamiento fuera cero.
? ¿Por qué la onda plana resuelve la matriz de un anillo con cualquier número de átomos?
+ Porque todos los átomos son equivalentes, y la misma cuenta sirve para todas las filas | Sí. La simetría hace el trabajo.
- Porque el ordenador es rápido | La cuenta se hizo a mano.
- Porque el acoplamiento t es pequeño | La fórmula vale para cualquier valor de t.
:::
