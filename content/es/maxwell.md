---
lead: Hasta 1860 las leyes de la electricidad y del magnetismo no cuadraban: juntas, prohibían que un condensador se cargara. Maxwell añadió un término, y la luz apareció en la cuenta.
- mostrar por qué la ley de Ampère estaba incompleta
- leer las cuatro ecuaciones como frases
- seguir la energía y el momento del campo
- escribir los campos con potenciales
---
## El término que faltaba

La carga se conserva en cada punto. Si desaparece de aquí, es porque una corriente se la llevó:

$$\frac{\partial\rho}{\partial t} + \nabla\cdot\mathbf{J} = 0$$

Toma ahora la divergencia de la ley de Ampère. El lado izquierdo es la divergencia de un rotacional: cero, siempre. Entonces $\nabla\cdot\mathbf{J} = 0$, y la carga no podría acumularse en ningún lugar. Un condensador que se carga contradice eso [@fey218; @oswaves].

Maxwell sumó a la corriente el término $\varepsilon_0\,\partial\mathbf{E}/\partial t$, la [[displacement-current]]. Con la ley de Gauss, la divergencia pasa a dar exactamente la conservación de la carga.

:::steps Entre las placas de un condensador
1. Entre las placas no pasa ninguna carga, pero el campo $E = \dfrac{Q}{\varepsilon_0A}$ crece.
? Es el campo de dos placas con carga $Q$.
2. La corriente de desplazamiento que atraviesa el hueco es $\varepsilon_0\dfrac{\partial E}{\partial t}\,A = \dfrac{dQ}{dt} = I$.
? Igual a la corriente del hilo. Nada se interrumpe.
3. Alrededor del hueco vacío hay el mismo campo que alrededor del hilo: $B = \dfrac{\mu_0I}{2\pi r}$.
? Con placas circulares y fuera de ellas, por simetría. Sin el término nuevo, daría cero o $\mu_0I$, según la superficie elegida.
:::

## Las cuatro ecuaciones

:::eq maxwell-eq

En palabras:

- Las cargas son los manantiales del campo eléctrico.
- Un campo magnético que cambia hace girar el campo eléctrico.
- El campo magnético no tiene manantiales.
- Las corrientes, y los campos eléctricos que cambian, hacen girar el campo magnético.

Con la fuerza de Lorentz y la ley de movimiento, es toda la electrodinámica clásica. Maxwell publicó la teoría en 1865, con veinte ecuaciones y sin la notación vectorial, que solo vendría después [@maxwell1865]. Dentro de un material, las mismas ecuaciones se escriben con $\mathbf{D}$ y $\mathbf{H}$, y las fuentes pasan a ser solo las libres.

## Adónde va la energía

De las ecuaciones sale una ley de conservación para la energía del campo:

:::eq poynting-eq

El [[poynting-vector]] dice por dónde corre, y a veces la respuesta sorprende [@poynting1883].

:::steps La energía entra por los lados del hilo
1. Un hilo de radio $a$, longitud $\ell$ y tensión $V$ tiene, en la superficie, $E = \dfrac{V}{\ell}, \quad B = \dfrac{\mu_0I}{2\pi a}$.
? El campo eléctrico apunta a lo largo del hilo, y el magnético da vueltas a su alrededor.
2. El producto vectorial apunta **hacia dentro** del hilo: $S = \dfrac{EB}{\mu_0} = \dfrac{VI}{2\pi a\ell}$.
? Regla de la mano derecha.
3. Sumando en la superficie lateral: $S\cdot2\pi a\ell = VI$.
? Es exactamente el calor producido. La energía no viene por dentro del cobre: viene por el espacio de alrededor, guiada por el hilo.
:::

El campo también lleva momento, $\mathbf{S}/c^2$ por volumen. La fuerza que ejerce se calcula con el tensor de Maxwell:

:::eq stress-eq

