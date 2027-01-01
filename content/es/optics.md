---
lead: ¿Por qué el vidrio es transparente, el oro amarillo y el silicio gris? Las tres respuestas están en las bandas. El color de un sólido es la lista de energías que aceptan sus electrones, con una sorpresa: electrón y hueco se atraen.
- predecir el color de un semiconductor por su gap
- explicar por qué el gap indirecto absorbe poco
- estimar la energía y el tamaño de un excitón
- sacar un gap de un espectro sin engañarse
---
## Tres destinos para la luz

Parte de la luz vuelve en la superficie. Parte se absorbe en el camino. El resto sale por el otro lado. Dos números describen esto, y los dos cambian con el color: el índice de refracción $n$ y el [[absorption-coefficient]].

:::eq beer-lambert

El silicio refleja cerca de un tercio de la luz naranja, porque tiene $n = 3{,}94$ a 600 nm [@pvsi]. De ahí viene el gris metálico, y por eso toda célula solar lleva una capa antirreflectante. Lo que entra se absorbe en distancias muy distintas:

| luz | $\alpha$ (cm⁻¹) | $1/\alpha$ |
| --- | --- | --- |
| 400 nm, violeta | 95 200 | 0,1 µm |
| 600 nm, naranja | 4140 | 2,4 µm |
| 1000 nm, infrarrojo | 64 | 160 µm |
| 1100 nm, infrarrojo | 3,5 | 2,9 mm |

Fuente: valores a 300 K [@pvsi].

## El gap elige el color

Un fotón solo se absorbe si hay un estado vacío a la distancia correcta. Por debajo del gap no hay ninguno, y el cristal es transparente. El vidrio tiene un gap mayor que toda la luz visible. El sulfuro de cadmio, con 2,4 eV, se come el azul y es amarillo. El silicio, con 1,1 eV, se come todo lo que vemos.

:::sim gapcolor

:::care No todo color viene del gap
El rubí es óxido de aluminio, con un gap enorme, y su rojo viene de unos pocos iones de cromo. Impurezas, defectos y transiciones dentro de un átomo pintan cristales que serían transparentes.
:::

## Recto hacia arriba

:::steps Por qué la transición es vertical
1. Un fotón de 2 eV tiene $k = 2\pi/\lambda \approx 0{,}01\ \mathrm{nm^{-1}}$. El borde de la zona del silicio está en $2\pi/a = 11{,}6\ \mathrm{nm^{-1}}$.
? El fotón trae mucha energía y casi nada de momento.
2. Así que el electrón sube sin cambiar de $k$: una línea vertical en el diagrama de bandas.
? Es la conservación del momento cristalino.
3. Cerca de un gap directo, el número de pares disponibles crece como $\sqrt{\hbar\omega - E_g}$.
? Es la densidad de estados de una partícula en tres dimensiones, con la masa reducida del par.
:::

En el silicio el fondo de la conducción está en otro $k$. Para llegar allí hace falta además un fonón, que traiga el momento. Tres cuerpos tienen que encontrarse, y eso es raro. Es el motivo de la tabla de arriba: cerca del gap, hacen falta milímetros para absorber la luz. El arseniuro de galio, de gap directo, hace lo mismo en cerca de un micrómetro [@sturge1962].

## El par que no se suelta

Un electrón en la conducción y un hueco en la valencia tienen cargas opuestas. Se atraen y pueden girar uno en torno al otro. Es el [[exciton]], descrito por Gregory Wannier en 1937 [@wannier1937]. Otra vez el átomo de hidrógeno, con la masa y la permitividad del cristal.

:::eq exciton-eq

Esto crea estados **por debajo** del gap, y líneas finas en el espectro. Roger Elliott mostró en 1957 que la atracción refuerza la absorción incluso por encima de él [@elliott1957].

:::sim excit

| cristal | unión | a 300 K |
| --- | --- | --- |
| GaAs | 4 meV | deshecho por el calor |
| Cu₂O | cerca de 150 meV | sobrevive |
| lámina de WS₂ | 320 meV [@chernikov2014] | manda en el espectro |

