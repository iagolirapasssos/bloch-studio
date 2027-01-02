---
lead: Casi ningún dispositivo real tiene solución en papel. Las antenas de móvil, los chips de luz y los aviones invisibles al radar salen de la computadora. Este capítulo muestra cómo se hace el cálculo por dentro y, más importante, cómo saber si está bien.
- escribir un programa de FDTD en una dimensión
- elegir la malla y el paso de tiempo
- absorber ondas en el borde de la malla
- elegir entre FDTD, elementos finitos y otros métodos
---
## Maxwell en un tablero

Kane Yee halló en 1966 el arreglo que todavía se usa [@yee1966]. Pon $E$ en los nodos de la malla y $H$ en el medio de las casillas. Haz lo mismo en el tiempo: $E$ en los instantes enteros, $H$ en los medios. Cada derivada queda centrada, con error de segundo orden, y cada campo avanza usando solo los vecinos:

:::eq yee-eq

Es el método de diferencias finitas en el dominio del tiempo, FDTD por su sigla en inglés [@inan; @meep2010]. No hay sistema lineal ni matriz. En tres dimensiones, las componentes de $\mathbf{E}$ quedan en las aristas de cada cubo y las de $\mathbf{H}$, en las caras, y $\nabla\cdot\mathbf{B} = 0$ se mantiene solo, salvo el redondeo.

:::sim emfdtd

El programa entero cabe en veinte líneas, en unidades con $c = \Delta x = 1$:

```python
import numpy as np

N, n, S = 800, 2.0, 0.5
eps = np.ones(N + 1)
eps[N // 2:] = n**2
eps[N // 2] = (1 + n**2) / 2      # media en la frontera
x = np.arange(N + 1)

def pulso(x):
    return np.exp(-((x - 200) / 20)**2)

E = pulso(x)
H = pulso(x[:-1] + 0.5 + S / 2)   # medio paso adelante
antes = (E[:400]**2 + H[:400]**2).sum()

for paso in range(900):
    E[1:-1] -= S / eps[1:-1] * (H[1:] - H[:-1])
    H -= S * (E[1:] - E[:-1])

despues = (E[:400]**2 + H[:400]**2).sum()
print(despues / antes, ((n - 1) / (n + 1))**2)
```

Imprime 0,1110 frente a 0,1111 de la fórmula de Fresnel.

## El paso que no puede ser grande

En un paso de tiempo, la información avanza una casilla en la malla. Si la luz avanza más que eso, el programa no puede seguirla, y el error explota:

:::eq courant-eq

Es el [[courant-number]]. En la simulación, pon 1,05 y espera.

La malla también cambia la velocidad de la luz. Una onda plana en la malla obedece a

:::eq numdisp-eq

Con $S = 0{,}5$ y 10 puntos por longitud de onda, la onda va un 1,2% más despacio. Con 20 puntos, un 0,3%. El error cae con el cuadrado, y se acumula: después de cien longitudes de onda, un 0,3% ya es un tercio de onda de retraso. En dos o tres dimensiones, además depende de la dirección.

:::steps ¿Cuánto cuesta un cubo de 5 μm de silicio?
1. Con luz de 1,55 μm e índice 3,5, 20 puntos por onda dentro del material piden $\Delta x = \dfrac{\lambda}{20\,n} = \dfrac{1550}{20\times3{,}5} = 22\ \mathrm{nm}$.
? Cuenta la onda en el material, y no en el vacío.
2. Son $(5000/22)^3 \approx 1{,}2\times10^7$ casillas, con seis campos de 8 bytes: 0,6 GB.
? Cabe en una computadora común.
3. El paso es $\Delta t = \dfrac{0{,}5\,\Delta x}{c} = 3{,}7\times10^{-17}\ \mathrm{s}$. Un picosegundo son 27 mil pasos.
? Una resonancia con $Q$ alto suena mucho más que eso, y ahí es donde sufre el FDTD.
4. Cortar $\Delta x$ a la mitad multiplica el costo por 16.
? Ocho veces más casillas y dos veces más pasos.
:::

## El borde que se traga la onda

La malla se acaba, y el espacio, no. Un borde simple es un espejo. Jean-Pierre Berenger mostró en 1994 cómo construir una capa que absorbe sin reflejar [@berenger1994]. La lectura más clara es la de una coordenada que se vuelve compleja [@johnsonpml]:

:::eq pml-eq

