---
lead: En tres dimensiones, cada átomo puede ir hacia tres lados, y las curvas se multiplican. Este capítulo enseña a leerlas en el silicio y muestra cómo las miden los neutrones, un punto cada vez.
- contar las ramas acústicas y ópticas de cualquier cristal
- leer un diagrama de dispersión de fonones
- usar energía y momento cristalino en una dispersión
- sacar velocidades del sonido de las constantes elásticas
---
## Contar las ramas

Una celda con $p$ átomos tiene $3p$ coordenadas. Para cada $\mathbf k$, la [[dynamical-matrix]] es $3p\times3p$ y tiene $3p$ frecuencias:

:::eq dyn-matrix

- **3 son acústicas.** Mover todo el cristal no cuesta nada, y hay tres direcciones para moverlo.
- **Las otras $3p-3$ son ópticas.** En ellas, los átomos de la celda se mueven unos contra otros.

El cobre, con un átomo, tiene 3 ramas. El silicio, con dos, tiene 6. Un mineral con 30 átomos en la celda tiene 90.

Cada rama tiene además una **polarización**. Si los átomos se mueven a lo largo de la onda, es longitudinal (L), como el sonido en el aire. Si de lado, transversal (T), como en una cuerda. De ahí las siglas LA, TA, LO y TO.

## El silicio por completo

:::sim siphonon

Calculamos estas curvas con la DFT, midiendo la respuesta de la densidad a cada onda de desplazamiento [@baroni2001]. Los puntos son frecuencias medidas, de la base del Instituto Ioffe [@ioffesim]. G. Nilsson y G. Nelin midieron todo el silicio con neutrones en 1972 y lo compararon con el germanio [@nilsson1972].

:::steps Qué leer en la figura
1. Cerca de $\Gamma$, tres rectas que salen del cero.
? La pendiente es la velocidad del sonido. La longitudinal es la más empinada: comprimir cuesta más que torcer.
2. Los tres ópticos se juntan en $\Gamma$, en 15,3 THz.
? Los dos átomos son iguales y no tienen carga. En un cristal iónico el LO quedaría por encima del TO, por el campo eléctrico que crea.
3. Los TA se aplanan pronto, en 4 THz.
? Son modos en que los enlaces casi solo giran. La red del diamante es abierta y resiste poco a eso. Vuelven en el capítulo {ch:thermal}, y con sorpresa.
4. Aprieta la red un 1%. Los ópticos suben un 3%; el TA en X baja un 8%.
? El signo invertido es raro, y tiene una consecuencia que se mide con una regla.
:::

:::check El cálculo contra la elasticidad
En la dirección [100], $v_L = \sqrt{C_{11}/\rho}$ y $v_T = \sqrt{C_{44}/\rho}$. Con los valores medidos, 166 y 79,6 GPa y $\rho = 2329\ \mathrm{kg/m^3}$, da 8,44 y 5,85 km/s. Las pendientes de nuestras curvas dan 8,5 y 5,1. La longitudinal coincide; la transversal sale un 14% baja. Esos modos blandos son exigentes, y piden mallas más densas que la nuestra.
:::

## El cuanto de vibración

Cada modo es un oscilador independiente, y la mecánica cuántica solo le permite energías en escalones de $\hbar\omega$. Un escalón es un [[phonon]]. El capítulo {ch:oscillator} hizo esa cuenta. Los fonones son [[boson|bosones]], no tienen número fijo, y la cantidad media en cada modo es la de Planck:

:::eq planck-n

El fonón óptico del silicio tiene 64 meV. A temperatura ambiente $k_BT$ vale 26 meV, y solo hay 0,09 de ellos por modo, en promedio. Los TA, de 18 meV, están presentes a razón de 1 por modo.

:::idea Momento que no es del todo momento
Un fonón lleva $\hbar\mathbf k$ en las cuentas de choque, pero el cristal no gana movimiento con él. Es **momento cristalino**: se conserva salvo un vector $\hbar\mathbf G$, que toda la red absorbe.
:::

## Medir con neutrones

Para ver un fonón hace falta una sonda con **longitud de onda** del orden de la distancia entre átomos y **energía** del orden de la del fonón. Solo así se nota el cambio.

