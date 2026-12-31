---
lead: Factorizar un número revela de qué está hecho. Factorizar una matriz también. Este capítulo reúne las factorizaciones que usa todo programa científico, y se detiene en la más poderosa, la descomposición en valores singulares, que funciona para cualquier matriz.
- elegir la factorización correcta para cada problema
- explicar la SVD como rotación, escala y rotación
- aproximar una matriz por otra de rango menor
- calcular el número de condición y decir qué amenaza
---
## El mapa de las factorizaciones

| Nombre | Forma | Exige | Sirve para |
| --- | --- | --- | --- |
| LU | $PA = LU$ | cuadrada | resolver $A\mathbf{x} = \mathbf{b}$ |
| Cholesky | $A = LL^\dagger$ | hermítica y positiva | lo mismo, con la mitad del costo; $H\mathbf{c} = ES\mathbf{c}$ |
| QR | $A = QR$ | cualquiera | mínimos cuadrados, ortogonalizar, autovalores |
| Espectral | $A = U\Lambda U^\dagger$ | normal: $AA^\dagger = A^\dagger A$ | energías y estados, funciones de matriz |
| Schur | $A = UTU^\dagger$ | cuadrada | autovalores de matrices sin simetría |
| SVD | $A = U\Sigma V^\dagger$ | nada | rango, compresión, entrelazamiento |
| Polar | $A = UP$ | cuadrada | separar rotación de deformación |

Aquí $L$ es triangular inferior, $R$ y $T$ son triangulares superiores, $P$ en $PA$ es una permutación y, en la polar, $P$ es positiva. Las matrices $U$, $V$ y $Q$ tienen columnas ortonormales.

:::steps Cholesky a mano
1. Toma $A = \begin{pmatrix}4&2\\2&5\end{pmatrix}$ y busca $L = \begin{pmatrix}a&0\\b&c\end{pmatrix}$ con $LL^T = A$.
? Es la raíz cuadrada triangular de una matriz positiva.
2. $LL^T = \begin{pmatrix}a^2&ab\\ab&b^2 + c^2\end{pmatrix}$. Luego $a = 2$, $b = 1$ y $c = \sqrt{5 - 1} = 2$.
? Se resuelve en orden, sin volver atrás.
3. Si en lugar del 5 hubiera un 0,5, haría falta $\sqrt{0{,}5 - 1}$.
? La raíz de un negativo delata que la matriz no es positiva. Es la prueba que usan los programas.
:::

## La descomposición en valores singulares

Los autovalores piden una matriz cuadrada y bien portada. La [[svd]] no pide nada: **toda** matriz, de cualquier forma, es una rotación, una escala a lo largo de los ejes y otra rotación [@axler2024; @strang1993]:

:::eq svd-eq

Los números $\sigma_i \ge 0$, en orden decreciente, son los valores singulares. La segunda forma lo dice todo: la matriz es una suma de términos simples, cada uno una columna por una fila, y el más importante va primero. El rango es el número de $\sigma_i$ distintos de cero.

:::deep De dónde sale
La matriz $A^\dagger A$ es hermítica, y sus autovalores no son negativos, porque $\langle v|A^\dagger Av\rangle = \|Av\|^2$. Toma su base ortonormal $v_i$ de autovectores, con autovalores $\sigma_i^2$, y define $u_i = Av_i/\sigma_i$ cuando $\sigma_i \neq 0$.

Los $u_i$ también son ortonormales: $\langle u_i|u_j\rangle = \langle v_i|A^\dagger Av_j\rangle/(\sigma_i\sigma_j) = \delta_{ij}$. Entonces $Av_i = \sigma_iu_i$ para todo $i$, y multiplicar por $\sum_i v_iv_i^\dagger = I$ da la suma.
:::

:::steps La SVD de una matriz pequeña
1. Toma $A = \begin{pmatrix}3&0\\4&5\end{pmatrix}$. Calcula $A^TA = \begin{pmatrix}25&20\\20&25\end{pmatrix}$.
? Una matriz sin simetría se volvió una simétrica.
2. Los autovalores son $45$ y $5$. Luego $\sigma_1 = 3\sqrt5 = 6{,}71$ y $\sigma_2 = \sqrt5 = 2{,}24$.
? El producto es $15$, igual al módulo del determinante.
3. $v_1 = (1, 1)/\sqrt2$ y $u_1 = Av_1/\sigma_1 = (3, 9)/(\sqrt2\cdot3\sqrt5) = (1, 3)/\sqrt{10}$.
? El círculo de radio 1 se vuelve una elipse con semiejes 6,71 y 2,24, y $u_1$ es la dirección del mayor.
:::

