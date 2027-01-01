---
lead: ¿Y si la mitad de los enlaces quisiera acuerdo, y la otra mitad, discordia? No existe disposición que agrade a todos. De esa frustración salió uno de los problemas más difíciles de la física estadística, un premio Nobel en 2021 y otro en 2024, este por máquinas que aprenden.
- explicar qué es la frustración con cuatro espines
- decir por qué la magnetización no sirve para un vidrio de espín
- distinguir recocido de enfriamiento brusco
- construir una memoria asociativa y estimar su capacidad
---
## Nadie queda satisfecho

Algunas aleaciones metálicas, como oro con un poco de hierro, tienen átomos magnéticos en sitios sorteados. La interacción entre dos de ellos cambia de signo con la distancia. El resultado es un [[ising|Ising]] con acoplamientos al azar, sorteados una vez y congelados para siempre:

:::steps La menor frustración posible
1. Pon cuatro espines en un cuadrado. Tres enlaces quieren espines iguales, y uno los quiere opuestos.
? El número de enlaces "en contra" es impar. Eso es lo que importa, y no dónde está.
2. Intenta satisfacerlos todos. Empieza con el primero hacia arriba y sigue alrededor: los tres enlaces positivos dejan a todos hacia arriba, y el último queda insatisfecho.
? Cambia el orden o el punto de partida, y siempre sobra uno.
3. La menor energía es $-2J$, y no $-4J$. De las 16 disposiciones, **ocho** la alcanzan.
? Cuenta: un enlace queda insatisfecho, cualquiera de los cuatro, y cada caso tiene su imagen invertida.
4. En un cuadrado sin frustración, solo dos disposiciones tienen la menor energía.
? La [[frustration]] cambia pocos estados óptimos por muchos. En una red grande, su número crece exponencialmente.
:::

Sam Edwards y Philip Anderson escribieron el modelo en 1975 [@edwards1975]:

:::eq edwards-anderson

## Un orden que no se ve

Enfría un [[spin-glass]]. Los espines se congelan: cada uno se detiene en una dirección y se queda en ella. Pero las direcciones no tienen patrón, y la magnetización es cero. ¿Cómo saber que algo ocurrió?

La idea de Edwards y Anderson fue comparar el sistema consigo mismo. Toma dos [[replica|réplicas]], con los mismos acoplamientos, y déjalas evolucionar por separado. En caliente no tienen relación, y la semejanza $q_{ab}$ es cero. En frío se congelan en disposiciones parecidas, y $q_{ab}$ no es cero.

:::sim glass

Compara 1 barrido con 10 000. El enfriamiento brusco se detiene en una energía alta: cada espín está satisfecho con los vecinos, pero el conjunto está lejos del mejor. El lento, llamado *recocido*, baja más. Después mira la semejanza entre las dos réplicas. Llegan a energías casi iguales por disposiciones distintas. Deja 10 000 barridos y pon la fracción de enlaces opuestos en cero: las dos pasan a coincidir. Con pocos barridos, una de ellas puede quedar atrapada en dos franjas.

:::care Hallar el mínimo es difícil de verdad
En dos dimensiones hay algoritmos rápidos para el estado de menor energía. En tres, el problema es NP-difícil: no se conoce un método eficiente, y muchos problemas prácticos, de rutas a horarios, pueden traducirse a él. El recocido da una respuesta buena, sin garantía de ser la mejor. Quien informa "el estado fundamental" de un sistema así tiene que decir cómo lo sabe.
:::

## Lo que se sabe y lo que no

En dos dimensiones, con interacciones de corto alcance, no hay fase de vidrio por encima de cero kelvin. En tres, sí. La mejor simulación, hecha con ordenadores construidos para eso, dio $T_c = 1{,}1019(29)\,J/k_B$ y $\nu = 2{,}56(4)$ [@janus2013]. Compara con 0,63 del Ising 3D: es otra clase de universalidad.

En el otro extremo, David Sherrington y Scott Kirkpatrick propusieron en 1975 un modelo en que todos los espines interactúan con todos [@sk1975]. Parecía fácil y resistió durante años. Giorgio Parisi halló la solución en 1979 [@parisi1979]: el parámetro de orden no es un número, es una **función entera**. Hay una infinidad de estados de equilibrio, ordenados en familias dentro de familias, como un árbol genealógico. Eso valió la mitad del Nobel de 2021 [@aps2021].

:::deep Una pregunta aún abierta
El vidrio de espín real, en tres dimensiones, ¿es como el modelo de Parisi, con infinitos estados, o tiene solo dos, unidos por una inversión, como propone la teoría de las gotas? Después de más de cuarenta años, no hay consenso. Simulaciones mayores ayudan a pasos cortos, porque el tiempo para llegar al equilibrio crece muy deprisa con el tamaño. Al leer un artículo sobre esto, mira primero de qué lado está el grupo.
:::

