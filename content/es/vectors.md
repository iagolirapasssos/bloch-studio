---
lead: Una flecha, una lista de precios, un polinomio, el estado de un electrón: todos son vectores, porque con todos se hacen las mismas dos operaciones. Este capítulo define qué es un vector, qué es una base y por qué elegir bien la base es la mitad del trabajo en física.
- reconocer un espacio vectorial por sus reglas
- decidir si un conjunto de vectores es independiente
- hallar una base y la dimensión de un espacio
- escribir el mismo vector en dos bases
---
## Bastan dos operaciones

Empieza con listas de números. El vector $\mathbf{v} = (2, 1)$ es una flecha que avanza 2 a la derecha y 1 hacia arriba. Con listas se hacen dos cosas: sumar, componente a componente, y multiplicar por un número, que se llama escalar:

$$\begin{pmatrix}2\\1\end{pmatrix} + \begin{pmatrix}-1\\3\end{pmatrix} = \begin{pmatrix}1\\4\end{pmatrix}, \qquad 3\begin{pmatrix}2\\1\end{pmatrix} = \begin{pmatrix}6\\3\end{pmatrix}$$

La suma es la regla del paralelogramo: recorre la primera flecha y luego la segunda. El escalar estira, encoge o invierte. Juntar las dos operaciones da la **combinación lineal**, la frase más usada de este módulo:

:::eq lincomb

:::sim combo

Mueve α y β hasta que el vector naranja caiga en un punto que elegiste. Con 60° entre los dos vectores se alcanza cualquier punto del plano, y de una sola manera. Ahora lleva el ángulo a 0°. El plano se convierte en una recta: v dejó de aportar algo nuevo.

## Qué cuenta como vector

Un [[vector-space]] es cualquier conjunto en el que se puede sumar y multiplicar por un escalar sin salir de él, con las reglas usuales del cálculo [@zw805la; @axler2024]. Son ocho:

| Regla | En símbolos |
| --- | --- |
| El orden no importa | $\mathbf{u} + \mathbf{v} = \mathbf{v} + \mathbf{u}$ |
| La agrupación no importa | $(\mathbf{u} + \mathbf{v}) + \mathbf{w} = \mathbf{u} + (\mathbf{v} + \mathbf{w})$ |
| Existe el cero | $\mathbf{v} + \mathbf{0} = \mathbf{v}$ |
| Existe el opuesto | $\mathbf{v} + (-\mathbf{v}) = \mathbf{0}$ |
| El número 1 no cambia nada | $1\,\mathbf{v} = \mathbf{v}$ |
| Los escalares se juntan | $\alpha(\beta\mathbf{v}) = (\alpha\beta)\mathbf{v}$ |
| Distribuye sobre vectores | $\alpha(\mathbf{u} + \mathbf{v}) = \alpha\mathbf{u} + \alpha\mathbf{v}$ |
| Distribuye sobre escalares | $(\alpha + \beta)\mathbf{v} = \alpha\mathbf{v} + \beta\mathbf{v}$ |

La lista parece burocracia, pero rinde: todo lo que se demuestre solo con ella vale para **todos** los espacios a la vez. He aquí cuatro:

- **Listas de $n$ números reales, $\mathbb{R}^n$, o complejos, $\mathbb{C}^n$.** La mecánica cuántica usa los complejos, y no por capricho: hay experimentos en red en los que una teoría solo con números reales, que una sistemas con la misma regla, predice resultados distintos [@renou2021].
- **Polinomios de grado hasta 2.** Suma $1 + x$ con $3x^2$ y el resultado sigue siendo un polinomio de grado hasta 2.
- **Matrices 2 × 2.** Se suman elemento a elemento.
- **Funciones de onda.** Si $\psi_1$ y $\psi_2$ son estados posibles, $\alpha\psi_1 + \beta\psi_2$ también lo es. Los físicos lo llaman [[superposition]].

