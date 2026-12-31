---
lead: En 1927, dos investigadores dispararon electrones a un cristal de níquel y vieron el patrón que solo producen las ondas. Este capítulo te da la parte de la mecánica cuántica que usan los sólidos: una ecuación, lo que predice y cómo resolverla.
- calcular la longitud de onda de un electrón
- leer la ecuación de Schrödinger y decir qué hace cada término
- explicar por qué encerrar un electrón crea niveles de energía
- estimar cuándo importa el efecto túnel
---
## El electrón también es una onda

Clinton Davisson y Lester Germer medían cómo rebotaban los electrones en el níquel. Con electrones de 54 eV apareció un pico fuerte a 50° del haz [@davisson1927; @hyperdg]. Las bolitas no hacen eso. Las ondas sí, cuando el espaciado de los átomos encaja con la longitud de onda.

La regla que une las dos descripciones es la de Louis de Broglie. El momento de una partícula fija su longitud de onda:

:::eq debroglie

La constante $h$ es la [[planck-constant]], y $\hbar = h/2\pi$. En el sistema internacional actual, $h$ tiene un valor exacto por definición: $6{,}62607015\times10^{-34}\ \mathrm{J\,s}$ [@codata2022].

:::steps El electrón de Davisson y Germer
1. La energía cinética es $E = p^2/2m$. Con $E = 54\ \mathrm{eV} = 8{,}65\times10^{-18}\ \mathrm{J}$ y $m = 9{,}11\times10^{-31}\ \mathrm{kg}$, sale $p = \sqrt{2mE} = 3{,}97\times10^{-24}\ \mathrm{kg\,m/s}$.
? Un electronvoltio es la energía que gana un electrón al atravesar 1 voltio: $1{,}602\times10^{-19}\ \mathrm{J}$. Aquí la relatividad no importa, porque 54 eV es mucho menos que los 511 keV de la masa del electrón.
2. La longitud de onda es $\lambda = h/p = 1{,}67\times10^{-10}\ \mathrm{m} = 0{,}167\ \mathrm{nm}$.
? Es del tamaño de la distancia entre átomos. Por eso el cristal funciona como una rejilla para el electrón.
3. El experimento, con planos separados $0{,}092\ \mathrm{nm}$ y un ángulo de 65° [@hyperdg], da $\lambda = 2d\,\mathrm{sen}\,\theta = 0{,}167\ \mathrm{nm}$.
? Es la ley de Bragg, del capítulo de difracción. La onda prevista por de Broglie y la medida en el cristal son la misma.
:::

Un atajo para guardar: un electrón de 1 eV tiene $\lambda = 1{,}23\ \mathrm{nm}$, y la longitud cae con la raíz de la energía.

## La ecuación

Si hay una onda, hay una ecuación de onda. Erwin Schrödinger la publicó en 1926 [@schrodinger1926]. Para un electrón con energía bien definida, en una dimensión, es

:::eq schrodinger

Léela como una contabilidad de energía. El primer término es la energía cinética: cuanto más se curva la [[wavefunction]] $\psi$, más rápido va el electrón. El segundo es la [[potential-energy]] en ese punto. La suma tiene que dar la misma energía $E$ en todas partes. Donde $V$ es bajo, la onda se curva mucho, y donde $V$ es alto, se curva poco.

La onda no es el electrón extendido como mermelada. Lo que da es una probabilidad, la [[born-rule]]: la probabilidad de hallar el electrón entre $x$ y $x + dx$ es $|\psi(x)|^2\,dx$ [@tongqm]. Un electrón siempre se encuentra entero.

:::idea Es un problema de autovalores
La ecuación dice: "una operación aplicada a $\psi$ devuelve $\psi$ por un número". Es la misma frase del capítulo de matrices. Divide el espacio en 500 puntos, y la segunda derivada se vuelve una tabla que une cada punto con sus dos vecinos. Las energías permitidas son los autovalores. La simulación de abajo hace exactamente eso en tu dispositivo.
:::

## Encerrar crea niveles

Pon el electrón entre dos paredes que no puede atravesar, a una distancia $L$. La onda tiene que ser cero en las dos paredes, como la cuerda de una guitarra. Solo caben números enteros de medias longitudes de onda, y cada uno tiene su energía:

:::eq box

:::sim well

Empieza por el pozo infinito con 1 nm. Los niveles son $0{,}376$, $1{,}50$, $3{,}38$ y $6{,}02\ \mathrm{eV}$, en la razón $1 : 4 : 9 : 16$ [@zwiebach11]. Ahora estrecha el pozo a 0,5 nm. Todo queda cuatro veces más alto. Menos espacio cuesta más energía, porque la onda está obligada a curvarse más. Es la versión cuantitativa de "corto en un sitio, ancho en el otro", del capítulo {ch:waves}.

De aquí salen tres lecciones que valen para cualquier potencial que encierre:

- **Las energías son discretas.** Solo encajan algunas ondas.
- **La menor energía no es cero.** Un electrón encerrado nunca está quieto.
- **Cada nivel tiene un nodo más que el anterior.** Contar [[node|nodos]] es la forma más rápida de ordenar estados.

