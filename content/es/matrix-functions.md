---
lead: ¿Qué es $e$ elevado a una matriz? Es la respuesta de toda ecuación en la que la velocidad de cambio depende linealmente del estado: circuitos, poblaciones, rotaciones y la ecuación de Schrödinger. Aquí aprendes a resolver sistemas de ecuaciones diferenciales con matrices.
- calcular la exponencial de una matriz de tres maneras
- resolver $\dot{\mathbf{x}} = A\mathbf{x}$ y clasificar el movimiento
- usar las matrices de Pauli como base de las matrices 2 × 2
- decir por qué $e^{A+B}$ en general no es $e^Ae^B$
---
## Una función aplicada a una matriz

Ya sabemos sumar y multiplicar matrices, así que sabemos calcular polinomios de ellas. Una serie de potencias es un polinomio sin fin, y la más importante define la [[matrix-exponential]]:

:::eq matexp

Si la matriz es diagonalizable, hay un atajo que sirve para **cualquier** función: aplica la función a los autovalores y vuelve a la base original.

:::eq function-of-matrix

Así se calcula $\sqrt{S}$, del método de Löwdin, o la ocupación de Fermi de un hamiltoniano, $f(H)$.

:::steps La misma exponencial, por tres caminos
1. Toma $J = \begin{pmatrix}0&-1\\1&0\end{pmatrix}$ y calcula $e^{\theta J}$. **Por la serie:** $J^2 = -I$, $J^3 = -J$, $J^4 = I$, y el ciclo se repite.
? La matriz $J$ hace el papel del número $i$.
2. Junta las potencias pares y las impares: $e^{\theta J} = I\cos\theta + J\sin\theta = \begin{pmatrix}\cos\theta&-\sin\theta\\\sin\theta&\cos\theta\end{pmatrix}$.
? Es la fórmula de Euler con matrices: la exponencial de $J$ es una rotación.
3. **Por los autovalores:** son $\pm i$, y pasan a $e^{\pm i\theta}$. La traza es $2\cos\theta$, igual a la del resultado.
? El determinante es $e^{i\theta}e^{-i\theta} = 1$.
4. **Por muchos pasos pequeños:** $(I + \theta J/n)^n \to e^{\theta J}$. Con $\theta = 1$ y $n = 1000$, el primer elemento da $0{,}5406$, frente a $\cos 1 = 0{,}5403$.
? Una rotación finita es una infinidad de empujones minúsculos.
:::

## Sistemas de ecuaciones diferenciales

Deriva la serie de $e^{At}$ respecto del tiempo y sale $A\,e^{At}$. Luego [@mit1803]:

:::eq linear-ode

:::sim flow

Cada autovalor gobierna una parte del movimiento. La parte real dice si crece o muere, y la imaginaria dice con qué frecuencia gira. Recorre los cinco ejemplos y compara:

| Autovalores | Movimiento | Ejemplo físico |
| --- | --- | --- |
| reales, negativos | todo vuelve al reposo | puerta con amortiguador fuerte |
| reales, signos opuestos | silla: casi todo huye | lápiz de pie |
| imaginarios puros | gira para siempre | péndulo sin fricción, estado cuántico |
| complejos, parte real negativa | espiral entrante | cuerda que suena y se apaga |

Una ecuación de segundo orden también cabe aquí. En $m\ddot x = -Kx - b\dot x$, llama $v$ a la velocidad y escribe

$$\frac{d}{dt}\begin{pmatrix}x\\v\end{pmatrix} = \begin{pmatrix}0&1\\-K/m&-b/m\end{pmatrix}\begin{pmatrix}x\\v\end{pmatrix}$$

Si hay un empujón constante, $\dot{\mathbf{x}} = A\mathbf{x} + \mathbf{b}$, primero halla el punto en reposo, $\mathbf{x}^* = -A^{-1}\mathbf{b}$, y después aplica la exponencial a la diferencia.

:::check
Con $m = 1$, $K = 5$ y $b = 2$, la matriz tiene traza $-2$ y determinante $5$. Los autovalores son $-1 \pm 2i$: oscila con frecuencia 2 y muere como $e^{-t}$.
:::

## La exponencial de una hermítica es unitaria

La ecuación de Schrödinger es $i\hbar\,\dot{\boldsymbol\psi} = H\boldsymbol\psi$. Es nuestra ecuación, con $A = -iH/\hbar$:

:::eq propagator

Como $H$ es hermítica, los autovalores de $A$ son imaginarios puros. Nada crece ni muere, solo gira. Y $U^\dagger = e^{+iHt/\hbar} = U^{-1}$, luego $U$ es [[unitary]] y la probabilidad se conserva. Las dos familias se corresponden: **la hermítica es el generador, la unitaria es el movimiento** [@zw805dyn].

## Las matrices de Pauli

Toda matriz hermítica 2 × 2 es una combinación real de cuatro: la identidad y las tres [[pauli-matrices]]:

:::eq pauli

