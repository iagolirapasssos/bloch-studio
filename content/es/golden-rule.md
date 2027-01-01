---
lead: Ilumina un semiconductor y los electrones saltan de una banda a otra. ¿A qué ritmo? Una sola fórmula, tan útil que Fermi la llamó de oro, responde a esa pregunta y a todas las parecidas.
- calcular la probabilidad de una transición provocada por una perturbación
- deducir y aplicar la regla de oro
- decir cuándo vale y cuándo falla
- usar reglas de selección
---
## Una perturbación que se enciende

El estado empieza en $|i\rangle$, un autoestado de $\hat H_0$. En $t = 0$ aparece $\hat V(t)$. Quita del estado las fases que ya conoces, escribiendo $|\psi(t)\rangle = \sum_n c_n(t)\,e^{-iE_nt/\hbar}|n\rangle$. Sin perturbación, los $c_n$ están quietos. Con ella, se mueven despacio: es la [[interaction-picture]] [@zw806c4].

En primer orden, la amplitud de llegar a $|f\rangle$ es

:::eq first-amplitude

Léelo como una transformada de Fourier: **la perturbación solo provoca un salto de energía $\hbar\omega_{fi}$ si tiene esa frecuencia dentro**. Un fotón de luz roja, de 1,9 eV, no arranca un electrón a través de un gap de 3 eV, y más luz no cambia eso. Solo un láser muy intenso lo logra, sumando dos fotones, y eso ya es segundo orden.

## De una probabilidad a un ritmo

Para una perturbación constante, la integral da $P_{fi} = \dfrac{4|V_{fi}|^2}{(E_f - E_i)^2}\sin^2\dfrac{(E_f - E_i)t}{2\hbar}$. Para un único estado final, eso solo oscila. Pero un sólido ofrece una multitud de estados finales, tan juntos que se cuentan con una densidad $\rho(E)$. Suma sobre todos, y la oscilación se vuelve un crecimiento constante:

:::eq golden-eq

:::deep La suma que se vuelve una recta
La función $\sin^2(xt/2\hbar)/x^2$, con $x = E_f - E_i$, es un pico en $x = 0$, de altura $t^2/4\hbar^2$ y anchura del orden de $2\pi\hbar/t$. El área crece solo con $t$: la integral vale $\pi t/2\hbar$.

Si $\rho$ y $|V_{fi}|^2$ varían poco dentro del pico, salen de la integral. Queda $4|V_{fi}|^2\rho\cdot\pi t/2\hbar = (2\pi/\hbar)|V_{fi}|^2\rho\,t$. Divide entre $t$ y está listo.
:::

La fórmula tiene tres ingredientes, y cada uno responde a una pregunta. **$|V_{fi}|^2$**: ¿la perturbación une los dos estados? **$\rho$**: ¿hay adónde ir? **$E_f = E_i$** (o $E_i \pm \hbar\omega$, si oscila): ¿cuadra la energía?

## Un nivel que se deshace

:::sim golden

Aquí la cuenta exacta es posible: un nivel unido a otros 121 es una matriz $122 \times 122$. La probabilidad de seguir en el nivel cae como $e^{-\Gamma t}$, y la regla de oro acierta $\Gamma$. Fíjate en los tres regímenes. Al principio de todo, la caída es cuadrática, y no exponencial. Después viene la exponencial. Mucho más tarde, a partir de $t = 2\pi\hbar/\delta$, **el estado vuelve en parte**, porque los niveles están igualmente espaciados y las fases casi se reencuentran. Con un continuo de verdad, $\delta \to 0$ y la vuelta nunca llega. Así es como una ecuación que no distingue pasado de futuro produce algo que parece irreversible.

:::check
Con $v = 0{,}07$ y $\delta = 0{,}1$ (y $\hbar = 1$), $\Gamma = 2\pi \times 0{,}0049/0{,}1 = 0{,}308$, la vida es $3{,}25$ y la vuelta empieza en $62{,}8$.
:::

Un estado que vive $\tau = 1/\Gamma$ no tiene energía exacta: su línea tiene anchura $\hbar\Gamma$. Por eso las bandas medidas por fotoemisión están borrosas, y la anchura del borrón dice cuánto tiempo vive el electrón en ese estado.

