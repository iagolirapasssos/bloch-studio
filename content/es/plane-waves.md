---
lead: Las ecuaciones están listas. Ahora deben caber en una computadora. Dos trucos lo logran: escribir las ondas como suma de ondas planas, y cambiar el núcleo del átomo por algo más blando.
- escribir las ecuaciones de Kohn-Sham como una matriz de ondas planas
- contar ondas planas a partir de la energía de corte
- explicar qué es y qué no es un pseudopotencial
- elegir un pseudopotencial de una biblioteca probada
---
## Una suma de ondas

El teorema de Bloch dice que, en un cristal, cada estado es una onda plana por una función periódica. Y una función periódica es una suma de Fourier sobre los vectores $\mathbf{G}$ de la red recíproca. Junta:

:::eq pw-expansion

Las incógnitas se volvieron los números $c_{\mathbf{G}}$, y la ecuación de Kohn-Sham, una matriz. La diagonal es la energía cinética. Fuera de ella están las componentes de Fourier del potencial. Es el electrón casi libre de {ch:nearly-free}, tomado en serio con cientos de ondas.

:::eq cutoff-eq

La [[cutoff-energy]] decide dónde parar. Las ondas de energía cinética alta describen detalles finos. Si la función es suave, no hacen falta.

:::steps ¿Cuántas ondas para el silicio?
1. En unidades de Rydberg, una onda de vector $k$ tiene energía $k^2$. El corte define una esfera de radio $k_{\max} = \sqrt{E_{\text{corte}}}$.
? Con la longitud en radios de Bohr.
2. Cada punto $\mathbf{G}$ ocupa un volumen $(2\pi)^3/V_c$. Luego $N \approx \dfrac{V_c\,E_{\text{corte}}^{3/2}}{6\pi^2}$.
? Volumen de la esfera dividido entre el volumen por punto.
3. $V_c = 270\ a_0^3$ y 20 Ry dan $N \approx 408$. Con 40 Ry, 1154.
? Duplicar el corte multiplica por 2,8 el tamaño de la matriz. Duplicar la celda, por 2. Y **el vacío también cuesta**: una lámina de grafeno con 12 Å vacíos paga por ellos.
:::

La gran ventaja de las ondas planas es tener **un** mando. Sube el corte y el error solo baja. Además, las fuerzas salen sin correcciones, porque la base no se mueve con los átomos. Otros programas usan orbitales atómicos, como SIESTA y el propio VelloTB, con matrices mucho menores y más cuidado para mejorar la base.

## El núcleo estorba

Cerca del núcleo del silicio, el potencial es $-14/r$. El 1s vive apretado en centésimas de ångström, y los de valencia oscilan ahí para seguir siendo ortogonales a él. Describir eso con ondas planas exigiría millones de ellas. Pero los enlaces ocurren lejos del núcleo, y el carozo apenas cambia de un compuesto a otro.

Un [[pseudopotential]] cambia núcleo y carozo por un potencial suave que, **fuera de un radio $r_c$**, dispersa los electrones de valencia de la misma manera. Las reglas las fijaron Hamann, Schlüter y Chiang en 1979 [@hsc1979]:

- los niveles de valencia son los del átomo con todos los electrones;
- más allá de $r_c$, las funciones de onda coinciden;
- dentro de $r_c$, la carga total es la misma: es la "norma conservada", que garantiza un buen comportamiento también en otras energías.

:::sim epmsi

Aquí, tres números bastan. Marvin Cohen y Thomas Bergstresser ajustaron en 1966 las componentes de Fourier del pseudopotencial del silicio a datos ópticos [@cohenberg1966]. No es DFT, porque los números vienen del experimento, pero la máquina es la misma. Pon la fuerza en cero y súbela despacio: verás el gas de electrones libres volverse un semiconductor.

## Las tres familias

- **Norma conservada.** Simple, robusta, corte alto. La versión moderna, ONCV, de Hamann, necesita menos ondas [@oncv2013].
- **Ultrasuave.** David Vanderbilt abandonó la norma a cambio de funciones mucho más lisas, y repuso aparte la carga que falta [@vanderbilt1990]. Corte bajo para las ondas, y otro, mayor, para la densidad.
- **PAW.** Peter Blöchl creó una transformación que lleva las ondas suaves de vuelta a las verdaderas [@paw1994]. Tiene la economía del ultrasuave y recupera la función de onda cerca del núcleo.

:::care Un pseudopotencial no es un detalle
Se hace para un funcional: no mezcles uno PBE con un cálculo LDA. Comprueba cuántos electrones trata como valencia, ya que en metales de transición los 3s y 3p suelen ser necesarios. Y nunca compares energías totales calculadas con pseudopotenciales distintos: el cero de cada uno es otro.
:::

Usa bibliotecas probadas. La SSSP compara todos los pseudopotenciales libres de cada elemento y recomienda uno, ya con el corte [@sssp2018]. PseudoDojo ofrece ONCV con baterías de pruebas [@pseudodojo2018]. Un proyecto de 2016 puso a 15 programas y 40 métodos a calcular los mismos 71 cristales, y los mejores concuerdan entre sí tan bien como los experimentos bien hechos [@lejaeghere2016]. La continuación cubre 96 elementos [@bosoni2024].

## Cómo trabaja la computadora

La energía cinética es diagonal en el espacio de $\mathbf{G}$, y el potencial, en el espacio real. El programa salta de uno a otro con transformadas rápidas de Fourier, y nunca monta la matriz entera: solo la aplica, como en el Lanczos de {ch:numerical-la}. Es el esquema descrito en la revisión clásica de Payne y colaboradores [@payne1992].

## Ejercicios

1. Una celda de grafeno tiene un área de $18{,}7\ a_0^2$ y una altura de 12 Å. ¿Cuántas ondas hay con 30 Ry?
2. Un pseudopotencial ultrasuave pide 30 Ry para las ondas. ¿Por qué la densidad pide, como mínimo, 120?
3. En la simulación, ¿a partir de qué corte el gap directo queda siempre a menos de 0,05 eV del valor con 12 Ry?

:::deep Respuestas
1. $V_c = 18{,}7 \times 22{,}7 = 424\ a_0^3$, $N \approx 424 \times 164/59{,}2 \approx 1180$.
2. La densidad es el cuadrado de la onda: el vector máximo se duplica, y la energía se cuadruplica. En los ultrasuaves, la carga repuesta cerca del núcleo pide aún más, de 8 a 12 veces [@qeinput].
3. En 3 Ry la diferencia ya es de 0,04 eV, pero es suerte: en 6 Ry vuelve a 0,07. Solo a partir de 7,5 Ry queda siempre por debajo de 0,01 eV. Converger es no volver a salir de la tolerancia.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué controla la energía de corte?
+ Cuántas ondas planas entran en la cuenta | Correcto. Más ondas, más detalle.
- Hasta qué energía se calculan las bandas | Eso depende del número de bandas pedido.
- La temperatura de los electrones | Esa es la anchura del smearing.
? ¿Qué reproduce un buen pseudopotencial?
- La función de onda cerca del núcleo | Ahí es distinta a propósito.
+ El comportamiento de la valencia fuera del radio de corte | Eso es. Es donde ocurren los enlaces.
- La energía total del átomo | El carozo se quitó de la cuenta.
? ¿Por qué cuesta el vacío en ondas planas?
- Porque hay electrones en él | Casi no hay.
- Porque el vacío tiene energía | No en este modelo.
+ Porque el número de ondas crece con el volumen de la celda, llena o vacía | Sí. Los orbitales localizados no tienen ese problema.
:::