La onda no nota el cambio, porque la solución sigue siendo la misma función, vista en otros puntos. Solo decae. Es la [[matched-layer]].

:::care Es perfecta en las ecuaciones, y no en la malla
Al pasar a la malla, queda una pequeña reflexión, que disminuye si la absorción se enciende poco a poco. Y la PML falla cuando la estructura entra en ella con un dibujo periódico, como un cristal fotónico cortado, o con ondas en que la fase y la energía van en sentidos opuestos [@johnsonpml].
:::

## Otros caminos

| Método | Cómo funciona | Bueno para |
|---|---|---|
| FDTD | avanza en el tiempo en una malla | respuesta en banda ancha, pulsos, materiales no lineales |
| Elementos finitos | malla de tetraedros, una frecuencia cada vez | formas curvas, metales, resonancias |
| Ondas planas | autovalores en una celda que se repite | bandas de cristales fotónicos [@mpb2001] |
| Ecuaciones integrales | solo la superficie, con funciones de Green | antenas y objetos grandes en espacio libre |

Los elementos finitos parten de una forma integral de la ecuación, multiplicada por una función de prueba $\mathbf{w}$:

$$\int\left[\frac{1}{\mu_r}(\nabla\times\mathbf{w})\cdot(\nabla\times\mathbf{E}) - \frac{\omega^2}{c^2}\,\varepsilon_r\,\mathbf{w}\cdot\mathbf{E}\right]dV = i\omega\mu_0\int\mathbf{w}\cdot\mathbf{J}\;dV$$

El campo se vuelve una suma de funciones simples en cada tetraedro, y la integral, una matriz dispersa. Las funciones usadas viven en las **aristas**, y no en los vértices. Con funciones de vértice aparecen soluciones falsas, con divergencia incorrecta. Es el mismo cuidado de Yee, en otro lenguaje.

## Cómo saber si está bien

1. **Converge.** Repite con una malla más fina y mira cómo cambia el número. Si no cambió, bien; si cambió, sigue. Mira {ch:convergence}.
2. **Compara con una solución exacta.** Fresnel para capas, Mie para esferas. La simulación de {ch:scattering} sirve de plantilla.
3. **Comprueba la energía.** Reflexión, transmisión y absorción deben sumar 1.
4. **Intercambia fuente y detector.** En medios recíprocos, la señal es la misma.
5. **Aleja el borde.** Si el resultado cambia, la absorción no está bien.

En un escalón de índice, el orden del error cae de dos a uno, porque la frontera pasa por el medio de una casilla. Los programas serios hacen ahí una media cuidadosa de $\varepsilon$ para recuperar la precisión. La línea "media en la frontera" del código de arriba es su versión más simple.

## Ejercicios

1. Muestra que la relación de dispersión de la malla da $\omega = ck$ exacto cuando $S = 1$.
2. ¿Por qué no se usa siempre $S = 1$?
3. Un metal tiene $\varepsilon_r = -20$. ¿Qué pasa si pones ese número directamente en el FDTD?

:::deep Respuestas
1. $\sin(\omega\Delta t/2) = \sin(k\Delta x/2)$ con $\Delta x = c\Delta t$.
2. En 2D y 3D el límite es menor que 1, y dentro de un material de índice $n$ la onda avanza $S/n$ casillas por paso, y no una.
3. La cuenta explota. Un $\varepsilon$ negativo solo existe junto con dispersión: hay que calcular también la polarización, con la ecuación del muelle de {ch:scattering}.
:::

## Prueba lo que quedó

:::quiz
? Cortas la malla a la mitad sin cambiar el paso de tiempo. El programa explota. ¿Por qué?
- Falta memoria | Se detendría con otro aviso.
+ El número de Courant se duplicó y pasó del límite | Correcto. Corta también el tiempo.
- La malla fina es menos precisa | Es más precisa.
? La suma R + T dio 1,04 en un material sin pérdidas. Eso
- es aceptable | La energía no aparece de la nada.
- muestra ganancia en el material | No hay ganancia en el modelo.
+ avisa de un error: normalización, tiempo corto o borde malo | Eso es. Búscalo antes de seguir.
? ¿Qué método usarías para la respuesta de una antena en cien frecuencias de una sola vez?
+ FDTD, con un pulso corto y la transformada de Fourier | Correcto. Una corrida las da todas.
- Ondas planas | Sirven para estructuras periódicas.
- Elementos finitos con una frecuencia | Funciona, pero son cien cuentas.
:::
