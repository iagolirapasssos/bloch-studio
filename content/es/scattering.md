---
lead: ¿Por qué el vidrio es transparente, el cielo azul, la nube blanca y el oro en polvo rojo? Son cuatro respuestas a una sola pregunta: qué hacen los electrones cuando la luz los sacude, y adónde va la energía.
- calcular la permitividad de electrones ligados
- usar la causalidad para unir absorción y refracción
- aplicar el teorema óptico
- pasar de Rayleigh a Mie y a los plasmones
---
## Electrones en muelles

Sujeta un electrón a un muelle, con un poco de fricción, y empújalo con la luz: $m\ddot x = -m\omega_0^2x - m\gamma\dot x - eE_0e^{-i\omega t}$. Oscila a la frecuencia de la luz, con retraso, y se vuelve un dipolo. Sumando $N$ de ellos por volumen [@jacksonbook; @bohrenhuffman]:

:::eq lorentz-eps

:::sim emlorentz

- **Por debajo de la resonancia**, los electrones acompañan al campo y $\varepsilon_r > 1$. El índice crece con la frecuencia: el azul se desvía más que el rojo en un prisma.
- **En la resonancia**, la energía entra en el muelle y se vuelve calor o luz dispersada.
- **Justo por encima**, oscilan al revés, $\varepsilon_r$ se vuelve negativo y la luz no entra: el material refleja.
- **Muy por encima**, son demasiado pesados para seguirla, y todo queda transparente con $\varepsilon_r \approx 1 - \omega_p^2/\omega^2$.

Pon $\omega_0 = 0$ y tienes un metal, con reflexión hasta $\omega_p$. Un sólido real es una suma de muchos muelles, uno por cada transición entre bandas. El modelo es clásico, y la mecánica cuántica da la misma fórmula, con la fuerza de cada muelle calculada.

## La causa antes que el efecto

La polarización de ahora depende del campo de antes, y nunca del de después: $\mathbf{P}(t) = \varepsilon_0\displaystyle\int_0^\infty\chi(\tau)\,\mathbf{E}(t - \tau)\,d\tau$. Solo eso. Entonces $\chi(\omega) = \displaystyle\int_0^\infty\chi(\tau)\,e^{i\omega\tau}\,d\tau$ es una suma solo sobre $\tau > 0$, y sigue siendo finita si $\omega$ gana una parte imaginaria positiva, porque $e^{-\omega''\tau}$ ayuda. Una función analítica en la mitad superior del plano complejo tiene la parte real y la imaginaria atadas [@toll1956]:

:::eq kk-eq

Es la [[causality]] vista en el espectro. Consecuencias:

- Ningún material puede retrasar la luz sin absorber en alguna frecuencia.
- Quien mide la absorción en toda la gama calcula el índice, y viceversa. Los puntos de la simulación de arriba se hicieron así.
- El área total de la absorción es fija, y cuenta los electrones:

$$\int_0^\infty\omega\,\varepsilon''(\omega)\,d\omega = \frac{\pi}{2}\,\omega_p^2$$

:::care En toda la gama
La integral va de cero a infinito, y las medidas, no. Lo que falta se completa con modelos, y el error de los extremos contamina el resultado. Desconfía de un índice obtenido por Kramers-Kronig en una ventana estrecha.
:::

## Sección eficaz y la sombra

La potencia dispersada, dividida entre la intensidad que llega, es la [[cross-section]]. Para un electrón libre, es la de Thomson, $\sigma_T = \dfrac{8\pi}{3}r_e^2 = 6{,}65\times10^{-29}\ \mathrm{m^2}$. Para un objeto cualquiera, la energía que falta en el haz debe salir de la interferencia entre la onda que llega y la dispersada hacia delante:

:::eq optical-thm

Vale para la luz, los electrones y el sonido, y es conservación de la energía, sin aproximación. Una esfera enorme y opaca tiene una sección de extinción igual a **dos** veces su sombra: una parte absorbida o reflejada, y otra igual desviada por la difracción en el borde.

## Rayleigh: el cielo

:::steps Una esfera mucho menor que la onda
1. Siente un campo casi uniforme, y gana el dipolo de {ch:dielectrics}: $\mathbf{p} = 4\pi\varepsilon_0a^3\,\dfrac{m^2 - 1}{m^2 + 2}\,\mathbf{E}$.
? $m$ es el índice, y $\varepsilon_r = m^2$.
2. El dipolo oscila y emite $P = \dfrac{\mu_0\omega^4|p|^2}{12\pi c}$.
? Es la potencia de {ch:radiation}, en la media del tiempo.
3. Divide entre la intensidad: $\sigma_s = \dfrac{P}{\varepsilon_0cE_0^2/2}$.
? El campo se cancela, y queda un área.
:::

