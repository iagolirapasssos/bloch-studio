---
lead: ¿Por qué existen orbitales s, p, d y f, y no otros? ¿Por qué el espín vale un medio? ¿Por qué dos electrones forman un singlete o un triplete? Todo sale de una única relación de conmutación, con la misma escalera del capítulo anterior.
- deducir los valores permitidos de $j$ y $m$
- escribir las matrices de momento angular para $j = \tfrac12$ y $j = 1$
- sumar dos momentos angulares
- calcular $\mathbf{S}_1\cdot\mathbf{S}_2$ y $\mathbf{L}\cdot\mathbf{S}$
---
## Girar en $x$ y después en $y$

Toma un libro. Gíralo 90° en torno a un eje y después 90° en torno a otro. Repite en el orden inverso. Termina en posiciones distintas. Las rotaciones no conmutan, y los operadores que las generan tampoco [@zw805ang]:

:::eq am-algebra

Vale para el momento angular orbital $\mathbf{L} = \mathbf{r} \times \mathbf{p}$, para el espín y para la suma de los dos. La letra $\mathbf{J}$ sirve para cualquiera. Como $\hat J^2$ conmuta con $\hat J_z$, los estados llevan dos rótulos, $|j, m\rangle$ [@zw805spin].

Define $\hat J_\pm = \hat J_x \pm i\hat J_y$. La cuenta es la del oscilador: suben y bajan $m$ de uno en uno, sin tocar $j$.

:::eq am-ladder

:::steps Por qué $j$ es entero o semientero
1. La sombra de un vector en un eje no supera su longitud. Luego la subida de $m$ tiene que parar, arriba y abajo.
? Aquí la escalera tiene dos extremos, y la del oscilador tenía uno solo.
2. Para arriba cuando $j(j+1) = m(m+1)$, es decir, $m = j$. Y abajo en $m = -j$.
? Es donde la raíz de la fórmula se anula.
3. De $-j$ a $j$ hay un número entero de peldaños: $2j = 0, 1, 2, 3, \ldots$
? Los valores son $j = 0, \tfrac12, 1, \tfrac32, \ldots$, cada uno con $2j + 1$ estados.
4. Para el movimiento orbital, la onda $e^{im\varphi}$ tiene que cerrarse tras una vuelta, y solo sirven los enteros: s, p, d, f son $\ell = 0, 1, 2, 3$.
? El espín no es un movimiento en el espacio, y por eso puede valer ½.
:::

## Las matrices de $j = 1$

Para $j = \tfrac12$ salen las matrices de Pauli por $\hbar/2$. Para $j = 1$, usa la fórmula de la escalera en la base $m = 1, 0, -1$:

:::eq spin1

:::check
$J_x^2 + J_y^2 + J_z^2$ da $2\hbar^2I$, que es $j(j+1)\hbar^2$ con $j = 1$. Los tres autovalores de $J_x$ son $1, 0, -1$, los mismos de $J_z$: ningún eje es especial.
:::

Los orbitales $p_x$, $p_y$ y $p_z$ de la química son otra base del mismo espacio de tres dimensiones. En ellos, $m$ no está definido, salvo en el $p_z$, que tiene $m = 0$. Los programas de tight binding usan esa base, porque las funciones son reales.

## Sumar dos espines

Dos espines ½ viven en un espacio de $2 \times 2 = 4$ dimensiones, con base $|{\uparrow\uparrow}\rangle, |{\uparrow\downarrow}\rangle, |{\downarrow\uparrow}\rangle, |{\downarrow\downarrow}\rangle$. El espín total es $\mathbf{S} = \mathbf{S}_1 \otimes I + I \otimes \mathbf{S}_2$. Empieza por arriba, con $|{\uparrow\uparrow}\rangle$, que tiene $m = 1$, y baja la escalera:

:::eq singlet-triplet

