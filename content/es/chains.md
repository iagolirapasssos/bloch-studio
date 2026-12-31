---
lead: Ningún átomo de un cristal vibra solo. Empuja uno, y el vecino lo siente. Una fila de masas y muelles ya contiene casi todo lo que importa: el sonido, una frecuencia máxima, una franja prohibida y los dos tipos de fonón.
- deducir la relación de dispersión de la cadena
- explicar por qué existe una frecuencia máxima
- distinguir la rama acústica de la óptica
- relacionar la rigidez de un muelle con la velocidad del sonido
---
## Una fila de átomos iguales

Pon átomos de masa $m$ en una línea, a una distancia $a$ uno del otro, unidos por muelles de constante $C$. Llama $u_n$ a cuánto se movió de su sitio el átomo $n$. La fuerza sobre él depende solo de cuánto se estiraron los dos muelles vecinos.

:::steps De la ley de Newton a la curva
1. $m\ddot u_n = C(u_{n+1} - u_n) - C(u_n - u_{n-1}) = -C(2u_n - u_{n-1} - u_{n+1})$.
? Si todos se mueven juntos, nada se estira y no hay fuerza.
2. Prueba una onda: $u_n = A\,e^{i(kna - \omega t)}$.
? La cadena es igual en cada átomo. Por el teorema de Bloch, los modos tienen que ser ondas, como en el capítulo {ch:bloch}.
3. $m\omega^2 = C\left(2 - e^{ika} - e^{-ika}\right) = 2C(1 - \cos ka)$.
? El factor $A\,e^{i(kna-\omega t)}$ aparece en ambos lados y se cancela. Infinitas ecuaciones se volvieron una.
4. Con $1 - \cos ka = 2\operatorname{sen}^2(ka/2)$, sale la raíz.
? Es la [[dispersion]] de la cadena [@tongphonon].
:::

:::eq mono-chain

Tres cosas saltan de la fórmula.

- **Las ondas largas son sonido.** Con $ka$ pequeño, $\omega \approx a\sqrt{C/m}\;k$: la frecuencia es proporcional a $k$, y la velocidad $v = a\sqrt{C/m}$ es la misma para todas.
- **Hay una frecuencia máxima**, $2\sqrt{C/m}$. Más rápido que eso, la cadena no puede seguir.
- **En el borde de la zona la onda se detiene.** En $k = \pi/a$ cada átomo se mueve contra el vecino, la pendiente es cero y nada se propaga. Es la reflexión de Bragg, ahora para el sonido.

:::sim chainpulse

:::idea Por qué la onda siente los átomos
Una onda con decenas de átomos por ondulación ve un medio continuo, como el aire. Con dos o tres, nota que el medio está hecho de trozos. Por eso un paquete corto se deshace: cada frecuencia dentro de él avanza a una velocidad.
:::

## Cuántos modos existen

Una cadena de $N$ átomos tiene $N$ coordenadas, y por tanto $N$ modos. Los valores de $k$ están espaciados $2\pi/Na$, y caben exactamente $N$ de ellos entre $-\pi/a$ y $\pi/a$. Fuera de esa franja no hay nada nuevo: sumar $2\pi/a$ a $k$ no cambia el desplazamiento de ningún átomo.

## Dos átomos por celda

Ahora alterna dos masas, o dos muelles. La celda tiene dos átomos, y las incógnitas en cada $k$ son dos amplitudes. El problema se vuelve una matriz $2\times2$, con dos autovalores: **dos ramas**.

:::eq di-chain

:::sim chainvib

:::steps Las cuatro esquinas de la figura
1. $k \to 0$, rama de abajo: $\omega = 0$, los dos átomos con el mismo desplazamiento.
? Es toda la cadena avanzando. Se llama [[acoustic-branch]], porque ahí vive el sonido.
2. $k \to 0$, rama de arriba: $\omega^2 = 2C(1/m + 1/M)$, los dos en sentidos opuestos.
? El centro de masa queda quieto: $m u_1 + M u_2 = 0$. Es la [[optical-branch]].
3. $k = \pi/a$, abajo: $\omega^2 = 2C/M$. Solo se mueve el pesado.
? Está entre dos ligeros quietos, sujeto por dos muelles.
4. $k = \pi/a$, arriba: $\omega^2 = 2C/m$. Solo se mueve el ligero.
? Entre los dos valores no hay ningún modo. Es una franja prohibida, como el gap de los electrones.
:::

