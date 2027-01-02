---
lead: Cada modo del campo electromagnético es un oscilador, y tú ya sabes cuantizar un oscilador. De esa línea salen el fotón, la luz espontánea de los átomos, una fuerza entre placas vacías y las computadoras cuánticas de microondas.
- cuantizar el campo modo a modo
- deducir la emisión espontánea con la regla de oro
- explicar el efecto Purcell y el acoplamiento fuerte
- calcular la fuerza de Casimir y decir qué prueba
---
## Un oscilador por modo

Pon el campo en una caja de volumen $V$ y escribe el potencial vector, en el calibre $\nabla\cdot\mathbf{A} = 0$, como suma de ondas planas. La energía de cada modo es $U = \dfrac{\varepsilon_0V}{2}\left(|\dot A_{\mathbf{k}}|^2 + \omega_k^2|A_{\mathbf{k}}|^2\right)$: la de un oscilador con posición $A_{\mathbf{k}}$ y frecuencia $\omega_k = ck$. Cuantizar es cambiar cada uno por los operadores de escalera de {ch:oscillator} [@cohenphotons; @scully]:

:::eq field-q

Un peldaño de la escalera es un [[photon]]. No es una bolita: es una excitación de un modo entero, y el modo puede ser una onda plana, una cavidad o un haz.

- Con un número cierto de fotones, la media del campo es cero, y la incertidumbre no.
- Un láser muy por encima del umbral está cerca de un estado coherente, con campo medio que oscila y conteo de Poisson.
- En el vacío, el campo medio es cero y la fluctuación es $E_{\mathrm{vac}} = \sqrt{\dfrac{\hbar\omega}{2\varepsilon_0V}}$ por modo. En una cavidad de 1 μm³ con luz de 850 nm, $E_{\mathrm{vac}} = 1{,}1\times10^5\ \mathrm{V/m}$.

## Por qué brillan los átomos

Un átomo excitado, solo en la oscuridad, está en un autoestado de su hamiltoniano. Debería quedarse ahí para siempre. No se queda porque no está solo: el campo está ahí, en el vacío, y el estado "átomo excitado, ningún fotón" se une a "átomo en el fundamental, un fotón".

:::steps La emisión espontánea
1. Usa la regla de oro de {ch:golden-rule}: $\Gamma = \dfrac{2\pi}{\hbar}\,|\langle g, 1|\hat{\mathbf{d}}\cdot\hat{\mathbf{E}}|e, 0\rangle|^2\,\rho(\hbar\omega)$.
? El estado final es cualquiera de los modos con la energía correcta.
2. El campo del vacío da $|\hat{\mathbf{d}}\cdot\hat{\mathbf{E}}|^2 \to \dfrac{\hbar\omega}{2\varepsilon_0V}\cdot\dfrac{d^2}{3}$.
? El 1/3 es la media sobre direcciones y polarizaciones.
3. La densidad de modos del espacio libre es $\rho(\hbar\omega) = \dfrac{V\omega^2}{\pi^2\hbar c^3}$.
? El factor 2 de las polarizaciones ya está en ella.
4. El volumen de la caja se cancela.
? Era solo un andamio.
:::

:::eq spont-eq

:::check
En el hidrógeno, de 2p a 1s, $d = 0{,}745\,ea_0$ y la luz tiene 121,6 nm: $\Gamma_0 = 6{,}3\times10^8\ \mathrm{s^{-1}}$. El tiempo de vida es 1,6 ns, como se mide.
:::

Victor Weisskopf y Eugene Wigner mostraron en 1930 que el decaimiento es exponencial y da la anchura natural de la línea [@weisskopf1930]. Los mismos modos desplazan un poco los niveles: es el desplazamiento de Lamb, que {ch:dirac-equation} dejó abierto.

## Cambiar el vacío

El ritmo depende de la densidad de modos, y esa se construye. En una cavidad sintonizada, los modos se amontonan en una línea de anchura $\omega/Q$, y la emisión se acelera por el factor de Purcell, a la derecha en la fórmula de arriba. Con $Q = 10^4$ y volumen $(\lambda/n)^3$, $F_P = \dfrac{3}{4\pi^2}\times10^4 = 760$. Dentro de un gap fotónico, la densidad es cero y el átomo no consigue emitir. En 1983, Philippe Goy, Serge Haroche y colegas vieron átomos aislados emitir más deprisa en una cavidad superconductora [@goy1983]. La emisión espontánea no es una propiedad del átomo: es del átomo **y** del lugar.

## Un átomo, un fotón

Si la cavidad es bastante buena, el fotón emitido se queda y se reabsorbe. Un átomo de dos niveles y un modo:

:::eq jc-eq

:::sim emcavity

Con una sola excitación, los estados son mezclas de átomo y luz, separadas por $2g$. Sube las pérdidas y los dos picos se funden. El número que lo resume todo es la cooperatividad, $C = \dfrac{4g^2}{\kappa\gamma}$. El [[strong-coupling]] pide que $g$ venza a las pérdidas.

