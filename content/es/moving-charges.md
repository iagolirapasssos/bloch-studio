---
lead: Una carga casi tan rápida como la luz, al tomar una curva, enciende un faro delante de sí. Con ese faro se ve la estructura de las proteínas y de los cristales. Y la pregunta que queda, qué le hace la luz emitida a la propia carga, la teoría clásica nunca la respondió del todo.
- usar los campos de Liénard-Wiechert
- explicar por qué la radiación apunta hacia delante
- estimar la potencia y el color de la luz de un sincrotrón
- decir qué tiene de malo la fuerza de Abraham-Lorentz
---
## El retraso de una fuente que corre

Pon una carga puntual en los potenciales retardados. Parece que bastaría con dividir entre $R$, pero la carga avanza mientras sale la señal, y un observador situado delante recibe comprimido lo que ella emitió en un tiempo mayor: $\dfrac{dt}{dt_r} = 1 - \hat{\mathbf{n}}\cdot\boldsymbol\beta$. Ese factor entra en todo [@fey221; @jacksonbook]:

:::eq lw-eq

- El primer término solo depende de la velocidad y cae como $1/R^2$. Es el campo aplanado de {ch:relativity-em}.
- El segundo solo existe con aceleración y cae como $1/R$. Es la radiación.

Los dos tienen el denominador $(1 - \hat{\mathbf{n}}\cdot\boldsymbol\beta)^3$, que se vuelve minúsculo cuando la carga viene hacia ti. Todo se concentra en un cono de media abertura $1/\gamma$.

:::sim emsynch

Sube la velocidad despacio. Al 50% de $c$ el lóbulo ya se inclina hacia delante. Al 99%, es una aguja.

La potencia total es la fórmula de Larmor con la relatividad dentro:

:::eq lienard-eq

Para la misma aceleración, $P_\parallel \propto \gamma^6\dot v^2, \qquad P_\perp \propto \gamma^4\dot v^2$. Pero la comparación justa es con la misma **fuerza**. Entonces gana la curva, por un factor $\gamma^2$: en un acelerador recto de electrones casi no hay pérdida, y en un anillo domina el diseño.

## Luz sincrotrón

:::steps El color de la luz de un anillo
1. El cono de abertura $1/\gamma$ barre al observador mientras la carga avanza durante $\Delta t_r \approx \dfrac{2\rho}{\gamma c}$.
? El faro gira con ella, en una curva de radio $\rho$ [@fey134].
2. Para el observador, ese tiempo se comprime: $\Delta t = (1 - \beta)\,\Delta t_r \approx \dfrac{1}{2\gamma^2}\cdot\dfrac{2\rho}{\gamma c} = \dfrac{\rho}{\gamma^3c}$.
? Con $1 - \beta \approx 1/2\gamma^2$.
3. Un pulso de esa duración contiene frecuencias hasta $\omega \sim \gamma^3c/\rho$.
? Es la anchura de Fourier. El cálculo completo, de Julian Schwinger, da el factor 3/2 [@schwinger1949].
:::

:::eq synch-eq

:::check
Un anillo de 3 GeV, como el Sirius, en Campinas, Brasil, tiene $\gamma \approx 5900$. En un imán con radio de curva de 10 m, la energía crítica es 6,0 keV, rayos X con longitud de onda cercana a la distancia entre átomos. Si la vuelta entera tuviera ese radio, cada electrón perdería 0,72 MeV por vuelta. Con 100 mA circulando, serían 72 kW de luz, repuestos por las cavidades de {ch:waveguides}.
:::

La luz se vio por primera vez en 1947, en una máquina de General Electric con tubo transparente [@elder1947]. De molestia pasó a ser el propósito. En los anillos modernos, filas de imanes alternados, los onduladores, hacen serpentear al electrón con período $\lambda_u$. Las ondas de cada curva se suman en fase cuando

$$\lambda = \frac{\lambda_u}{2\gamma^2}\left(1 + \frac{K^2}{2}\right)$$

con $K$ una medida de la fuerza de los imanes. Con $\lambda_u = 2\ \mathrm{cm}$, $K = 1$ y 3 GeV, sale 0,44 nm. La [[synchrotron-radiation]] también es un problema: calienta las cámaras de vacío y arranca gas de las paredes [@suetsugu].

## La carga siente su propia luz

