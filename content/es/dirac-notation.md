---
lead: Los físicos escriben la mecánica cuántica con corchetes partidos por la mitad. Detrás solo hay vectores y matrices, que ya conoces. Este capítulo es un diccionario entre tres escrituras: la de Dirac, la de matrices y la de funciones de onda.
- traducir cualquier expresión entre kets, matrices e integrales
- calcular elementos de matriz y montar la matriz de un operador
- usar la identidad como suma de proyectores para cambiar de base
- diagonalizar un operador en las dos escrituras
---
## El estado, antes de cualquier base

Una ciudad es la misma en el mapa en portugués y en el mapa en japonés. El estado cuántico también existe antes de que alguien elija cómo escribirlo. Paul Dirac creó en 1939 un símbolo para ese estado sin ropa [@dirac1939]: el [[ket]] $|\psi\rangle$. Dentro del ket va cualquier rótulo que ayude: $|\psi\rangle$, $|{\uparrow}\rangle$, $|n = 3\rangle$, $|\text{gato}\rangle$.

Cada ket tiene su pareja, el [[bra]] $\langle\psi|$, que es la máquina de medir en su dirección [@zw805bk]. Un bra encuentra un ket y el corchete se cierra: $\langle\phi|\psi\rangle$ es un número complejo. En inglés, *bracket*: de ahí los nombres.

## El diccionario

| Dirac | Matrices | Funciones de onda |
| --- | --- | --- |
| $\lvert\psi\rangle$ | columna $\boldsymbol\psi$ | $\psi(x)$ |
| $\langle\psi\rvert$ | fila $\boldsymbol\psi^\dagger$ | $\psi^*(x)$, a la espera de una integral |
| $\langle\phi\vert\psi\rangle$ | $\boldsymbol\phi^\dagger\boldsymbol\psi$ | $\int\phi^*\psi\,dx$ |
| $\hat A\lvert\psi\rangle$ | $A\boldsymbol\psi$ | $\hat A\psi(x)$ |
| $\langle\phi\rvert\hat A\lvert\psi\rangle$ | $\boldsymbol\phi^\dagger A\,\boldsymbol\psi$ | $\int\phi^*\hat A\psi\,dx$ |
| $\lvert\phi\rangle\langle\psi\rvert$ | $\boldsymbol\phi\boldsymbol\psi^\dagger$, una matriz | $\phi(x)\,\psi^*(x')$ |
| $\langle n\vert\psi\rangle$ | componente $\psi_n$ | $\int u_n^*\psi\,dx$ |
| $\langle x\vert\psi\rangle$ | una componente por punto | el valor $\psi(x)$ |

La última fila lo une todo: **la función de onda es la lista de componentes del ket en la base de las posiciones**.

:::sim kets

Mueve $\theta$ y $\varphi$. El ket es uno solo, la flecha. Los tres pares de barras son tres maneras de descomponerlo. Fíjate en que girar $\varphi$ no cambia nada en la base $z$: la fase relativa solo aparece cuando se mira por otra base.

## La identidad en medio de la cuenta

Una base ortonormal obedece $\langle m|n\rangle = \delta_{mn}$ y la relación de completitud. En esta escritura, es el truco que resuelve la mitad de los problemas [@zw805la]:

:::eq dirac-identity

¿Quieres las componentes? Mete la identidad antes del ket: $|\psi\rangle = \sum_n|n\rangle\langle n|\psi\rangle$. ¿Quieres la matriz de un operador? Mete dos, una a cada lado:

:::eq matrix-element

El número $A_{mn} = \langle m|\hat A|n\rangle$ responde: "partiendo del estado $n$, ¿cuánto lleva el operador a $m$?". La primera columna de la matriz es lo que hace con el primer estado de la base, la misma regla del capítulo {ch:matrices}.

:::steps La misma cuenta en las dos escrituras
1. **Dirac.** Un electrón puede estar en dos átomos, $|1\rangle$ y $|2\rangle$, y saltar entre ellos: $\hat H = -t\,(|1\rangle\langle2| + |2\rangle\langle1|)$.
? Lee de derecha a izquierda: $|1\rangle\langle2|$ saca el electrón de 2 y lo pone en 1.
2. Prueba $|+\rangle = \tfrac{1}{\sqrt2}(|1\rangle + |2\rangle)$: $\hat H|+\rangle = -\tfrac{t}{\sqrt2}(|2\rangle + |1\rangle) = -t\,|+\rangle$.
? Es autoestado, con energía $-t$. La diferencia, $|-\rangle$, tiene energía $+t$.
3. **Matrices.** $H = \begin{pmatrix}0&-t\\-t&0\end{pmatrix}$, y $\begin{pmatrix}0&-t\\-t&0\end{pmatrix}\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix} = -t\,\tfrac{1}{\sqrt2}\begin{pmatrix}1\\1\end{pmatrix}$.
? $H_{12} = \langle1|\hat H|2\rangle = -t$, porque $\langle1|1\rangle\langle2|2\rangle = 1$.
4. **Forma espectral.** $\hat H = -t\,|+\rangle\langle+| + t\,|-\rangle\langle-|$.
? En la base de los autoestados la matriz es diagonal. Es el enlace químico más simple que existe.
:::

