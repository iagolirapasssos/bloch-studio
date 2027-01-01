---
lead: El wolframio solo se funde a más de 3000 grados. El neón sólido desaparece a 25 grados por encima del cero absoluto. La fuerza detrás de los dos es la misma, la eléctrica. Este capítulo muestra de cuántas maneras consigue mantener juntos a los átomos.
- definir la energía de cohesión y comparar materiales con ella
- reconocer los cinco tipos de enlace y lo que cada uno hace con el sólido
- sumar la energía eléctrica de un cristal iónico
- explicar por qué existe una distancia de equilibrio
---
## Cuánto cuesta desmontar un sólido

La [[cohesive-energy]] es la energía para separar un sólido en átomos neutros, quietos y lejanos, dividida entre el número de átomos. Es la medida más directa de "cuán ligado" está el material.

| Sólido | Energía por átomo (eV) | Qué lo sujeta |
|---|---|---|
| Neón | 0,020 | van der Waals |
| Argón | 0,080 | van der Waals |
| Sodio | 1,11 | metálico |
| Aluminio | 3,39 | metálico |
| Cobre | 3,49 | metálico |
| Silicio | 4,63 | covalente |
| Carbono (grafito) | 7,37 | covalente |
| Wolframio | 8,90 | metálico, con capa d |

Los valores son medidos, extrapolados a temperatura cero [@brewer1977]. Van de 0,02 a casi 9 eV, un factor de 400. Recuerda la regla de medir del capítulo anterior: a temperatura ambiente, $k_BT = 0{,}026\ \mathrm{eV}$. El neón no tiene ninguna posibilidad. El wolframio ni se entera.

Un segundo dato ayuda: la [[energy-ev|energía por átomo en electronvoltios]] por 96,5 da kilojulios por mol, la unidad de los químicos. El cobre tiene $3{,}49\times96{,}5 = 337\ \mathrm{kJ/mol}$.

## Atracción y repulsión

Todo sólido es un acuerdo entre dos fuerzas. Algo atrae a los átomos, y algo impide que se aplasten. La repulsión es casi siempre la misma: cuando las nubes de electrones empiezan a solaparse, el [[pauli-principle]] obliga a parte de los electrones a subir de energía. Crece muy deprisa cuando los átomos se acercan.

El caso más simple es el de los gases nobles. Sus átomos tienen capas llenas y no quieren ningún enlace. Aun así se atraen un poco. Las fluctuaciones de la nube de un átomo crean por instantes un dipolo, que induce otro en el vecino, y los dos se tiran. Es la fuerza de [[van-der-waals]], que cae con la sexta potencia de la distancia. El modelo clásico para el par une las dos partes:

:::eq lennard-jones

Para un cristal, suma sobre todos los vecinos. En la estructura cúbica centrada en las caras, las sumas valen $L_{12} = 12{,}132$ y $L_6 = 14{,}454$ [@schwerdt2020]:

:::eq lj-crystal

:::sim pair

Cambia la distancia y encuentra el fondo. Para el argón, con los parámetros de Bernardes [@bernardes1958], queda en $3{,}71\ \mathrm{\AA}$, con una energía de $-89{,}5\ \mathrm{meV}$ por átomo. El valor medido para arrancar un átomo es 80 meV [@brewer1977]. El modelo falla en un 12%, y siempre hacia el mismo lado.

:::idea Lo que le falta al modelo
Los átomos del cálculo están quietos en el fondo del pozo. Según la mecánica cuántica, una partícula encerrada nunca está quieta: tiene una energía mínima de vibración, que se descuenta del enlace. Para el neón, más ligero, el descuento pesa más en proporción: el modelo predice 27 meV frente a 20 medidos, un cuarto menos. La diferencia entre modelo y medida, aquí, es la energía de punto cero del cristal.
:::

## Iónico: dar y recibir

El sodio pierde un electrón con facilidad. El cloro lo recibe de buen grado. El resultado son dos cargas opuestas, $\mathrm{Na}^+$ y $\mathrm{Cl}^-$, que se ordenan de modo que cada una quede rodeada por las del otro signo. La energía eléctrica de un par es la de dos cargas a una distancia $R$, multiplicada por un número que resume todo el resto del cristal:

:::eq madelung

Ese número es la [[madelung-constant]]. Para la sal de mesa vale $1{,}7476$ [@galbally2021]. Hallarlo no es trivial, porque la suma tiene términos positivos y negativos que casi se cancelan.

:::sim madelung

Suma por esferas cada vez mayores, y el resultado no deja de saltar. Suma por cubos con los bordes contados en fracción, y se calma en pocos pasos. Las dos sumas tienen los mismos términos. Lo que cambia es el orden, y una suma de este tipo depende del orden. Es un aviso útil para la vida: en simulaciones con cargas, la forma de sumar es parte de la física.

:::steps La sal de mesa
1. La celda de la sal tiene arista $5{,}640\ \mathrm{\AA}$ [@halite], y el sodio y el cloro vecinos están a la mitad de eso: $R = 2{,}820\ \mathrm{\AA}$.
? En la estructura del NaCl, los dos tipos de ion se alternan a lo largo de la arista.
2. El número útil es $e^2/4\pi\varepsilon_0 = 14{,}40\ \mathrm{eV\,\AA}$. La energía eléctrica es $1{,}7476\times14{,}40/2{,}820 = 8{,}92\ \mathrm{eV}$ por par.
? Con él, las energías eléctricas entre iones salen directamente en electronvoltios, con distancias en angstroms.
3. La repulsión descuenta una fracción $1/n$, con $n \approx 8$: quedan $8{,}92\times\frac78 = 7{,}81\ \mathrm{eV}$.
? Es la fórmula de Born y Landé. El exponente $n$ mide lo abrupta que es la repulsión. Se usa la media de 7 (ion con la capa del neón) y 9 (capa del argón).
4. El valor de laboratorio es $787\ \mathrm{kJ/mol} = 8{,}16\ \mathrm{eV}$ [@weuler].
? La diferencia es del 4%. Un modelo de cargas puntuales y una repulsión simple ya explica casi todo.
:::

