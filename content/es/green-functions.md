---
lead: Hasta aquí cada problema tuvo su truco. Ahora viene el método: resuelve una vez para una fuente puntual, con los bordes que interesan, y todo lo demás se vuelve una suma. La misma idea sirve para la electrostática, para las ondas y para los electrones de un sólido.
- construir la función de Green de un problema
- usar armónicos esféricos para separar fuente y observador
- entender de dónde viene la condición de causalidad
- reconocer funciones de Green en mecánica cuántica
---
## Una fuente cada vez

La ecuación de Poisson es lineal. Una distribución de carga es una suma de puntos, y la respuesta es la suma de las respuestas. La [[green-function]] es la respuesta a un solo punto [@jacksonbook; @zangwill]:

:::eq green-def

En el espacio vacío, es $G_0 = \dfrac{1}{4\pi|\mathbf{r} - \mathbf{r}'|}$, la ley de Coulomb. Con bordes, súmale una solución de Laplace que acierte el valor en la superficie. Es exactamente la carga imagen de {ch:boundary-problems}. Con la función en la mano, las cargas y las tensiones entran en una sola fórmula:

:::eq green-sol

:::deep De dónde viene la fórmula
Del teorema de Gauss aplicado a $\varphi\nabla G - G\nabla\varphi$. El volumen da $\int(\varphi\nabla^2G - G\nabla^2\varphi) = -\varphi(\mathbf{r}) + \tfrac{1}{\varepsilon_0}\int G\rho$. La superficie da $\oint(\varphi\,\partial_nG - G\,\partial_n\varphi)$, y el segundo término desaparece porque $G = 0$ en ella. Con otra condición, $\partial_nG$ constante en el borde, la fórmula usa el campo en la superficie en vez del potencial. Es la de Neumann.
:::

Tiene una simetría útil: $G(\mathbf{r}, \mathbf{r}') = G(\mathbf{r}', \mathbf{r})$. Cambiar de lugar la fuente y el detector no cambia la señal. Esa **reciprocidad** vale también para las antenas, y solo la rompen un campo magnético o materiales que cambian en el tiempo.

:::steps Un disco a V voltios en un plano a tierra
1. Para el semiespacio por encima de un plano, $G = \dfrac{1}{4\pi}\left(\dfrac{1}{|\mathbf{r} - \mathbf{r}'|} - \dfrac{1}{|\mathbf{r} - \mathbf{r}'_{\mathrm{im}}|}\right)$, con la imagen del otro lado.
? Se anula en el plano, como pide la condición.
2. En el plano, para un observador en el eje a la altura $z$, $-\dfrac{\partial G}{\partial n'} = \dfrac{z}{2\pi\,(s^2 + z^2)^{3/2}}$.
? $s$ es la distancia al centro del disco.
3. Sin cargas en el volumen, queda el borde: $\varphi(z) = V\displaystyle\int_0^a\frac{z\,s\,ds}{(s^2 + z^2)^{3/2}} = V\left(1 - \frac{z}{\sqrt{z^2 + a^2}}\right)$.
? El $2\pi$ del anillo cancela el del denominador.
4. Cerca del disco, $\varphi \to V$. Lejos, $\varphi \approx Va^2/2z^2$, el potencial de un dipolo.
? No hubo que calcular ninguna carga.
:::

## Separar fuente y observador

El potencial $1/|\mathbf{r} - \mathbf{r}'|$ mezcla los dos puntos. En coordenadas esféricas, se separa [@jacksonbook; @stratton]:

:::eq addition-eq

Para un observador lejos de todas las cargas, $r_> = r$ y $r_< = r'$, y sale la expansión en multipolos entera, con todos los términos:

$$\varphi(\mathbf{r}) = \frac{1}{\varepsilon_0}\sum_{lm}\frac{q_{lm}}{2l + 1}\,\frac{Y_{lm}(\theta, \varphi)}{r^{l+1}}, \qquad q_{lm} = \int Y_{lm}^*\,r'^{\,l}\,\rho(\mathbf{r}')\,d^3r'$$

Son $2l + 1$ números por orden: uno para la carga, tres para el dipolo, cinco para el cuadrupolo. La misma fórmula calcula la repulsión entre dos electrones en un átomo, y por ella aparecen las integrales de Slater y los parámetros del campo cristalino en los códigos de estructura electrónica.

## Ondas, y el sentido del tiempo

Para fuentes que oscilan, la ecuación es la de Helmholtz, $\left(\nabla^2 + \omega^2/c^2\right)G_\omega = -\delta^3(\mathbf{r})$. Tiene dos soluciones con simetría esférica, $e^{+ikr}/4\pi r$ y $e^{-ikr}/4\pi r$. La primera es una onda que sale de la fuente. La segunda llega a ella desde todos lados, ajustada de antemano. Elegir la primera es imponer la [[causality]]:

:::eq green-ret

Las ecuaciones de Maxwell no distinguen pasado y futuro. Quienes distinguen son las condiciones iniciales: nunca vemos ondas converger solas hacia una lámpara apagada. En la cuenta, la elección aparece como un trocito imaginario en la frecuencia, $\omega \to \omega + i0^+$. El mismo $i0^+$ está en toda la teoría de muchos cuerpos.

## Modos, densidad de estados y electrones

Si el operador tiene autofunciones $u_n$ con autovalores $\lambda_n$, la función de Green es

$$G(\mathbf{r}, \mathbf{r}'; \lambda) = \sum_n\frac{u_n(\mathbf{r})\,u_n^*(\mathbf{r}')}{\lambda_n - \lambda}$$

