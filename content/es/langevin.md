---
lead: Un grano en un vaso de agua tiembla sin parar, y nunca se cansa. El líquido lo frena y lo empuja a la vez, y las dos cosas son una sola. Entender esto, en 1905, abrió el camino a las medidas que convencieron al mundo de que los átomos existen. Hoy es la base de las simulaciones de casi todo lo que es blando, vivo o pequeño.
- escribir la ecuación de Langevin y decir qué es cada término
- usar la relación de Einstein con números reales
- distinguir vuelo recto de difusión
- unir el ruido de una partícula con la ecuación de Fokker-Planck
---
## Fricción y ruido

Una esfera de una micra en agua sufre unos $10^{19}$ choques por segundo. Nadie va a describirlos uno a uno. Paul Langevin, en 1908, separó su efecto en dos: un freno, que es la media, y un ruido, que es el resto.

:::eq langevin

El [[white-noise]] tiene media cero y no recuerda el instante anterior. Fíjate en el factor que lleva delante. No es libre. Si fuera mayor, la partícula se calentaría sin parar. Si fuera menor, se congelaría en un líquido tibio. La exigencia de que, en el equilibrio, $\langle\tfrac12mv^2\rangle = \tfrac12k_BT$ fija la fuerza del ruido en términos de la fricción.

:::idea Fluctuación y disipación
El mismo choque que frena es el que empuja. Por eso, medir cómo tiembla solo un sistema dice cómo responde cuando se le empuja. Su nombre es teorema de fluctuación y [[dissipation]]. Ya viste un caso: el calor específico leído en las fluctuaciones de energía, en {ch:ensembles}. Otro es el ruido eléctrico de una resistencia, que permite medir su temperatura.
:::

## Vuelo recto, después paseo

Hay dos regímenes, separados por el tiempo $1/\gamma$. Antes de él, la partícula aún recuerda su velocidad y avanza en línea recta: la distancia crece con $t$. Después, la memoria se acabó, y hace un [[random-walk]]: la distancia crece con $\sqrt t$. El coeficiente de [[diffusion]] del segundo régimen es la relación de Einstein [@einstein1905]:

:::eq einstein-relation

:::sim brown

Aumenta la fricción y mira cómo la rodilla de la curva se mueve hacia la izquierda. Las dos rectas discontinuas son los dos regímenes, y la curva exacta pasa suavemente de una a la otra. El programa usa la solución exacta de cada paso, y por eso puede dar pasos grandes sin error.

:::steps Una esfera de verdad
1. Diámetro de $1\ \mathrm{\mu m}$ en agua a 25 °C, con viscosidad $0{,}89\ \mathrm{mPa\,s}$. La fricción es $6\pi\eta_vR = 8{,}4\times10^{-9}\ \mathrm{kg/s}$.
? Es la ley de Stokes para una esfera que se mueve despacio en un líquido viscoso.
2. $D = k_BT/6\pi\eta_vR = 4{,}9\times10^{-13}\ \mathrm{m^2/s}$.
? Con $k_BT = 4{,}12\times10^{-21}\ \mathrm{J}$ a 298 K.
3. En 1 segundo recorre $\sqrt{2Dt} = 0{,}99\ \mathrm{\mu m}$ en cada dirección: su propio diámetro.
? Es un tamaño que se ve en un microscopio escolar. Así midió Jean Perrin la constante de Avogadro.
4. Suponiendo densidad de $2000\ \mathrm{kg/m^3}$, la memoria de la velocidad dura $1/\gamma = 1{,}2\times10^{-7}\ \mathrm{s}$, y la velocidad típica es $2\ \mathrm{mm/s}$.
? Entre dos fotogramas de un vídeo, la dirección ya cambió cientos de miles de veces. La "velocidad" que se ve en la película no es la velocidad.
:::

Einstein dudaba de que se pudiera medir la velocidad instantánea. En 2010, un grupo en Austin lo consiguió, con una esfera sujeta por luz en aire enrarecido, donde la memoria dura mucho más [@li2010].

## Olvidar la inercia

En un líquido, después de algunos microsegundos la inercia no importa. La velocidad es simplemente la fuerza dividida entre la fricción, más el ruido. Es la versión *sobreamortiguada*, la más usada para coloides, proteínas y polímeros. La fuerza puede venir de cualquier potencial $V(x)$.

