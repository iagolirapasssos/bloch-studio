---
lead: Exige que nadie pueda medir la fase absoluta de un electrón. De esa exigencia sale el campo electromagnético entero. Es la idea más fértil de la física del siglo XX, y empezó aquí.
- deducir las ecuaciones de Maxwell de una acción
- unir la simetría de calibre con la conservación de la carga
- explicar el efecto Aharonov-Bohm
- entender qué cambiarían los monopolos, la masa del fotón y los axiones
---
## Una acción para el campo

La mecánica cabe en una frase: la acción es estacionaria. Para un campo, la acción es la suma de una densidad $\mathcal{L}$ en el espacio y en el tiempo. Debe ser igual para todos los observadores y cuadrática en los campos, para que las ecuaciones sean lineales. Con esas condiciones, y sin cambiar de signo en el espejo, queda una posibilidad [@landaufields; @jacksonbook]:

:::eq em-action

:::steps La ley de Gauss sale de la acción
1. En tres dimensiones, $\mathcal{L} = \dfrac{\varepsilon_0}{2}E^2 - \dfrac{1}{2\mu_0}B^2 - \rho\varphi + \mathbf{J}\cdot\mathbf{A}$, con $\mathbf{E} = -\nabla\varphi - \partial_t\mathbf{A}$.
? Es la misma expresión, abierta en componentes.
2. Varía $\varphi$: $\dfrac{\partial\mathcal{L}}{\partial\varphi} = -\rho$ y $\dfrac{\partial\mathcal{L}}{\partial(\nabla\varphi)} = -\varepsilon_0\mathbf{E}$.
? La derivada de $\varepsilon_0E^2/2$ respecto a $\nabla\varphi$ trae un signo menos.
3. La ecuación de Euler-Lagrange es $\nabla\cdot(-\varepsilon_0\mathbf{E}) = -\rho$.
? Es $\nabla\cdot\mathbf{E} = \rho/\varepsilon_0$.
4. Variar $\mathbf{A}$ da la ley de Ampère con el término de Maxwell. Las otras dos ecuaciones ya valen porque los campos vienen de potenciales.
? El potencial $\varphi$ no tiene derivada en el tiempo en $\mathcal{L}$: no es una variable que oscila, sino un vínculo.
:::

## Calibre: la redundancia que manda

:::eq gauge-eq

Cambiar $\mathbf{A}$ y $\varphi$ así no cambia $\mathbf{E}$ ni $\mathbf{B}$. En la mecánica cuántica, la ecuación de Schrödinger también queda igual solo si la fase de la función de onda cambia a la vez, punto a punto. Hermann Weyl dio la vuelta al argumento en 1929: **exige** que la fase se pueda elegir libremente en cada punto, y tiene que existir un campo que compense la diferencia entre puntos vecinos [@jacksonokun]. Ese campo es $A^\mu$, y entra por el cambio $-i\hbar\nabla \;\to\; -i\hbar\nabla - q\mathbf{A}$.

La [[gauge-invariance]] es una redundancia de la descripción, y aun así tiene consecuencias duras:

- La acción solo es invariante si $\partial_\mu J^\mu = 0$. La carga se conserva por ella.
- El fotón no puede tener masa.
- La misma receta, con matrices en lugar de la fase, da las fuerzas nucleares fuerte y débil.

En un cristal, el cambio se vuelve la sustitución de Peierls de {ch:tb-beyond}: cada salto gana una fase.

## El potencial que se siente

Haz pasar un haz de electrones por los dos lados de un solenoide fino. El campo está todo dentro, y los electrones nunca lo tocan. Yakir Aharonov y David Bohm mostraron en 1959 que las franjas se mueven de todos modos [@aharonov1959]:

:::eq ab-eq

:::sim emab

El desplazamiento es periódico en $h/e = 4{,}14\times10^{-15}\ \mathrm{Wb}$. En 1986, el equipo de Akira Tonomura rodeó el flujo con un superconductor, para no dejar escapar ningún campo, y vio el efecto [@tonomura1986]. ¿Qué es físico, entonces? No es $\mathbf{A}$ en cada punto, que depende del calibre. Es su circulación en una vuelta cerrada. El campo $\mathbf{B}$ dice de menos; $\mathbf{A}$ dice de más; la fase alrededor de una curva dice lo justo. Es la misma estructura de la fase de Berry, en {ch:symmetry-berry}.

## Monopolos

¿Qué pasaría si existiera una carga magnética $g$? De ella saldría un flujo $g$, y ningún $\mathbf{A}$ sin defecto podría describirlo.

