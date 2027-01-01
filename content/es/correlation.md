---
lead: El óxido de níquel debería ser un metal. La teoría de bandas es clara, y está equivocada: es un aislante verde y transparente. Cuando los electrones se repelen más de lo que se mueven, la historia de este libro necesita otro capítulo.
- decir cuándo falla la teoría de bandas
- explicar el aislante de Mott con dos números
- leer un espectro con pico central y bandas de Hubbard
- elegir un método para un material correlacionado
---
## Una banda a medias que no conduce

Una banda llena a medias es un metal: hay estados vacíos justo encima del nivel de Fermi. Pero piensa en lo que eso supone. Cada electrón se esparce por el cristal sin mirar a los otros, y por eso un cuarto de los átomos tiene, en cada instante, **dos** electrones, y otro cuarto, ninguno. Si dos electrones en el mismo átomo cuestan una energía $U$ muy grande, es un mal negocio. Mejor quedarse cada uno en el suyo.

Nevill Mott lo explicó en 1949 para el óxido de níquel [@mott1949]. El cristal se atasca como el tráfico: no faltan estados, falta espacio para moverse. Es el [[mott-insulator]].

:::eq mott-crit

El modelo que captura la disputa es el de John Hubbard, de 1963 [@hubbard1963], que ya vimos en {ch:second-quantization}: un salto $t$, una repulsión $U$ y nada más. Es el más simple posible, y en dos dimensiones nadie lo ha resuelto por completo [@arovas2022].

:::check El caso con solución exacta
En una dimensión, Elliott Lieb y Fa-Yueh Wu lo resolvieron en 1968 [@liebwu1968]. Con un electrón por átomo, **cualquier** $U > 0$ ya da un aislante. Calculamos el gap con su fórmula: $0{,}17t$ para $U = 2t$, $1{,}29t$ para $U = 4t$ y $4{,}68t$ para $U = 8t$. Para $U$ grande tiende a $U - 4t$: la repulsión menos la anchura de la banda.
:::

## Entre el metal y el aislante

¿Qué pasa a mitad de camino? La teoría dinámica de campo medio, la **DMFT**, responde mirando un solo átomo, conectado a un baño que imita al resto del cristal, y exige que los dos coincidan [@georges1996]. Desprecia lo que pasa entre vecinos, pero guarda todo lo que pasa **en el tiempo** en cada átomo.

:::sim mott

:::steps Tres piezas en un espectro
1. Las lomas laterales, cerca de $\pm U/2$, son las **bandas de Hubbard**.
? Quitar el único electrón de un átomo, o poner un segundo.
2. El pico del centro son las [[quasiparticle|cuasipartículas]]: electrones pesados, con peso $Z$ y masa $m/Z$.
? Se mueven, pero esperando que el vecino haga sitio.
3. Llama $D$ a la mitad del ancho de la banda. Con $U = 2D$, $Z = 0{,}35$. Con $U = 3{,}25D$, $0{,}035$. Un poco más arriba, el pico desaparece de golpe.
? A la vuelta, el aislante resiste hasta $U$ cerca de $3D$. Dos soluciones en la misma franja: la transición es de primer orden.
:::

Es lo que se ve en el V₂O₃. Con un poco de cromo es aislante; con presión, o con titanio, se vuelve metal, y en medio los dos conviven [@mcwhan1973].

:::care El método de esta pantalla
Resolvimos el átomo en el baño con la **perturbación iterada**, una aproximación que acierta los dos extremos y falla un poco en los números del medio. Y la red es idealizada. Los valores de $U$ de la transición dependen de eso; la secuencia de formas, no.
:::

## Qué hacen los espines de un aislante de Mott

Las cargas están presas, pero los espines son libres. Un electrón todavía puede dar un salto rápido al vecino y volver, siempre que el espín de allí sea opuesto. Eso baja la energía en $4t^2/U$, y por eso casi todo aislante de Mott es antiferromagnético.

En los óxidos hay otro personaje, el oxígeno. Jan Zaanen, George Sawatzky y James Allen mostraron en 1985 que, si es más barato sacar el electrón de él que pagar $U$ en el metal, el gap es de **transferencia de carga** [@zaanen1985]. El NiO y los cupratos están de ese lado.