Compara con los autovalores de esta misma matriz, que son 3 y 5. No son los mismos números: autovalores y valores singulares solo coinciden cuando la matriz es hermítica y positiva.

## Tirar lo que no pesa

Corta la suma en los $r$ primeros términos. Lo que queda es la **mejor** matriz de rango $r$ posible, resultado de Carl Eckart y Gale Young de 1936 [@eckart1936]. El error es lo que se cortó:

:::eq eckart-young

:::sim lowrank

Con un solo término aparece el cristal perfecto: la red cuadrada es una columna por una fila. El grano girado y la vacante piden más términos, porque estropean el orden. La misma idea comprime imágenes, limpia el ruido de las medidas y guarda estados cuánticos de muchos cuerpos en redes de tensores.

Para matrices enormes, calcular la SVD entera sale caro. Desde los años 2000 se usa el azar: multiplica la matriz por algunos vectores sorteados, y el resultado ya revela las direcciones más importantes. El costo cae de $O(mnr)$ a $O(mn\log r)$ [@halko2011].

## Resolver lo que no tiene solución

La SVD también da una inversa a quien no la tiene. La [[pseudo-inverse]] cambia cada $\sigma_i$ por $1/\sigma_i$ y deja los ceros en cero:

:::eq pinv

El vector $\mathbf{x} = A^+\mathbf{b}$ siempre es una buena respuesta: si hay una solución, es ella; si no la hay, es la de mínimos cuadrados; si hay infinitas, es la más corta.

## El número que avisa del peligro

El [[condition-number]] es la razón entre el mayor y el menor valor singular:

:::eq condition

Dice cuánto puede crecer en la respuesta un error del lado derecho. Si $\kappa = 10^6$, se pierden hasta 6 de las 16 cifras que guarda la computadora. Orbitales muy parecidos entre sí hacen que la matriz $S$ tenga un $\kappa$ enorme, y ese es el aviso de "linear dependence" que dan los programas de química cuando la base es demasiado grande.

:::check
La matriz $\begin{pmatrix}1&1\\1&1{,}0001\end{pmatrix}$ tiene determinante $0{,}0001$ y $\kappa \approx 4\times10^4$. Con $\mathbf{b} = (2, 2)$ la solución es $(2, 0)$. Con $\mathbf{b} = (2;\ 2{,}0001)$, es $(1, 1)$. Cambiar la cuarta cifra de un número cambió la respuesta por completo.
:::

## Ejercicios

1. ¿Cuáles son los valores singulares de una matriz unitaria?
2. Halla la pseudoinversa de la columna $\begin{pmatrix}3\\4\end{pmatrix}$.
3. ¿Con cuántos números se puede guardar una matriz $1000 \times 1000$ de rango 10?

:::deep Respuestas
1. Todos iguales a 1, porque $U^\dagger U = I$. El número de condición es 1, el mejor posible.
2. $\sigma = 5$, $u = (3, 4)/5$, $v = 1$. Luego $A^+ = (3, 4)/25$, y $A^+A = (9 + 16)/25 = 1$.
3. $10\,(1000 + 1000 + 1) = 20\,010$, en vez de un millón.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué matrices tienen SVD?
- Solo las cuadradas | Son los autovalores los que piden eso.
- Solo las hermíticas | Esas tienen incluso más: una sola base.
+ Todas | Correcto. De cualquier forma y rango.
? El número de condición de tu matriz es $10^{14}$. ¿Qué esperar de la solución?
+ Solo una o dos cifras fiables | Eso es. De las 16 cifras, se pierden hasta 14.
- Nada especial | Números tan altos son un aviso serio.
- Que no existe solución | Existe, pero es muy sensible.
? ¿Por qué el cristal perfecto de la simulación cabe en un solo término?
- Porque tiene pocos átomos | El número de átomos no importa.
+ Porque la densidad es un patrón en x por un patrón en y | Sí. Una columna por una fila tiene rango 1.
- Porque la figura es pequeña | Una foto del mismo tamaño pediría muchos.
:::
