---
lead: Una corriente constante tiene un campo que la acompaña. Una corriente que cambia suelta parte del campo, y esa parte nunca vuelve. Aquí se ve por qué funciona toda antena, por qué el átomo clásico moriría en un instante y por qué la radio llega tan lejos.
- escribir potenciales con el retraso de la luz
- separar el campo cercano del campo que se suelta
- usar la fórmula de Larmor
- calcular la potencia de una antena pequeña
---
## El pasado, visto desde aquí

En el calibre de Lorenz, las ecuaciones de Maxwell se vuelven cuatro ecuaciones de onda iguales, como $\left(\nabla^2 - \dfrac{1}{c^2}\dfrac{\partial^2}{\partial t^2}\right)\varphi = -\dfrac{\rho}{\varepsilon_0}$. Con la función de Green causal de {ch:green-functions}, la solución es inmediata [@fey221; @jacksonbook]:

:::eq retarded-eq

Son las fórmulas de la electrostática y la magnetostática, con un cambio: cada trozo de la fuente se ve como era cuando la luz salió de él. El Sol que ves es el de hace ocho minutos.

:::care No pongas el retraso en Coulomb y Biot-Savart
El retraso entra en los **potenciales**. Al derivarlos, la derivada también actúa sobre $t_r$, y surgen términos nuevos, con $\dot\rho$ y $\dot{\mathbf{J}}$. Son los que dan la radiación. Quien pone $t_r$ directamente en la ley de Coulomb los pierde.
:::

## El dipolo que oscila

Una fuente mucho menor que la longitud de onda se resume, en primer orden, en su dipolo eléctrico.

:::steps Del dipolo a la potencia
1. Para una fuente pequeña, $\int\mathbf{J}\,d^3r' = \dot{\mathbf{p}}$, y $\mathbf{A} = \dfrac{\mu_0}{4\pi r}\,\dot{\mathbf{p}}(t - r/c)$.
? Sale de la conservación de la carga. El retraso dentro de la fuente se desprecia.
2. Lejos, solo interesa lo que cae como $1/r$. La derivada debe actuar en el retraso: $\mathbf{B} = \nabla\times\mathbf{A} \approx \dfrac{\mu_0}{4\pi cr}\,\ddot{\mathbf{p}}\times\hat{\mathbf{n}}$.
? Derivar el $1/r$ daría $1/r^2$, que desaparece con la distancia.
3. $\mathbf{E} = c\,\mathbf{B}\times\hat{\mathbf{n}}$, y la energía que pasa por área es $EB/\mu_0$, proporcional a $\sin^2\theta/r^2$.
? El $1/r^2$ cancela el área de la esfera: la misma energía pasa por todas ellas. Eso quiere decir "se suelta".
4. Sumando en todas las direcciones, $\displaystyle\int\sin^2\theta\,d\Omega = \dfrac{8\pi}{3}$.
? Y sale la potencia total.
:::

:::eq dipole-rad

:::sim emdipole

Cerca del centro las líneas salen de una punta y entran en la otra, como en un dipolo estático, y la energía va y viene. Más lejos, se cierran sobre sí mismas y parten. El campo completo de un dipolo que oscila muestra las dos partes:

$$\mathbf{E} = \frac{1}{4\pi\varepsilon_0}\left\{\frac{k^2}{r}\left(\hat{\mathbf{n}}\times\mathbf{p}\right)\times\hat{\mathbf{n}} + \left(\frac{1}{r^3} - \frac{ik}{r^2}\right)\left[3\hat{\mathbf{n}}(\hat{\mathbf{n}}\cdot\mathbf{p}) - \mathbf{p}\right]\right\}e^{ikr}$$

Los términos se igualan en $r = 1/k = \lambda/2\pi$. Más cerca está el [[near-field]]. Una etiqueta de pago sin contacto, a 13,56 MHz, tiene $\lambda/2\pi = 3{,}5\ \mathrm{m}$: funciona a centímetros, en el campo cercano, sin emitir casi nada.

## Larmor, y el átomo que no debería existir

Para una sola carga, $\ddot{\mathbf{p}} = q\dot{\mathbf{v}}$:

:::eq larmor

Toda carga acelerada emite. Un electrón en órbita está acelerado, y por tanto debería perder energía y caer al núcleo. La cuenta da, para el hidrógeno, $t = \dfrac{a_0^3}{4r_e^2c} = 1{,}6\times10^{-11}\ \mathrm{s}$. Que la materia dure fue uno de los motivos para inventar la mecánica cuántica.

:::steps ¿Cuánto tiempo brilla un átomo?
1. Un electrón sujeto por un muelle pierde energía a un ritmo $\gamma = \tau_0\omega^2, \quad \tau_0 = \dfrac{e^2}{6\pi\varepsilon_0m_ec^3} = 6{,}3\times10^{-24}\ \mathrm{s}$.
? Divide la potencia de Larmor media entre $m\omega^2x_0^2/2$ [@fey132].
2. En la luz amarilla del sodio, $\omega \approx 3{,}2\times10^{15}\ \mathrm{rad/s}$, y $\gamma = 6{,}3\times10^{-24}\times(3{,}2\times10^{15})^2 = 6\times10^7\ \mathrm{s^{-1}}$.
? Son 16 ns.
3. La luz dura unos $5\times10^7$ radianes de oscilación, y la línea tiene esa anchura relativa, minúscula.
? El valor medido en el sodio también está cerca de 16 ns. No siempre la cuenta clásica acierta así: la versión cuántica, en {ch:light-quanta}, cambia la carga por amplitud por un elemento de matriz.
:::

## Antenas

En un trozo de hilo de longitud $\ell \ll \lambda$ con corriente $I_0\cos\omega t$, $\ddot p = \omega I_0\ell$. La potencia cabe en una resistencia equivalente:

:::eq rad-res

Para 3 cm y 300 MHz, $R_{\mathrm{rad}} = 80\pi^2\times(0{,}03)^2 = 0{,}71\ \Omega$. La resistencia del propio hilo y de los contactos puede ser parecida, y entonces la mitad de la potencia se vuelve calor. Por eso las antenas tienen, siempre que se puede, cerca de media onda: con ese tamaño la resistencia sube a 73 Ω, próxima a la de los cables.

Si el dipolo eléctrico es cero o no cambia, quedan el magnético y el cuadrupolo, con potencia menor por un factor del orden de $(\ell/\lambda)^2$. Para un átomo que emite luz, eso es un millón de veces menos. Por ese motivo se habla de transiciones prohibidas.

## Ejercicios

1. Una esfera cargada pulsa, cambiando de radio. ¿Emite?
2. Dos antenas iguales, a media onda una de otra, oscilan en fase. ¿En qué dirección no llega nada?
3. ¿Por qué la potencia de una antena corta crece como $\omega^2$, con la misma corriente, y la de un dipolo de amplitud fija como $\omega^4$?

:::deep Respuestas
1. No. Fuera de ella el campo es siempre el de una carga puntual. No hay radiación de monopolo.
2. A lo largo de la línea que las une: las ondas llegan con media onda de diferencia.
3. $\ddot p = \omega I\ell$ con corriente fija, y $\omega^2p_0$ con dipolo fijo. El cuadrado da $\omega^2$ y $\omega^4$.
:::

## Prueba lo que quedó

:::quiz
? El campo de radiación cae como $1/r$. ¿Por qué importa?
- Es más fuerte que el estático cerca de la fuente | Cerca, es al contrario.
+ La energía que pasa por una esfera no depende de su radio | Correcto. Se va para siempre.
- Viaja más deprisa | Todo viaja a $c$.
? ¿En qué dirección emite más una antena vertical?
- Hacia arriba | A lo largo de ella no sale nada.
+ Hacia los lados | Eso es: $\sin^2\theta$ es máximo a 90°.
- Igual en todas | Ningún dipolo hace eso.
? ¿Emite una carga con velocidad constante en el vacío?
+ No | Correcto. Vista desde ella, está en reposo.
- Sí, si es rápida | La velocidad no basta. En un material, por encima de la velocidad de la luz en él, está la luz de Cherenkov.
- Sí, poco | Es exactamente cero.
:::