:::eq rayleigh-eq

El azul, en 450 nm, se dispersa $(650/450)^4 = 4{,}4$ veces más que el rojo, en 650 nm [@rayleigh1899; @fey132]. El cielo es azul, y el Sol poniente, que perdió el azul por el camino, es rojo. Y el volumen entra al cuadrado: una gota con el doble de radio dispersa 64 veces más.

Un cristal perfecto, en cambio, casi no dispersa luz visible: las contribuciones de átomos vecinos se cancelan en todas las direcciones, menos hacia delante. El aire dispersa porque sus moléculas están al azar.

## Mie: la nube

Cuando la esfera llega al tamaño de la onda, hay que resolver Maxwell por completo. Gustav Mie lo hizo en 1908, expandiendo los campos en armónicos esféricos vectoriales [@mie1908; @bohrenhuffman]:

:::sim emmie

Empieza con 0,05 μm: la curva se pega a la recta discontinua, y el azul se dispersa 4,3 veces más. Con 0,5 μm, la razón cae a 2 y la luz va casi toda hacia delante. Por encima de unos micrómetros, la eficiencia oscila alrededor de 2 y el color desaparece. Una nube es blanca porque sus gotas miden diez micrómetros.

## Plasmones: el vitral

El factor $(\varepsilon_r - 1)/(\varepsilon_r + 2)$ explota cuando $\varepsilon_r = -2$. Un dieléctrico nunca llega ahí; un metal, sí. Los electrones de la esfera entera oscilan juntos: es un [[plasmon]]. En el modelo de Drude sin pérdidas, eso ocurre en $\omega_p/\sqrt3$. En el oro, los electrones d cambian la cuenta y llevan la resonancia cerca de 520 nm, en el verde: partículas de decenas de nanómetros vuelven rojo el vidrio [@johnsonchristy; @novotny].

En una superficie plana de metal con aire, la onda atada tiene

$$k = \frac{\omega}{c}\sqrt{\frac{\varepsilon_r}{\varepsilon_r + 1}}$$

Para $\varepsilon_r < -1$, $k$ es mayor que el de la luz libre: el campo queda más apretado que la longitud de onda y decae hacia los dos lados. Eso permite sensores que notan una sola capa de moléculas. El precio es la absorción del metal, que mata la onda en micrómetros.

## Ejercicios

1. Muestra que, muy por encima de todas las resonancias, Kramers-Kronig da la regla de la suma.
2. Un material tiene una única línea de absorción estrecha en $\omega_0$. Halla $\varepsilon'(0)$.
3. La fórmula de Rayleigh con $m$ real dice que hay dispersión, y $f(0)$ calculado con ella es real. ¿Dónde está el error?

:::deep Respuestas
1. Para $\omega$ enorme, $\varepsilon' \to 1 - \tfrac{2}{\pi\omega^2}\int\omega'\varepsilon''d\omega'$, que debe ser igual a $1 - \omega_p^2/\omega^2$.
2. $1 + \omega_p^2/\omega_0^2$: el valor estático es la suma de las absorciones, pesada por $1/\omega$.
3. Al dipolo le falta la reacción de su propia radiación, que da a la polarizabilidad una pequeña parte imaginaria, de orden $k^3\alpha^2$. Con ella, el teorema óptico cierra.
:::

## Prueba lo que quedó

:::quiz
? Una película es perfectamente transparente en todas las frecuencias. Su índice es
- el que se quiera | Kramers-Kronig no lo permite.
+ 1 | Correcto. Sin absorción en ninguna parte, $\varepsilon'$ es 1.
- infinito | La integral es cero.
? ¿Qué cambia más cuando partículas de 50 nm se juntan en granos de 5 μm?
+ La dispersión pierde el color y va hacia delante | Eso es. Es el paso de Rayleigh a Mie.
- La luz deja de dispersarse | Los granos grandes dispersan bastante.
- El índice del material | Es el mismo.
? El color rojo de un vitral con oro viene
- del color del oro macizo | El oro macizo es amarillo.
+ de una oscilación colectiva que absorbe y dispersa el verde | Correcto. Es el plasmón.
- de impurezas de hierro | El vidrio común con hierro es verde.
:::
