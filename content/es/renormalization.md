---
lead: ¿Por qué un imán y un líquido obedecen a los mismos exponentes? Porque, vistos de lejos, son el mismo sistema. El grupo de renormalización convierte "mirar de lejos" en una cuenta que se puede repetir. Es la idea más abstracta de este módulo y también la que más cambió la física del siglo pasado.
- describir un paso de renormalización en palabras
- hacer la cuenta exacta en una dimensión
- calcular un exponente crítico a partir de un punto fijo
- explicar por qué desaparecen los detalles microscópicos
---
## Alejarse de la figura

Imagina la fotografía de un imán, con cada espín en un punto. Ahora aléjate hasta no distinguir ya los puntos. Pasas a ver manchas, y cada trocito de la imagen es la media de varios espines. La figura borrosa también parece un imán, con otros espines, mayores, y otro acoplamiento entre ellos.

En 1966, Leo Kadanoff propuso tomarse esto en serio: cambia cada bloque de espines por uno solo, reescala la figura y pregunta qué acoplamiento describe el nuevo sistema [@kadanoff1966]. Kenneth Wilson convirtió la idea en un método de cálculo, resumido en la revisión de 1975 [@wilson1975], y recibió el Nobel de 1982. Un paso tiene tres partes:

1. **Juntar:** suma sobre los detalles menores que un tamaño $b$.
2. **Encoger:** reduce las distancias por $b$, para que la red vuelva al espaciado original.
3. **Comparar:** escribe el resultado en la misma forma de antes, con parámetros nuevos.

El paso lleva un conjunto de parámetros a otro. Repetido, dibuja un camino en el espacio de todos los modelos posibles. Ese camino es lo que interesa, y se llama *flujo*.

:::sim blocks

Elige $T = 2{,}10$ y mira de izquierda a derecha. En cada paso, el sistema parece más frío, más ordenado. En $T = 2{,}50$, parece más caliente. En $2{,}27$, las figuras tienen el mismo aspecto: manchas dentro de manchas. La última lectura traduce esto a números y debe leerse con cuidado, pues hay pocos bloques en el último cuadro. Un solo sorteo también puede engañar: sortea de nuevo algunas veces.

## La cuenta exacta, en una dimensión

En la cadena de Ising, el paso puede hacerse en papel. Suma sobre un espín de cada dos. El que está en medio se une a dos vecinos, y la suma sobre él da un acoplamiento directo entre los que quedaron:

:::eq decimation

:::steps Seguir el flujo
1. Empieza con $K = J/k_BT = 1$. El primer paso da $K' = \tanh^{-1}(\tanh^2 1) = 0{,}6625$.
? Como la tangente hiperbólica es menor que 1, su cuadrado es menor aún.
2. Continúa: 0,3501; 0,1137; 0,0128; 0,000164.
? Cada paso duplica la escala. Después de cinco, cada espín representa 32 de los originales.
3. El acoplamiento va a cero. Visto de lejos, el sistema es infinitamente caliente.
? Esto vale para cualquier $K$ inicial finito. Es otra prueba de que la cadena no se ordena.
4. Compruébalo con la longitud de correlación: $\xi' = \xi/2$.
? De $e^{-1/\xi} = \tanh K$ sale que elevar al cuadrado es dividir $\xi$ entre 2. Encoger la figura encoge la longitud, como tenía que ser.
:::

## Puntos fijos

Hay valores que el paso no cambia. Son los [[fixed-point|puntos fijos]]. Dos de ellos son aburridos: acoplamiento cero, desorden total; y acoplamiento infinito, orden total. En dos o más dimensiones hay un tercero en medio, inestable. Un sistema exactamente allí sigue igual en cada alejamiento. Como $\xi' = \xi/b$ y $\xi' = \xi$, solo hay dos posibilidades: $\xi = 0$ o $\xi = \infty$. El punto de en medio es la transición.

¿Y qué ocurre muy cerca de él? La distancia al punto fijo se multiplica por un factor $\Lambda$ en cada paso. Ese factor da un exponente:

:::eq rg-nu

