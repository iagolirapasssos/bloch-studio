---
lead: La DFT acierta redes y vibraciones en pocos por ciento, y falla el gap del silicio por más de la mitad. Este capítulo explica por qué eso no es defecto del programa, y qué hacer al respecto.
- distinguir el gap de Kohn-Sham, el fundamental y el óptico
- explicar el error con la energía de medio electrón
- elegir entre híbridos, mBJ, DFT+U y GW
- escribir sobre un gap calculado sin prometer de más
---
## El escándalo en números

Nuestro silicio dio 0,50 eV en LDA y 0,64 en PBE. El medido, cerca del cero absoluto, es 1,17. El germanio sale metálico en muchas cuentas de este tipo. John Perdew y Mel Levy ya escribían en 1983 que los gaps de la LDA quedan cerca de un 40% por debajo de los medidos [@perdewlevy1983].

La primera reacción es buscar el error. La segunda, más productiva, es preguntar: **¿de qué gap estamos hablando?**

## Tres gaps con el mismo nombre

- **Fundamental:** el coste de quitar un electrón de un lugar y poner otro muy lejos de allí. Se mide con fotoemisión directa e inversa.
- **Óptico:** el menor fotón que el material absorbe. El electrón y el hueco todavía se atraen, y el gap es menor por la energía de ese enlace.
- **De Kohn-Sham:** la distancia entre el último nivel ocupado y el primero vacío del sistema auxiliar, el de electrones que no interactúan.

:::eq fund-gap

El gap fundamental se define por energías totales de estado fundamental, con un electrón más y uno menos. La DFT exacta daría cada una de ellas correctamente. El problema es que el gap de **Kohn-Sham** es otra cosa.

## Medio electrón

¿Qué energía tiene un átomo con 1,5 electrones? La pregunta parece sin sentido, pero tiene respuesta: es la media en el tiempo entre tener 1 y tener 2. John Perdew, Robert Parr, Mel Levy y Jose Balduz mostraron en 1982 que la energía exacta está hecha de **rectas** entre los enteros [@pplb1982].

:::sim fracn

:::steps Lo que cuentan las pendientes
1. James Janak mostró que la pendiente de $E(N)$ es la energía del último nivel: $\partial E/\partial f_i = \varepsilon_i$ [@janak1978].
? Vale para cualquier funcional, exacto o aproximado.
2. En la energía exacta, la pendiente a la izquierda de un entero es $-I$, y a la derecha, $-A$.
? El **pico** en el entero es el gap fundamental.
3. La LDA da una curva suave. En el helio, pasa 2,9 eV por debajo de su propia cuerda en $N = 1{,}5$.
? Encuentra ventajoso repartir medio electrón aquí y medio allá. Es el error de [[self-interaction]] visto desde otro ángulo.
4. Resultado: el nivel 1s de la LDA queda en $-15{,}5$ eV, cuando la energía para quitar el electrón es 24,6.
? La curva es demasiado tendida a un lado del entero y demasiado empinada al otro.
:::

Hay aún una segunda parte. Incluso con el funcional **exacto**, el gap de Kohn-Sham no sería el fundamental. Al entrar un electrón más, el potencial de intercambio y correlación salta en una constante. Perdew y Levy, y Lu Jeu Sham y Michael Schlüter, lo publicaron lado a lado en 1983 [@perdewlevy1983; @shamschluter1983]:

:::eq xc-disc

La LDA y las GGA no tienen ningún salto.

:::idea El resumen en una frase
Pediste a un modelo de electrones independientes, hecho para acertar la densidad, la energía de un experimento que pone y quita electrones.
:::

## Subiendo la escalera de los remedios

**La tijera.** Sube todas las bandas vacías por la diferencia medida. Sirve para dibujar espectros. No predice nada: ya necesitas saber la respuesta.

**Híbridos.** Mezclar intercambio exacto endereza la curva de $E(N)$. Con la HSE, estimamos 1,16 eV para nuestro silicio (la distancia calculada de $\Gamma$ a X, menos la bajada hasta el fondo de la conducción, tomada de la PBE). El precio es de decenas de veces más tiempo.

:::care La trampa que casi nos atrapa
En el primer intento con HSE, la distancia de $\Gamma$ a X dio 1,73 eV. El intercambio exacto tiene su propia suma sobre puntos $\mathbf q$, y usábamos $2\times2\times2$. Con $4\times4\times4$ bajó a 1,30. El error era mayor que el efecto buscado, y el programa no avisó.
:::

**mBJ.** Un potencial, y no un funcional de energía, moldeado para gaps. Cuesta como una GGA. En una prueba con 472 sólidos y 12 funcionales, Pedro Borlido y colegas lo hallaron el mejor en promedio, seguido de la HSE [@borlido2019]. No da fuerzas ni redes fiables.

**DFT+U.** En óxidos de metales de transición, los electrones d quedan atados al átomo, y la LDA los reparte. La corrección cobra por ocupaciones fraccionarias:

:::eq hubbard-u

