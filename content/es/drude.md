---
lead: En 1900, tres años después del descubrimiento del electrón, Paul Drude trató el metal como una caja de bolitas que chocan. El modelo se equivoca en casi todo lo que supone y acierta la ley de Ohm. Entender dónde acierta por suerte y dónde fracasa es el mejor camino hacia las bandas.
- deducir la ley de Ohm a partir de choques
- estimar el tiempo entre choques del cobre
- contar electrones con un imán
- enumerar lo que solo arregla la mecánica cuántica
---
## Un electrón que vuelve a empezar

Un metal tiene electrones que se desprendieron de los átomos. Drude imaginó que se mueven libres, en línea recta, hasta chocar con algo [@drude1900]. Después de cada choque, el electrón sale hacia cualquier lado y olvida lo que hacía antes.

Conecta una batería. El campo tira de cada electrón, y entre dos choques gana un poco de velocidad hacia el lado correcto. Si el tiempo libre medio es $\tau$, la ganancia media es $e\mathcal{E}\tau/m$. Es la [[drift-velocity]].

:::sim drift

El movimiento al azar es mucho mayor que la deriva, tanto en el dibujo como en un cable. Duplica el campo, y después duplica el tiempo entre choques: la velocidad media responde igual a los dos.

La corriente es carga por número de electrones por velocidad media. De ahí sale la conductividad:

:::eq drude

Fíjate en lo que no aparece: el campo. La conductividad no depende de él, y por tanto la corriente es proporcional al voltaje. Esa es la ley de Ohm.

## Los números del cobre

:::steps ¿Cuánto tiempo va libre un electrón?
1. El cobre tiene $8{,}47\times10^{28}$ electrones por metro cúbico, uno por átomo, y resistividad de $1{,}68\times10^{-8}\ \Omega\,\mathrm{m}$ a 20 °C.
? La densidad sale de la masa específica; la resistividad es una medida [@hyperres].
2. $\tau = \dfrac{m}{ne^2\rho} = 2{,}5\times10^{-14}\ \mathrm{s}$.
? Son 25 femtosegundos: cuarenta billones de choques por segundo.
3. Con $10^6\ \mathrm{A/m^2}$, o 1 amperio en 1 milímetro cuadrado, la deriva es de $0{,}074\ \mathrm{mm/s}$.
? $v_d = J/ne$. El electrón tarda casi cuatro horas en avanzar un metro. La lámpara se enciende al instante porque el campo se extiende por el cable a una fracción de la velocidad de la luz, y todos empiezan a moverse juntos.
4. Con la velocidad térmica clásica, $1{,}2\times10^5\ \mathrm{m/s}$, el [[mean-free-path]] es de 3 nm.
? Unas doce distancias entre átomos. El próximo capítulo muestra que la velocidad correcta es trece veces mayor, y el recorrido libre llega a 39 nm.
:::

Ese último número debería incomodarte. El electrón pasa junto a más de cien átomos sin chocar con ninguno. Si fuera una bolita, sería imposible. Guarda la pregunta: la respuesta está en el capítulo {ch:bloch}.

## El acierto que fue suerte

Los metales conducen bien la corriente y el calor. En 1853, Wiedemann y Franz notaron que la razón entre las dos cosas es casi la misma en todos: es la [[wiedemann-franz]].

:::eq wiedemann

En el modelo de Drude, el tiempo entre choques se cancela en la razón, lo que explica por qué no depende del metal. La cuenta clásica, sin embargo, da $1{,}11\times10^{-8}$, menos de la mitad de lo medido:

| Metal | $L$ medido a 273 K ($10^{-8}\ \mathrm{W\,\Omega/K^2}$) |
|---|---|
| Plata | 2,31 |
| Oro | 2,35 |
| Cobre | 2,23 |
| Plomo | 2,47 |
| Cuenta clásica | 1,11 |
| Cuenta cuántica | 2,44 |

