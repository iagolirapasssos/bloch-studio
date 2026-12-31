---
lead: Un cálculo de materiales pasa casi todo el tiempo hallando autovalores de matrices. Este capítulo abre la caja: cómo redondea la computadora, por qué nunca resuelve el polinomio característico y cómo hallar 50 estados de una matriz con un millón de filas sin escribirla.
- explicar el error de redondeo y evitar los casos peligrosos
- describir el método de la potencia, el QR y el de Lanczos
- elegir entre diagonalizar todo y buscar pocos estados
- reconocer estos métodos en la entrada de un programa de DFT
---
## La computadora redondea

Un número real en la computadora tiene 53 cifras binarias, unas 16 decimales. El error relativo de cada operación es como máximo $1{,}1\times10^{-16}$ [@goldberg1991]. Parece nada, pero el número 0,1 ya no cabe exactamente, y por eso $0{,}1 + 0{,}2$ da $0{,}30000000000000004$.

El peligro es restar números casi iguales. Si dos números coinciden en 12 cifras, la diferencia solo tiene 4 fiables. Las energías de DFT son así: la energía total del silicio es de cientos de electronvoltios, y lo que interesa son diferencias de milésimas. Por eso se pide una convergencia tan ajustada.

Dos preguntas separadas deciden si un resultado sirve:

- **¿El problema es sensible?** Responde el [[condition-number]], y ningún programa lo cambia.
- **¿El algoritmo es estable?** Un buen algoritmo devuelve la respuesta exacta de un problema casi igual al tuyo.

Para matrices hermíticas hay una excelente noticia: los autovalores siempre están bien condicionados. Un error de tamaño $\epsilon$ en la matriz desplaza cada autovalor como máximo $\epsilon$.

## El método de la potencia

La idea más simple: multiplica un vector cualquiera por $H$ muchas veces, normalizando siempre. En la base de autovectores, la componente $n$ se multiplica por $\lambda_n$ cada vez. Después de $k$ pasos, la del mayor autovalor en módulo domina, y el resto se encoge como

:::eq power-method

Si los dos mayores son 1 y 0,99, hacen falta 460 pasos para ganar dos cifras. El remedio es cambiar la matriz: en $(H - \sigma I)^{-1}$, los autovalores son $1/(\lambda - \sigma)$, y el más cercano a $\sigma$ se vuelve gigantesco. Es la iteración inversa, que con un buen $\sigma$ converge en dos o tres pasos.

## Todos los autovalores: el método QR

Para hallarlos todos a la vez, factoriza $A_k = Q_kR_k$ y multiplica al revés:

:::eq qr-iteration

Cada paso es un cambio de base ortogonal, así que los autovalores no cambian. Y la matriz se va volviendo diagonal. En la práctica, primero se reduce $A$ a una forma tridiagonal, con solo tres diagonales, y después se itera en ella con desplazamientos. El costo total es de unas $10n^3$ operaciones: con $n = 1000$, segundos en una computadora común, y con $n = 100\,000$, un millón de veces más. La historia de estos métodos está bien contada en una revisión de Gene Golub y Henk van der Vorst [@golub2000].

:::check
Toma $A = \begin{pmatrix}2&1\\1&2\end{pmatrix}$. Un paso de QR da $\begin{pmatrix}2{,}8&0{,}6\\0{,}6&1{,}2\end{pmatrix}$, y el segundo $\begin{pmatrix}2{,}976&0{,}220\\0{,}220&1{,}024\end{pmatrix}$. La traza sigue siendo 4, y la diagonal camina hacia 3 y 1.
:::

## Pocos estados de una matriz enorme

Un tight-binding con un millón de átomos tiene una matriz de $10^{12}$ elementos, casi todos cero. Solo se guarda lo que no es cero, en una [[sparse-matrix]], y se hace una única operación con ella: multiplicar por un vector. De ahí salen los vectores $v, Hv, H^2v, \ldots$, que forman el [[krylov-space]].

El método de la potencia usa solo el último y tira el resto. Cornelius Lanczos propuso en 1950 aprovecharlos todos [@lanczos1950]: busca el mejor vector **dentro** de ese espacio, por el principio variacional. Ortogonalizando los vectores a medida que aparecen, la matriz en esa base sale tridiagonal:

:::eq lanczos-eq

:::sim krylov

Fíjate en que los extremos del espectro convergen primero, y en que un nivel aislado converge mucho más deprisa que los niveles amontonados. El átomo distinto de la simulación pone un nivel fuera de la banda, en $-\sqrt{13} = -3{,}6056$, y 20 pasos dan más de seis cifras. Pon su energía en cero: en la cadena perfecta, 40 pasos dan $-1{,}9987$ frente a $-1{,}9998$. El centro es lo más difícil, y quien quiere estados en medio de un gap usa la iteración con desplazamiento.

