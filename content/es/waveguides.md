---
lead: Un hilo esparce ondas hacia todos lados; un tubo de metal las conduce sin perder casi nada. Tapa los extremos y la onda queda presa. Aceleradores, radares, hornos y computadoras cuánticas usan la misma matemática: un problema de autovalores en la forma del metal.
- hallar modos y frecuencias de corte
- distinguir velocidad de fase y de grupo
- calcular impedancia y reflexión en una línea
- estimar el factor de calidad de una cavidad
---
## Un autovalor en la sección del tubo

En un tubo de metal perfecto y sección constante, busca ondas que viajen sin cambiar de forma, $e^{i(k_zz - \omega t)}$. Todo sale de un único campo escalar en la sección: $E_z$ o $H_z$ [@jacksonbook; @wolski; @jensen].

:::eq guide-eq

Son dos grupos de modos. En los TM, $E_z$ es cero en las paredes. En los TE, es la derivada de $H_z$ perpendicular a la pared la que es cero. Es el mismo problema del electrón en una caja y de la piel de un tambor, y cada forma de sección tiene su lista de $k_c$. Cada elemento de la lista es un [[waveguide-mode]].

Por debajo de la frecuencia $\omega_c = ck_c$, $k_z$ se vuelve imaginario: la onda entra un poco y muere. Es lo que el capítulo {ch:em-waves} llamó [[evanescent-wave]]. También por eso la rejilla de la puerta del microondas retiene ondas de 12 cm y deja pasar la luz.

:::steps La guía estándar de 10 GHz
1. La guía WR-90 mide 2,286 cm por 1,016 cm. El modo más bajo, TE₁₀, tiene $f_c = \dfrac{c}{2a} = \dfrac{3\times10^8}{2\times0{,}02286} = 6{,}56\ \mathrm{GHz}$.
? Media onda cabe en la anchura.
2. El siguiente empieza en el doble, 13,1 GHz. Entre los dos solo pasa un modo.
? Con un solo modo, un pulso no se divide en copias que llegan en tiempos distintos.
3. A 10 GHz, $k_z = 2\pi\sqrt{f^2 - f_c^2}/c = 158\ \mathrm{rad/m}$. La longitud de onda en el tubo es $2\pi/k_z = 3{,}97\ \mathrm{cm}$, mayor que los 3,0 cm del vacío.
? La onda va en zigzag, y las crestas se cruzan más lejos.
4. A 5 GHz, el campo cae al 37% en $1/\sqrt{k_c^2 - k^2} = 1{,}1\ \mathrm{cm}$.
? Un tubo corto por debajo del corte es un buen atenuador.
:::

:::sim emguide

## ¿Más rápido que la luz?

:::eq guide-vel

La velocidad de fase supera a $c$. Es la del punto en que las crestas del zigzag tocan la pared, y ninguna información viaja con él. La energía y la señal van con la velocidad de grupo, siempre menor que $c$ [@fey224]. En el ejemplo de arriba, $v_g = 0{,}755\,c$.

Fíjate en la forma: $\omega^2 = \omega_c^2 + c^2k_z^2$ es la energía de una partícula relativista, con $\hbar\omega_c/c^2$ en el papel de la masa. Encerrar la luz le da masa. Esa frase vuelve en {ch:em-field-theory}.

## Líneas con dos conductores

Un tubo vacío no conduce corriente continua. Dos conductores separados, sí: el cable coaxial y las pistas de un circuito tienen un modo sin corte, con $\mathbf{E}$ y $\mathbf{B}$ ambos transversales, el TEM. Se describe con inductancia y capacitancia por metro:

:::eq line-eq

