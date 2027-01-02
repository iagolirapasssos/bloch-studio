---
lead: En 1831, Michael Faraday encendió y apagó una corriente, y un galvanómetro en otro circuito se movió. Casi toda la energía eléctrica del mundo se sigue generando con ese efecto.
- calcular la tensión inducida y su sentido
- saber cuándo engaña la regla del flujo
- usar inductancia y energía magnética
- hallar la resonancia y la anchura de un circuito RLC
---
## El flujo que cambia

Faraday descubrió que no aparece ninguna corriente mientras todo está quieto [@faraday1832; @osind]. Acerca un imán a una espira, y hay corriente. Déjalo ahí, y desaparece. Lo que cuenta es el **cambio** del flujo magnético:

:::eq faraday-eq

El signo es la ley de Lenz: la corriente inducida produce un campo que se opone al cambio. Si ayudara, el flujo crecería solo y la energía vendría de la nada.

:::steps Un generador de bolsillo
1. Una bobina de 100 vueltas y 100 cm² gira a 60 vueltas por segundo en un campo de 0,5 T.
? El flujo por vuelta es $BA\cos\omega t$.
2. La amplitud de la tensión es $\mathcal{E}_{\max} = NBA\,\omega = 100\times0{,}5\times0{,}01\times2\pi\times60 = 190\ \mathrm{V}$.
? Derivar el coseno saca el $\omega$: girar más deprisa da más tensión.
3. Conecta una lámpara, y cuesta más girar la manivela.
? La corriente en la bobina siente una fuerza que frena. De ahí sale la energía de la lámpara.
:::

## Dos efectos en una sola regla

La regla del flujo esconde dos físicas distintas [@fey217]:

- **El circuito se mueve** en un campo estático. Quien empuja las cargas es la fuerza magnética, $\oint(\mathbf{v}\times\mathbf{B})\cdot d\mathbf{l}$.
- **El campo cambia** y el circuito está quieto. Entonces aparece un campo eléctrico de verdad, que gira: $\nabla\times\mathbf{E} = -\partial\mathbf{B}/\partial t$. Existe aunque no haya ningún circuito.

Que los dos den el mismo número intrigó a Einstein y abre su artículo de 1905 sobre la relatividad [@einstein1905em]. En {ch:relativity-em} la coincidencia se acaba.

:::care El campo inducido no tiene potencial
Su circulación no es cero. La "tensión entre dos puntos" pasa a depender del camino, y dos voltímetros conectados a los mismos puntos, por lados distintos de un transformador, muestran valores distintos. Los dos tienen razón.
:::

La regla también falla cuando el material del circuito se cambia por el camino, como en el disco de Faraday, en que hay tensión con flujo constante [@fey217]. En caso de duda, vuelve a la fuerza de Lorentz y a la ley local.

En un bloque de metal, las corrientes inducidas se cierran dentro de él. Son las corrientes de Foucault: frenan trenes, calientan ollas y hacen perder energía en los transformadores, y por eso los núcleos se hacen de láminas aisladas.

## Inductancia y energía

Una corriente produce flujo en su propio circuito. Si cambia, induce una tensión que se resiste al cambio:

:::eq inductor-eq

Un solenoide de 1000 vueltas, de 20 cm de largo y 1 cm de radio, tiene $L = \dfrac{\mu_0N^2A}{\ell} = \dfrac{1{,}26\times10^{-6}\times10^6\times3{,}14\times10^{-4}}{0{,}2} = 2{,}0\ \mathrm{mH}$. Con 2 A, guarda $U = \tfrac12LI^2 = 3{,}9\ \mathrm{mJ}$. Un inductor es para la corriente lo que la masa es para la velocidad: no le prohíbe cambiar, pero le cobra. Abre el circuito de golpe, y la tensión sube hasta que salta una chispa.