:::care Uno que no lo es
Los colores de una pantalla, con cada canal entre 0 y 255, no forman un espacio vectorial: la suma de dos blancos sale del rango y no existe el color negativo. Las posiciones en un mapa tampoco, si no hay un origen: "Madrid más Lima" no quiere decir nada, aunque la diferencia entre las dos ciudades sea un vector.
:::

## Subespacios

Un [[subspace]] es un espacio vectorial dentro de otro. Para comprobarlo bastan tres preguntas: ¿está el cero? ¿La suma de dos elementos se queda allí? ¿El múltiplo de un elemento se queda allí? En el espacio de tres dimensiones los subespacios son solo estos: el origen, las rectas que pasan por el origen, los planos que pasan por el origen y el espacio entero. Un plano que no pasa por el origen falla en la primera pregunta.

La forma más sencilla de construir un subespacio es tomar algunos vectores y reunir todas sus combinaciones lineales. El resultado es el [[span]] de esos vectores.

## Independencia: nadie sobra

Los vectores son [[linear-independence|linealmente independientes]] cuando ninguno es combinación de los otros. La definición que se usa en las cuentas es esta:

:::eq independence

:::steps ¿Son independientes estos tres vectores?
1. Toma $\mathbf{v}_1 = (1, 2, 1)$, $\mathbf{v}_2 = (2, 5, 3)$ y $\mathbf{v}_3 = (1, 3, 2)$, y escribe $c_1\mathbf{v}_1 + c_2\mathbf{v}_2 + c_3\mathbf{v}_3 = \mathbf{0}$.
? La pregunta es si existe otra solución además de $c_1 = c_2 = c_3 = 0$, que siempre existe.
2. Componente a componente: $c_1 + 2c_2 + c_3 = 0$, $2c_1 + 5c_2 + 3c_3 = 0$ y $c_1 + 3c_2 + 2c_3 = 0$.
? Una igualdad entre listas es una ecuación por cada posición de la lista.
3. Segunda menos dos veces la primera: $c_2 + c_3 = 0$. Tercera menos la primera: $c_2 + c_3 = 0$, lo mismo.
? Quedaron dos ecuaciones para tres incógnitas, así que una queda libre.
4. Elige $c_3 = 1$: entonces $c_2 = -1$ y $c_1 = 1$. Luego $\mathbf{v}_1 - \mathbf{v}_2 + \mathbf{v}_3 = \mathbf{0}$, y son **dependientes**.
? Comprueba la primera componente: $1 - 2 + 1 = 0$. Lo generado es un plano, no todo el espacio.
:::

## Base y dimensión

Una [[vector-basis]] es un conjunto independiente que genera todo el espacio: ni falta ni sobra. Dos hechos sostienen el resto del libro [@axler2024]:

- **En una base, cada vector se escribe de una única manera.** Si hubiera dos, su diferencia daría una combinación nula con coeficientes no nulos.
- **Todas las bases de un espacio tienen el mismo número de vectores.** Ese número es la [[dimension]].

Los polinomios de grado hasta 2 tienen dimensión 3: la base más simple es $\{1, x, x^2\}$. Las matrices 2 × 2 tienen dimensión 4. El espín de un electrón tiene dimensión 2. La función de onda de un electrón en una recta tiene dimensión infinita, y el capítulo {ch:function-spaces} muestra qué cambia.

:::deep Por qué toda base tiene el mismo tamaño
Supón que $\mathbf{b}_1, \dots, \mathbf{b}_n$ generan el espacio y que $\mathbf{w}_1, \dots, \mathbf{w}_m$ son independientes. Veamos que $m \le n$.

Como los $\mathbf{b}$ generan todo, $\mathbf{w}_1 = \sum_i a_i\mathbf{b}_i$, con algún $a_i \neq 0$. Despeja ese $\mathbf{b}_i$: es combinación de $\mathbf{w}_1$ y de los otros $\mathbf{b}$. Entonces se puede cambiar por $\mathbf{w}_1$, y la lista sigue generando todo. Repite con $\mathbf{w}_2$: en su expansión tiene que aparecer algún $\mathbf{b}$ que aún queda, porque $\mathbf{w}_2$ no es múltiplo de $\mathbf{w}_1$. Cada cambio gasta un $\mathbf{b}$. Si $m > n$, los $\mathbf{b}$ se acabarían antes, y el siguiente $\mathbf{w}$ sería combinación de los anteriores, lo que está prohibido. Luego $m \le n$.