El nombre "óptico" viene de la luz. Si los dos átomos tienen cargas opuestas, como en la sal, moverlos en sentidos contrarios crea un dipolo que oscila, y la luz infrarroja lo agarra.

La franja prohibida también sirve a la ingeniería. Piezas hechas con masas y muelles repetidos, lo bastante grandes para sostenerlas en la mano, frenan el sonido en ciertas frecuencias. Son los materiales fonónicos, y su historia empieza con Newton [@hussein2014].

:::check Un límite conocido
Pon $m = M$ y muelles iguales en el laboratorio. La franja prohibida desaparece, y las dos ramas se encuentran en el borde. Es la cadena de un solo átomo, doblada por la mitad, porque elegiste una celda dos veces mayor que la necesaria.
:::

## Cuando los electrones tiran de la cuerda

Si la cadena es un metal con la banda medio llena, pasa algo extraño. Acercar los átomos en pares cuesta energía elástica, proporcional al cuadrado de la distorsión. Pero abre un gap justo donde están los últimos electrones, y ellos bajan. La ganancia lleva un logaritmo de más y siempre vence, para distorsiones pequeñas. El metal de una dimensión se distorsiona solo y se vuelve aislante: es la transición de Rudolf Peierls [@tongphonon]. La cadena de poliacetileno, con enlaces cortos y largos alternados, es el caso más estudiado [@ssh1979].

:::story Las mismas cuentas, dos veces
Compara con el capítulo {ch:chain-tb}. Allí, la energía del electrón salió $\varepsilon - 2t\cos ka$. Aquí, el cuadrado de la frecuencia salió $2C/m - (2C/m)\cos ka$. Es la misma matriz, con otros nombres. Quien aprende una onda en un cristal las aprende todas.
:::

## Ejercicios

1. El muelle del silicio en el fonón óptico vale 214 N/m, y la masa del átomo, $4{,}66\times10^{-26}$ kg. Trátalo como una cadena de átomos iguales con ese muelle. ¿Cuál es la frecuencia máxima, en THz?
2. ¿En cuánto cambia la velocidad del sonido al cambiar todos los átomos por un isótopo un 4% más pesado?
3. En el laboratorio, con razón de masas 5, ¿qué átomo se mueve más en el tope de la rama acústica? ¿Y en el fondo de la óptica?

:::deep Respuestas
1. $2\sqrt{C/m}/2\pi = 21{,}6$ THz. El silicio de verdad se detiene en 15,5: sus enlaces no son una fila.
2. Baja un 2%, porque $v \propto 1/\sqrt m$ y los muelles no cambian.
3. El pesado en el tope de la acústica; el ligero en el fondo de la óptica. En el borde exacto, solo uno de ellos se mueve.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué la frecuencia del modo acústico va a cero cuando $k \to 0$?
- Porque los átomos se detienen | La amplitud puede ser cualquiera.
+ Porque mover todo el cristal no estira ningún muelle | Correcto. Sin fuerza de vuelta, no hay oscilación.
- Porque la masa se vuelve infinita | La masa no entra aquí.
? ¿Cuántas ramas tiene un cristal en una línea con 3 átomos por celda?
- Dos | Dos es para dos átomos.
+ Tres: uno acústico y dos ópticos | Eso es. Solo un modo mueve todo el cristal.
- Tres: todos acústicos | Solo uno va a cero en $k = 0$.
? ¿Qué le pasa a un paquete de ondas con $k$ cerca del borde de la zona?
- Avanza a la velocidad del sonido | Eso vale para $k$ pequeño.
- Desaparece | La energía se queda, sin ir a ningún lado.
+ Casi no se mueve de su sitio | Sí. La velocidad de grupo es la pendiente, que ahí es cero.
:::
