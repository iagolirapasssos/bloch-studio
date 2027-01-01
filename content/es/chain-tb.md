---
lead: Una cadena con un átomo por celda y un electrón por átomo debería ser metálica. Alterna los enlaces, corto, largo, corto, largo, y se abre un gap. Hasta ahí, nada nuevo. La sorpresa está en las puntas, y solo aparece si cuentas bien cuántas vueltas da una flecha.
- montar la matriz de una celda con dos átomos
- calcular el gap del modelo SSH
- reconocer un estado de punta y su alcance
- explicar por qué el número de vueltas solo cambia si el gap se cierra
---
## Dos átomos por celda

El poliacetileno es una fila de carbonos con un electrón $\pi$ por átomo. Con enlaces iguales, sería la cadena del capítulo anterior, con la banda a medias. En 1979, Su, Schrieffer y Heeger propusieron el modelo en que los enlaces se alternan [@ssh1979]. Se conoce por las iniciales, SSH.

Ahora la celda tiene dos átomos, A y B. El salto dentro de la celda vale $v$, y el salto a la celda vecina, $w$. El teorema de Bloch transforma la cadena infinita en una matriz de $2\times2$ para cada $k$:

:::eq ssh

:::steps Montar la matriz sin memorizar
1. A está unido al B de la misma celda, con $v$. Ese término no tiene fase.
? La fase cuenta cuántas celdas atraviesa el salto. Aquí, ninguna.
2. A también está unido al B de la celda de la **izquierda**, con $w$. La fase es $e^{-ika}$.
? En la celda anterior la onda va atrasada $ka$.
3. El elemento de A a B es la suma, $v + we^{-ika}$. El de B a A es su conjugado.
? El hamiltoniano es siempre [[hermitian|hermítico]]. Si tu matriz no lo es, hay un error en la lista de vecinos.
4. Con la diagonal igual a cero, $E = \pm|v + we^{ika}|$.
? Los autovalores de una matriz así son más y menos el tamaño del elemento de fuera de la diagonal.
:::

El menor valor de $|v + we^{ika}|$ es $|v - w|$, en $k = \pi/a$. De ahí el gap, y la otra fórmula que usaremos más adelante:

:::eq ssh-gap

## Por qué se deforma la cadena

Alternar los enlaces cuesta energía elástica, porque hay que empujar los átomos. A cambio, abre un gap justamente en el nivel de Fermi, y todos los electrones cercanos a él bajan. En una dimensión la ganancia siempre vence para deformaciones pequeñas. Es la inestabilidad de Peierls: una cadena metálica de un electrón por átomo prefiere formar pares. Su nombre es [[dimerization]].

## Las puntas

Corta la cadena en un lugar cualquiera. Hay dos posibilidades, y el gap es el mismo en las dos.

:::sim ssh

Con $v = 1{,}0$ y $w = 0{,}6$, los átomos forman pares dentro de las celdas y no sobra nadie. Los niveles quedan fuera del gap. Intercambia: $v = 0{,}6$, $w = 1{,}0$. Ahora los pares están **entre** celdas, y en cada punta sobra un átomo sin pareja. Dos niveles surgen en medio del gap, con energía casi cero. Es un [[edge-state]].

Mira el dibujo de abajo. La amplitud vive en una sola [[sublattice]] en cada punta, y cae por un factor $v/w$ en cada celda. Con 0,6, el alcance es de dos celdas. Las dos puntas casi no se ven, y la energía no es exactamente cero por ese "casi": 0,00018 con 16 celdas, 0,011 con 8 y 0,086 con 4.

## Contar vueltas

Las dos cadenas infinitas tienen las mismas energías. ¿Qué las distingue? La función $h(k) = v + we^{ika}$ es una flecha en el plano. Cuando $k$ recorre la zona, su punta dibuja un círculo de radio $w$ centrado en $v$. Si $w > v$, el círculo rodea el origen. Si no, pasa al lado.

El número de vueltas alrededor del origen es el [[winding-number]]: 1 o 0. Es un entero, y un entero no cambia poco a poco. Para ir de un caso al otro, el círculo tiene que pasar **por encima** del origen, donde $h = 0$ y el gap se cierra.

:::idea La primera fase topológica
Un entero calculado en el **interior** del cristal, con las bandas, predice cuántos estados existen en la **punta**. Es la correspondencia entre el interior y el borde. Puedes desordenar los saltos a voluntad: mientras el gap no se cierre y se mantenga la simetría entre A y B, los estados siguen ahí. Un curso que parte de este ejemplo es [@asboth].
:::

:::care Lo que protege, y lo que no
La protección exige que los saltos unan solo A con B. Suma un salto entre átomos de la misma subred, o una energía distinta en la punta, y el estado sale del cero. Los estados "topológicos" tienen siempre una condición en letra pequeña. Pregunta cuál es.
:::

## En el laboratorio

La cadena SSH dejó de ser solo un modelo. En 2018, dos grupos montaron, a partir de moléculas, cintas de grafeno con precisión atómica, con tramos de anchos distintos. Cada unión guarda un estado, y los estados vecinos se acoplan por saltos alternados. Es un SSH construido a propósito [@rizzo2018; @groning2018]. El poliacetileno, por su parte, abrió el campo de los polímeros conductores, revisado por los propios autores en [@heeger1988].

:::vello Rehacer la cuenta en la IDE
En VelloTB, en **Estructura**, elige la red **Cadena con dos enlaces (SSH)**. En **Modelo**, usa un orbital por átomo y la ley **Exponencial**, para que el enlace corto tenga un salto mayor que el largo. Activa **Bandas** y **Estados en los átomos**, y compara el gap con $2|v-w|$. Después barre la distancia entre los dos átomos con **Barrido del gap**: se cierra cuando los enlaces quedan iguales.
:::

## Comprueba lo que quedó

:::quiz
? Una cadena tiene $v = 0{,}5$ y $w = 1{,}2$ eV. ¿Cuál es el gap del cristal infinito?
- 0,7 eV | Falta el factor 2: hay una banda por encima y otra por debajo de cero.
+ 1,4 eV | Correcto. $2|v - w|$.
- 3,4 eV | Esa es la distancia entre los extremos, $2(v + w)$.
? Quieres llevar una cadena con estados de punta a otra sin ellos, cambiando los saltos poco a poco. ¿Qué ocurre en el camino?
+ El gap se cierra en algún momento | Eso es. Es la única manera de que el entero cambie.
- Los estados desaparecen despacio, con el gap abierto | El número de vueltas es entero: no desaparece despacio.
- Nada especial | El círculo tiene que cruzar el origen.
? ¿Por qué los dos estados de punta de una cadena corta no tienen energía cero?
- Porque la cadena corta no tiene gap | El gap sigue ahí.
- Por error numérico | El efecto es real y tiene fórmula.
+ Porque las amplitudes de las dos puntas se tocan en medio | Sí. Es la separación de dos niveles acoplados.
:::