Las líneas de campo se comportan como elásticos: tiran a lo largo y empujan de lado. A 1 T, ese empuje vale $B^2/2\mu_0 = 4\times10^5\ \mathrm{Pa}$, cuatro atmósferas. Un electroimán de 20 T tiene que aguantar cuatrocientas veces eso, y es la resistencia del acero la que limita los imanes, tanto como la superconductividad.

:::check
La luz del Sol llega con 1361 W/m². Con $S = \tfrac12\varepsilon_0cE_0^2$: $E_0 = \sqrt{\dfrac{2S}{\varepsilon_0c}} = 1{,}0\ \mathrm{kV/m}$ y $B_0 = E_0/c = 3{,}4\ \mu\mathrm{T}$. Quien la absorbe siente una presión de $S/c = 4{,}5\ \mu\mathrm{Pa}$. Es poco, pero empuja la cola de los cometas y desvía satélites a lo largo de meses.
:::

:::deep ¿Cuál es el momento de la luz dentro del vidrio?
Dos respuestas se disputaron el siglo XX: $n$ veces el del vacío (Minkowski) o $1/n$ (Abraham). La revisión de Robert Pfeifer y colegas explica el desenlace: el reparto del momento total entre "campo" y "materia" es una elección, y toda elección completa predice las mismas medidas [@pfeifer2007].
:::

## De nuevo los potenciales

Como $\nabla\cdot\mathbf{B} = 0$ sigue valiendo, $\mathbf{A}$ sigue existiendo. Pero $\mathbf{E}$ ahora puede girar, y necesita los dos potenciales:

$$\mathbf{B} = \nabla\times\mathbf{A}, \qquad \mathbf{E} = -\nabla\varphi - \frac{\partial\mathbf{A}}{\partial t}$$

Dos de las ecuaciones de Maxwell se vuelven identidades. Las otras dos quedan muy simples en el calibre de Lorenz, $\nabla\cdot\mathbf{A} + \dfrac{1}{c^2}\dfrac{\partial\varphi}{\partial t} = 0$: cada potencial obedece a una ecuación de onda con su fuente. Es el punto de partida del capítulo {ch:radiation}.

## Ejercicios

1. Un condensador de placas circulares de radio $R$ recibe una corriente $I$. Halla $B$ entre las placas a una distancia $r < R$ del eje.
2. ¿Cómo quedarían las ecuaciones si existieran cargas magnéticas?
3. Muestra que, en un conductor de conductividad $\sigma$, una carga puesta en el interior desaparece en un tiempo $\varepsilon_0/\sigma$.

:::deep Respuestas
1. $\mu_0Ir/2\pi R^2$, como dentro de un hilo grueso.
2. $\nabla\cdot\mathbf{B} = \mu_0\rho_m$ y $\nabla\times\mathbf{E} = -\partial_t\mathbf{B} - \mu_0\mathbf{J}_m$. Quedarían simétricas.
3. $\partial_t\rho = -\nabla\cdot(\sigma\mathbf{E}) = -\sigma\rho/\varepsilon_0$. En el cobre la cuenta da $10^{-19}$ s, menos que el tiempo entre colisiones, y por eso la ley de Ohm ya no vale: el tiempo real es mayor, pero aún minúsculo.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué obligó a Maxwell a sumar el término nuevo?
- Una medida del campo entre placas | Llegó mucho después.
+ La conservación de la carga | Correcto. Sin él, las ecuaciones se contradicen.
- La velocidad de la luz | Salió como consecuencia.
? ¿Por dónde llega la energía a una resistencia conectada por hilos a una pila?
- Por dentro de los hilos, con los electrones | Van a menos de un milímetro por segundo, y el campo ahí dentro es débil.
+ Por el campo en el espacio que rodea los hilos | Eso es. El vector de Poynting entra por los lados.
- Solo por el polo positivo | El flujo de energía sale de la pila alrededor de los dos hilos.
? ¿Hay campo magnético en la región entre las placas de un condensador que se carga?
+ Sí, porque el campo eléctrico está cambiando | Correcto. La corriente de desplazamiento lo produce.
- No, porque no pasa corriente | Ese fue el fallo corregido.
- Solo si hay un dieléctrico | En el vacío también.
:::