Cada una tiene traza 0, determinante $-1$, autovalores $\pm1$ y cuadrado igual a la identidad. Dos distintas anticonmutan, y su producto da la tercera [@zw805spin]:

:::eq pauli-algebra

Con ellas, cualquier problema de dos niveles se vuelve geometría. Escribe $H = a_0I + \mathbf{a}\cdot\boldsymbol\sigma$. Los autovalores son $a_0 \pm |\mathbf{a}|$, y la exponencial tiene forma cerrada:

:::eq pauli-exp

:::deep Prueba de la forma cerrada
Del álgebra de las matrices de Pauli, $(\hat{\mathbf{n}}\cdot\boldsymbol\sigma)^2 = |\hat{\mathbf{n}}|^2I = I$: los términos cruzados se cancelan porque las matrices anticonmutan. Entonces $\hat{\mathbf{n}}\cdot\boldsymbol\sigma$ se comporta como un número cuyo cuadrado es 1, y la serie de la exponencial se separa en potencias pares, que suman $\cos$, e impares, que suman $-i\sin$ por la matriz. Es la misma cuenta hecha con $J$.
:::

La mitad del ángulo, $\theta/2$, tiene una consecuencia extraña: girar un espín 360° cambia el signo del estado. Solo con 720° vuelve al principio.

## El orden importa también en el exponente

Con números, $e^{a+b} = e^ae^b$. Con matrices, eso solo está garantizado cuando conmutan. En general, la [[bch-formula]] dice

:::eq bch

Los términos siguientes traen conmutadores de conmutadores. Si $[A, B]$ conmuta con los dos, como en el caso de posición y momento, la fórmula para en el segundo término.

Los programas aprovechan el error pequeño en tiempos cortos. Divide el hamiltoniano en energía cinética $T$, fácil en la base de ondas, y potencial $V$, fácil en la base de posiciones, y alterna: $e^{-i(T+V)\Delta t} \approx e^{-iV\Delta t/2}e^{-iT\Delta t}e^{-iV\Delta t/2}$, con un error que cae como $\Delta t^3$. Es uno de los métodos más usados para mover paquetes de ondas. La simulación del capítulo {ch:position-momentum} usa otro, también de pasos cortos: alterna las partes real e imaginaria de la onda.

:::story
Calcular bien $e^A$ es más difícil de lo que parece. En 1978, Cleve Moler y Charles Van Loan escribieron un artículo titulado "Diecinueve maneras dudosas de calcular la exponencial de una matriz", y en 2003 volvieron al tema, 25 años después [@moler2003]. La conclusión: hay métodos mejores y peores, y ninguno sirve para todo. Sumar la serie término a término está entre los peores: para $e^{-20}$, los términos pasan de $10^7$ antes de cancelarse.
:::

```python
import numpy as np
from scipy.linalg import expm
A = np.array([[0, 1], [-5, -2]])
print(np.linalg.eigvals(A))        # -1 ± 2i
print(expm(A * 0.5) @ [1, 0])      # posição e velocidade em t = 0,5
print(np.exp(A))                   # cuidado: exponencial de cada elemento, outra coisa
```

## Ejercicios

1. Calcula $e^N$ para $N = \begin{pmatrix}0&3\\0&0\end{pmatrix}$.
2. Muestra que $\det e^A = e^{\mathrm{tr}A}$.
3. Escribe $\begin{pmatrix}3&1-i\\1+i&1\end{pmatrix}$ con matrices de Pauli y halla los autovalores.

:::deep Respuestas
1. $N^2 = 0$, así que la serie para: $e^N = I + N = \begin{pmatrix}1&3\\0&1\end{pmatrix}$.
2. El determinante es el producto de los autovalores $e^{\lambda_i}$, que es $e^{\sum\lambda_i}$, y la suma de los autovalores es la traza.
3. $2I + \sigma_x + \sigma_y + \sigma_z$. Los autovalores son $2 \pm \sqrt3$.
:::

## Prueba lo que quedó

:::quiz
? Los autovalores de $A$ son $-0{,}1 \pm 3i$. ¿Cómo se mueve la solución de $\dot{\mathbf{x}} = A\mathbf{x}$?
- Huye en línea recta | La parte imaginaria la hace girar.
+ Gira muchas veces mientras se encoge despacio | Correcto. La frecuencia es 3 y el decaimiento, 0,1.
- Gira para siempre con el mismo tamaño | Eso pediría parte real cero.
? ¿Cuándo $e^{A+B} = e^Ae^B$?
- Siempre | Solo con números.
- Cuando A y B son hermíticas | Dos hermíticas pueden no conmutar.
+ Cuando A y B conmutan | Eso es. El primer término de corrección es la mitad del conmutador.
? $H$ es hermítica. ¿Qué es $e^{-iHt/\hbar}$?
+ Unitaria | Sí. Por eso la probabilidad se conserva.
- Hermítica | Su adjunta tiene el signo contrario en el exponente.
- Un proyector | Los proyectores no tienen inversa, y esta sí.
:::