Medidas de [@ucllorenz]. E incluso acercarse fue suerte. La cuenta clásica exagera el calor que guarda cada electrón por un factor de cien y subestima el cuadrado de la velocidad por un factor parecido. Los dos errores casi se cancelan.

## Contar electrones con un imán

Pon el cable en un campo magnético. Empuja los electrones hacia un lado, y las cargas se acumulan en una cara hasta que el voltaje lateral equilibra el empuje. Es el [[hall-effect]].

:::eq hall

El tiempo $\tau$ desapareció. Solo queda la cuenta, y con ella la prueba más dura del modelo. La tabla divide el número de portadores que indica la medida entre el número de electrones de valencia. Si el modelo fuera correcto, daría 1 en todos [@ritchie2021]:

| Metal | Valencia | Medido dividido entre lo esperado |
|---|---|---|
| Sodio | 1 | 1,2 |
| Cobre | 1 | 1,5 |
| Plata | 1 | 1,3 |
| Berilio | 2 | −0,2 |
| Aluminio | 3 | −0,3 |

Sodio, cobre y plata aprueban. En el berilio, y en el aluminio en campo magnético fuerte, **el signo está cambiado**: la corriente se comporta como si estuviera hecha de cargas positivas. Ninguna bolita negativa hace eso. La explicación tiene nombre, [[hole|hueco]], y te espera en el capítulo {ch:bands}.

La segunda fórmula es otra cuenta, con luz. Desplaza todos los electrones a la vez: los iones tiran de ellos, y el conjunto oscila a la frecuencia de plasma. En el aluminio, con tres electrones por átomo, la cuenta da $\hbar\omega_p = 15{,}8\ \mathrm{eV}$, y lo medido está cerca de 15,3 [@ritchie2021]. Los tres electrones están ahí. El problema está en cómo responden al campo magnético.

:::idea Lo que queda del modelo de Drude
La fórmula $\sigma = ne^2\tau/m$ sobrevive en toda la física del estado sólido, con dos correcciones. El $\tau$ es el tiempo entre choques con **defectos y vibraciones**, no con átomos. La masa se vuelve la [[effective-mass]]. El $n$ sigue siendo el total, aunque quienes llevan la corriente son los electrones del nivel de Fermi: el capítulo {ch:transport} muestra por qué.
:::

:::check
Un cable de cobre muy puro, a 4 K, tiene una resistividad mil veces menor que a 300 K. Entonces $\tau$ es mil veces mayor, $2{,}5\times10^{-11}\ \mathrm{s}$, y el recorrido libre, con la velocidad correcta, llega a 39 micrómetros. Los átomos siguen en los mismos lugares. Lo que desapareció fue la vibración.
:::

## Comprueba lo que quedó

:::quiz
? Duplicas el campo eléctrico en un cable de cobre. En el modelo de Drude, ¿qué se duplica?
- El tiempo entre choques | Depende del material y de la temperatura, no del campo.
+ La velocidad de deriva | Eso es. Y con ella, la corriente.
- La conductividad | No depende del campo. Es la ley de Ohm.
? ¿Por qué la lámpara se enciende al instante, si la deriva es de centésimas de milímetro por segundo?
+ Porque el campo se establece casi a la velocidad de la luz y mueve todos los electrones juntos | Sí. Los electrones del filamento ya estaban ahí.
- Porque algunos electrones son muy rápidos y llegan antes | Ningún electrón necesita hacer el camino.
- Porque el cable es corto | Con un cable de un kilómetro sería igual.
? En campo fuerte, el efecto Hall del aluminio tiene el signo cambiado. ¿Qué quiere decir?
- Que el aluminio conduce con protones | Los protones están fijos en los núcleos.
- Que la medida está mal | El resultado se repite en muchos laboratorios y en otros metales.
+ Que los electrones libres no bastan para describir el metal | Correcto. El cristal cambia la respuesta del electrón.
:::
