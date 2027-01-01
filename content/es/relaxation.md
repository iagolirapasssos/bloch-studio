---
lead: Hasta aquí los átomos estaban clavados. Si la energía cambia cuando se mueven, existe una fuerza, y la computadora puede seguirla hasta el fondo del valle. De ese paseo salen la red, la rigidez y las frecuencias de vibración del material.
- entender por qué las fuerzas salen casi gratis
- relajar una estructura y saber cuándo parar
- obtener la red y el módulo volumétrico de una curva de energía
- calcular una frecuencia de vibración con tres energías
---
## Fuerzas sin repetir el cálculo

Una celda con 50 átomos tiene 150 coordenadas. Si cada componente de la fuerza pidiera un cálculo nuevo, sería inviable. El teorema de Hellmann y Feynman lo salva: Richard Feynman publicó su versión en 1939, siendo aún estudiante [@feynman1939].

:::steps Por qué la densidad no necesita responder
1. La energía depende de la posición por dos caminos: $E(\lambda) = \langle\psi_\lambda\vert\hat H_\lambda\vert\psi_\lambda\rangle$.
? El operador cambia, y el estado cambia con él.
2. Deriva. Los dos términos con $\partial\psi$ suman $E\,\partial_\lambda\langle\psi\vert\psi\rangle$.
? Porque $\hat H\vert\psi\rangle = E\vert\psi\rangle$ en ambos lados.
3. La norma vale siempre 1, y su derivada es cero.
? Queda $dE/d\lambda = \langle\psi\vert\partial_\lambda\hat H\vert\psi\rangle$.
:::

Aplicado a los núcleos, esto da una fuerza que es pura electrostática: la nube tira, los otros núcleos empujan.

:::eq hf-force

**Todas** las fuerzas salen de un único cálculo, y por eso es posible relajar 50 átomos. El mismo truco da la tensión, la derivada respecto al tamaño de la celda, en la forma obtenida por Ole Nielsen y Richard Martin en 1983 [@nielsen1983].

:::care Cuando la base se mueve también
Si las funciones de base están sujetas a los átomos, el paso 3 falla: mover el átomo mueve la base. Surge una corrección, estudiada por Péter Pulay en 1969 [@pulay1969]. Las ondas planas no tienen ese término en las fuerzas. Pero lo tienen cuando cambia la **celda**: con corte fijo, cambia el número de ondas, y la presión sale mal. Es la tensión de Pulay, y la cura es subir el corte y rehacer el cálculo en la celda final.
:::

## Bajar el valle

Relajar es repetir: calcula las fuerzas, mueve los átomos un poco a su favor, calcula de nuevo. Algoritmos como el BFGS aprenden la curvatura del valle por el camino. El FIRE, de Erik Bitzek y colegas, suelta los átomos como una bola con un freno inteligente, que la detiene siempre que empieza a subir [@bitzek2006].

Para cuando la mayor fuerza quede por debajo de un límite, típicamente de 0,01 a 0,03 eV/Å para energías, y diez veces menos para vibraciones. Y recuerda:

- **Fuerza cero no es un mínimo.** En lo alto de una colina también es cero. Si partes de una posición simétrica, la simetría impide que los átomos salgan.
- **El mínimo es local.** Partir de estructuras diferentes es obligación, y no capricho.

:::try Empuja antes de soltar
Desplaza los átomos unos 0,02 Å al azar antes de relajar. Si vuelven a la posición simétrica, es estable. Si huyen, acabas de descubrir una distorsión.
:::

## La red y la rigidez

Para un cristal cúbico basta una curva: la energía para varios volúmenes. La forma usada para ajustarla viene de Francis Birch, un geofísico interesado en el interior de la Tierra [@birch1947]:

:::eq birch

:::sim eosfit

El [[bulk-modulus]] $B_0$ mide cuánta presión hace falta para comprimir: es la curvatura del fondo del valle. Compara con el experimento.

| Silicio | LDA | PBE | medido |
| --- | --- | --- | --- |
| $a_0$ (Å) | 5,402 | 5,476 | 5,431 |
| $B_0$ (GPa) | 94 | 87 | 98 |

La LDA liga demasiado y encoge la red un 0,5%. La PBE liga de menos y la estira un 0,8%. Esa pareja de signos aparece en casi todo sólido, y la revisión de Jörg Neugebauer y Tilmann Hickel la presenta como regla práctica [@neugebauer2013]. Los valores medidos son los de la base de semiconductores del Instituto Ioffe [@ioffesim].

:::care Cero kelvin y sin vibrar
El cálculo congela los núcleos. El experimento se hace a 300 K, con átomos que tiemblan incluso en el cero absoluto, lo que dilata un poco la red. Al comparar al nivel del 0,1%, esa corrección cuenta.
:::

## Torcer en vez de apretar