Sus polos son los autovalores. Cambia el operador por el hamiltoniano y tienes $(E - \hat H)^{-1}$, salvo el signo: la función de Green de la mecánica cuántica. Su parte imaginaria en el punto $\mathbf{r} = \mathbf{r}'$ cuenta los estados en esa energía y en ese lugar. Para electrones, es la densidad local de estados que mide el microscopio de efecto túnel. Para la luz, es la que decide con qué rapidez emite un átomo, en {ch:light-quanta}.

La función también convierte una ecuación diferencial en una integral. Un objeto con $\varepsilon_r(\mathbf{r})$ dispersa una onda $\psi_0$ así, para un campo escalar:

$$\psi = \psi_0 + \int G_\omega(\mathbf{r} - \mathbf{r}')\,\frac{\omega^2}{c^2}\left[\varepsilon_r(\mathbf{r}') - 1\right]\psi(\mathbf{r}')\,d^3r'$$

Cambiar $\psi$ por $\psi_0$ dentro de la integral es la aproximación de Born. Repetir el cambio da la serie entera, que se dibuja con diagramas. Es el primer paso de la teoría de dispersión, de la luz a los rayos X de {ch:diffraction}.

:::care El valor en el propio punto
$G$ explota en $\mathbf{r} = \mathbf{r}'$. Para la energía de una carga en su propio campo, eso es el infinito de {ch:electric-potential}. Para el campo vectorial, la singularidad depende incluso de la forma del volumen excluido. Quien programa ecuaciones integrales pasa buena parte del tiempo en ese punto.
:::

## Ejercicios

1. Halla la función de Green de $-d^2/dx^2$ en $[0, L]$ con $G = 0$ en los extremos.
2. Muestra, con la fórmula del borde, que el potencial en el centro de una esfera sin cargas es la media en la superficie.
3. En dos dimensiones, ¿cuál es la función de Green del laplaciano?

:::deep Respuestas
1. $G = x_<(L - x_>)/L$. Es la forma de una cuerda sujeta por los extremos, estirada en un punto.
2. Con la fuente en el centro, $G = (1/r - 1/R)/4\pi$, y $-\partial_rG = 1/4\pi R^2$ es igual en toda la superficie.
3. $-\ln|\mathbf{r} - \mathbf{r}'|/2\pi$. Es el potencial de un hilo.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué cambia en la función de Green cuando cambias las cargas?
- Todo | Es la respuesta a una carga de tamaño 1.
+ Nada | Correcto. Depende del operador y de los bordes.
- Solo la parte lejana | Ni siquiera esa.
? ¿Por qué se elige $e^{+ikr}$, con $e^{-i\omega t}$?
- Porque la otra no resuelve la ecuación | Las dos la resuelven.
+ Porque describe ondas que salen de la fuente | Eso es. Es la causalidad.
- Porque es menor lejos | Las dos caen como $1/r$.
? Los polos de una función de Green, vista como función de la energía, son
+ los autovalores del operador | Sí. Así se hallan niveles y cuasipartículas.
- las posiciones de las cargas | Esas son singularidades en el espacio.
- errores de la aproximación | Son la física.
:::
