---
lead: La segunda ley prohíbe que un huevo se desfría. Pero, para una sola molécula, a veces la película pasa al revés, y eso se ha medido. Desde los años 1990 se descubrió que esas violaciones siguen igualdades exactas, válidas por violento que sea el proceso. Es una de las áreas más activas de la física actual.
- definir trabajo y calor en una única trayectoria
- usar la igualdad de Jarzynski y conocer su punto débil
- calcular el coste mínimo de borrar un bit
- explicar por qué la precisión cuesta energía
---
## La termodinámica de una sola película

En un motor de coche, el trabajo de cada ciclo es casi siempre el mismo. En una molécula, no: en cada repetición, los choques del líquido cambian el resultado. La termodinámica estocástica lo acepta y da a cada trayectoria su trabajo $W$, su calor y su entropía. Las leyes antiguas vuelven como medias [@seifert2012].

Trabajo es la energía que entra cuando alguien de fuera cambia el sistema, por ejemplo endureciendo un muelle. Calor es la que sale al líquido. La primera ley vale en cada repetición, sin excepción. La segunda, $\langle W\rangle \ge \Delta F$, vale solo para la media.

## Una igualdad en lugar de una desigualdad

En 1997, Christopher Jarzynski mostró que la segunda ley es la sombra de algo más preciso [@jarzynski1997]:

:::eq jarzynski

Léelo con calma. A la derecha, una magnitud de equilibrio. A la izquierda, medidas hechas en un proceso tan rápido como se quiera. La media es de una exponencial, y da un peso enorme a las repeticiones raras en que el trabajo fue pequeño. Por la convexidad de la exponencial, $\langle W\rangle \ge \Delta F$ sale en una línea.

La condición es una sola: el sistema tiene que **empezar** en equilibrio. No hace falta que termine en él.

:::sim work

En un muelle que se vuelve 5 veces más duro, $\Delta F = \tfrac12\ln5 = 0{,}805\,k_BT$. En el proceso lento, todos los trabajos se juntan en ese valor. En el rápido, la media va cerca de 2, y el histograma se dispersa. La estimación de Jarzynski sigue en 0,8. Mira también la última lectura: cuando el apretón dura 1 tiempo de relajación, cerca de la mitad de las repeticiones cuesta **menos** que $\Delta F$. Cada una de ellas, sola, parece violar la segunda ley. La media no la viola.

:::steps Cuándo no ayuda la igualdad
1. Aprieta el muelle en un tiempo muy corto. El trabajo es $W = \tfrac12(k_1 - k_0)x^2$, con $x$ sorteado del equilibrio inicial. La media es $\tfrac12(5 - 1) = 2\,k_BT$.
? La partícula no tiene tiempo de moverse. La media de $k_0x^2$ es $k_BT$.
2. El trabajo disipado es $2 - 0{,}805 = 1{,}2\,k_BT$.
? Es lo que se perdió por tener prisa.
3. Reduce las repeticiones a 100 y sortea varias veces. La estimación de Jarzynski baila.
? Con 100 intentos, la estimación todavía falla unos $0{,}08\,k_BT$. Aquí las repeticiones que deciden, con $W$ cerca de cero, son comunes. Cuando son raras, el error es mucho mayor.
4. Regla práctica: el número de repeticiones necesario crece como $e^{W_{dis}/k_BT}$. Aquí $W_{dis}$ es el del proceso hecho al revés. Si es de $20\,k_BT$, serán $5\times10^8$.
? El propio artículo de 1997 avisa: el método solo es práctico cuando la fluctuación del trabajo no es mucho mayor que $k_BT$ [@jarzynski1997]. Una igualdad exacta puede ser inútil en la práctica.
:::

Un experimento de 2002 probó la relación estirando una única molécula de ARN con luz [@liphardt2002].

## La película y la película al revés

Gavin Crooks halló en 1999 una relación aún más fuerte [@crooks1999]. Compara la distribución del trabajo en la ida con la de la vuelta:

:::eq crooks

Las dos curvas se cruzan exactamente en $W = \Delta F$. Basta encontrar el cruce. Reordena, suma sobre $W$, y aparece la igualdad de Jarzynski. La relación de Crooks también dice qué es la flecha del tiempo: la probabilidad de ver la película al revés cae como la exponencial de la entropía producida. Para un huevo, son $10^{25}$ unidades en el exponente. Para una molécula son pocas, y lo contrario ocurre.

## La información cuesta calor