:::steps Simular en una línea
1. En cada paso de tiempo $\Delta t$, haz $x \leftarrow x - \dfrac{V'(x)}{m\gamma}\Delta t + \sqrt{2D\,\Delta t}\;g$.
? $g$ es un número sorteado de una curva normal de media 0 y varianza 1. Es el método de Euler-Maruyama.
2. El ruido lleva $\sqrt{\Delta t}$, y no $\Delta t$.
? Las varianzas se suman, las desviaciones no. Cambiar una por otra es el error número uno, y el resultado pasa a depender del paso.
3. Elige $\Delta t$ para que la fuerza casi no cambie en un paso.
? Repite con la mitad del paso. Si la respuesta cambia, era demasiado grande.
4. Comprueba: el histograma de $x$ tiene que llegar a $e^{-V(x)/k_BT}$.
? Es la misma prueba del capítulo de Monte Carlo. Dos métodos distintos, la misma distribución final.
:::

:::care Cuando el ruido depende del lugar
Si $D$ cambia con la posición, por ejemplo cerca de una pared, la línea de arriba se vuelve ambigua: ¿el ruido se calcula al principio o en medio del paso? Las convenciones de Itô y de Stratonovich dan respuestas distintas, y hace falta un término más para llegar al equilibrio correcto. Desconfía de un artículo que no dice cuál usó.
:::

## De la partícula a la nube

En vez de seguir una partícula, sigue la densidad de probabilidad. Con pasos pequeños, la ecuación maestra de {ch:master-equation} se vuelve la ecuación de Fokker-Planck:

:::eq fokker-planck

El primer término es la cuesta abajo; el segundo, la dispersión. Pon $\partial p/\partial t = 0$ y corriente nula: la solución es la de Boltzmann. La misma ecuación, con otros nombres, aparece en finanzas y en la difusión de impurezas dentro de un transistor.

## Saltar una barrera

El problema más útil de todos: una partícula en un valle, con una barrera de altura $\Delta V$. ¿Cada cuánto tiempo salta? Hendrik Kramers mostró en 1940 que, para barreras altas, el ritmo tiene la forma $k \propto e^{-\Delta V/k_BT}$, con un factor delante que depende de la fricción y de la forma del valle. Es la ley de Arrhenius, deducida. Rige reacciones químicas, las vacantes del capítulo {ch:defects} y bits que se borran.

:::steps Diez años de memoria
1. Un bit magnético intenta invertirse $10^9$ veces por segundo. Queremos que dure 10 años, $3{,}2\times10^8\ \mathrm{s}$.
? $10^9$ por segundo es el orden de magnitud habitual de la frecuencia de intento en imanes pequeños.
2. Son $3{,}2\times10^{17}$ intentos. Hace falta $e^{-\Delta V/k_BT} \approx 3\times10^{-18}$.
? Como mucho un intento con éxito en todo el periodo.
3. $\Delta V = 40\,k_BT \approx 1\ \mathrm{eV}$.
? $\ln(3{,}2\times10^{17}) = 40{,}3$. Los diseñadores usan valores mayores, porque un disco tiene billones de bits, y ninguno puede fallar.
:::

## Dónde está la investigación

La luz puede sujetar una esfera y medir fuerzas de piconewtons, y con eso la ecuación de Langevin se volvió instrumento. Es también la base de la termodinámica de una sola partícula, próximo paso de este módulo [@seifert2012]. Y la idea de añadir ruido y después aprender a quitarlo está detrás de los generadores de imágenes por difusión, una ecuación de Fokker-Planck recorrida al revés.

## Comprueba lo que quedó

:::quiz
? ¿Por qué la fuerza del ruido no puede elegirse a voluntad?
+ Porque el ruido y la fricción tienen el mismo origen, y el equilibrio exige una relación entre ellos | Correcto. Es la relación de fluctuación y disipación.
- Porque el ruido siempre es pequeño | Domina a escalas pequeñas.
- Porque la masa es fija | La masa no resuelve la cuestión.
? Reducir a la mitad el radio de una esfera hace que la difusión...
- caiga a la mitad | El radio está en el denominador.
+ se duplique | Sí: D = k_BT/(6πη R).
- quede igual | La fricción de Stokes depende del radio.
? Al simular con paso Δt, la parte de ruido es proporcional a...
- Δt | Así el ruido desaparecería con pasos pequeños.
+ √Δt | Eso es, porque lo que se suma son las varianzas.
- 1/Δt | Eso explotaría con pasos pequeños.
:::
