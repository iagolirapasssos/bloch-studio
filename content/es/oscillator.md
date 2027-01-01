---
lead: Toda cosa que oscila poco alrededor de un equilibrio es un oscilador armónico: una molécula, un átomo en un cristal, la luz en una cavidad. Dirac lo resolvió sin ninguna ecuación diferencial, con un truco que usarás hasta el final del libro.
- resolver el oscilador solo con álgebra
- escribir $\hat a$, $\hat a^\dagger$, $\hat x$ y $\hat p$ como matrices
- explicar la energía de punto cero
- describir un estado coherente
---
## Factorizar una energía

La energía es $\hat H = \hat p^2/2m + m\omega^2\hat x^2/2$. Es una suma de cuadrados. Con números, $u^2 + v^2 = (u - iv)(u + iv)$. Prueba lo mismo aquí, con los dos operadores

:::eq ladder-def

Como $\hat x$ y $\hat p$ no conmutan, sobra un resto, y ese resto hace toda la física:

:::eq ladder-h

Todo se reduce a hallar los autovalores de $\hat N = \hat a^\dagger\hat a$.

:::steps La escalera, peldaño a peldaño
1. Sea $\hat N|n\rangle = n|n\rangle$. Del conmutador, $\hat N\hat a = \hat a(\hat N - 1)$. Luego $\hat N(\hat a|n\rangle) = (n - 1)\,\hat a|n\rangle$.
? El operador $\hat a$ baja un peldaño. Por la misma cuenta, $\hat a^\dagger$ sube uno.
2. $n = \langle n|\hat a^\dagger\hat a|n\rangle = \|\hat a|n\rangle\|^2 \ge 0$. El descenso tiene que parar.
? Una longitud al cuadrado nunca es negativa.
3. Solo para si algún peldaño obedece $\hat a|n\rangle = 0$, y eso exige $n = 0$. Luego $n = 0, 1, 2, \ldots$
? Si $n$ fuera 2,5, el descenso pasaría por 0,5 y llegaría a −0,5, lo que está prohibido.
4. Los tamaños: $\hat a|n\rangle = \sqrt n\,|n-1\rangle$ y $\hat a^\dagger|n\rangle = \sqrt{n+1}\,|n+1\rangle$.
? Del paso 2, la longitud de $\hat a|n\rangle$ es $\sqrt n$.
:::

Las energías son $E_n = \hbar\omega(n + \tfrac12)$, igualmente espaciadas. Y el peldaño de abajo no tiene energía cero. Quedarse quieto en el fondo exigiría posición y momento exactos a la vez. Esa [[zero-point-energy]] existe de verdad: por ella el helio no se congela a presión normal, ni cerca del cero absoluto [@enss].

## En matrices

En la base $|0\rangle, |1\rangle, |2\rangle, \ldots$, los elementos $\langle m|\hat a|n\rangle = \sqrt n\,\delta_{m,n-1}$ forman una matriz infinita, con números solo al lado de la diagonal:

:::eq ladder-matrix

La posición es $\hat x = \sqrt{\hbar/2m\omega}\,(\hat a + \hat a^\dagger)$. Con tablas así Heisenberg, Born y Jordan crearon la mecánica cuántica en 1925, antes de que Schrödinger escribiera su ecuación [@heisenberg1925; @bornjordan1925].

```python
import numpy as np
N = 40
a = np.diag(np.sqrt(np.arange(1, N)), 1)     # a em ħ = m = ω = 1
x = (a + a.T) / np.sqrt(2); p = (a - a.T) / (1j * np.sqrt(2))
H = (p @ p + x @ x).real / 2
print(np.linalg.eigvalsh(H)[:4])             # 0.5 1.5 2.5 3.5
print((x @ p - p @ x)[:3, :3])               # i na diagonal
```

Cambia el potencial en la línea de `H` y resuelves cualquier oscilador con defectos, como hace el capítulo {ch:perturbation}.

## ¿Y la función de onda?

La condición $\hat a|0\rangle = 0$, en la base de las posiciones, es $\psi_0' = -(m\omega/\hbar)\,x\,\psi_0$. La solución es una campana. Las otras salen aplicando $\hat a^\dagger$, que multiplica por $x$ y resta una derivada, tantas veces como haga falta:

:::eq ho-wave

## Un estado cuántico que parece una pelota