Deforma la celda, lee la tensión, y la razón entre las dos es una constante elástica. Un cristal cúbico tiene tres. Hicimos el silicio en LDA, con deformaciones de 0,4%:

| Constante (GPa) | calculada | medida |
| --- | --- | --- |
| $C_{11}$ | 160 | 166 |
| $C_{12}$ | 61 | 64 |
| $C_{44}$, átomos fijos | 104 | |
| $C_{44}$, átomos libres | 77 | 80 |

Las dos últimas filas son la lección. En el cizallamiento, los dos átomos de la celda se acomodan por dentro y alivian la tensión. Olvidar relajarlos falla un 30%. El cristal cúbico es estable cuando $C_{11} > \vert C_{12}\vert$, $C_{11}+2C_{12} > 0$ y $C_{44} > 0$. Félix Mouhat y François-Xavier Coudert listaron las condiciones correctas para las otras simetrías, donde la literatura trae versiones erróneas [@mouhat2014].

## Una vibración con tres energías

Cerca del fondo, todo valle es una parábola, y una parábola es un resorte. Desplaza los átomos según un modo de vibración, mide la curvatura y tienes la frecuencia. Es el método del **fonón congelado**.

:::eq frozen-phonon

:::steps El fonón óptico del silicio, a mano
1. Cambiamos la distancia entre los átomos en $u = \pm0{,}01871\ \mathrm{\AA}$ en la dirección del enlace. La energía subió 2,296 meV al estirar y 2,384 meV al comprimir.
? Estirar y comprimir no cuestan lo mismo. Sumar los dos lados elimina el término cúbico.
2. $K = (2{,}384 + 2{,}296)\times10^{-3}/0{,}01871^2 = 13{,}37\ \mathrm{eV/\AA^2} = 214\ \mathrm{N/m}$.
? Cada lado vale $\tfrac12Ku^2$, y los dos juntos, $Ku^2$.
3. La masa es la reducida: $\mu = 28{,}09/2$ unidades de masa atómica $= 2{,}332\times10^{-26}\ \mathrm{kg}$.
? Los dos átomos se mueven en sentidos opuestos.
4. $\omega = \sqrt{K/\mu} = 9{,}58\times10^{13}\ \mathrm{s^{-1}}$, o 15,3 THz, o 509 cm⁻¹.
? La dispersión Raman mide 520 cm⁻¹ a 300 K [@parker1967]. Fallamos un 2%.
:::

:::check Dos cuentas, un número
Lo repetimos por un camino sin relación con ese: la teoría de perturbaciones, que calcula la respuesta de la densidad al desplazamiento [@baroni2001]. Dio 509,6 cm⁻¹, frente a 508,8 del fonón congelado. Cuando dos métodos distintos coinciden, los errores de tecleo y de unidades quedan descartados.
:::

Para las vibraciones de cualquier longitud de onda hay dos caminos: la respuesta lineal, en la revisión de Stefano Baroni y colegas [@baroni2001], y superceldas con átomos desplazados, que programas como Phonopy automatizan [@togo2015]. Si alguna frecuencia sale **imaginaria**, la curvatura es negativa: estás en lo alto de una colina.

## Ejercicios

1. Una relajación terminó con fuerza máxima de 0,005 eV/Å y una frecuencia imaginaria. ¿Qué pasó?
2. Con $B_0 = 98$ GPa, ¿qué presión encoge el volumen del silicio un 1%?
3. El mismo resorte con germanio, de masa 72,6: ¿qué frecuencia predices?

:::deep Respuestas
1. La simetría retuvo los átomos en un punto de silla. Desplázalos según ese modo y relaja de nuevo.
2. Cerca de $98\times0{,}01 = 0{,}98$ GPa, diez mil atmósferas.
3. $509\times\sqrt{28{,}09/72{,}6} = 317$ cm⁻¹. La diferencia con el valor medido dice cuánto más blando es el resorte del germanio.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué las fuerzas salen de un solo cálculo?
- Porque son pequeñas | El tamaño no importa.
+ Porque el cambio del estado no contribuye en primer orden | Correcto. Es el teorema de Hellmann y Feynman.
- Porque los núcleos son clásicos | Eso no las daría todas de una vez.
? Tu PBE dio una red un 0,8% mayor que la medida. ¿Está mal el cálculo?
+ Probablemente no: es el error típico del funcional | Eso es. Comprueba la convergencia e infórmalo.
- Sí, falta corte | Si está convergido, más corte no cambia nada.
- Sí, usa la red medida y ocúltalo | Usar la medida es legítimo; ocultarlo, no.
? ¿Qué dice una frecuencia imaginaria?
- Que el programa falló | Puede ser falta de convergencia, pero en general hay física ahí.
- Que el modo no existe | El modo existe, y la estructura huye por él.
+ Que la estructura no es un mínimo | Sí. La energía baja al seguir ese modo.
:::