## Quitar algunos electrones

Dopa un aislante de Mott con huecos y el atasco se deshace. En los cupratos, con un 15% menos de electrones, aparece la superconductividad de temperatura más alta que se conoce a presión ambiente [@lee2006]. ¿Basta el modelo de Hubbard para explicarla? En 2024, Hao Xu y colegas, con dos métodos numéricos independientes, encontraron superconductividad junto con franjas de carga en el modelo con salto entre segundos vecinos [@xu2024]. No es la última palabra, pero es un gran avance en una pregunta de casi cuarenta años.

Otra ruta es construir el modelo. En 2017, Anton Mazurenko y colegas montaron una red de unos 80 átomos fríos que obedecen al modelo de Hubbard, y fotografiaron el orden antiferromagnético, átomo por átomo [@mazurenko2017].

## Un espín en medio del metal

Desde los años 1930 se sabía que la resistencia del oro y del cobre casi puros **vuelve a subir** en frío. A comienzos de los años 1960 quedó claro que la culpa era de un poco de impureza magnética, como el hierro. Jun Kondo lo explicó en 1964: el espín del hierro dispersa a los electrones volteándose con ellos, y ese proceso se hace más fuerte cuanto menor es la energía, como $\ln(1/T)$ [@kondo1964]. Al final los electrones forman una nube en torno al espín y lo esconden.

Con un espín en cada celda, nacen los **fermiones pesados**. En el CeAl₃, el calor específico electrónico es más de mil veces el de un metal corriente: los electrones se comportan como si tuvieran cientos de veces su masa [@andres1975].

## Qué método usar

| situación | punto de partida |
| --- | --- |
| $U$ muy por debajo de la banda: Na, Al, Si | DFT; GW para el gap |
| aislante magnético con orden conocido: NiO | DFT+U o híbrido, con la celda magnética correcta |
| metal cerca de la transición, o sin orden: V₂O₃ | DFT+DMFT |
| modelo pequeño, respuesta exacta | diagonalización exacta, redes de tensores, Monte Carlo |

:::care Un gap no prueba Mott
Un cálculo con orden antiferromagnético duplica la celda y puede abrir un gap incluso con $U$ pequeño. Eso es un aislante de bandas magnético. La prueba de Mott es otra: calentar por encima de la temperatura de orden. Si sigue siendo aislante, sin ningún orden, la culpable es la repulsión.
:::

## Ejercicios

1. Un óxido tiene $t = 0{,}3$ eV en una red cuadrada, cuya banda mide $8t$, y $U = 4$ eV. ¿Es metal o aislante con un electrón por átomo? ¿Cuánto vale $J = 4t^2/U$, en la convención $H = J\sum\mathbf S_i\cdot\mathbf S_j$?
2. Mides un calor específico electrónico 5 veces mayor que el del cálculo de DFT. ¿Cuál es el $Z$ aproximado?
3. ¿Por qué apretar un aislante de Mott suele convertirlo en metal?

:::deep Respuestas
1. $W = 2{,}4$ eV, menor que $U$: aislante de Mott. $J = 0{,}09$ eV, o 1000 K.
2. $Z \approx 1/5$, si los fonones no contribuyen mucho.
3. Los átomos se acercan, $t$ crece mucho y $U$ casi no cambia.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué falla la teoría de bandas en el óxido de níquel?
- Porque no es un cristal | Lo es.
+ Porque trata a cada electrón en un promedio de los otros, y ahí se evitan uno a uno | Correcto.
- Porque faltan estados vacíos | Según la teoría de bandas, sobran.
? En el espectro, ¿qué significa un pico central estrecho entre dos lomas?
+ Un metal de electrones pesados, a punto de atascarse | Eso es.
- Un aislante de bandas | No tendría estados en cero.
- Un error de convergencia | Es el resultado esperado.
? ¿Qué pasa con los espines cuando las cargas se atascan?
- Desaparecen | Cada átomo conserva su electrón, con su espín.
- Quedan todos paralelos | Con espines iguales, el salto de ida y vuelta está prohibido.
+ Tienden a alternarse, por los saltos rápidos al vecino | Sí.
:::
