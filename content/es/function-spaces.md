---
lead: Una función es un vector con infinitas componentes. Con esa frase, todo lo que aprendiste sobre flechas y matrices pasa a valer para ondas, series de Fourier y la función de onda de un electrón.
- tratar las funciones como vectores, con producto interno y base
- escribir derivadas y potenciales como matrices
- usar la delta de Dirac sin miedo
- decir qué es un espacio de Hilbert y por qué tiene que ser completo
---
## De la lista a la gráfica

Mide la altura de una cuerda en 5 puntos: son 5 números, un vector con 5 componentes. Mide en 1000 puntos: un vector con 1000. En el límite, el índice $i$ se vuelve la posición $x$, y la componente $v_i$ se vuelve $f(x)$. Sumar funciones es sumar punto a punto, como se suman vectores.

El diccionario entero:

| Vectores | Funciones |
| --- | --- |
| índice $i$ | posición $x$ |
| $\sum_i v_i^*w_i$ | $\int f^*(x)\,g(x)\,dx$ |
| matriz $A_{ij}$ | núcleo $A(x, x')$ |
| $\delta_{ij}$ | $\delta(x - x')$ |
| autovector | autofunción |
| base ortonormal | senos y cosenos, polinomios, orbitales |

El producto interno de funciones e [@zw805la]s

:::eq inner-functions

## Una base de ondas

En un intervalo de longitud $L$, con los extremos fijos, las funciones $u_n(x) = \sqrt{2/L}\,\sin(n\pi x/L)$ son ortonormales. Compruébalo con una integral:

$$\frac{2}{L}\int_0^L \sin\frac{m\pi x}{L}\,\sin\frac{n\pi x}{L}\,dx = \delta_{mn}$$

Y toda función razonable es una suma de ellas, con coeficientes que salen del producto interno, $c_n = \int u_n^*(x)\,f(x)\,dx$, como la sombra de un vector en un eje. Para una función de período $a$ se usan las ondas $e^{i2\pi nx/a}$, y es costumbre poner el $1/a$ en el coeficiente:

:::eq fourier-coef

:::sim modes

El cuadrado de la longitud es el mismo en cualquier base, $\|f\|^2 = \sum_n|c_n|^2$. Es el teorema de Pitágoras con infinitos catetos, y se llama igualdad de Parseval. La simulación muestra cuánto de ella han recuperado ya los términos usados.

:::steps Los coeficientes de un escalón
1. Toma $f(x) = 1$ entre $0$ y $L$. Entonces $c_n = \sqrt{2/L}\int_0^L \sin(n\pi x/L)\,dx = \sqrt{2/L}\,\dfrac{L}{n\pi}\,(1 - \cos n\pi)$.
? Es la proyección de la función en la onda $n$.
2. Para $n$ par, $\cos n\pi = 1$ y $c_n = 0$. Para $n$ impar, $c_n = 2\sqrt{2L}/(n\pi)$.
? Las ondas pares son antisimétricas respecto del medio, y la función es simétrica.
3. Parseval: $L = \dfrac{8L}{\pi^2}\left(1 + \tfrac19 + \tfrac1{25} + \cdots\right)$.
? La primera onda sola lleva $8/\pi^2 = 81\%$ del cuadrado de la longitud. De regalo, la suma de la serie es $\pi^2/8$.
:::

## Las derivadas son matrices

Divide el intervalo en puntos separados por $h$. La segunda derivada en un punto depende de él y de sus dos vecinos:

:::eq second-difference

Es la misma matriz de los muelles y de la cadena de átomos. Entonces un electrón libre en una malla fina **es** un tight-binding, con salto $t = -\hbar^2/(2mh^2)$. Un potencial $V(x)$ es una matriz diagonal, con $V(x_i)$ en cada posición. Suma las dos, diagonaliza, y tienes un programa que resuelve la ecuación de Schrödinger en una dimensión para cualquier potencial. Ya funciona en los simuladores de este libro.

```python
import numpy as np
N, L = 400, 1.0                    # caixa de 1 nm
h = L / (N + 1); x = h * np.arange(1, N + 1)
c = 0.0380998                      # ħ²/2m em eV nm²
V = 0 * x                          # troque pelo potencial que quiser
H = np.diag(2*c/h**2 + V) - c/h**2 * (np.eye(N, k=1) + np.eye(N, k=-1))
E, u = np.linalg.eigh(H)
print(E[:3])                       # 0.376  1.504  3.384 eV
```

La derivada primera, sola, es antihermítica: la integración por partes cambia el signo. Multiplicada por $-i\hbar$, queda hermítica, y es el operador momento. El $i$ de la mecánica cuántica está ahí para eso.

## La delta de Dirac

¿Qué función hace el papel de $\delta_{ij}$, es decir, de "todo en un solo punto"? Una pila infinitamente fina y alta, con área 1. Es la [[delta-function]], y lo que la define es lo que hace dentro de una integral:

:::eq delta-eq

La segunda igualdad dice que sumar ondas de todos los $k$, con el mismo peso, da una pila en un punto. Es la relación de completitud de las ondas planas [@zw805bk].

La delta no es un vector de nuestro espacio: la integral de su cuadrado es infinita. Las ondas planas tampoco. Funcionan como reglas para escribir los vectores de verdad, y por eso sus "normas" son deltas en vez de 1.

## El espacio de Hilbert

Un [[hilbert-space]] es un espacio vectorial con producto interno en el que no falta nada: toda sucesión de vectores que se acercan cada vez más entre sí llega a un vector **del propio espacio**. Eso se llama completitud [@axler2024].

Los números racionales muestran el defecto que se quiere evitar: $1;\ 1{,}4;\ 1{,}41;\ 1{,}414\ldots$ son todos racionales y se acercan a $\sqrt2$, que no lo es. Las funciones continuas tienen el mismo defecto: sumas de ondas continuas pueden acercarse a un escalón. El espacio correcto es el de las funciones de cuadrado integrable, $L^2$, que incluye los escalones. En dimensión finita, todo espacio con producto interno ya es completo, y por eso el asunto no apareció antes.

:::care Qué cambia en dimensión infinita
No todo pasa sin cuidado. Un operador hermítico puede no tener ningún autovector dentro del espacio: posición y momento son así, y su espectro es continuo. La traza de un conmutador, que es cero para matrices, deja de serlo: $[x, p] = i\hbar$ es imposible con matrices finitas. Y no todo operador simétrico es autoadjunto, porque las condiciones en los bordes también cuentan. Este libro usa las reglas con el cuidado habitual de los físicos y avisa dónde fallan.
:::

## Ejercicios

1. Muestra que $f(x) = x$ y $g(x) = 1$ son ortogonales en $[-1, 1]$, y no en $[0, 1]$.
2. Calcula $\int x^2\,\delta(x - 3)\,dx$ e $\int x^2\,\delta(2x)\,dx$.
3. Aplica Gram-Schmidt a $1, x, x^2$ en $[-1, 1]$. ¿Qué polinomios famosos aparecen?

:::deep Respuestas
1. $\int_{-1}^1 x\,dx = 0$, e $\int_0^1 x\,dx = 1/2$. La ortogonalidad depende del intervalo.
2. $9$ y $0$. En general, $\delta(2x) = \tfrac12\delta(x)$.
3. $1$, $x$ y $x^2 - \tfrac13$: los polinomios de Legendre, salvo un factor. Con $x = \cos\theta$, son la parte angular de los orbitales del hidrógeno con simetría en torno al eje $z$.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué hace el papel de la suma $\sum_iv_i^*w_i$ para funciones?
- La derivada del producto | Da otra función, y queremos un número.
+ La integral de $f^*g$ | Correcto. La suma sobre el índice se volvió suma sobre las posiciones.
- El valor del producto en el origen | Eso mira un solo punto.
? ¿Qué matriz representa la segunda derivada en una malla?
+ $-2$ en la diagonal y $1$ en los vecinos, todo dividido entre $h^2$ | Eso es. Es la matriz de la cadena de átomos.
- Una diagonal con los valores de $f''$ | Eso ya sería la respuesta, no el operador.
- La identidad | La identidad no cambia la función.
? ¿Por qué la onda plana $e^{ikx}$ en toda la recta no es un vector del espacio de Hilbert?
- Porque es compleja | Los vectores complejos son bienvenidos.
- Porque no es continua | Es continua en todas partes.
+ Porque la integral de su módulo al cuadrado es infinita | Sí. Solo los paquetes, que suman muchas ondas, tienen norma finita.
:::