Borra un bit. Antes podía estar en dos estados; después, está en uno. La entropía del bit cayó $k_B\ln2$, y el entorno tiene que recibir al menos eso. Rolf Landauer se dio cuenta en 1961 de que el límite es $k_BT\ln2$ por bit, $2{,}9\times10^{-21}\ \mathrm{J}$ a 300 K.

:::steps El límite, medido
1. En Lyon, una esfera de $2\ \mathrm{\mu m}$ de diámetro quedó sujeta en dos valles hechos con luz. Valle de la izquierda, 0; de la derecha, 1.
? La memoria más simple posible. Es el pozo doble del capítulo de Monte Carlo, ahora de verdad.
2. El protocolo baja la barrera, empuja la esfera y levanta la barrera. Al final, el bit es siempre el mismo, fuera cual fuera al principio.
? Eso es borrar: el estado final no guarda el inicial.
3. El calor medio medido sigue $\langle Q\rangle = \ln2 + B/\tau$, en unidades de $k_BT$, con $B = 8{,}15\ \mathrm{s}$ [@berut2015].
? Cuanto más lento, más cerca del límite. El coste de la prisa cae con el inverso del tiempo.
4. Borrar en 40 s costaría $0{,}69 + 0{,}20 = 0{,}90\,k_BT$ según ese ajuste.
? El límite es $0{,}69$. La incertidumbre de las medidas es de unos $0{,}15\,k_BT$.
:::

Un transistor actual gasta miles de veces más que eso en cada operación. El límite está lejos, pero está en el mismo camino, y es uno de los temas del capítulo sobre {ch:junctions}.

## El precio de la precisión

Un motor molecular avanza a trompicones: a veces retrocede un paso. ¿Se puede hacer más regular? Sí, pagando. En 2015, Andre Barato y Udo Seifert propusieron una desigualdad que une la regularidad de cualquier corriente con la entropía que se produce [@barato2015]. La demostración general llegó al año siguiente [@gingrich2016]:

:::eq tur

:::steps Un reloj de una molécula
1. Quieres una corriente con incertidumbre relativa del 1%: $\varepsilon = 0{,}01$.
? $\varepsilon^2$ es el lado izquierdo de la desigualdad.
2. $\Sigma \ge 2k_B/\varepsilon^2 = 20\,000\,k_B$.
? No importa cuánto tiempo tarde el reloj. Solo cuenta el total.
3. La energía disipada es al menos $20\,000\,k_BT \approx 8\times10^{-17}\ \mathrm{J}$ a temperatura ambiente.
? Cada molécula de ATP libera unos $20\,k_BT$ en una célula. Harían falta unas mil.
4. Diez veces más precisión cuesta cien veces más.
? El coste va con el inverso del cuadrado de la incertidumbre.
:::

Esas relaciones se volvieron una herramienta: midiendo solo la fluctuación de una corriente, se obtiene un suelo para la disipación que no se ve [@horowitz2020].

:::care Lee las condiciones
La forma de arriba vale para estados estacionarios de sistemas clásicos con saltos de Markov o dinámica sobreamortiguada. Con inercia, fuerzas magnéticas, pulsos periódicos o coherencia cuántica, cambia y puede violarse. Existen decenas de versiones. Antes de citar una, comprueba si tu sistema cabe en sus hipótesis.
:::

## Hacia dónde va esto

Las preguntas abiertas de hoy: cómo extender todo esto a sistemas cuánticos con muchas partículas, cuál es el protocolo más económico para borrar un bit en un tiempo dado, y cuánto de la eficiencia de una célula está limitado por estas leyes. Un proyecto de iniciación científica cabe aquí, porque la simulación de arriba tiene 20 líneas y ya reproduce resultados de frontera.

## Comprueba lo que quedó

:::quiz
? En una repetición, el trabajo fue menor que ΔF. ¿Se violó la segunda ley?
- Sí, y la teoría está equivocada | La ley habla de medias.
+ No, porque vale para la media de las repeticiones | Correcto. En sistemas pequeños, casos así son comunes.
- No, porque ΔF estaba mal | ΔF está bien.
? ¿Qué exige del proceso la igualdad de Jarzynski?
- Que sea lento | Puede ser tan rápido como se quiera.
+ Que empiece en equilibrio térmico | Sí. El final puede ser cualquiera.
- Que no intercambie calor | Lo hace, todo el tiempo.
? Reducir la incertidumbre relativa de un motor molecular del 10% al 5% exige, como mínimo...
- el doble de disipación | La relación es cuadrática.
+ un límite inferior de disipación cuatro veces mayor | Eso es: el suelo va con 1/ε².
- ninguna disipación extra | El suelo sube.
:::
