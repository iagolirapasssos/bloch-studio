---
lead: En una fila de espines no hay orden. En un plano, sí. Entre las dos situaciones está la solución exacta más famosa de la física estadística y la mejor oportunidad que existe de ver ocurrir una transición de fase, porque cabe en tu pantalla.
- localizar la temperatura crítica exacta de la red cuadrada
- explicar el argumento de la dualidad
- comparar una simulación con la solución exacta
- reconocer el modelo en materiales de una capa atómica
---
## Qué cambia al ganar una dimensión

El modelo es el mismo de {ch:ising-1d}. Solo cambió la red: ahora cada espín tiene cuatro vecinos en una cuadrícula. El argumento de las paredes ya avisó de que eso basta. Para invertir una isla de lado $L$ se paga una frontera entera, y no dos puntos. En frío, eso es demasiado caro, y el orden sobrevive.

Entonces hay una temperatura en que se pierde. ¿Cuál?

## La dualidad: adivinar sin resolver

En 1941, Hendrik Kramers y Gregory Wannier hallaron la respuesta sin calcular la función de partición [@kramers1941]. El argumento es bonito y corto.

En frío, las disposiciones importantes son pocas islas en un mar ordenado, y la suma se organiza por los contornos de las islas. En caliente, la suma se organiza por lazos cerrados de enlaces. Dibujados, los dos conjuntos son las mismas figuras, uno en la cuadrícula y el otro en la cuadrícula desplazada media casilla. Luego un sistema caliente es igual a uno frío, con los acoplamientos cambiados por $\sinh 2K\,\sinh 2K^* = 1$. Eso es la [[duality]].

:::steps De la simetría al número
1. Si hay una única temperatura crítica, tiene que ser su propia imagen: $K^* = K$.
? Si hubiera una singularidad en $K$ y la imagen fuera otra, serían dos transiciones, y no una.
2. Entonces $\sinh^2 2K_c = 1$, o $\sinh 2K_c = 1$.
? Basta poner $K^* = K$ en la relación.
3. $2K_c = \ln(1 + \sqrt2) = 0{,}8814$.
? Es el arcoseno hiperbólico de 1.
4. $k_BT_c/J = 1/K_c = 2{,}269$.
? El campo medio daba 4. La verdad es poco más de la mitad.
:::

:::eq onsager-tc

El paso 1 supone que la transición es una sola. Quien demostró que existe, y calculó la energía libre entera, fue Lars Onsager, en 1944 [@onsager1944]. La solución pasa por una matriz de transferencia de tamaño $2^L$, que logró diagonalizar.

## Lo que dice la solución exacta

La energía no salta en $T_c$: la transición es continua. El calor específico crece sin límite, pero muy despacio, como un logaritmo. Y la magnetización por debajo de $T_c$, publicada por Chen Ning Yang en 1952 [@yang1952], es:

:::eq yang-m

El exponente $1/8$ es pequeño, y hace algo sorprendente. En $T = 2{,}2$, a solo un 3% de la crítica, la magnetización aún es 0,785. Solo se desploma al final.

| $T$ | $m$ exacta |
|---|---|
| 1,5 | 0,986 |
| 2,0 | 0,911 |
| 2,2 | 0,785 |
| 2,26 | 0,613 |
| 2,269 | 0,377 |
| $T_c = 2{,}26919$ | 0 |

## En tu pantalla

:::sim ising

Sigue este guion, con calma:

