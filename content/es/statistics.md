---
lead: Un grano de cobre tiene 10²⁰ átomos, y nadie va a seguirlos todos. No hace falta. Cuando son muchos, las medias se vuelven seguras, y una única regla dice cómo se reparte la energía. Este capítulo presenta esa regla y las dos versiones cuánticas que usan los sólidos.
- usar el factor de Boltzmann para comparar poblaciones
- calcular medias con la función de partición
- decir qué cambia para fermiones y para bosones
- estimar la energía de Fermi de un metal y entender qué cambia
---
## Qué es la temperatura

Pon un cuerpo caliente contra uno frío. La energía pasa del caliente al frío, hasta que se detiene. Lo que ha quedado igual en los dos no es la energía, es la [[temperature]]. Para decir por qué, hay que contar.

Un mismo estado visto desde fuera (volumen, energía total) puede estar hecho por dentro de muchas maneras distintas. Llama $\Omega$ al número de ellas. La [[entropy]] es el logaritmo de ese número:

:::eq entropy

El logaritmo sirve para que las entropías de dos partes se sumen, ya que los números de maneras se multiplican. El intercambio de energía se detiene cuando ninguna redistribución aumenta más el número total de maneras, y eso ocurre cuando $\partial S/\partial E$ es igual en los dos cuerpos. Esa derivada es, por definición, $1/T$ [@tongstat].

La constante $k_B$ solo convierte unidades, de kelvin a energía. El número que hay que guardar es este: a temperatura ambiente, $k_BT \approx 0{,}026\ \mathrm{eV}$. Es la regla de medir de todo lo térmico en este libro. Una energía mucho menor es irrelevante. Una mucho mayor está congelada.

## La regla de Boltzmann

Pon un sistema pequeño en contacto con un gran depósito a una temperatura $T$. La probabilidad de hallar el sistema en un estado de energía $E$ cae exponencialmente:

:::eq boltzmann

La intuición es simple. Dar energía al sistema es quitársela al depósito, y eso reduce las maneras en que el depósito puede ordenarse. Cuanto mayor es $E$, más raro.

El denominador $Z$, la [[partition-function|función de partición]], solo garantiza que las probabilidades sumen 1. Pero lo guarda todo. Si conoces $Z$, conoces la energía media, el calor específico y la entropía:

:::eq partition

:::steps Dos niveles y una temperatura
1. Un defecto tiene dos estados, con energías $0$ y $\Delta = 0{,}05\ \mathrm{eV}$. Entonces $Z = 1 + e^{-\Delta/k_BT}$.
? La suma recorre todos los estados. El de energía cero contribuye con $e^0 = 1$.
2. A $300\ \mathrm{K}$, $k_BT = 0{,}02585\ \mathrm{eV}$ y $e^{-\Delta/k_BT} = e^{-1{,}934} = 0{,}1446$.
? La razón $\Delta/k_BT$ es el único número que importa. Calcula siempre esa razón primero.
3. La probabilidad del estado de arriba es $0{,}1446/1{,}1446 = 0{,}126$, o 12,6%.
? Por mucho que esperes, nunca pasa del 50%: subir la temperatura iguala los dos, pero no los invierte.
4. La energía media es $0{,}126\times0{,}05 = 0{,}0063\ \mathrm{eV}$.
? El resultado es el mismo que con la derivada de $\ln Z$. Vale la pena comprobarlo una vez.
5. A $30\ \mathrm{K}$, la probabilidad cae a $4\times10^{-9}$.
? Diez veces menos temperatura, y la exponencial se desploma. Por eso los experimentos delicados se hacen en frío.
:::

## Las partículas idénticas cambian la cuenta

La regla anterior vale para un estado del sistema entero. Para muchas partículas, la pregunta útil es otra: ¿cuántas hay, en promedio, en cada nivel? Y aquí la mecánica cuántica entra con una sorpresa. Dos electrones son rigurosamente idénticos, y cambiar uno por otro no produce un estado nuevo. Contar como si fueran bolitas numeradas da la respuesta equivocada.

La naturaleza tiene dos tipos de partícula:

- **[[fermion|Fermiones]]**, como electrones, protones y neutrones, obedecen al principio de Pauli: como máximo uno por estado.
- **[[boson|Bosones]]**, como fotones y fonones, pueden juntarse a voluntad en un mismo estado.

:::eq fermi-dirac

:::eq bose-einstein

Las fórmulas difieren en un signo, y ese signo separa un metal de un rayo láser. La primera apareció en el trabajo de Enrico Fermi de 1926 [@fermi1926].

:::sim fermi

