---
lead: En el capítulo sobre la temperatura, la regla de Boltzmann se presentó casi como un regalo. Ahora vamos a ganárnosla. Todo sale de una única suposición, la de que un sistema aislado no tiene preferidos, y de contar mucho.
- contar las disposiciones de dos cuerpos en contacto
- decir qué es un ensemble y cuándo usar cada uno
- usar la energía libre para decidir quién gana, energía o entropía
- leer el calor específico en las fluctuaciones de energía
---
## Una sola suposición

Describe un trozo de materia por completo, con la posición y el estado de cada partícula. Eso es un [[microstate]]. Desde fuera solo ves la energía, el volumen y el número de partículas: el [[macrostate]]. A cada macroestado le corresponde una infinidad de microestados.

La mecánica estadística se apoya en una frase: **en un sistema aislado y en equilibrio, todos los microestados posibles son igualmente probables** [@tongstat]. No hay una demostración general. Se acepta porque todo lo que se deduce de ella coincide con la experiencia.

De la frase sale el método. Para saber qué va a pasar, cuenta. Gana el macroestado con más microestados y, con muchas partículas, gana por un margen tan grande que los demás no aparecen nunca.

## Dos cuerpos que intercambian energía

El ejemplo más limpio es el sólido de Einstein: un conjunto de osciladores que guardan energía en paquetes iguales, $\hbar\omega$. El número de maneras de repartir $q$ paquetes entre $N$ osciladores es un problema de combinatoria, y vale $\binom{q+N-1}{q}$.

:::steps Contarlo todo en un caso pequeño
1. Dos sólidos, A y B, con 3 osciladores cada uno, se reparten 6 paquetes. Si A se queda con 3, hay $\binom{5}{3} = 10$ maneras en A y 10 en B: 100 en total.
? Las elecciones en A y en B son independientes, y por eso los números se multiplican.
2. Si A se queda con 0, hay 1 manera en A y $\binom{8}{6} = 28$ en B: 28 en total.
? Que toda la energía esté en B es posible. Solo es menos común.
3. Sumando todos los repartos, hay $\binom{11}{6} = 462$ maneras.
? Es el número de formas de repartir 6 paquetes entre 6 osciladores. Vale la pena sumar los siete repartos a mano y comprobarlo.
4. La probabilidad del reparto igual es $100/462 = 22\%$. La de que A se quede sin nada es $28/462 = 6\%$.
? Con 3 osciladores, ver el calor "huir" de un cuerpo es común. Con $10^{22}$, la probabilidad es tan pequeña que el universo entero no tendría tiempo de verlo.
:::

:::sim contact

Aumenta juntos los osciladores y los paquetes y mira cómo se estrecha el pico. Después deja A mucho menor que B. El pico se mueve, pero los dos números de la última lectura siguen iguales entre sí: cada oscilador, en A o en B, se queda con la misma energía media. Eso quiere decir temperatura igual.

:::idea La segunda ley es estadística
El calor va de lo caliente a lo frío porque hay muchísimas más maneras de que la energía esté repartida que concentrada. Ninguna fuerza obliga. Es la misma razón por la que una baraja mezclada no vuelve al orden de fábrica.
:::

## De dónde viene la regla de Boltzmann

Deja ahora que el cuerpo B crezca hasta ser un depósito enorme, y mira solo un estado específico de A, con energía $E$. El número de maneras del conjunto es el número de maneras de B con la energía que sobró. El logaritmo de ese número es una entropía y, como $E$ es pequeña frente al total, disminuye en línea recta: $S_B(E_{tot} - E) \approx S_B(E_{tot}) - E/T$. Toma la exponencial y aparece la regla: la probabilidad es proporcional a $e^{-E/k_BT}$.

Cada situación física pide un conjunto de probabilidades, un [[ensemble]]:

| Lo que está fijo | Nombre | Peso de cada estado |
|---|---|---|
| Energía | microcanónico | todos iguales |
| Temperatura | canónico | $e^{-E/k_BT}$ |
| Temperatura y potencial químico | gran canónico | $e^{-(E-\mu N)/k_BT}$ |

Para sistemas grandes, con interacciones de corto alcance y lejos de una transición de primer orden, los tres dan las mismas medias. Se elige el que facilita más el cálculo. El último es el preferido para electrones.