:::check
En un imán de resonancia de 3 T, cada metro cúbico guarda $\dfrac{B^2}{2\mu_0} = \dfrac{9}{2\times1{,}26\times10^{-6}} = 3{,}6\times10^6\ \mathrm{J/m^3}$. Es cerca de la energía de un kilo de dinamita. Cuando la bobina superconductora se calienta y deja de ser superconductora, esa energía hierve el helio en segundos.
:::

## El circuito que resuena

Junta un condensador, un inductor y una resistencia. La energía va y viene entre el campo eléctrico y el magnético, y la resistencia la gasta poco a poco:

:::eq rlc-eq

Para corrientes que oscilan como $e^{-i\omega t}$, cada pieza se vuelve un número complejo, la [[impedance]]:

$$Z_R = R, \qquad Z_L = -i\omega L, \qquad Z_C = \frac{i}{\omega C}$$

En serie se suman: $Z = R - i\left(\omega L - \dfrac{1}{\omega C}\right)$. En la resonancia, las partes imaginarias se cancelan y solo la resistencia limita la corriente. Los libros de ingeniería usan $e^{+j\omega t}$, y ahí los signos de $i$ aparecen cambiados.

:::steps Sintonizar una radio
1. Con $L = 250\ \mu\mathrm{H}$ y $C = 100\ \mathrm{pF}$: $f_0 = \dfrac{1}{2\pi\sqrt{2{,}5\times10^{-4}\times10^{-10}}} = 1{,}007\ \mathrm{MHz}$.
? Está en la banda AM.
2. Con $R = 10\ \Omega$, el [[quality-factor]] es $Q = \dfrac{\omega_0L}{R} = \dfrac1R\sqrt{\dfrac LC} = \dfrac{1581}{10} = 158$.
? Son unos $158/2\pi \approx 25$ ciclos hasta que la energía cae al 37%.
3. La anchura del pico es $f_0/Q = 6{,}4\ \mathrm{kHz}$.
? Dos emisoras separadas 10 kHz se distinguen, por poco.
:::

:::sim emrlc

Esa curva tiene la misma forma en toda la física: la línea de absorción de un átomo, la resonancia de un núcleo, el modo de una cavidad. Estrecha quiere decir poca pérdida y mucha memoria.

## Ejercicios

1. Una barra de longitud $\ell$ se desliza con velocidad $v$ sobre rieles, en un campo $B$ perpendicular. Halla la tensión por los dos efectos.
2. Se apaga la corriente de un circuito RL. ¿Cuál es el tiempo de caída?
3. Un campo uniforme en un cilindro crece a un ritmo $\dot B$. ¿Cuál es el campo eléctrico a una distancia $r$ del eje, dentro de él?

:::deep Respuestas
1. $B\ell v$, tanto por la fuerza $evB$ sobre cada carga como por el área que crece.
2. $L/R$. Para 2 mH y 10 Ω, 0,2 ms.
3. $r\dot B/2$, en círculos. Es el campo que acelera electrones en un betatrón.
:::

## Prueba lo que quedó

:::quiz
? Un imán cae dentro de un tubo de cobre y baja despacio. ¿Por qué?
- El cobre es magnético | No lo atraen los imanes.
+ Las corrientes inducidas en el tubo producen un campo que frena la caída | Eso es. Es la ley de Lenz.
- El aire queda atrapado | Un cilindro de madera caería deprisa.
? En la resonancia, la corriente de un RLC en serie está limitada por
- L | Su efecto cancela el del condensador.
- C | Su efecto cancela el del inductor.
+ R | Correcto. Queda solo la pérdida.
? ¿Hay campo eléctrico alrededor de un solenoide cuya corriente está creciendo?
+ Sí, incluso donde B es cero | Eso es. El flujo de dentro cambia, y el campo eléctrico circula por fuera.
- No, porque B es cero fuera de él | La ley habla del flujo encerrado, y no del campo en el hilo.
- Solo si hay una espira | La espira solo revela el campo.
:::