Quédate con los fermiones y lleva la temperatura a 10 K. La curva se vuelve un escalón: todo lleno por debajo de $\mu$, todo vacío por encima. Sube a 3000 K y el escalón se ablanda en una franja de unos $4k_BT$. Los electrones que cambian de sitio están solo en esa franja. Ahora elige "Comparar" y mira lejos de $\mu$, en el lado derecho. Las tres curvas se encuentran. Cuando casi todos los estados están vacíos, nadie compite por un sitio, y basta la estadística clásica. Es el caso de los electrones de conducción en un semiconductor común.

La energía $\mu$ es el [[chemical-potential]]: cuánto cuesta añadir una partícula al sistema. En $T = 0$, para electrones, es la energía del último nivel ocupado, la [[fermi-energy]].

## Un metal es un gas helado

¿Hasta dónde llega el último nivel? Supón que los electrones son libres dentro del metal. Llenan los estados de menor energía, dos por estado, hasta acabarse. La cuenta, hecha con calma en el capítulo sobre el gas de electrones, da:

:::eq fermi-energy

:::steps El cobre
1. Cada átomo aporta un electrón libre, el 4s. Son 4 átomos en un cubo de $0{,}3615\ \mathrm{nm}$: $n = 4/(0{,}3615\times10^{-9})^3 = 8{,}47\times10^{28}\ \mathrm{m^{-3}}$.
? La arista del cubo se midió con rayos X [@nbs539v1]. El número de electrones libres por átomo es una hipótesis, y funciona bien en el cobre.
2. $E_F = \frac{\hbar^2}{2m}(3\pi^2n)^{2/3} = 7{,}0\ \mathrm{eV}$.
? Es mucho mayor que $k_BT = 0{,}026\ \mathrm{eV}$. El gas de electrones de un metal está prácticamente en el cero absoluto.
3. En temperatura, $T_F = E_F/k_B = 8{,}2\times10^4\ \mathrm{K}$.
? La superficie del Sol tiene 5800 K. El cobre se funde mucho antes de que sus electrones "sientan" el calor.
4. La fracción de electrones que participa en el intercambio de calor es del orden de $T/T_F$. A 300 K, su contribución al calor específico es $\frac{\pi^2}{2}\frac{T}{T_F} = 1{,}8\%$ de $Nk_B$.
? La teoría clásica predecía el 150%. Ese error enorme intrigó a los físicos durante décadas y lo resolvió la estadística de Fermi [@tongstat].
:::

:::idea Solo importa el borde
En un metal, los electrones muy por debajo de $E_F$ están atrapados en su sitio. No por una fuerza, sino porque todos los estados vecinos ya tienen dueño. Solo los que están cerca de $E_F$ pueden responder a un campo eléctrico, a un imán o al calor. Por eso quien estudia metales habla tanto de lo que ocurre "en el nivel de Fermi" y casi nunca del resto.
:::

## Hacia dónde vamos

Estas ideas aparecen en casi todos los capítulos siguientes. El número de vacantes en un cristal es un factor de Boltzmann. El calor que guarda es una suma sobre bosones. La corriente en un transistor es la cola de una curva de Fermi. Y, cuando las partículas empiezan a interactuar unas con otras, surge algo nuevo, las transiciones de fase, con una parte entera del libro dedicada a ellas: empieza en {ch:probability}.

## Prueba lo que quedó

:::quiz
? Dos estados están separados 0,026 eV, a temperatura ambiente. ¿Cuál es la razón entre la población de arriba y la de abajo?
- 0,5 | Solo sería la mitad si la separación valiera 0,69 k_BT.
+ Cerca de 0,37 | Correcto. La separación vale k_BT, y e⁻¹ = 0,37.
- Casi cero | Eso exigiría una separación muchas veces mayor que k_BT.
? En la curva de Fermi-Dirac, ¿cuál es la ocupación de un estado con energía exactamente igual a μ?
- 1 | Uno es el valor muy por debajo de μ.
+ 1/2 | Sí, a cualquier temperatura por encima de cero: 1/(e⁰ + 1) = 1/2.
- Depende de la temperatura | Ese es el único punto de la curva que no depende.
? ¿Por qué los electrones de un metal casi no contribuyen al calor específico a temperatura ambiente?
- Porque son ligeros | La masa entra en T_F, pero el motivo es otro.
+ Porque solo los que están a unos k_BT del nivel de Fermi tienen estados vacíos adonde ir | Eso es. Los demás están rodeados de estados llenos.
- Porque no intercambian energía con la red | Sí la intercambian, y así es como un metal se calienta con la corriente.
:::
