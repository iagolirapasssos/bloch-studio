---
lead: Arranca una lámina de un átomo de espesor, apílala sobre otra, gírala un grado. Cada uno de esos gestos crea un material que no existía. Nunca fue tan sencillo diseñar un sólido.
- explicar qué cambia cuando un cristal tiene una sola capa
- calcular el período de un moiré
- explicar por qué el ángulo mágico aplana las bandas
- usar bases de datos de materiales 2D con sentido crítico
---
## Una capa no es un cristal fino

El grafeno, del capítulo {ch:graphene}, salió del grafito con cinta adhesiva [@novoselov2004]. Funciona porque dentro de la lámina los enlaces son covalentes, y entre ellas solo hay la atracción débil de Van der Waals. Hay muchos cristales así. Al llegar a una capa, tres cosas cambian a la vez:

- **Las bandas.** En el MoS₂ grueso el gap es indirecto. En una capa se vuelve directo, y la lámina emite luz mil veces mejor [@mak2010; @splendiani2010].
- **El apantallamiento.** Las líneas de campo salen al vacío, y las cargas se sienten más. De ahí los excitones fuertes del capítulo {ch:optics}.
- **El control.** Una tensión de puerta atraviesa toda la lámina y cambia el número de electrones a voluntad. Un transistor de una capa de MoS₂ se hizo en 2011 [@radisavljevic2011].

Y son resistentes: el grafeno era el material más fuerte jamás medido cuando Changgu Lee y colegas perforaron membranas de él con la punta de un microscopio, en 2008 [@lee2008].

## Apilar

Como no hay enlaces entre las láminas, no tienen que encajar. Puedes poner un metal sobre un aislante sobre un semiconductor, capa a capa, como piezas de construcción [@geim2013]. El paso que hizo despegar el área fue discreto: cambiar el soporte de óxido de silicio, áspero y lleno de cargas, por nitruro de boro hexagonal, liso. La movilidad del grafeno subió mucho [@dean2010].

:::story Cómo se hace
Se pega el cristal a una cinta, se dobla y se desdobla varias veces, y se aprieta en un polímero transparente. En el microscopio óptico se buscan las manchas más pálidas, que son las más finas. Después el polímero se vuelve un sello: se alinea sobre el objetivo con micrómetros, se apoya y se despega muy despacio, y la lámina se queda. El método en seco lo describieron en detalle Andres Castellanos-Gomez y colegas en 2014 [@castellanos2014]. Cabe en un laboratorio de enseñanza.
:::

## Girar

Dos redes casi iguales, superpuestas, dibujan una tercera, mucho mayor: el [[moire|moiré]].

:::eq moire-eq

:::sim moirelat

A 1,1° el período es de 13 nm, con más de diez mil átomos por celda. Para los electrones es un cristal nuevo, con una zona de Brillouin minúscula. Y una celda grande necesita pocos electrones para llenar una banda.

## El ángulo mágico

:::steps Cómo aplanar un cono
1. Girar en $\theta$ separa los conos de Dirac de las dos láminas en $k_\theta = 2K\sin(\theta/2)$.
? Se cruzan a una energía cercana a $\hbar v k_\theta/2$.
2. Saltar de una lámina a otra vale $w \approx 0{,}1$ eV, y abre gaps en los cruces.
? Es el cruce evitado del capítulo {ch:perturbation}.
3. Reduce el ángulo hasta que $w$ se compare con $\hbar v k_\theta$. La velocidad en el punto K va a cero.
? Rafi Bistritzer y Allan MacDonald lo predijeron en 2011 [@bistritzer2011]. El primer ángulo mágico está cerca de 1,1° [@cao2018].
:::

Rehicimos esa cuenta para el libro, con los parámetros de Mikito Koshino y colegas, en los que el salto entre láminas es algo menor donde los átomos quedan uno sobre otro [@koshino2018]. La anchura de las dos bandas del centro cae de 554 meV, a 3°, a 1,1 meV, a 1,08°.

:::sim magic

En una banda tan estrecha los electrones casi no tienen energía cinética, y la repulsión manda. En 2018, el grupo de Pablo Jarillo-Herrero midió dispositivos a 1,1° y halló un aislante donde la teoría de bandas daría un metal [@cao2018b], y, al lado, superconductividad hasta 1,7 K, con solo unos $10^{11}$ portadores por cm², contados desde el aislante [@cao2018].

:::care Lo que no tiene esta cuenta
El modelo continuo ignora la repulsión, que en el ángulo mágico es mayor que la anchura de la banda. Ignora también que las láminas se deforman y que el ángulo varía dentro de la misma muestra. Dice **dónde** buscar. Lo que se encuentra ahí pide otra teoría.
:::

En láminas de WSe₂ sobre WS₂, el moiré existe incluso sin giro, porque las redes tienen tamaños distintos. Ahí, en 2020, se midió un aislante de Mott en una red triangular: un simulador del modelo de Hubbard en estado sólido [@tang2020].

## Cuántos existen

En 2018, Nicolas Mounet y colegas partieron de más de cien mil cristales conocidos, separaron por la geometría unos 5600 hechos de capas, pasaron esos por DFT y hallaron 1036 que se exfolian con facilidad [@mounet2018]. La base abierta C2DB trae estructura, estabilidad, bandas y respuestas de miles de láminas, existentes o imaginadas [@haastrup2018].

Antes de elegir un material de una base, revisa tres columnas: la energía por encima de la fase más estable, la ausencia de fonones con frecuencia imaginaria (capítulo {ch:phonons}) y el funcional usado para el gap (capítulo {ch:gap-problem}).

## Ejercicios

1. Calcula el período del moiré del grafeno a 1,08° y a 5°.
2. Grafeno sobre nitruro de boro, sin giro, con redes que difieren en un 1,8%. ¿Cuál es el período?
3. En un cálculo de DFT de una lámina, ¿por qué se deja vacío en la celda? ¿Y cuánto?

:::deep Respuestas
1. $0{,}246/(2\sin 0{,}54°) = 13{,}1$ nm y $0{,}246/(2\sin2{,}5°) = 2{,}8$ nm.
2. $a(1+\delta)/\delta = 0{,}246\times1{,}018/0{,}018 = 13{,}9$ nm.
3. El programa repite la celda en tres dimensiones, y las láminas no deben sentirse. Empieza con 15 a 20 Å y aumenta hasta que el resultado deje de cambiar, como en {ch:convergence}.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué se pueden apilar láminas de redes muy distintas?
- Porque se funden en la interfaz | Nada se funde.
+ Porque entre ellas no hay enlaces químicos que encajar | Correcto.
- Porque los átomos cambian de sitio | Cada lámina conserva casi su red.
? Reducir el ángulo entre dos láminas de grafeno hace que el período del moiré...
+ crezca | Eso es: va como el inverso del ángulo.
- disminuya | Es lo contrario.
- quede igual | Solo si las redes ya difirieran mucho.
? Una banda casi plana es interesante porque...
- los electrones van más deprisa | Casi se detienen.
- absorbe toda la luz | No es ese el efecto.
+ la repulsión entre electrones pasa a decidir lo que ocurre | Sí.
:::