:::steps Por qué abre un gap
1. Con la ocupación $n$ de un orbital, la corrección es $\tfrac U2\,n(1-n)$.
? Vale cero para $n=0$ y $n=1$, y es máxima en el medio: una penalización para quien se divide.
2. La derivada es $U\left(\tfrac12 - n\right)$.
? Por el teorema de Janak, es cuánto se mueve el nivel.
3. El nivel lleno baja $U/2$, el vacío sube $U/2$. La distancia crece en $U$.
? Es la energía de repulsión que cobra el modelo de Hubbard.
:::

Esta forma simple es la de Sergei Dudarev y colegas, probada en el óxido de níquel [@dudarev1998]. El valor de $U$ no debería elegirse para dar el gap correcto: Matteo Cococcioni y Stefano de Gironcoli mostraron cómo calcularlo con la propia DFT, midiendo la respuesta de las ocupaciones a un empujón [@cococcioni2005]. La revisión de Burak Himmetoglu y colegas discute cuándo confiar en el método [@himmetoglu2014].

**GW.** Aquí cambia la pregunta. En vez de la densidad, se calcula directamente qué le pasa a un electrón que entra: empuja a los otros, se rodea de una nube que lo apantalla y se vuelve una **cuasipartícula**. Lars Hedin escribió las ecuaciones en 1965 [@hedin1965]. La corrección de primer orden parte de las bandas de la DFT:

:::eq gw-eq

En 1986, Mark Hybertsen y Steven Louie obtuvieron así los gaps del diamante, del silicio, del germanio y del LiCl en buen acuerdo con el experimento [@hybertsen1986]. La guía de Dorothea Golze, Marc Dvorak y Patrick Rinke es un buen punto de partida, abierta y moderna [@golze2019].

## Cuánto falla cada uno

Un estudio con semiconductores binarios comparó los métodos con 56 gaps medidos [@abedi2022]. El error medio, sin signo:

| Método | error (eV) | cuándo usar |
| --- | --- | --- |
| PBEsol | 1,99 | redes y fuerzas, nunca gaps |
| HSE06 | 0,78 | gap y geometría juntos |
| $G_0W_0$ | 0,57 | el espectro, con cuidado y tiempo |
| mBJ | 0,52 | gaps de muchos materiales |

Los números dependen del conjunto elegido, que aquí incluye aislantes de gap grande. Lee la tabla como un **orden de magnitud** de la incertidumbre, y nunca como garantía para tu material.

:::vello Compara antes de concluir
VelloTB ofrece LDA y PBE [@vellotb]. Los gaps que muestre en ese modo son de Kohn-Sham. Úsalos para **tendencias**: cómo cambia el gap con la anchura, la deformación o el dopaje. Si un modelo de tight binding se ajustó a esas bandas, heredó el error.
:::

## Ejercicios

1. Con la LDA, $E(\mathrm{He}) = -2{,}835$ y $E(\mathrm{He^+}) = -1{,}861$ hartree. Calcula la energía de ionización por la diferencia y compárala con el nivel 1s.
2. Un óxido tiene un gap de 0,8 eV en PBE. Con $U = 4$ eV aplicado a orbitales d puros, uno lleno y otro vacío, ¿qué gap esperas como máximo?
3. El fotón más débil que un cristal absorbe tiene 2,0 eV, y el enlace del par electrón-hueco vale 0,3 eV. ¿Cuál es el gap fundamental?

:::deep Respuestas
1. $0{,}974$ hartree $= 26{,}5$ eV, frente a 24,6 medidos. El nivel 1s decía 15,5. Las diferencias de energía total son mucho mejores que los niveles.
2. $0{,}8 + 4 = 4{,}8$ eV. En la práctica es menos: los bordes tienen mezcla de oxígeno, que la $U$ no empuja.
3. $2{,}0 + 0{,}3 = 2{,}3$ eV.
:::

## Prueba lo que quedó

:::quiz
? Con el funcional exacto, ¿el gap de Kohn-Sham sería el medido?
- Sí, por definición | La exactitud vale para la densidad y la energía total.
+ No: faltaría el salto del potencial | Correcto. Solo la suma de los dos es el gap fundamental.
- Solo en metales | En metales no hay gap que discutir.
? Alguien eligió $U$ para que el gap coincidiera con el medido y anunció que "la teoría predice el gap". ¿Qué está mal?
- Nada, si el valor es realista | El número que entró no puede ser el que sale.
- $U$ no cambia gaps | Sí los cambia, y mucho.
+ El gap se usó en el ajuste, y no se predijo | Eso es. La prueba está en las magnitudes que no entraron.
? ¿Qué afirmación sostiene mejor un cálculo en PBE?
+ "El gap disminuye cuando la cinta se ensancha" | Sí. El error es parecido en ambas y la tendencia sobrevive.
- "El gap es 0,64 eV" | Como número absoluto, está subestimado.
- "El material absorbe a partir de 0,64 eV" | La absorción es el gap óptico, otra magnitud, y este cálculo no la da.
:::
