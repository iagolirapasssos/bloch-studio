---
lead: Hasta aquí, el tiempo no existía: solo preguntamos dónde acaba el sistema. Ahora queremos la película. Una ecuación simple, que es solo contabilidad de probabilidad, describe moléculas en una célula, iones en un canal, átomos en una superficie y rumores en una red.
- escribir la ecuación maestra de un sistema simple
- distinguir estado estacionario de equilibrio
- simular una historia exacta con el algoritmo de Gillespie
- decir cuándo el ruido cambia el resultado, y no solo lo difumina
---
## Contabilidad de probabilidad

Un sistema puede estar en varios estados, numerados por $n$, y salta de uno a otro al azar. Lo que se conoce son los ritmos: $w_{nm}$ es la probabilidad, por unidad de tiempo, de saltar de $m$ a $n$. Suponemos que el futuro solo depende del estado de ahora. Es la hipótesis de Markov, la misma de la [[markov-chain|cadena]] del capítulo sobre {ch:monte-carlo}, con un reloj de verdad.

Entonces la probabilidad de cada estado cambia por dos motivos: lo que entra y lo que sale.

:::eq master

Es la ecuación maestra [@weber2017]. No hay física nueva en ella. La física está en los ritmos. Escrita con una matriz, es $d\mathbf{p}/dt = \mathbf{Q}\,\mathbf{p}$ y, una vez más, todo se resuelve con autovalores. Uno de ellos es siempre cero y da el [[steady-state]]. Los demás tienen parte real negativa y dicen con qué rapidez desaparece el resto.

:::steps El caso más simple: dos estados
1. Un canal iónico se abre con ritmo $k_a$ y se cierra con ritmo $k_f$. Si $p$ es la probabilidad de estar abierto, $dp/dt = k_a(1-p) - k_f\,p$.
? Entra lo que estaba cerrado y se abrió. Sale lo que estaba abierto y se cerró.
2. En el estado estacionario, $p^* = k_a/(k_a + k_f)$.
? Iguala la derivada a cero.
3. La diferencia hasta él cae como $e^{-(k_a + k_f)t}$.
? El autovalor distinto de cero es $-(k_a+k_f)$. Fíjate en que los ritmos se suman: hasta el cierre ayuda a llegar antes.
4. Con $k_a = 2\ \mathrm{s^{-1}}$ y $k_f = 8\ \mathrm{s^{-1}}$: $p^* = 0{,}2$, y la memoria dura $1/10\ \mathrm{s}$.
? Una medida cada segundo ya da muestras independientes.
:::

## Quieto no es lo mismo que en equilibrio

En el estado estacionario, nada cambia en las probabilidades. Pero eso puede ocurrir de dos formas. En el equilibrio térmico, cada paso se compensa con el inverso: es el [[detailed-balance]], y no existe ninguna corriente. Fuera de él, lo que entra en cada estado es igual a lo que sale, pero por caminos distintos. Hay una noria.

:::idea La prueba del ciclo
Toma tres estados. Multiplica los ritmos en el sentido $1\to2\to3\to1$ y en el sentido contrario. Si los dos productos son iguales en todos los ciclos, hay balance detallado. Si no lo son, el sistema gira, y alguien paga la cuenta: una batería, una molécula de ATP, una diferencia de temperatura. Ese criterio es de Andrey Kolmogorov. Toda máquina, viva o no, lo viola.
:::

El precio de ese giro es el tema de {ch:nonequilibrium}.

## Nacer y morir

Una célula fabrica moléculas de una proteína a un ritmo fijo $k$, y cada molécula desaparece con ritmo $\gamma$. El número $n$ sube y baja de uno en uno. Una ecuación común daría $dn/dt = k - \gamma n$, con final en $\bar n = k/\gamma$. La ecuación maestra da la distribución entera, que es la de Poisson:

:::eq poisson

La varianza es igual a la media. Con $\bar n = 10\,000$, la fluctuación es del 1%, y nadie la nota. Con $\bar n = 20$, es del 22%, y dos células idénticas tienen cantidades bastante distintas.

:::sim jumps

## Sortear historias exactas