Para probabilidades cualesquiera, iguales o no, la [[entropy]] se escribe así [@sethna]:

:::eq gibbs-entropy

:::deep La entropía como falta de información
En 1957, E. T. Jaynes propuso leer la mecánica estadística al revés [@jaynes1957]. Supón que solo conoces la energía media. La distribución más honesta es la que supone lo mínimo además de eso, o sea, la de mayor entropía. Haciendo la cuenta, con un multiplicador de Lagrange para la energía, el resultado es la regla de Boltzmann. La misma fórmula de la entropía, con otra constante delante, mide información en un ordenador. Ese vínculo vuelve en el capítulo sobre {ch:nonequilibrium}.
:::

## Energía contra entropía

A temperatura fija, el sistema no busca la menor energía ni la mayor entropía. Busca el mínimo de la [[free-energy]]:

:::eq free-energy

:::steps Quién gana, y cuándo
1. Una molécula puede estar enrollada de 1 manera o estirada de 1000 maneras. Estirarla cuesta $0{,}20\ \mathrm{eV}$.
? El caso real más conocido es el de una proteína. Los números aquí son inventados para la cuenta.
2. La energía libre de estirar es $\Delta F = 0{,}20\ \mathrm{eV} - k_BT\ln 1000$, con $\ln 1000 = 6{,}908$.
? La entropía ganada es $k_B$ por el logaritmo de la razón entre los números de maneras.
3. Se anula en $T = 0{,}20/(8{,}617\times10^{-5}\times6{,}908) = 336\ \mathrm{K}$.
? Por debajo manda la energía y la molécula se enrolla. Por encima manda la entropía.
4. A 300 K, $\Delta F = 0{,}20 - 0{,}1786 = 0{,}0214\ \mathrm{eV}$. La razón entre estiradas y enrolladas es $e^{-0{,}0214/0{,}02585} = 0{,}44$.
? Fíjate en que no hay un giro brusco. Una molécula sola solo cambia poco a poco. Para que haya una transición de verdad, muchas partes tienen que cooperar.
:::

El último paso guarda la pregunta central del módulo. El agua se congela a 0 °C, y no "poco a poco entre −30 y +30". ¿Qué hace que $10^{23}$ moléculas cambien juntas? La respuesta empieza en {ch:phase-transitions}.

## Escuchar las fluctuaciones

En contacto con un depósito, la energía de un sistema tiembla alrededor de la media. Ese temblor no es un defecto, es una medida:

:::eq heat-fluct

Deriva $\ln Z$ dos veces y aparece la igualdad [@tongstat]. Lee lo que dice. Para saber cuánta energía hace falta para calentar un cuerpo, basta observarlo quieto y ver cuánto oscila su energía. Todas las simulaciones de este módulo miden así el [[heat-capacity]]. Y donde las fluctuaciones crecen sin límite, el calor específico diverge.

:::care Lo que exige "equilibrio"
Todo aquí supone que el sistema tuvo tiempo de visitar los estados que importan. Un vidrio, un diamante y una simulación demasiado corta pueden quedar atrapados mucho más tiempo del que esperas. El resultado parece equilibrio y no lo es. El capítulo {ch:monte-carlo} muestra cómo desconfiar, y el {ch:disorder} muestra materiales que viven así.
:::

## Comprueba lo que quedó

:::quiz
? ¿Por qué los números de disposiciones de dos cuerpos se multiplican, pero las entropías se suman?
+ Porque la entropía es el logaritmo del número de disposiciones | Correcto. El logaritmo cambia producto por suma.
- Porque la energía se conserva | Se conserva, pero ese no es el motivo.
- Porque los cuerpos tienen la misma temperatura | La regla vale incluso antes de que se igualen las temperaturas.
? Un sistema está en contacto con un baño térmico. En el equilibrio, ¿qué magnitud es mínima?
- La energía | Solo a temperatura cero.
- La entropía | Tiende a crecer.
+ La energía libre | Eso es: F = E − TS pesa las dos.
? Simulas un imán y notas que la energía oscila mucho más a cierta temperatura. ¿Qué hay ahí?
- Un error en el programa | Puede ser, pero hay una explicación física.
+ Un pico en el calor específico | Sí. La varianza de la energía es k_BT² por el calor específico.
- Un mínimo de la entropía | Las fluctuaciones de energía no dicen eso.
:::