:::deep El defecto de Lanczos y cómo se arregla
En aritmética exacta, los vectores serían ortogonales para siempre. Con redondeo, en cuanto un autovalor converge su dirección vuelve a aparecer, y surgen copias falsas del mismo autovalor, los "fantasmas". Se arregla reortogonalizando los vectores nuevos contra los antiguos, o recomenzando de vez en cuando con los mejores vectores hallados. Es lo que hace la biblioteca ARPACK, detrás del `eigsh` de SciPy.
:::

## Davidson y los programas de DFT

En 1975, Ernest Davidson mejoró la receta para matrices en las que domina la diagonal, como las de la química [@davidson1975]. En vez de añadir $Hv$, se calcula el residuo $r = (H - \theta)v$, que dice lo que aún está mal, y cada componente se divide entre $\theta - H_{ii}$, una estimación barata de la corrección.

:::eq davidson-eq

Las ondas planas de energía cinética alta tienen una diagonal grande, y la receta le queda perfecta a DFT. Cuando encuentres `diagonalization = 'david'` en la entrada de Quantum ESPRESSO, o "blocked Davidson" en la salida de VASP, de eso se trata. La elección entre métodos cambia el tiempo, no la respuesta. Si la respuesta cambia, algún criterio de convergencia está flojo.

## Qué usar, y cuándo

| Problema | Tamaño | Método | SciPy / NumPy |
| --- | --- | --- | --- |
| $A\mathbf{x} = \mathbf{b}$ | hasta ~10 000 | LU | `numpy.linalg.solve` |
| $A\mathbf{x} = \mathbf{b}$, dispersa y positiva | millones | gradiente conjugado | `scipy.sparse.linalg.cg` |
| todos los estados | hasta ~10 000 | tridiagonal + QR o divide y vencerás | `numpy.linalg.eigh` |
| $H\mathbf{c} = ES\mathbf{c}$ | hasta ~10 000 | Cholesky y después lo anterior | `scipy.linalg.eigh(H, S)` |
| pocos estados | millones | Lanczos, Davidson | `scipy.sparse.linalg.eigsh` |
| mínimos cuadrados | cualquiera | QR o SVD | `numpy.linalg.lstsq` |

Los límites de la columna del medio son un orden de magnitud para una computadora de escritorio. La regla que siempre vale: usa `eigh`, y no `eig`, si la matriz es hermítica. Es más rápido, y devuelve autovalores reales en orden y autovectores ortogonales.

```python
import numpy as np, scipy.sparse as sp, scipy.sparse.linalg as sla
n = 1_000_000                      # um milhão de átomos em fila
H = sp.diags([-1.0, -1.0], [-1, 1], shape=(n, n), format="csr")
print(H.nnz)                       # só 1 999 998 números guardados
E, u = sla.eigsh(H[:2000, :2000], k=3, which="SA")
print(E)                           # três menores; exato: -2 cos(mπ/2001)
```

## Ejercicios

1. Para $x$ pequeño, ¿por qué $1 - \cos x$ es malo en la computadora, y qué fórmula igual a ella es buena?
2. ¿Cuántas multiplicaciones por $H$ pide el método de la potencia para reducir el error mil veces si $|\lambda_2/\lambda_1| = 0{,}9$?
3. Una matriz hermítica con $n = 20\,000$ tarda 10 minutos en diagonalizarse. Estima el tiempo con $n = 40\,000$.

:::deep Respuestas
1. Resta dos números casi iguales. Usa $2\sin^2(x/2)$. Con $x = 10^{-8}$, la primera da 0 y la segunda, $5\times10^{-17}$.
2. $0{,}9^k = 10^{-3}$ da $k = 66$.
3. El costo crece como $n^3$: 8 veces más, 80 minutos, y 4 veces más memoria.
:::

## Prueba lo que quedó

:::quiz
? Quieres los 20 estados más bajos de un sistema con 500 mil orbitales. ¿Qué usar?
- Diagonalizar la matriz entera | Tendría 250 mil millones de elementos.
+ Lanczos o Davidson con matriz dispersa | Correcto. Solo hace falta saber multiplicar por un vector.
- Hallar las raíces del polinomio característico | Es inestable ya para matrices de tamaño 20.
? ¿Por qué es peligroso restar números casi iguales?
+ Las cifras comunes se cancelan, y quedan las que tienen error | Eso es. El error absoluto es el mismo, y el relativo se dispara.
- La computadora no sabe restar | Cada resta se hace con 16 cifras.
- El resultado queda negativo | El signo no es el problema.
? Dos métodos de diagonalización dieron energías distintas en el mismo cálculo de DFT. ¿Qué pensar?
- Uno de ellos tiene mejor física | Los dos resuelven la misma ecuación.
- Es normal, basta hacer la media | La media de dos números no convergidos no converge.
+ La convergencia está floja en al menos uno | Sí. Ajusta el criterio hasta que coincidan.
:::