:::story Un átomo de dos micrómetros
En 2014, Tomasz Kazimierczuk y colegas vieron en el óxido de cobre excitones con número cuántico hasta $n = 25$. El mayor supera los 2 micrómetros de punta a punta: un "átomo" del tamaño de una bacteria, con cientos de miles de millones de átomos de verdad dentro [@kazimierczuk2014].
:::

En láminas de un átomo de espesor la unión crece mucho, porque el par queda confinado en un plano y hay menos material para apantallarlo. Ya no es la serie del hidrógeno: el apantallamiento depende de la distancia [@chernikov2014].

## Metales y el oro

En un metal hay electrones libres para seguir la luz y devolverla, hasta la frecuencia de plasma, que vimos en {ch:drude}. En el aluminio está en 15 eV, mucho más allá de lo visible: es un espejo. El oro también sería plateado, si solo contara eso. Pero en él los electrones $d$ absorben ya desde el azul, y lo que vuelve es amarillo. La culpa es de la relatividad: cerca de un núcleo con 79 protones los electrones son rápidos, el orbital $6s$ se encoge y se acerca a los $5d$ [@pyykko2012].

Y está el caso más limpio de todos: una lámina de grafeno absorbe $\pi e^2/(4\pi\varepsilon_0\hbar c) = \pi/137 = 2{,}3\%$ de la luz visible, de cualquier color [@nair2008]. Ningún número del material entra.

## Medir y calcular

El método más común es el gráfico de Tauc: traza $(\alpha\hbar\omega)^2$ contra la energía, prolonga la recta y lee el gap en el eje. Para un gap indirecto, usa $(\alpha\hbar\omega)^{1/2}$.

:::care Tres gaps con el mismo nombre
El **gap óptico** ya descuenta la unión del excitón. El **gap fundamental** es el de soltar electrón y hueco, medido por fotoemisión directa e inversa, o por efecto túnel. El **gap de Kohn y Sham** es el del cálculo corriente de DFT, y suele ser el menor (capítulo {ch:gap-problem}). En una lámina de WS₂ los dos primeros difieren en 0,3 eV. Di siempre cuál de ellos está en tu tabla.
:::

Para calcular un espectro con excitones, la receta tiene tres pisos: DFT, luego GW para corregir el gap, luego la ecuación de Bethe y Salpeter, que hace que electrón y hueco se atraigan [@rohlfing2000]. Es caro, y es lo que se puede comparar con el laboratorio.

## Ejercicios

1. ¿Qué espesor de silicio absorbe el 90% de la luz de 600 nm que entra en él? ¿Y de la de 1000 nm?
2. Estima la unión del excitón del GaAs, con $\mu = 0{,}058\,m$ y $\varepsilon_r = 12{,}9$. ¿Y su radio?
3. ¿Cuántas láminas de grafeno apiladas dejan pasar solo la mitad de la luz?

:::deep Respuestas
1. $d = \ln(10)/\alpha$: 5,6 µm y 360 µm. Una célula de silicio tiene de 100 a 200 µm y usa trucos para atrapar la luz.
2. $13{,}6\times0{,}058/12{,}9^2 = 4{,}7$ meV y $0{,}053\times12{,}9/0{,}058 = 12$ nm.
3. $0{,}977^N = 0{,}5$, luego $N = 30$, o 10 nm de grafito.
:::

## Prueba lo que quedó

:::quiz
? Un cristal puro es naranja. Su gap está cerca de...
- 1,1 eV | Ese absorbe todo lo visible.
+ 2,2 eV | Correcto. El verde y el azul se quedan, y el rojo y el amarillo pasan.
- 3,4 eV | Ese deja pasar toda la luz visible.
? ¿Por qué el silicio necesita un fonón para absorber luz de 1,2 eV?
+ Porque falta momento, que el fotón no trae | Eso es.
- Porque falta energía | 1,2 eV ya supera el gap.
- Porque el fonón tiene carga | No la tiene.
? Mides la absorción en una lámina de WS₂ y encuentras un pico a 2,0 eV. El gap fundamental es...
- exactamente 2,0 eV | El pico es del excitón.
- menor | La unión desplaza el pico por debajo del gap.
+ mayor, unas tres décimas de electronvoltio | Sí: suma la energía de unión.
:::