## Una memoria hecha de valles

Un vidrio de espín tiene muchos valles, en lugares que nadie eligió. ¿Y si pudiéramos elegirlos? En 1982, John Hopfield hizo eso [@hopfield1982]. Dado un conjunto de patrones, elige así los acoplamientos:

:::eq hebb

Cada patrón se vuelve el fondo de un valle. Muestra a la red un patrón dañado y deja que la energía caiga: rueda hasta el fondo, y el patrón vuelve entero. Es una memoria a la que se accede por el contenido, y no por una dirección, como cuando un trozo de música trae la canción entera.

:::sim memory

Daña el 20% de la letra, y vuelve. Daña el 45%, y la red cae en otro valle. Ahora mantén el daño en 20% y añade dibujos al azar. Durante un tiempo, nada. De repente, se pierde la memoria entera.

:::steps Cuántos patrones caben
1. Con $N$ espines y $M$ patrones al azar, la carga es $\alpha = M/N$.
? Es el único número que importa cuando $N$ es grande.
2. Los otros patrones actúan como un ruido de tamaño $\sqrt\alpha$ sobre la señal, que vale 1.
? Son $M$ términos al azar de tamaño $1/\sqrt N$. Las varianzas se suman, como en el primer capítulo del módulo.
3. La teoría de vidrios de espín de Amit, Gutfreund y Sompolinsky da el límite, $\alpha_c \approx 0{,}14$ [@amit1985].
? La pérdida es abrupta: una transición de primer orden. En una red de 400 espines, nuestro código recupera el 99,6% con carga 0,12 y solo el 66% con 0,20.
4. Para 100 espines, son unos 14 patrones.
? Las letras se parecen entre sí, y eso estorba más que patrones al azar. El límite real aquí varía con el sorteo.
:::

## De los imanes a las redes neuronales

Geoffrey Hinton puso temperatura en esa red y unidades ocultas, y dejó que **aprendiera** los acoplamientos a partir de ejemplos. Es la máquina de Boltzmann, que lleva el nombre de la regla del capítulo {ch:ensembles}. Hopfield y Hinton compartieron el Nobel de Física de 2024 [@nobel2024].

El vínculo sigue vivo en los dos sentidos. Una versión moderna de la red de Hopfield, con una capacidad mucho mayor, tiene una regla de actualización igual al mecanismo de atención usado en los grandes modelos de lenguaje [@ramsauer2020]. En el otro sentido, redes entrenadas con disposiciones de espines reconocen fases y transiciones sin que nadie les diga cuál es el parámetro de orden [@carrasquilla2017].

Y el vidrio de espín volvió a la primera página por otro camino. En 2025, un grupo usó procesadores cuánticos superconductores para simular la dinámica de vidrios de espín y comunicó que los métodos clásicos probados no alcanzaban la misma precisión en un tiempo razonable [@king2025]. Afirmaciones de este tipo suelen ser discutidas por nuevos algoritmos clásicos, y vale la pena seguir el debate antes de sacar una conclusión.

## Fin del módulo

Empezaste con una moneda y llegaste a la frontera. Las herramientas de este módulo vuelven en el resto del libro: la energía libre en la estabilidad de los cristales, el Monte Carlo en el {ch:magnetism}, el grupo de renormalización en los electrones que interactúan, y la pregunta "¿cuál es el error de esto?" en todo lo que calcules de aquí en adelante.

## Comprueba lo que quedó

:::quiz
? Un cuadrado de cuatro espines tiene dos enlaces que quieren opuestos. ¿Está frustrado?
- Sí | Cuenta los enlaces en contra: es un número par.
+ No | Correcto. Solo un número impar de ellos causa frustración.
- Depende de la temperatura | La frustración está en los acoplamientos, no en la temperatura.
? ¿Por qué comparar dos réplicas?
- Para tener más estadística | Ayuda, pero no es la razón principal.
+ Porque la congelación no tiene patrón visible, y solo aparece en la semejanza del sistema consigo mismo | Sí. Es el parámetro de orden de Edwards y Anderson.
- Porque una de ellas es la solución exacta | Ninguna lo es.
? ¿Cuántos patrones al azar guarda, más o menos, una red de Hopfield con 1000 espines?
- 1000 | El ruido de los otros patrones lo borraría todo mucho antes.
+ 140 | Eso es: la carga crítica está cerca de 0,14.
- 2 elevado a 1000 | Ese es el número de disposiciones, y no de memorias.
:::