:::steps Por qué neutrones, y no rayos X corrientes
1. Un neutrón con $\lambda = 1{,}5\ \mathrm{\AA}$ tiene $E = h^2/2m\lambda^2 = 36$ meV.
? Crear un fonón de 18 meV le quita la mitad de su energía. Se mide con facilidad.
2. Un rayo X con la misma $\lambda$ tiene 8,3 keV.
? El cambio es de dos partes en un millón. Hoy se logra, en grandes sincrotrones, con mucho esfuerzo.
3. Mide la energía y la dirección antes y después.
? Las dos diferencias dan $\hbar\omega$ y $\mathbf k$: un punto de la curva.
:::

:::eq neutron-laws

Bertram Brockhouse y Alec Stewart lo hicieron por primera vez en 1955, en un cristal de aluminio [@brockhouse1955]. Brockhouse construyó para ello el espectrómetro de tres ejes: un cristal elige la energía que entra, la muestra dispersa, y otro cristal mide la que sale [@brockhousenobel]. El trabajo le dio la mitad del Nobel de 1994; la otra mitad fue para Clifford Shull, que usó los mismos neutrones para ver dónde están los átomos [@nobel1994].

Hay un camino más barato para los modos en $\Gamma$: la luz. En la **dispersión Raman**, un láser visible pierde la energía de un fonón óptico. Es rápido, cabe en una mesa y sirve hasta para contar las capas de una escama de grafeno.

## La lista de la compra de un cristal

Muchas veces basta saber **cuántos** modos hay en cada frecuencia: la [[phonon-dos]], $g(\omega)$. Cerca de cero crece con $\omega^2$, porque el número de ondas dentro de una esfera de radio $k$ crece con $k^3$. Es todo lo que necesita el próximo capítulo.

:::vello Vibraciones en VelloTB
En **Estudio**, la parte **Fonones** mueve los átomos uno a uno, mide las fuerzas y arma la matriz dinámica [@vellotb]. En el grafeno, con el modelo sp³ de energía total que el programa elige solo, la frecuencia más alta sale en 51 THz, o 1701 cm⁻¹. Cambia el carbono por boro y nitrógeno y mira qué ramas se separan.
:::

## Ejercicios

1. ¿Cuántas ramas acústicas y ópticas tienen el grafeno, el NaCl y una perovskita ABO₃?
2. Un neutrón de 36 meV sale del cristal con 18 meV. ¿Qué creó, y con qué frecuencia?
3. ¿A qué temperatura hay, en promedio, un fonón óptico por modo en el silicio?

:::deep Respuestas
1. El grafeno y el NaCl tienen 2 átomos en la celda primitiva: 3 acústicas y 3 ópticas. La perovskita tiene 5: 3 y 12.
2. Un fonón de 18 meV, o $18/4{,}136 = 4{,}4$ THz.
3. $e^{\hbar\omega/k_BT} = 2$, luego $T = 64\ \mathrm{meV}/(k_B\ln 2) \approx 1070$ K.
:::

## Prueba lo que quedó

:::quiz
? Un cálculo de fonones dio ramas acústicas que no llegan a cero en $\Gamma$. ¿Qué pasó?
+ Un error numérico: mover todo el cristal no puede costar energía | Correcto. Los programas tienen una corrección para eso, la regla de la suma acústica.
- El cristal es inestable | La inestabilidad daría frecuencias imaginarias, y no ese desplazamiento.
- Es un material sin sonido | Todo cristal tiene sonido.
? ¿Por qué LO y TO se separan en $\Gamma$ en el GaAs y no en el silicio?
- Porque el GaAs es más pesado | La masa los cambia a todos juntos.
- Porque el GaAs tiene más átomos por celda | Los dos tienen 2.
+ Porque los átomos del GaAs tienen cargas distintas, y el LO crea un campo eléctrico | Eso es. En el silicio los dos son iguales.
? ¿Qué miden los neutrones en un choque con un fonón?
- La posición del átomo golpeado | El fonón es de todo el cristal.
+ Su energía y su vector de onda, por la diferencia entre antes y después | Sí. Cada choque da un punto de la curva.
- Solo la temperatura del cristal | Esa sale de la intensidad, con más trabajo.
:::
