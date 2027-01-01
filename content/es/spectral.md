---
lead: Las matrices hermíticas son las que usa la naturaleza para todo lo que se mide. Tienen autovalores reales, una base completa de autovectores perpendiculares y un principio de mínimo que sostiene casi todo cálculo de energía. Este es el capítulo más importante del módulo.
- probar que los autovalores de una hermítica son reales
- escribir una matriz como suma de proyectores
- usar el principio variacional
- resolver $H\mathbf{c} = ES\mathbf{c}$, con orbitales que se solapan
---
## El teorema espectral

Una matriz es [[hermitian|hermítica]] cuando es igual a su adjunta: $H^\dagger = H$, o $H_{ij} = H_{ji}^*$. Solo eso ya garantiza tres cosas [@axler2024; @zwiebach9]:

- **Los autovalores son reales.** Una energía medida nunca es un número complejo.
- **Los autovectores de autovalores distintos son perpendiculares.**
- **Siempre hay una base ortonormal de autovectores**, incluso con autovalores repetidos. Una hermítica nunca es defectiva.

En una ecuación:

:::eq spectral

A la izquierda, la forma matricial: $U$ es unitaria y lleva los autovectores en las columnas. A la derecha, lo mismo como suma: cada autovalor por el proyector en su dirección. Quédate con la segunda forma, porque es la que se escribe en notación de Dirac.

:::deep Las dos primeras pruebas
**Reales.** De $H v = \lambda v$, con $\langle v|v\rangle = 1$, sale $\langle v|Hv\rangle = \lambda$. Pero $\langle v|Hv\rangle = \langle Hv|v\rangle = \langle v|Hv\rangle^*$, porque $H$ es su propia adjunta. Luego $\lambda = \lambda^*$.

**Perpendiculares.** Con $Hu = \mu u$, calcula $\langle u|Hv\rangle$ de las dos maneras: da $\lambda\langle u|v\rangle$ y también $\mu\langle u|v\rangle$. Entonces $(\lambda - \mu)\langle u|v\rangle = 0$, y si $\lambda \neq \mu$ el producto interno es cero.
:::

:::deep La tercera: por qué la base es completa
Por inducción en el tamaño de la matriz. El polinomio característico tiene al menos una raíz compleja, así que existe un autovector $v_1$. Considera los vectores perpendiculares a él. Si $\langle v_1|w\rangle = 0$, entonces $\langle v_1|Hw\rangle = \langle Hv_1|w\rangle = \lambda_1\langle v_1|w\rangle = 0$: la matriz $H$ no saca a nadie de ese subespacio, que tiene una dimensión menos. Dentro de él, $H$ sigue siendo hermítica. Repite hasta acabar.
:::

:::steps Una hermítica con números complejos
1. Toma $H = \begin{pmatrix}1&-i\\i&1\end{pmatrix}$. Comprueba: $H_{12} = -i$ es el conjugado de $H_{21} = i$.
? La diagonal de una hermítica siempre es real.
2. Traza 2 y determinante $1 - (-i)(i) = 1 - 1 = 0$. Luego $\lambda = 0$ y $\lambda = 2$.
? Los elementos son complejos, y los autovalores salen reales.
3. Para $\lambda = 2$: $v_1 - iv_2 = 2v_1$, o $v_1 = -iv_2$. El autovector es $(1, i)/\sqrt2$. Para $\lambda = 0$, $(1, -i)/\sqrt2$.
? Producto interno: $1\cdot1 + (i)^*(-i) = 1 + (-i)(-i) = 1 - 1 = 0$. Son perpendiculares.
4. Suma de proyectores: $H = 2\cdot\tfrac12\begin{pmatrix}1&-i\\i&1\end{pmatrix} + 0$.
? Esta matriz es dos veces un proyector, y eso ya se veía por el autovalor cero.
:::

## Dos niveles que no se cruzan

El caso más importante de este libro es también el menor. Dos estados, con energías $E_1$ y $E_2$, unidos por un acoplamiento $V$:

:::eq twolevel

:::sim twolevel

Con $V = 0$, las energías se cruzan cuando $E_1 = E_2$. Con cualquier $V$ distinto de cero, se acercan y se alejan, y la menor distancia es $2|V|$. Es el [[avoided-crossing|anticruce]] [@mwcross]. Búscalo en el resto del libro: es el enlace químico (dos orbitales de átomos vecinos), es el gap de un semiconductor (dos ondas que la red mezcla) y es el acoplamiento entre luz y vibración.

:::check
Con $E_1 - E_2 = 0{,}6\ \mathrm{eV}$ y $V = 0{,}3\ \mathrm{eV}$, la distancia entre los niveles es $\sqrt{0{,}6^2 + 4\times0{,}3^2} = \sqrt{0{,}72} = 0{,}85\ \mathrm{eV}$. Compruébalo en la simulación, que abre con esos valores.
:::

## El principio variacional

Toma un vector cualquiera, bueno o malo, y calcula el [[rayleigh-quotient]]:

:::eq rayleigh

El resultado **nunca** queda por debajo del menor autovalor. La prueba cabe en una línea: escribe $v = \sum_n c_nu_n$ en la base de autovectores, y el cociente es la media de los autovalores con pesos $|c_n|^2$. Una media no puede ser menor que el menor de los números.