El $\sqrt{n + 1}$ es la firma cuántica. Dos osciladores clásicos acoplados también muestran dos picos; solo la escalera desigual muestra que un fotón es distinto de dos. Esto se ha explorado en circuitos superconductores, en que el "átomo" es una unión de Josephson y la cavidad, un trozo de línea de transmisión [@wallraff2004; @blais2021]. Es la base de buena parte de las computadoras cuánticas actuales. En semiconductores, excitones en un pozo cuántico entre espejos hacen lo mismo, y la mezcla se llama polaritón [@weisbuch1992].

## La fuerza del vacío

Dos placas de metal prohíben algunos modos entre ellas. La suma de las energías de punto cero, $E(d) = \dfrac{\hbar}{2}\displaystyle\sum_n\omega_n$, pasa a depender de la distancia. Es infinita, pero la diferencia entre con placas y sin placas es finita:

:::eq casimir-eq

:::deep Cómo sacar un número de una suma infinita
En una dimensión, los modos entre las placas tienen $\omega_n = n\pi c/d$. Corta las frecuencias altas con un factor suave, $e^{-\omega/\Lambda}$, porque ningún metal refleja rayos gamma. Entonces $\sum n\,e^{-n\epsilon} = 1/\epsilon^2 - 1/12 + \dots$, con $\epsilon = \pi c/\Lambda d$. El primer término da una energía proporcional a $d$, igual a la del espacio sin placas, y se cancela con la del lado de fuera. Queda $E = -\pi\hbar c/24d$, sin $\Lambda$. En tres dimensiones, con las dos polarizaciones, aparece el 240.
:::

A 1 μm, $\dfrac{\pi^2\hbar c}{240\,(10^{-6})^4} = 1{,}3\ \mathrm{mPa}$. A 100 nm, diez mil veces más. Steve Lamoreaux la demostró con precisión en 1997, con una esfera y una placa [@lamoreaux1997]. La geometría original, de dos placas paralelas, es mucho más difícil de alinear: en 2002, un grupo italiano midió el coeficiente con un 15% de precisión, entre 0,5 y 3 μm [@bressi2002]. Con metales reales, rugosidad y temperatura, la comparación con la teoría es un campo propio [@bordag2001].

:::care Lo que prueba la fuerza de Casimir
Se suele decir que prueba que la energía del vacío es real. La misma fuerza se puede calcular como atracción de van der Waals con retardo entre los átomos de las placas, sin hablar de punto cero. Las dos cuentas coinciden. Lo que se mide es una **diferencia** de energía, y nada dice sobre el valor absoluto, que la cosmología observa muchísimo menor que las estimaciones ingenuas.
:::

## Adónde seguir

Con el campo cuantizado y la ecuación de Dirac se tiene la electrodinámica cuántica, la teoría comprobada con más cifras decimales en la física. El número medido en {ch:magnetic-field}, el momento del electrón, es su mejor prueba. En la materia, las mismas ideas dan el lenguaje de {ch:many-body}. Para investigar, {ch:question} enseña a convertir una duda de este capítulo en un proyecto.

## Ejercicios

1. Muestra que un estado con exactamente $n$ fotones tiene campo medio cero.
2. Un átomo en una cavidad tiene $g = 10$, $\kappa = 2$ y $\gamma = 0{,}5$ MHz. Halla la cooperatividad y di el régimen.
3. ¿Por qué el tiempo de vida de una transición de radio es enorme?

:::deep Respuestas
1. $\langle n|\hat a|n\rangle = 0$: subir o bajar un peldaño lleva a un estado perpendicular.
2. $C = 400$. Fuerte: $g$ es ocho veces la media de las pérdidas.
3. $\Gamma_0 \propto \omega^3$. De la luz a la radio, $\omega$ cae un millón de veces, y el ritmo, $10^{18}$.
:::

## Prueba lo que quedó

:::quiz
? Un átomo excitado se pone en una cavidad pequeña, sin ningún modo cerca de su frecuencia. El átomo
- emite más deprisa | Eso sería en sintonía.
+ tarda más en emitir | Correcto. Faltan estados finales.
- emite igual, porque la emisión es suya | Depende del campo que lo rodea.
? ¿Dos picos en la transmisión de una cavidad con un átomo prueban que la luz es cuántica?
- Sí | Dos péndulos acoplados también dan dos picos.
+ No; hay que ver el $\sqrt{n + 1}$ o la estadística de los fotones | Eso es.
- No, porque la luz es clásica | No lo es.
? La distancia entre las placas de Casimir cae de 1 μm a 0,5 μm. La presión
- se duplica | Crece mucho más.
- se cuadruplica | Todavía es poco.
+ crece 16 veces | Correcto: $1/d^4$.
:::