Resolver la ecuación maestra en papel es raro. En 1977, Daniel Gillespie describió un modo de sortear historias con exactamente las probabilidades correctas, sin dividir el tiempo en trocitos [@gillespie1977]. La idea es preguntar directamente: ¿cuánto falta para el próximo suceso, y cuál será?

:::eq gillespie

:::steps Un paso a mano
1. Hay $n = 15$ moléculas, con $k = 20$ y $\gamma = 1$, en tiempos de vida. Los ritmos son 20 para nacer y 15 para morir. El total es $W = 35$.
? Cada una de las 15 moléculas puede morir, y los ritmos se suman.
2. Sortea $u = 0{,}30$. La espera es $\Delta t = -\ln(0{,}30)/35 = 0{,}034$.
? La espera sigue una exponencial. El logaritmo convierte un sorteo uniforme en uno exponencial.
3. Sortea otro número. Con probabilidad $20/35 = 57\%$ nace una; con $43\%$ muere una.
? Cada suceso gana en proporción a su ritmo.
4. Actualiza $n$, recalcula los ritmos y repite.
? No se eligió ningún paso de tiempo, y no hay error de discretización. La lentitud aparece cuando hay demasiados sucesos por segundo.
:::

Al calcular medias, pesa cada estado por el tiempo que el sistema estuvo en él, y no por el número de visitas. Es el error más común con este algoritmo.

## Cuando decide el ruido

En la simulación, elige "Con refuerzo": las moléculas aceleran su propia producción. La ecuación común tiene ahora dos finales estables, y elige uno por el punto de partida, para siempre. La ecuación maestra cuenta otra historia. El sistema queda mucho tiempo en un estado y entonces, por una fluctuación rara, salta al otro. El histograma tiene dos colinas.

Aumenta el tamaño del sistema. Los saltos se vuelven raros, en una caída exponencial. En el límite infinito desaparecen, y la ecuación común vuelve a valer. Ya lo hemos visto: es una transición de primer orden, esta vez en un sistema fuera del equilibrio térmico.

:::care La media de muchos no es un caso típico
Con dos colinas, la media cae en el valle, donde casi nunca hay nadie. Medir la media de un millón de células puede describir una célula que no existe. El mismo error aparece con opiniones, salarios y materiales con dominios.
:::

## Dónde entra esto en un sólido

Átomos que saltan en una superficie durante el crecimiento de un cristal, vacantes que se mueven, defectos que capturan electrones: todos tienen ritmos de la forma $\nu\,e^{-E_a/k_BT}$, con la barrera $E_a$ calculada por la teoría del funcional de la densidad. El algoritmo de Gillespie, con esos ritmos, se llama Monte Carlo cinético y alcanza segundos u horas, mientras que una simulación que sigue cada átomo se queda en milmillonésimas de segundo. Y la versión continua de la ecuación maestra, para pasos muy pequeños, es el próximo capítulo.

En la investigación de hoy, la ecuación maestra es también un objeto matemático activo. La revisión de Weber y Frey, de 2017, muestra cómo escribirla como una suma sobre caminos y cómo calcular con ella sucesos raros [@weber2017]. Las epidemias en redes de contacto usan el mismo lenguaje [@pastor2015].

## Comprueba lo que quedó

:::quiz
? En el estado estacionario de un motor molecular en marcha hay...
- balance detallado | Entonces no iría a ninguna parte, en promedio.
+ probabilidades constantes y corrientes distintas de cero | Correcto. Quieto en las probabilidades, girando en los estados.
- probabilidades que oscilan siempre | En el estado estacionario no cambian.
? En el algoritmo de Gillespie, la espera hasta el próximo suceso es corta cuando...
+ hay muchos sucesos posibles, o sucesos rápidos | Sí. La espera media es 1/W.
- el número sorteado u está cerca de cero | Entonces es larga.
- el sistema está cerca del equilibrio | El equilibrio no es lo que decide.
? Una célula tiene en promedio 25 copias de una molécula, que nace y muere al azar. ¿Cuál es la fluctuación típica?
- 1 copia | Sería así si la varianza fuera 1.
+ 5 copias, o 20% | Eso es. √25 = 5.
- 25 copias | Esa es la varianza, y no la desviación estándar.
:::