1. En $T = 1{,}5$, pulsa "Mezclar". Aparecen manchas, crecen y se engullen. A veces el sistema se detiene en dos franjas, y queda así mucho tiempo. Eso no es equilibrio, es el camino hacia él.
2. Sube a $T = 3{,}5$. La figura se vuelve una llovizna. La energía medida coincide con la exacta, entre paréntesis, en pocos segundos. La magnetización queda un poco por encima de cero, porque la red es finita.
3. Pon $T = 2{,}27$ y espera. Hay manchas de todos los tamaños, dentro de otras manchas. La magnetización pasea sin decidirse, y la media medida no coincide con la exacta. No es un defecto: la red es finita, y la simulación se volvió lenta.
4. Allí mismo, cambia Metropolis por Wolff. La figura cambia entera en cada cuadro. La diferencia entre los dos algoritmos es tema de {ch:criticality}.
5. En $T = 1{,}8$, con todo alineado hacia arriba, lleva el campo a $-0{,}1$. El sistema resiste. De repente una mancha hacia abajo pasa de cierto tamaño y lo toma todo. Así se forma una gota en un vapor, y así pierde un bit un disco magnético.

:::check ¿El programa es correcto?
Este código se comparó con la solución exacta. En una red de $48\times48$, con 1500 barridos, obtuvimos en $T = 1{,}8$ energía $-1{,}8586$ (exacta: $-1{,}8593$) y magnetización 0,9564 (exacta: 0,9569). En $T = 2{,}1$, energía $-1{,}663$ (exacta: $-1{,}662$). La prueba se repite en cada cambio del sitio.
:::

:::care Una red pequeña no tiene esquina
En una red finita, la magnetización media con signo es cero a cualquier temperatura, porque, con tiempo, el sistema entero cambia de lado. Por eso medimos $|m|$. Y $|m|$ nunca llega a cero por encima de $T_c$: queda en torno a $1/L$. Quien lee el gráfico sin saberlo encuentra orden donde no lo hay.
:::

## El modelo salió del papel

Durante décadas, los imanes de una sola capa solo existieron en el papel o pegados a la superficie de otro cristal. En un plano, los espines libres para girar en cualquier dirección no pueden ordenarse por encima del cero absoluto, resultado conocido como teorema de Mermin y Wagner [@tongsft]. Con interacciones de corto alcance, la salida es que el cristal prefiera un eje. Quedan entonces dos sentidos, y la transición pasa a ser del tipo del modelo de Ising.

En 2016, un grupo coreano mostró que el FePS₃ mantiene el orden magnético hasta una capa, con temperatura de unos 118 K, casi igual que la del cristal grueso, y comparó los datos con la solución de Onsager [@lee2016]. En 2017 llegó el CrI₃: una sola capa es un imán de Ising hasta 45 K, frente a 61 K en el cristal [@huang2017]. Hoy esos materiales son candidatos para memorias y para dispositivos en que un voltaje controla el magnetismo, tema de {ch:two-d}.

:::care Un modelo no es un material
El CrI₃ no es una red cuadrada, y sus espines no son literalmente $\pm1$. Lo que se traslada del modelo al material son las propiedades generales, como el tipo de transición. La temperatura crítica, no. Depende de los acoplamientos reales, que hoy se calculan con la teoría del funcional de la densidad y se ponen en una simulación como la de arriba.
:::

## Comprueba lo que quedó

:::quiz
? La dualidad une...
- espines hacia arriba y espines hacia abajo | Esa es la simetría de inversión, que es otra.
+ el sistema a alta temperatura y el sistema a baja temperatura | Correcto. El punto que es imagen de sí mismo es el crítico.
- redes de tamaños distintos | Eso es asunto de la escala de tamaño finito.
? En T = 2,2, solo un 3% por debajo de la crítica, la magnetización exacta es...
+ 0,785 | Sí. Con exponente 1/8, solo se desploma al final.
- cerca de 0,17 | Sería algo así con exponente 1/2.
- cero | Solo en T_c y por encima.
? ¿Por qué un imán de una capa necesita un eje preferido?
- Para ser más fuerte | La intensidad no es la cuestión.
- Porque una capa tiene pocos átomos | Una capa grande tiene átomos de sobra.
+ Porque, en dos dimensiones, los espines libres para girar no se ordenan por encima de cero kelvin | Eso es. El eje cambia el caso continuo por el de Ising.
:::