Esto convierte el problema de hallar la energía del estado fundamental en uno de minimizar: supón una forma con algunos parámetros y baja. El error en la energía es cuadrático en el error del vector. Un vector con un 10% de error falla en la energía cerca del 1% de la distancia hasta los niveles de arriba. Por eso los orbitales aproximados dan buenas energías.

:::check
Para las tres masas del capítulo {ch:eigenvalues}, supón $v = (1, 1, 1)$. Entonces $Mv = (1, 0, 1)$ y $R = 2/3 = 0{,}667$. El valor exacto es $0{,}586$. Con $v = (2, 3, 2)$, $Mv = (1, 2, 1)$ y $R = (2 + 6 + 2)/17 = 0{,}588$. Una suposición con números enteros falló solo un 0,4%.
:::

## Matrices que conmutan

Dos hermíticas pueden diagonalizarse **en la misma base** exactamente cuando conmutan, $[A, B] = 0$. Un lado es fácil: las matrices diagonales siempre conmutan. El otro: si $Av = \lambda v$, entonces $A(Bv) = B(Av) = \lambda(Bv)$, y $Bv$ también es autovector de $A$ con el mismo $\lambda$. Si solo existe uno, $Bv$ es múltiplo de $v$, y $v$ es autovector de las dos.

Así entra la simetría en la física. Si una operación $S$ deja el cristal igual, conmuta con $H$, y los estados pueden etiquetarse con los autovalores de las dos. El $k$ del teorema de Bloch es la etiqueta de la traslación.

## Cuando la base no es ortogonal

Los orbitales de átomos vecinos se solapan. Entonces $\langle\phi_i|\phi_j\rangle = S_{ij}$ no es la identidad, y la ecuación gana una matriz en el lado derecho:

:::eq generalized

La matriz $S$ es [[positive-definite]], porque $\mathbf{c}^\dagger S\mathbf{c}$ es la norma de un vector. Las matrices así tienen raíz cuadrada. Per-Olov Löwdin usó esto en 1950 para volver al problema común [@lowdin1950]: con $\mathbf{c} = S^{-1/2}\mathbf{d}$, la ecuación queda $(S^{-1/2}HS^{-1/2})\,\mathbf{d} = E\,\mathbf{d}$. Los orbitales nuevos son ortogonales y, entre todos los posibles, los más parecidos a los originales.

:::steps Dos orbitales con solapamiento
1. $H = \begin{pmatrix}\varepsilon&t\\t&\varepsilon\end{pmatrix}$ y $S = \begin{pmatrix}1&s\\s&1\end{pmatrix}$. La condición es $\det(H - ES) = 0$.
? $E$ multiplica también los elementos de fuera de la diagonal.
2. $(\varepsilon - E)^2 = (t - Es)^2$, y por tanto $\varepsilon - E = \pm(t - Es)$.
? Saca la raíz de los dos lados.
3. $E_\pm = \dfrac{\varepsilon \pm t}{1 \pm s}$.
? Con $t < 0$, el nivel de arriba sube más de lo que baja el de abajo, por el $1 - s$. Por eso dos átomos de helio no forman un enlace químico.
:::

## Ejercicios

1. Muestra que $e^{i\theta}H$ no es hermítica en general, pero $AB + BA$ sí, si $A$ y $B$ lo son.
2. Una matriz hermítica tiene autovalores $-1$, $2$ y $5$. ¿Entre qué valores queda $\langle v|Hv\rangle$ para $\langle v|v\rangle = 1$?
3. Descompón $\begin{pmatrix}2&1\\1&2\end{pmatrix}$ en proyectores.

:::deep Respuestas
1. La adjunta de $e^{i\theta}H$ es $e^{-i\theta}H$. En cambio $(AB + BA)^\dagger = BA + AB$.
2. Entre $-1$ y $5$: es una media de los autovalores.
3. $3\cdot\tfrac12\begin{pmatrix}1&1\\1&1\end{pmatrix} + 1\cdot\tfrac12\begin{pmatrix}1&-1\\-1&1\end{pmatrix}$.
:::

## Prueba lo que quedó

:::quiz
? Dos estados con la misma energía se unen con un acoplamiento de 0,1 eV. ¿A qué distancia quedan los nuevos niveles?
- 0,1 eV | Cada nivel se desplaza 0,1 eV, uno hacia arriba y otro hacia abajo.
+ 0,2 eV | Eso es. En el cruce la distancia es 2V.
- Siguen juntos | Solo si el acoplamiento fuera cero.
? Calculaste la energía de un estado aproximado y obtuviste un valor menor que el exacto del estado fundamental. ¿Qué concluir?
- El estado es mejor que el exacto | El principio variacional lo prohíbe.
+ Hay un error en la cuenta o el hamiltoniano no es el mismo | Correcto. La media no puede quedar por debajo del menor autovalor.
- El estado no está normalizado, y no pasa nada | La norma ya se descuenta en el cociente.
? $A$ y $B$ son hermíticas y conmutan. Entonces
+ existe una base en la que las dos son diagonales | Sí. Es la base que etiqueta los estados con los dos números.
- son iguales | La identidad conmuta con todo y no es igual a todo.
- sus autovalores son iguales | Solo la base es común.
:::