Tres estados con espín total 1, el [[triplet]], y uno que sobra, con espín 0, el [[singlet]]. Intercambia los dos espines: el triplete queda igual, y el singlete cambia de signo. Esa diferencia de simetría es el origen del magnetismo, como muestra el capítulo {ch:identical-particles}.

En general, sumar $j_1$ y $j_2$ da $j = |j_1 - j_2|, \ldots, j_1 + j_2$, de uno en uno [@zw805add]. Comprueba el recuento para un electrón p: $\ell = 1$ y $s = \tfrac12$ dan $j = \tfrac12$ (2 estados) y $j = \tfrac32$ (4 estados), y $3 \times 2 = 6$.

## El truco del cuadrado

Energías de la forma $\mathbf{S}_1\cdot\mathbf{S}_2$ y $\mathbf{L}\cdot\mathbf{S}$ aparecen en todas partes. No montes matrices: eleva la suma al cuadrado.

:::eq square-trick

Para dos espines ½, $\mathbf{S}_1\cdot\mathbf{S}_2$ vale $\tfrac12(2 - \tfrac34 - \tfrac34) = +\tfrac14$ en el triplete y $\tfrac12(0 - \tfrac32) = -\tfrac34$ en el singlete, en unidades de $\hbar^2$. Con $H = J\,\mathbf{S}_1\cdot\mathbf{S}_2/\hbar^2$, la separación entre ellos es exactamente $J$.

:::sim twospins

Sube el campo. El triplete se abre en tres, y en $g\mu_BB = J$ el estado $|{\uparrow\uparrow}\rangle$, en que la flecha marca el sentido del imán de cada electrón, pasa a ser el de menor energía: el par antiferromagnético se vuelve de repente un imán. Enciende ahora la diferencia de campo entre los dos espines. El singlete y el triplete del medio se mezclan. En pares de puntos cuánticos, esa mezcla controlada sirve de qubit.

## Ejercicios

1. ¿Cuántos estados tiene un electrón d con espín, y qué valores de $j$ aparecen?
2. Calcula $\mathbf{L}\cdot\mathbf{S}$ para un electrón p en los dos valores de $j$.
3. Muestra que el singlete está entrelazado.

:::deep Respuestas
1. $5 \times 2 = 10$: $j = \tfrac32$ (4 estados) y $j = \tfrac52$ (6 estados).
2. $\tfrac12[j(j+1) - 2 - \tfrac34]\hbar^2$: $+\tfrac12\hbar^2$ en $j = \tfrac32$ y $-\hbar^2$ en $j = \tfrac12$. La media con los pesos 4 y 2 es cero.
3. La matriz de coeficientes es $\tfrac{1}{\sqrt2}\begin{pmatrix}0&1\\-1&0\end{pmatrix}$, con dos valores singulares iguales. Entrelazamiento máximo.
:::

## Prueba lo que quedó

:::quiz
? Un momento angular tiene $j = \tfrac32$. ¿Cuántos resultados puede dar una medida en un eje?
- 3 | Cuenta: 3/2, 1/2, −1/2, −3/2.
+ 4 | Correcto. Son 2j + 1.
- Infinitos | Los peldaños son discretos.
? ¿Qué diferencia hay entre $(|{\uparrow\downarrow}\rangle + |{\downarrow\uparrow}\rangle)/\sqrt2$ y $(|{\uparrow\downarrow}\rangle - |{\downarrow\uparrow}\rangle)/\sqrt2$?
+ El primero tiene espín total 1, y el segundo, 0 | Eso es. El signo decide.
- Ninguna, pues las probabilidades son las mismas | Son las mismas solo en la base z.
- El segundo tiene espines paralelos | En los dos casos, z es opuesto.
? Dos espines con $J > 0$ y campo cero. ¿Cuál es el estado fundamental?
- El triplete, con energía J/4 | Queda J más arriba.
- ↑↓, con energía −J/4 | No es autoestado; la superposición gana más.
+ El singlete, con energía −3J/4 | Sí.
:::