:::story
En 2023, el Nobel de Química fue para los puntos cuánticos, cristales tan pequeños que los electrones sienten las paredes. En el seleniuro de cadmio, el gap va de unos 1,8 eV en el cristal grande a cerca de 3 eV en los granos más pequeños, de poco más de 1 nm [@nobel2023]. El material es el mismo, y el color cambia solo con el tamaño. Es la fórmula del pozo funcionando en un frasco.
:::

## Las paredes de verdad tienen fugas

Elige "Pozo finito" en la simulación, con 1 nm y 5 eV. El primer nivel baja de $0{,}376$ a $0{,}272\ \mathrm{eV}$, porque la onda entra un poco en la pared y tiene más sitio. Dentro de la pared, donde $E < V$, no oscila: muere exponencialmente.

:::eq decay

Si la pared es delgada, la onda llega al otro lado antes de morir. Es el [[tunnelling|efecto túnel]]. La probabilidad de atravesar una barrera de anchura $L$ cae como $e^{-2\kappa L}$ [@zwiebachw]:

:::eq tunnel

:::steps Cuánto pasa por una barrera
1. Un electrón de $1\ \mathrm{eV}$ encuentra una barrera de $5\ \mathrm{eV}$. Le faltan $4\ \mathrm{eV}$, y $\kappa = \sqrt{2m\times4\ \mathrm{eV}}/\hbar = 10{,}2\ \mathrm{nm^{-1}}$.
? El número útil es $\hbar^2/2m = 0{,}0381\ \mathrm{eV\,nm^2}$. Con él, $\kappa = \sqrt{4/0{,}0381}$, sin potencias de diez.
2. Con $L = 0{,}3\ \mathrm{nm}$: $T \approx 16\cdot0{,}2\cdot0{,}8\cdot e^{-6{,}15} = 0{,}0055$.
? La fracción $E/V_0$ es 0,2, y $1 - E/V_0$ es 0,8. El resultado exacto, sin la aproximación de barrera gruesa, también es 0,0055.
3. Con $L = 0{,}6\ \mathrm{nm}$: $T \approx 1{,}2\times10^{-5}$.
? Duplicar el espesor no lo corta a la mitad, lo corta casi 500 veces. Es una exponencial.
:::

Esa sensibilidad es una herramienta. En el microscopio de efecto túnel, una punta queda a menos de un nanómetro de una superficie. Para un metal con una barrera de 4,5 eV, alejar la punta $0{,}1\ \mathrm{nm}$ divide la corriente entre unas 9 veces. Medir corriente pasa a ser medir altura, con resolución de un átomo.

## Dos pozos: la primera molécula

Elige "Dos pozos" en la simulación. Cada nivel del pozo solo se divide en dos, muy próximos. Con pozos de 1 nm, pared de 5 eV y 0,3 nm entre ellos, el par más bajo queda en $0{,}2690$ y $0{,}2745\ \mathrm{eV}$. Baja la pared y la separación crece.

Ya lo has visto. Son dos estados de igual energía con un acoplamiento $V$, y la separación es $2V$, como en el capítulo {ch:matrices}. El acoplamiento nació del efecto túnel. En el estado de abajo la onda tiene el mismo signo en los dos pozos, y en el de arriba tiene signos opuestos, con un nodo en medio. Cambia "pozo" por "átomo" y tienes el enlace químico. Cambia dos pozos por $10^{23}$ y tienes una banda.

## El muelle cuántico

El último potencial de la simulación es una parábola, la energía de un muelle. Los niveles quedan igualmente espaciados [@tongqm]:

:::eq oscillator

Los átomos de un cristal vibran en torno a su sitio como pesos en muelles. Por eso la vibración de un sólido solo acepta paquetes de energía de tamaño $\hbar\omega$. Se llaman [[phonon|fonones]], y la parte sobre vibraciones trata toda de ellos.

:::care Lo que quedó fuera
Este capítulo trata un electrón cada vez, sin relatividad. Dos hechos sobre muchos electrones entrarán poco a poco: el [[spin]], que da a cada electrón dos estados internos, y el [[pauli-principle]], que prohíbe a dos electrones ocupar el mismo estado. Sin ellos no habría tabla periódica ni metales.
:::

## Prueba lo que quedó

:::quiz
? Un electrón está en un pozo infinito de anchura L. Reduces la anchura a la mitad. ¿Qué ocurre con la energía del estado fundamental?
- Se duplica | La dependencia es con 1/L², no con 1/L.
+ Se hace cuatro veces mayor | Correcto. La mitad de la anchura obliga a la onda a curvarse cuatro veces más.
- Queda igual | El tamaño de la caja aparece en la fórmula.
? ¿Qué representa |ψ(x)|²?
- La carga del electrón extendida por el espacio | El electrón siempre se detecta entero.
+ La densidad de probabilidad de hallar el electrón en x | Sí, es la regla de Born.
- La energía del electrón en x | La energía es la misma en todos los puntos.
? Dos pozos iguales se acercan. ¿Qué se ve en los niveles de energía?
+ Cada nivel se divide en dos, y la separación crece con la cercanía | Exacto. Es el mismo mecanismo del enlace químico y de las bandas.
- Todos los niveles suben juntos | Uno de los dos baja, y por eso existe el enlace.
- Nada, porque hay una pared en medio | La onda atraviesa la pared por efecto túnel.
:::