## Luz y reglas de selección

Una onda de luz visible mide cientos de nanómetros, y un átomo, décimas. Para el átomo, el campo es uniforme, $\hat V = -\hat{\mathbf{d}}\cdot\mathbf{E}(t)$, con $\hat{\mathbf{d}} = -e\hat{\mathbf{r}}$. Todo depende de $\langle f|\hat{\mathbf{r}}|i\rangle$, y la simetría anula casi todos esos números [@zw806c4]:

- **Paridad.** $\hat{\mathbf{r}}$ cambia de signo en la inversión. Los dos estados deben tener paridades opuestas.
- **Momento angular.** $\Delta\ell = \pm1$ y $\Delta m = 0, \pm1$: el fotón lleva una unidad.
- **Momento cristalino.** El fotón casi no tiene momento, y el salto entre bandas es vertical en el diagrama.

Por eso el 2s del hidrógeno, que no puede caer al 1s con un solo fotón, vive cerca de una décima de segundo, y el 2p, 1,6 nanosegundos. Y por eso el silicio, de gap indirecto, es un pésimo emisor de luz.

:::steps La vida del 2p del hidrógeno
1. La emisión espontánea tiene el ritmo $A = \dfrac{\omega^3 d^2}{3\pi\varepsilon_0\hbar c^3}$, con $d = e\,|\langle1s|\mathbf{r}|2p\rangle|$.
? Es la regla de oro en la que los estados finales son los modos de la luz.
2. La integral de los orbitales da $|\langle1s|z|2p_z\rangle| = \dfrac{2^{15/2}}{3^5}a_0 = 0{,}745\,a_0$.
? Solo contribuye la componente $z$, por simetría.
3. $\hbar\omega = 10{,}2\ \mathrm{eV}$, $\omega = 1{,}55\times10^{16}\ \mathrm{s^{-1}}$ y $d = 6{,}3\times10^{-30}\ \mathrm{C\,m}$ dan $A = 6{,}3\times10^8\ \mathrm{s^{-1}}$.
? La vida es $1/A = 1{,}6\ \mathrm{ns}$ [@wiese2009].
:::

:::care Cuando falla la regla de oro
Pide un término medio en el tiempo: lo bastante largo para que el pico sea estrecho, lo bastante corto para que el estado inicial no se haya vaciado. Y pide muchos estados finales. Para **dos** niveles, usa Rabi: no hay ritmo, hay un vaivén [@zw805two].
:::

## Ejercicios

1. Si la densidad de estados finales se triplica y el elemento de matriz cae a la mitad, ¿qué pasa con el ritmo?
2. ¿Qué transiciones permite el dipolo: 3d → 2p, 3d → 2s, 3p → 3s, 2p → 2p?
3. Un electrón en un metal se dispersa cada 30 fs. ¿Cuál es la anchura en energía de su estado?

:::deep Respuestas
1. Cae a $3/4$ de su valor.
2. 3d → 2p y 3p → 3s, con $\Delta\ell = -1$. Las otras tienen $\Delta\ell = -2$ y $0$.
3. $\hbar/\tau = 0{,}658/30 = 22\ \mathrm{meV}$.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué la probabilidad total crece en línea recta con el tiempo, si cada estado final solo oscila?
- Porque la perturbación aumenta | Es constante.
+ Porque el pico en energía sube con t² y se estrecha con 1/t, y el área crece con t | Correcto. Es la suma sobre muchos estados la que crea el ritmo.
- Porque la energía no se conserva | Se conserva cada vez mejor con el tiempo.
? Una luz tiene energía de fotón menor que el gap. ¿Qué pasa si duplicas la intensidad?
+ Sigue sin absorción de un fotón | Eso es. Falta frecuencia, no fuerza.
- La absorción se duplica | El doble de cero es cero.
- Pasa a absorber la mitad | El gap no es un umbral de intensidad.
? Un pico de emisión se volvió el doble de ancho. ¿Qué sugiere eso?
- El estado vive ahora el doble | Anchura y vida van al revés.
- El gap se duplicó | Eso lo diría la posición del pico.
+ El estado vive ahora la mitad del tiempo | Sí, si la anchura viene de la vida del estado.
:::