Un peldaño solo no se mueve: su probabilidad está quieta. Para imitar un muelle de verdad, hay que sumar muchos peldaños con las fases correctas. Los mejores son los autoestados del operador de bajada, los [[coherent-state|estados coherentes]], que Roy Glauber usó en 1963 para describir la luz del láser [@glauber1963]:

:::eq coherent

:::sim ladder

La campana va y viene sin deformarse, con $\Delta x\,\Delta p = \hbar/2$ todo el tiempo, y el punto clásico la acompaña. Las probabilidades de los peldaños forman una distribución de Poisson, de media $|\alpha|^2$ y anchura $|\alpha|$ [@zw805dyn]. Ahora elige "Gato": la suma de dos estados coherentes opuestos. Cuando las dos campanas se cruzan en el medio, aparecen franjas. Es la marca de que el sistema está en los dos lugares, y no en uno de ellos por sorteo.

:::deep Por qué un coherente sigue siendo coherente
Desarrolla en peldaños: $\hat a|\alpha\rangle = \alpha|\alpha\rangle$ pide $c_{n+1}\sqrt{n+1} = \alpha c_n$, y de ahí $c_n = e^{-|\alpha|^2/2}\alpha^n/\sqrt{n!}$.

Con el tiempo, cada término gana $e^{-i(n + 1/2)\omega t}$. El factor $e^{-in\omega t}$ se junta con $\alpha^n$, y el estado es el mismo con $\alpha$ cambiado por $\alpha e^{-i\omega t}$. El número complejo $\alpha$ gira, y su parte real da la posición media, $\langle x\rangle = \sqrt{2\hbar/m\omega}\,\mathrm{Re}\,\alpha$.
:::

## Del oscilador al fonón

Un cristal con $N$ átomos tiene $3N$ modos normales, y cada uno es un oscilador independiente. El estado del cristal es una lista de peldaños: cuántos en cada modo. Subir un peldaño en el modo $q$ es "crear un [[phonon|fonón]]", y $\hat a^\dagger_q$ es quien lo hace. El número $n$ dejó de ser un rótulo y pasó a ser un recuento de partículas. Es la idea del capítulo {ch:second-quantization}.

## Ejercicios

1. Calcula $\langle n|\hat x^2|n\rangle$ con los operadores de escalera.
2. Una molécula de H₂ vibra con $\hbar\omega = 0{,}546\ \mathrm{eV}$. ¿Cuál es la energía de punto cero, en el modelo armónico [@nisth2]?
3. ¿Por qué la matriz $4 \times 4$ de $\hat a$ no obedece $[\hat a, \hat a^\dagger] = I$?

:::deep Respuestas
1. $\tfrac{\hbar}{2m\omega}\langle n|\hat a\hat a^\dagger + \hat a^\dagger\hat a|n\rangle = \tfrac{\hbar}{m\omega}(n + \tfrac12)$. Los términos $\hat a\hat a$ y $\hat a^\dagger\hat a^\dagger$ no vuelven a $|n\rangle$.
2. $0{,}273\ \mathrm{eV}$, diez veces $k_BT$ a temperatura ambiente.
3. La traza de un conmutador de matrices finitas es cero, y la de $I$ es 4. El último elemento de la diagonal sale $-3$: la tabla se cortó ahí.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué el peldaño más bajo es $n = 0$?
+ Porque $n$ es el cuadrado de una longitud, y el descenso solo para en cero | Correcto. Es un argumento solo de álgebra.
- Por definición | Podría no ser así; la cuenta muestra que lo es.
- Porque la energía mínima es cero | La energía mínima es medio ħω.
? ¿Qué hace $\hat a^\dagger$ en $|3\rangle$?
- Da $\sqrt3\,|4\rangle$ | El factor es la raíz del peldaño de llegada.
+ Da $2\,|4\rangle$ | Eso es. √(3 + 1) = 2.
- Da $|2\rangle$ | El que baja es el operador sin daga.
? ¿Qué distingue un estado coherente de un peldaño $|n\rangle$?
- El coherente tiene energía exacta | Quien la tiene es el peldaño.
- El peldaño oscila de un lado a otro | Un peldaño solo tiene probabilidad quieta.
+ El coherente oscila como un muelle clásico y no tiene energía exacta | Sí. Mezcla muchos peldaños.
:::