Si la luz se lleva energía, algo frena la carga. ¿Qué fuerza es? Para velocidades bajas, la conservación de la energía en promedio pide $m\tau_0\ddot{\mathbf{v}}$, la fuerza de Abraham-Lorentz:

:::eq ll-eq

Es la única fuerza fundamental con la derivada de la aceleración, y da soluciones absurdas. Sin ninguna fuerza externa, $\dot{\mathbf{v}} = \dot{\mathbf{v}}_0\,e^{t/\tau_0}$: la carga se dispara sola. Si prohíbes esas soluciones, la carga empieza a moverse un tiempo $\tau_0$ **antes** de que llegue la fuerza.

El problema tiene su raíz en la carga puntual. Haz la cuenta con una bolita de radio $a$, sumando la fuerza de cada trozo sobre los otros [@fey228]. El primer término es una masa, $m_{\mathrm{em}} \sim \dfrac{e^2}{4\pi\varepsilon_0ac^2}$, infinita cuando $a \to 0$. El segundo es el de Abraham-Lorentz y no depende de $a$. Los siguientes desaparecen. Dirac rehízo la deducción con la relatividad en 1938 y absorbió el infinito en la masa medida [@dirac1938]. Las soluciones que se disparan siguieron ahí.

La salida moderna es reconocer que la ecuación ya era una aproximación. Como la corrección es pequeña, se puede usar $m\dot{\mathbf{v}} \approx \mathbf{F}_{\mathrm{ext}}$ dentro de ella. El resultado es la ecuación de Landau y Lifshitz, sin disparos ni premoniciones [@landaufields; @griffiths2010]. En 2009, Samuel Gralla, Abraham Harte y Robert Wald dedujeron la corrección con rigor, a partir de un cuerpo extenso que encoge junto con su carga y su masa. Concluyen que la forma reducida es la que se justifica [@gralla2009].

## Medir la reacción

La [[radiation-reaction]] es minúscula en campos comunes. Compite con la fuerza de Lorentz cuando $\gamma E$ se acerca al campo crítico de la electrodinámica cuántica, $E_c = \dfrac{m_e^2c^3}{e\hbar} = 1{,}3\times10^{18}\ \mathrm{V/m}$. En 2018, dos experimentos lanzaron electrones de cientos de MeV a 2 GeV contra pulsos de láser intensos y vieron que los electrones salían con menos energía [@cole2018; @poder2018]. Los datos de Jason Cole y colegas son compatibles con una descripción con correcciones cuánticas y la favorecen, pero con poca significancia estadística. Hay una razón para esperarlas: la teoría clásica deja que el electrón emita fotones con más energía de la que tiene. Distinguir bien los modelos sigue siendo un problema abierto.

## Ejercicios

1. Muestra que la fórmula de Liénard da $\gamma^4$ en la curva y $\gamma^6$ en la frenada.
2. ¿Por qué se usan protones, y no electrones, en los anillos de mayor energía?
3. Estima $\tau_0c$ para el electrón y compáralo con el radio clásico.

:::deep Respuestas
1. Perpendicular: $\dot\beta^2(1 - \beta^2) = \dot\beta^2/\gamma^2$. Paralelo: el producto vectorial es cero.
2. La pérdida va como $\gamma^4$. Con la misma energía, $\gamma$ es 1836 veces menor, y la pérdida, $10^{13}$ veces.
3. $\tau_0c = 1{,}9\times10^{-15}\ \mathrm{m}$, dos tercios del radio clásico. Mucho antes de esa escala ya manda la mecánica cuántica: la longitud de Compton reducida es 200 veces mayor.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué la luz de un sincrotrón llega en pulsos mucho más cortos que el tiempo de la curva?
- Porque los imanes pulsan | Son constantes.
+ Porque el cono es estrecho y la carga corre casi junto a la luz que emite | Correcto. Sale el factor $\gamma^{-3}$.
- Porque los electrones son pequeños | El tamaño no entra.
? La solución que se dispara, $e^{t/\tau_0}$, muestra que
- las cargas libres se aceleran solas | Nunca se ha visto eso.
+ la ecuación de Abraham-Lorentz se usó fuera de su validez | Eso es. La corrección debería ser pequeña.
- la energía no se conserva | El error es de la ecuación, y no de la naturaleza.
? Duplicar la energía de los electrones en un anillo del mismo radio multiplica la energía perdida por vuelta por
- 4 | Crece más deprisa.
- 8 | Eso es la energía de los fotones.
+ 16 | Correcto: $\gamma^4$.
:::