Los cristales iónicos son duros, pero quebradizos. Empuja un plano de átomos un paso a un lado y cargas iguales quedan frente a frente: el cristal se parte. También son aislantes, porque cada electrón está bien ligado a su ion.

## Covalente: compartir

El carbono y el silicio no tienen a quién dar electrones. Los comparten. Dos átomos vecinos ponen un electrón cada uno en un orbital común, que tiene más densidad en medio de los dos. Es el estado de abajo de los dos pozos del capítulo {ch:quantum}. Cada enlace [[covalent-bond|covalente]] lleva dos electrones y apunta en una dirección.

La dirección es la novedad. El carbono con cuatro híbridos sp³ hace cuatro enlaces a 109,5°, y el cristal que resulta es el diamante: lleno de huecos, porque los enlaces mandan más que el empaquetamiento, y durísimo, porque doblar un enlace cuesta caro.

Entre iónico y covalente no hay frontera, hay una escala. Linus Pauling la midió con la [[electronegativity]], construida a partir de energías de enlace [@pauling1932]. Cuanto mayor es la diferencia entre los dos átomos, más vive el par de electrones en un solo lado. El silicio es covalente puro. El arseniuro de galio es un poco iónico. La sal es casi toda iónica.

## Metálico: soltar

En un metal, los electrones de valencia no pertenecen a nadie. Se extienden por el cristal entero, y extender una onda reduce su curvatura y su energía cinética. Es la lección del pozo ancho. Los iones positivos quedan sumergidos en una nube que los pega.

Como la cola no tiene dirección, los átomos pueden empaquetarse como naranjas en un puesto, y los planos pueden deslizarse sin que nada se rompa. Por eso los metales se doblan en vez de partirse. En los metales del centro de la tabla, como el wolframio, los electrones d suman un carácter covalente, y la cohesión se dispara.

## Hidrógeno, y todo mezclado

Cuando un hidrógeno está unido a un átomo muy electronegativo, como el oxígeno, queda casi desnudo, con carga positiva, y atrae al oxígeno de la molécula de al lado. Es el [[hydrogen-bond]], definido hoy por la IUPAC como una interacción atractiva con evidencia de formación de enlace [@iupachb]. En el agua líquida cuesta cerca de $23\ \mathrm{kJ/mol}$ ($0{,}24\ \mathrm{eV}$), una vigésima parte del enlace O–H dentro de la molécula [@lsbu]. Es poco, pero suficiente para que el hielo tenga sus hexágonos y para que las hebras del ADN sigan juntas.

La mayoría de los materiales mezcla tipos. El grafito es el mejor ejemplo. Dentro de cada lámina, los enlaces son covalentes, con varios electronvoltios por átomo. Entre una lámina y otra solo hay van der Waals: la energía medida para separarlas es de $0{,}19\ \mathrm{J/m^2}$, unos 31 meV por átomo [@liu2012]. Por esa diferencia escribe un lápiz, y gracias a ella se pudo aislar una sola lámina, el grafeno.

:::vello Qué enlace ve el modelo
Tight binding describe bien los enlaces en que se comparten electrones: covalentes y metálicos. Por sí solo no sabe nada de van der Waals. Si montas dos láminas de grafeno en VelloTB, el programa calcula las bandas para la distancia que des, pero no elige esa distancia. Tiene que venir de la medida o de un cálculo DFT con corrección de dispersión, tema del capítulo de funcionales.
:::

:::check
Una fila infinita de cargas alternadas, $+-+-$, tiene constante de Madelung $2\left(1 - \frac12 + \frac13 - \frac14 + \dots\right) = 2\ln2 = 1{,}386$. Compara con $1{,}748$ de la sal en tres dimensiones: más vecinos del signo correcto, más enlace.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué el diamante está lleno de huecos, mientras que el cobre es compacto?
- Porque el átomo de carbono es pequeño | El tamaño no decide cómo se ordenan los átomos.
+ Porque el enlace covalente tiene dirección, y el metálico no | Correcto. El carbono solo acepta cuatro vecinos, en los vértices del tetraedro.
- Porque el cobre es más pesado | La masa del átomo no entra en la elección de la estructura.
? En el modelo de Lennard-Jones, la energía calculada para el neón es mayor que la medida. ¿Cuál es el motivo principal?
- Los parámetros se midieron con un error grande | El error de los parámetros no explica una desviación siempre hacia el mismo lado.
+ El cálculo ignora la vibración cuántica de los átomos | Eso es. El átomo ligero vibra mucho, incluso en el cero absoluto.
- El neón forma enlaces covalentes | La capa llena lo impide.
? Sumar la energía del NaCl por esferas da un resultado que nunca se calma. ¿Por qué?
+ Porque cada esfera tiene una carga total distinta de cero, y esa carga salta de una esfera a la siguiente | Sí. Los cubos con bordes fraccionados son siempre neutros.
- Porque la fuerza eléctrica es infinita | Cada término es finito. El problema está en el orden de la suma.
- Porque el cálculo del ordenador tiene redondeo | El redondeo es mucho menor que los saltos.
:::