## Cambiar de base

El cambio de base es otra identidad metida en el lugar correcto. Las componentes nuevas son $\langle a|\psi\rangle = \sum_n\langle a|n\rangle\langle n|\psi\rangle$. La tabla $\langle a|n\rangle$ es una matriz unitaria, porque las dos bases son ortonormales:

:::eq basis-change

La más famosa de todas une posición y momento. La componente del estado de momento $p$ en la posición $x$ es una onda plana, $\langle x|p\rangle = e^{ipx/\hbar}/\sqrt{2\pi\hbar}$, y la "matriz de cambio de base" entre las dos es la transformada de Fourier. El capítulo {ch:position-momentum} parte de ahí.

## Adjuntos sin susto

Para tomar el adjunto de cualquier expresión, invierte el orden y cambia cada pieza por su pareja: $|\psi\rangle \leftrightarrow \langle\psi|$, $\hat A \leftrightarrow \hat A^\dagger$, $c \leftrightarrow c^*$. Por ejemplo:

$$\left(c\,\hat A\hat B\,|\psi\rangle\right)^\dagger = c^*\,\langle\psi|\,\hat B^\dagger\hat A^\dagger, \qquad \langle\phi|\hat A|\psi\rangle^* = \langle\psi|\hat A^\dagger|\phi\rangle$$

:::care Errores comunes
**El bra de $c|\psi\rangle$ es $c^*\langle\psi|$**, y no $c\langle\psi|$. **Lo que está dentro del ket es un nombre, no un número**: $|2x\rangle$ no es $2|x\rangle$. **$|\psi\rangle\langle\phi|$ no es $\langle\phi|\psi\rangle$**: el primero es una matriz y el segundo, un número. **Dos kets lado a lado**, $|a\rangle|b\rangle$, solo tienen sentido para dos sistemas distintos: es el producto tensorial.
:::

## Un cristal en esta escritura

El modelo tight binding de una cadena cabe en una línea:

$$\hat H = \sum_n \varepsilon\,|n\rangle\langle n| + t\sum_n\big(|n\rangle\langle n{+}1| + |n{+}1\rangle\langle n|\big), \qquad |k\rangle = \frac{1}{\sqrt N}\sum_n e^{ikna}|n\rangle$$

Y el cálculo de la banda, en una más: $\hat H|k\rangle = (\varepsilon + te^{ika} + te^{-ika})|k\rangle$. Compara con la matriz $N \times N$ del capítulo {ch:eigenvalues}: es la misma cuenta, sin dibujar la tabla. Esa economía es la razón de que la notación haya ganado.

## Ejercicios

1. Con $|\psi\rangle = \tfrac{1}{5}(3|1\rangle + 4i|2\rangle)$, calcula $\langle\psi|\psi\rangle$ y escribe $\langle\psi|$ como fila.
2. Escribe $\hat\sigma_y$ con kets y bras.
3. Muestra que $\hat P = |\psi\rangle\langle\psi|$ obedece $\hat P^2 = \hat P$.
4. Calcula $\langle\psi|\hat H|\psi\rangle$ para el estado del ejercicio 1 y el $\hat H$ de dos átomos.

:::deep Respuestas
1. $(9 + 16)/25 = 1$, y $\langle\psi| \to \tfrac15(3, -4i)$.
2. $-i|{\uparrow}\rangle\langle{\downarrow}| + i|{\downarrow}\rangle\langle{\uparrow}|$.
3. $|\psi\rangle\langle\psi|\psi\rangle\langle\psi| = |\psi\rangle\langle\psi|$, porque el corchete del medio vale 1.
4. $-\tfrac{t}{25}\,(3\cdot4i - 4i\cdot3) = 0$. Con fase relativa $i$, los dos términos se cancelan.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué es $|a\rangle\langle b|$?
- Un número | Ese es ⟨b|a⟩, con el bra delante.
+ Un operador, que lleva b a a | Correcto. Columna por fila da una matriz.
- Un estado de dos partículas | Para eso serían dos kets, |a⟩|b⟩.
? ¿Qué es la función de onda $\psi(x)$ en la notación de Dirac?
+ $\langle x|\psi\rangle$ | Eso es. La componente del ket en la base de las posiciones.
- $|\psi\rangle$ | El ket no depende de ninguna base.
- $\langle\psi|x|\psi\rangle$ | Esa es la posición media.
? ¿Cuál es el adjunto de $i\hat A|\psi\rangle$?
- $i\langle\psi|\hat A^\dagger$ | Falta conjugar la i.
- $-i\hat A^\dagger\langle\psi|$ | El orden también se invierte.
+ $-i\langle\psi|\hat A^\dagger$ | Sí. Conjuga, cambia e invierte.
:::