Ahora toma dos bases, con $m$ y $n$ vectores. Cada una es independiente y cada una genera todo, así que $m \le n$ y $n \le m$.
:::

## El mismo vector, otros números

Las componentes no son el vector: son su dirección en una base. Cambia la base y los números cambian, mientras la flecha sigue en su sitio.

:::steps Cambiar de base en el plano
1. Toma $\mathbf{v} = (3, 1)$ y la nueva base $\mathbf{b}_1 = (1, 1)$, $\mathbf{b}_2 = (1, -1)$.
? Las dos son independientes: ninguna es múltiplo de la otra. En dos dimensiones eso ya basta para ser base.
2. Busca $c_1$ y $c_2$ con $c_1\mathbf{b}_1 + c_2\mathbf{b}_2 = \mathbf{v}$, es decir, $c_1 + c_2 = 3$ y $c_1 - c_2 = 1$.
? Hallar componentes en una base nueva es siempre resolver un sistema lineal.
3. Suma las dos: $c_1 = 2$. Resta: $c_2 = 1$.
? El mismo vector tiene dirección $(3, 1)$ en la base antigua y $(2, 1)$ en la nueva.
:::

:::idea Por qué importa en física
Casi todo problema de este libro se resuelve con la pregunta "¿en qué base se vuelve simple?". En un cristal, la base de los átomos describe bien un defecto, y la base de las ondas describe bien un electrón libre. El electrón es el mismo. Lo que cambia es cuántos números necesitas para describirlo.
:::

## Ejercicios

1. ¿Son independientes los vectores $(1, 1, 0)$, $(0, 1, 1)$ y $(1, 0, 1)$?
2. ¿Las matrices 2 × 2 de traza cero forman un subespacio? ¿De qué dimensión?
3. Escribe $x^2$ en la base $\{1,\ x,\ (3x^2 - 1)/2\}$.

:::deep Respuestas
1. Sí. Las ecuaciones $c_1 + c_3 = 0$, $c_1 + c_2 = 0$ y $c_2 + c_3 = 0$ dan $c_3 = -c_1$, $c_2 = -c_1$ y $-2c_1 = 0$.
2. Sí, de dimensión 3: hay cuatro elementos y una condición, $M_{22} = -M_{11}$. Las matrices de Pauli, del capítulo {ch:matrix-functions}, son una base.
3. $x^2 = \frac13\cdot 1 + 0\cdot x + \frac23\cdot\frac{3x^2 - 1}{2}$. Las componentes son $(1/3, 0, 2/3)$.
:::

## Prueba lo que quedó

:::quiz
? ¿Pueden ser independientes cuatro vectores en el espacio de tres dimensiones?
- Sí, si ninguno es paralelo a otro | No ser paralelo no basta: uno puede ser combinación de dos.
+ Nunca | Correcto. En dimensión 3, ningún conjunto independiente pasa de tres vectores.
- Solo con componentes complejas | La dimensión sigue siendo 3.
? ¿El conjunto de las soluciones de $x + y + z = 1$ es un subespacio?
- Sí, porque es un plano | Falta que pase por el origen.
+ No, porque el cero no está en él | Eso es. $0 + 0 + 0$ no es 1.
- Solo si x, y y z son enteros | Entonces ni los múltiplos por 1/2 quedarían dentro.
? Al cambiar de base, ¿qué cambia?
+ Las componentes del vector | Sí. El vector es el mismo, con otra dirección.
- El vector | El vector no sabe qué base elegiste.
- La dimensión del espacio | Todas las bases tienen el mismo número de vectores.
:::