:::steps Un exponente con lápiz y papel
1. En la red triangular, junta espines en tríos y decide cada bloque por mayoría. En 1973, Niemeijer y van Leeuwen hicieron esa cuenta en aproximaciones sucesivas [@niemeijer1973]. La primera da $K' = 2K\left(\frac{e^{3K} + e^{-K}}{e^{3K} + 3e^{-K}}\right)^2$.
? El 2 cuenta los enlaces entre bloques vecinos. La fracción es el acuerdo medio de un espín del bloque con la mayoría del bloque.
2. El punto fijo es $K^* = \tfrac14\ln(1 + 2\sqrt2) = 0{,}3356$.
? Pon $K' = K$ y llama $x = e^{4K}$. Queda $\frac{x+1}{x+3} = \frac{1}{\sqrt2}$. El valor exacto es $\tfrac14\ln 3 = 0{,}2747$.
3. La derivada allí es $\Lambda = dK'/dK = 1{,}624$.
? Puedes obtenerla con una diferencia numérica: calcula $K'$ en dos puntos vecinos de $K^*$.
4. Cada bloque tiene 3 espines en un plano: $b = \sqrt3$. Luego $\nu = \ln\sqrt3/\ln 1{,}624 = 1{,}13$.
? El valor exacto es 1. El campo medio daba 0,5. Media página de cuentas ya llega a un 13% de la verdad.
:::

## Por qué desaparecen los detalles

Un modelo real tiene muchos parámetros además de $K$: acoplamientos entre segundos vecinos, interacciones de cuatro espines, impurezas. En el punto fijo, cada dirección de ese espacio tiene su factor. Si es mayor que 1, la perturbación crece en cada paso, y se dice [[relevant]]. Si es menor que 1, se encoge y desaparece.

En el punto crítico de Ising, solo dos direcciones son relevantes: la temperatura y el campo. Todas las demás son irrelevantes. Un material y un modelo de juguete empiezan en lugares muy distantes, y el flujo lleva a los dos al mismo punto [@tongsft]. **Esa es la explicación de la [[universality]].** La química está escrita en las direcciones que desaparecen.

:::idea El teorema central del límite era esto
Toma variables de media cero, súmalas de dos en dos y reescala por $\sqrt2$. Repite. Casi toda distribución de varianza finita camina hacia el mismo punto fijo: la campana. Los detalles del sorteo original son irrelevantes, en el sentido técnico de la palabra. El capítulo {ch:probability} ya tenía un grupo de renormalización escondido [@sethna].
:::

## Cuatro menos épsilon

Hacer la cuenta en tres dimensiones es difícil, porque los bloques generan interacciones nuevas en cada paso. Wilson y Michael Fisher rodearon el problema con una osadía: tratar la dimensión como un número continuo. En $d = 4$, el campo medio es correcto. Justo por debajo, en $d = 4 - \epsilon$, el punto fijo está cerca, y se puede desarrollar en $\epsilon$. A primer orden [@tongsft]:

:::eq epsilon

Pon $\epsilon = 1$ y obtén $\nu = 0{,}58$, $\beta = 0{,}33$ y $\gamma = 1{,}17$. Los valores precisos son 0,630, 0,326 y 1,237.

:::care Una serie que no converge
El buen resultado con $\epsilon = 1$ no está garantizado. La serie no converge, y a partir de cierto punto más términos la empeoran, salvo que se usen técnicas de resumación. Es un caso en que se sabe usar una herramienta mejor de lo que se sabe justificarla.
:::

## Hoy

El flujo no es solo un recuerdo de los años 1970. Es el lenguaje con que se decide si una interacción importa en un metal, tema que vuelve en {ch:correlation}. Y ganó una pregunta nueva: ¿se puede descubrir el buen bloque sin que nadie lo elija? En 2018, Maciej Koch-Janusz y Zohar Ringel entrenaron una red neuronal para guardar, de cada bloque, la información más útil sobre el resto del sistema. Sin conocer la física, reencontró los bloques de Kadanoff y el exponente del Ising [@koch2018].

## Comprueba lo que quedó

:::quiz
? ¿Qué es un punto fijo del grupo de renormalización?
- La temperatura más baja posible | Esa es otra idea.
+ Un conjunto de parámetros que no cambia cuando el sistema se ve desde más lejos | Correcto. El crítico es el que tiene ξ infinito.
- Un espín que no se mueve | El nombre se refiere a los parámetros, no a los espines.
? ¿Por qué materiales distintos tienen los mismos exponentes?
+ Porque las diferencias entre ellos están en direcciones irrelevantes, que se encogen en cada paso | Sí. Todos llegan al mismo punto fijo.
- Porque tienen la misma temperatura crítica | No la tienen.
- Porque están hechos de los mismos electrones | El argumento vale incluso para modelos sin electrones.
? En la cadena de Ising, el flujo lleva todo K finito a cero. ¿Qué significa?
- Que la cadena es un imán | Lo contrario.
- Que la cuenta tiene un error | Es exacta.
+ Que, vista de lejos, la cadena siempre está desordenada | Eso es. No hay transición en una dimensión.
:::