Para un cable coaxial, $Z_0 = \dfrac{60\ \Omega}{\sqrt{\varepsilon_r}}\,\ln\dfrac{b}{a}$ con radios $a$ y $b$. Con $b/a = 3{,}5$ y polietileno, da 50 Ω. Al final de la línea, una carga distinta de $Z_0$ devuelve parte de la onda. Un conector mal elegido se vuelve un eco. La fórmula de $\Gamma$ es la de Fresnel con otro nombre: cada medio tiene su [[impedance]], y la del vacío es $\sqrt{\mu_0/\varepsilon_0} = 377\ \Omega$.

## Cavidades

Cierra el tubo con dos tapas. Ahora $k_z$ también queda fijado, y solo existen ciertas frecuencias. En una caja:

$$\omega_{mnp} = \pi c\,\sqrt{\frac{m^2}{a^2} + \frac{n^2}{b^2} + \frac{p^2}{d^2}}$$

Una cavidad cilíndrica de 10 cm de radio tiene el modo más bajo en $f = \dfrac{2{,}405\,c}{2\pi R} = 1{,}15\ \mathrm{GHz}$. En él, el campo eléctrico apunta a lo largo del eje y es máximo en el centro: es lo que se usa para acelerar partículas.

Las paredes reales gastan energía en la capa pelicular, y el modo gana una vida:

:::eq cavity-q

:::check
Para esa cavidad, con altura $d = R$ y cobre a temperatura ambiente, la profundidad es 1,9 μm y $Q = \dfrac{1}{\delta}\,\dfrac{R}{1 + R/d} = \dfrac{0{,}1}{1{,}9\times10^{-6}\times2} = 2{,}6\times10^4$. En palabras: el volumen que guarda energía dividido entre la capa que la gasta. En niobio superconductor, $Q$ pasa de $10^{10}$, y un toque dura segundos.
:::

La misma cuenta, hecha con líneas de aluminio superconductor sobre silicio, da los resonadores que leen qubits [@blais2021]. Ahí la energía cabe en un solo fotón, y el capítulo {ch:light-quanta} continúa la historia.

## Guiar sin metal

En el visible, los metales pierden mucho. Una fibra óptica guía por reflexión total: un núcleo de índice $n_1$ en un revestimiento de índice $n_2 < n_1$. El campo no se anula en la pared, y se filtra un poco hacia el revestimiento. Lleva un solo modo cuando $V = \dfrac{2\pi a}{\lambda}\sqrt{n_1^2 - n_2^2} < 2{,}405$, con $a$ el radio del núcleo. El 2,405 es el mismo de la cavidad redonda: el primer cero de la función de Bessel $J_0$.

## Ejercicios

1. ¿Por qué no existe modo TEM en un tubo hueco?
2. ¿Cuál es la frecuencia más baja de un cubo de 10 cm?
3. Una línea de 50 Ω termina en 75 Ω. ¿Qué fracción de la potencia vuelve?

:::deep Respuestas
1. Los campos transversales serían los de un problema electrostático en dos dimensiones. Con una sola pared, a un único potencial, la solución es campo cero.
2. $c\sqrt2/(2\times0{,}1) = 2{,}12\ \mathrm{GHz}$, tres veces degenerada.
3. $\Gamma = 25/125 = 0{,}2$, y vuelve el 4%.
:::

## Prueba lo que quedó

:::quiz
? Una onda de 5 GHz llega a una guía cuyo corte es 6,6 GHz. La onda
- pasa, más despacio | Por debajo del corte no hay propagación.
+ decae en cerca de un centímetro y se refleja | Correcto.
- calienta las paredes hasta desaparecer | Con paredes perfectas tampoco pasa.
? La velocidad de fase en una guía es mayor que $c$. Eso
- viola la relatividad | Ninguna señal viaja con la fase.
+ no transporta señal ni energía | Eso es. Van con la velocidad de grupo.
- es un error de la fórmula | Se mide todos los días.
? El Q de una cavidad de cobre se duplica cuando se
- duplica la potencia de entrada | El Q no depende de ella.
+ divide entre cuatro la resistividad de las paredes | Correcto: la profundidad cae a la mitad.
- pinta la cavidad por fuera | El campo no llega ahí.
:::
