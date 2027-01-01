---
lead: Ya sabemos qué estados existen y cuáles están ocupados. Falta ponerlos en movimiento. Dos reglas cortas dicen cómo responde un electrón de Bloch a un campo, y una ecuación de contabilidad reúne todo en una conductividad. En el camino, un resultado extraño: sin choques, una fuerza constante no lleva al electrón a ninguna parte.
- usar las dos ecuaciones semiclásicas
- prever la oscilación de Bloch y decir por qué no aparece en un cable
- calcular la conductividad a partir de las bandas
- separar lo que viene de la banda de lo que viene de los choques
---
## Dos reglas

Un electrón de Bloch con $\mathbf{k}$ bien definido está extendido por todo el cristal. Para hablar de posición, suma estados de $\mathbf{k}$ próximos y forma un paquete, como en el capítulo {ch:waves}. El paquete se mueve con la velocidad de grupo, y los campos empujan su $\mathbf{k}$:

:::eq semiclassical

La primera ecuación lee la velocidad en la pendiente de la banda. La segunda se parece a la de Newton, pero solo entran las fuerzas **externas**. La fuerza de los iones ya está dentro de $E(\mathbf{k})$. Se llama *semiclásica* porque trata el paquete como partícula, aunque la banda sea cuántica. Vale cuando los campos varían poco dentro del paquete y no son tan fuertes como para hacerlo saltar de banda [@tongssp].

## Empujar y volver

Aplica un campo constante. $k$ crece sin parar, llega al borde de la zona y reaparece por el otro lado. Mientras tanto la velocidad, que es la pendiente de la banda, sube, baja, se vuelve negativa y regresa a cero. El electrón avanza, se detiene, retrocede y vuelve a empezar. Es la [[bloch-oscillation]].

:::eq bloch-period

:::sim blochosc

Con "nunca", el vaivén es perfecto. Elige choques cada 0,3 ps, menos de un período, y el electrón vuelve al fondo de la banda antes de completar la vuelta. Surge una deriva. **Son los choques los que permiten una corriente continua.**

:::steps Por qué esto no ocurre en un cable de cobre
1. En un cable común, el campo es mucho menor que $1\ \mathrm{V/m}$. Incluso con $1\ \mathrm{V/m}$ y $a = 0{,}3\ \mathrm{nm}$, el período sería $T_B = 13{,}8\ \mathrm{\mu s}$.
? $h/e = 4{,}14\times10^{-15}\ \mathrm{V\,s}$, dividido entre $3\times10^{-10}\ \mathrm{V}$.
2. El tiempo entre choques es $2{,}5\times10^{-14}\ \mathrm{s}$.
? El electrón recorre un trozo de $2\times10^{-9}$ de la zona antes de volver a empezar.
3. Aumenta el período de la red a 10 nm, apilando dos semiconductores en capas, y el campo a $10^6\ \mathrm{V/m}$. Ahora $T_B = 0{,}41\ \mathrm{ps}$.
? Es una superred. La zona queda treinta veces menor, y las muestras frías tienen choques más raros que eso.
4. El electrón que oscila emite ondas de cerca de 2 THz.
? En 1993 se detectó esa emisión, con frecuencia ajustable por el campo de 0,5 a más de 2 THz [@waschke1993].
:::

Tres años después, el vaivén se vio con átomos fríos de cesio en una red hecha de luz, con la fuerza aplicada acelerando la red [@bendahan1996]. Allí no hay vibraciones ni impurezas, y el teorema de Bloch aparece puro.

## La contabilidad de Boltzmann

Un metal tiene demasiados electrones para seguirlos uno a uno. La [[boltzmann-equation]] cuenta cuántos hay en cada $\mathbf{k}$. Los campos empujan la distribución entera, y los choques la devuelven en un tiempo $\tau$. En el régimen estacionario, la bola de Fermi queda desplazada un $\delta k = -e\mathcal{E}\tau/\hbar$. Casi todo se cancela, y queda la cáscara:

:::eq boltzmann-sigma

La derivada $-\partial f/\partial E$ es un pico de pocos $k_BT$ alrededor del nivel de Fermi. Es la que dice que **solo conducen los electrones de la cáscara**, y lo hacen a $v_F$, no a la velocidad de deriva.

:::check La fórmula contiene la de Drude
Para electrones libres, $g(E_F) = 3n/2E_F$ y $E_F = \tfrac12mv_F^2$. Entonces $\tfrac13e^2\cdot\dfrac{3n}{2E_F}\cdot v_F^2\,\tau = \dfrac{ne^2\tau}{m}$. El resultado es el mismo, y la historia es otra: en vez de todos los electrones moviéndose despacio, unos pocos moviéndose muy deprisa.
:::

## Lo que limita el tiempo libre

Las fuentes de choque suman sus tasas: $1/\tau = 1/\tau_{\text{defectos}} + 1/\tau_{\text{vibraciones}}$. Es la regla de Matthiessen, una buena aproximación. Los defectos no dependen de la temperatura. Las vibraciones, sí: por encima de la temperatura ambiente su número es proporcional a $T$, y la resistividad de los metales crece en línea recta. En frío desaparecen, y queda un piso que mide la pureza de la muestra.

En los semiconductores puros la historia se invierte. El tiempo entre choques también cae con el calor, pero el número de portadores crece como una exponencial y gana la disputa.

## Calcular de verdad

Las bandas salen de tight binding o DFT. De ellas salen $v$ y $g(E)$ sin ningún parámetro nuevo. $\tau$ es el eslabón débil: calcularlo exige las vibraciones y su acoplamiento con los electrones. Mucha gente usa un valor constante, sacado de una medida, y programas como BoltzTraP2 hacen esa cuenta a partir de un archivo de bandas [@madsen2018]. Con $\tau$ constante, algunas razones no dependen de él. Es el caso del voltaje que surge entre los extremos caliente y frío de un material, el efecto Seebeck.

:::care Lo que se puede afirmar
Con $\tau$ constante, un programa entrega $\sigma/\tau$. Publicar $\sigma$ en siemens por metro exige decir de dónde vino $\tau$. Un artículo que no lo dice no se puede reproducir.
:::

En un campo magnético, la segunda ecuación hace que $\mathbf{k}$ dé vueltas sobre la [[fermi-surface]], en un plano perpendicular al campo, sin cambiar de energía. Contar esas órbitas en campos fuertes es la manera clásica de medir su forma. Y hay un término que falta en la primera ecuación, ligado a la geometría de las ondas $u_{\mathbf{k}}$. Queda para el capítulo {ch:topology}.

## Comprueba lo que quedó

:::quiz
? ¿Qué velocidad tiene un electrón de Bloch en la cima de una banda?
+ Cero | Correcto. En la cima la pendiente es cero.
- Máxima | La velocidad máxima está donde la banda es más empinada, en medio.
- Igual a $\hbar k/m$ | Eso vale solo para el electrón libre.
? En un cristal perfecto, sin choques, un campo eléctrico constante produce...
- una corriente que crece para siempre | Sería así para electrones libres, sin red.
+ un vaivén sin desplazamiento medio | Sí. Es la oscilación de Bloch.
- una corriente constante | Para eso hacen falta choques.
? Calculaste $\sigma/\tau$ con un programa. ¿Qué falta para obtener la conductividad?
- El gap | Ya está en las bandas.
- La masa del electrón | Las bandas ya la contienen.
+ Un tiempo entre choques, medido o calculado | Eso es. Y hay que decir de dónde vino.
:::