:::steps El argumento de Dirac
1. Un solenoide infinitamente fino trae el flujo $g$ hasta un punto y lo suelta ahí. Desde fuera, parece un [[magnetic-monopole]].
? Es la cuerda de Dirac.
2. La cuerda no debe poder observarse. Un electrón que la rodea gana la fase $\Delta\phi = \dfrac{qg}{\hbar}$.
? Es el efecto Aharonov-Bohm.
3. Esa fase debe ser un múltiplo de $2\pi$: $qg = nh$.
? Si no, las franjas delatarían la cuerda.
:::

Un solo monopolo en el universo explicaría por qué la carga eléctrica viene en múltiplos [@dirac1931]. Nadie ha encontrado uno. Pero hay imitaciones: en el hielo de espín, las excitaciones se comportan como cargas magnéticas que se mueven por la red, en los extremos de cuerdas de espines volteados [@castelnovo2008]. Ahí $\nabla\cdot\mathbf{B} = 0$ sigue valiendo; quien tiene manantiales es $\mathbf{H}$.

## ¿Y si el fotón tuviera masa?

:::eq proca-eq

El campo de una carga moriría más allá de una distancia $1/\mu_\gamma$, y la invariancia de calibre se perdería. El límite adoptado en la revisión de Alfred Goldhaber y Michael Nieto, a partir del campo magnético del viento solar, es de cerca de $10^{-18}\ \mathrm{eV}/c^2 \approx 2\times10^{-54}\ \mathrm{kg}$ [@goldhaber2010]. El alcance es mayor que la distancia de la Tierra al Sol.

Dentro de un superconductor, sin embargo, la ecuación es exactamente esa. El fotón gana masa por el condensado, y $1/\mu_\gamma$ es la longitud de London: el campo penetra solo decenas de nanómetros. Es el efecto Meissner de {ch:superconductivity}, y el mismo mecanismo que da masa a las partículas W y Z.

## El término que parecía inútil

Hay un invariante más posible, $\mathbf{E}\cdot\mathbf{B}$. Es una derivada total, y un coeficiente constante no cambia nada en las ecuaciones. Pero si el coeficiente cambia en el espacio, aparece física nueva [@wilczek1987]:

:::eq axion-eq

Xiao-Liang Qi, Taylor Hughes y Shou-Cheng Zhang mostraron que un aislante topológico tiene $\theta = \pi$, y el vacío, $\theta = 0$ [@qi2008]. En la superficie entre los dos, una vez abierto un gap magnético, corre una corriente Hall de medio cuanto. Un campo eléctrico induce magnetización, y la polarización de la luz reflejada gira un ángulo fijado por la constante de estructura fina, $\alpha = \dfrac{e^2}{2\varepsilon_0hc} \approx \dfrac{1}{137}$: del orden de $\tan\theta_F \sim \alpha = 7{,}3\ \mathrm{mrad}$. En 2016, Liang Wu y colegas midieron rotaciones cuantizadas de ese tamaño en películas de seleniuro de bismuto con luz de terahercios [@wu2016]. Un cristal en el laboratorio mide una constante de la naturaleza. En la física de partículas, un $\theta$ que oscila en el tiempo sería el axión, candidato a materia oscura.

## Ejercicios

1. ¿Qué flujo por una espira de 1 μm² desplaza las franjas un período? ¿Y qué campo?
2. Muestra que $\mathbf{E}\cdot\mathbf{B}$ es una derivada total.
3. En un superconductor el período del flujo es $h/2e$. ¿Qué dice eso sobre los portadores?

:::deep Respuestas
1. $h/e$, con $B = 4{,}1\ \mathrm{mT}$.
2. $\tfrac14F_{\mu\nu}\tilde F^{\mu\nu} = \tfrac12\partial_\mu(A_\nu\tilde F^{\mu\nu})$, porque $\partial_\mu\tilde F^{\mu\nu} = 0$.
3. Tienen carga $2e$: son los pares de Cooper.
:::

## Prueba lo que quedó

:::quiz
? En el efecto Aharonov-Bohm, ¿qué siente el electrón?
- El campo B que se filtra | En el experimento de 1986 estaba blindado.
+ La fase que el potencial acumula en una vuelta cerrada | Correcto. No depende del calibre.
- El valor de A en cada punto | Ese valor es una convención.
? ¿Por qué el fotón no tiene masa, en la teoría?
+ Un término de masa rompería la simetría de calibre | Eso es. En un superconductor, el condensado permite que aparezca.
- Porque viaja a $c$ | Eso es consecuencia.
- Porque se midió | Las medidas solo dan límites.
? Un aislante topológico con $\theta = \pi$ difiere del vacío
- en todo el volumen, en las ecuaciones de Maxwell | Un θ constante no aparece en ellas.
+ en la superficie, donde θ cambia | Correcto. Ahí surge la conductividad Hall de medio cuanto.
- en nada que se mida | La rotación de la luz se ha medido.
:::
