---
lead: Junta las ecuaciones de Maxwell en el vacío, sin carga ni corriente, y todavía tienen soluciones. Son campos que se sostienen solos y corren a 299 792 458 metros por segundo. Los llamamos luz.
- deducir la ecuación de onda
- describir la polarización de la luz
- calcular reflexión, ángulo de Brewster y reflexión total
- estimar cuánto entra una onda en un metal
---
## La luz sale de la cuenta

:::steps De las ecuaciones de Maxwell a la onda
1. En el vacío, aplica el rotacional a la ley de Faraday: $\nabla\times(\nabla\times\mathbf{E}) = -\dfrac{\partial}{\partial t}(\nabla\times\mathbf{B}) = -\mu_0\varepsilon_0\dfrac{\partial^2\mathbf{E}}{\partial t^2}$.
? El último paso usa la ley de Ampère con el término de Maxwell.
2. Por la identidad del capítulo {ch:vector-calculus}: $\nabla\times(\nabla\times\mathbf{E}) = \nabla(\nabla\cdot\mathbf{E}) - \nabla^2\mathbf{E} = -\nabla^2\mathbf{E}$.
? Sin cargas, la divergencia de $\mathbf{E}$ es cero.
3. Juntando: $\nabla^2\mathbf{E} = \mu_0\varepsilon_0\,\partial^2\mathbf{E}/\partial t^2$. La velocidad es $\dfrac{1}{\sqrt{1{,}2566\times10^{-6}\times8{,}8542\times10^{-12}}} = 2{,}998\times10^8\ \mathrm{m/s}$.
? Dos constantes medidas con bobinas y condensadores dan la velocidad de la luz.
:::

:::eq wave-em

Una onda plana $e^{i(\mathbf{k}\cdot\mathbf{r} - \omega t)}$ tiene $\omega = ck$ y $\mathbf{k}\cdot\mathbf{E} = 0$: el campo eléctrico es perpendicular a la dirección en que avanza. El magnético es perpendicular a los dos, en fase, con $B = E/c$. Heinrich Hertz produjo y detectó esas ondas en el laboratorio en 1888 [@hertz1888]. La radio, la luz visible y los rayos X difieren solo en la frecuencia [@oswaves].

## Polarización

Quedan dos direcciones para el campo, y por tanto dos polarizaciones [@bornwolf]:

$$\mathbf{E} = \mathrm{Re}\left[\left(E_x\,\hat{\mathbf{x}} + E_y\,\hat{\mathbf{y}}\right)e^{i(kz - \omega t)}\right]$$

Si $E_x$ y $E_y$ están en fase, el campo oscila en una línea: es la [[light-polarization]] lineal. Si tienen el mismo tamaño y una diferencia de fase de 90°, la punta del campo describe un círculo. Dos números complejos lo describen todo, exactamente como un espín ½. La esfera de Poincaré, de la óptica, es la esfera de Bloch de {ch:time-evolution}.

## En la frontera entre dos medios

En un material transparente la luz avanza a $c/n$, con $n = \sqrt{\varepsilon_r}$ si no es magnético. En la frontera, las condiciones del capítulo {ch:dielectrics} deben valer en todos los puntos e instantes. Eso fija la frecuencia, la componente de $\mathbf{k}$ a lo largo de la superficie (la ley de Snell) y las amplitudes, dadas por las fórmulas de Fresnel [@fey233; @bornwolf]:

:::eq fresnel-eq

:::sim emfresnel

- **De frente**, las dos polarizaciones reflejan igual. Entre aire y vidrio, $\left(\dfrac{1{,}5 - 1}{1{,}5 + 1}\right)^2 = 4\%$ en cada superficie. Una lente con diez superficies perdería un tercio de la luz si no fuera por las capas antirreflejo.
- **En el ángulo de Brewster**, $\tan\theta_B = n_2/n_1$, la polarización p no refleja nada. Para el vidrio, 56°. Por eso las gafas polarizadas quitan el brillo del asfalto y del agua.
- **Al salir del vidrio al aire**, por encima de $\sin\theta_c = n_2/n_1$ todo refleja. Para el vidrio, 42°. Es lo que retiene la luz en una fibra óptica.

:::deep Qué hay del otro lado de la reflexión total
La componente $k_z = \sqrt{k_2^2 - k_\parallel^2}$ se vuelve imaginaria, y el campo decae como $e^{-\kappa z}$, en una distancia parecida a la longitud de onda. Es una [[evanescent-wave]]. No lleva energía lejos, pero existe: acerca otro vidrio a una fracción de onda y parte de la luz pasa [@fey233]. Es el efecto túnel de {ch:quantum}, hecho con luz.
:::

## Dentro de un conductor

En un metal hay corriente $\mathbf{J} = \sigma\mathbf{E}$, y el número de onda se vuelve complejo: $k^2 = \mu_0\varepsilon_0\omega^2 + i\mu_0\sigma\omega \approx i\mu_0\sigma\omega$. La raíz da $k = \dfrac{1 + i}{\delta}$: la onda oscila y muere en la misma distancia.

:::eq skin-eq

| Material y frecuencia | Profundidad |
|---|---|
| Cobre, 60 Hz | 8,4 mm |
| Cobre, 1 GHz | 2,1 μm |
| Agua de mar, 10 kHz | 2,5 m |

Es el [[skin-effect]]. En alta frecuencia, solo la cáscara del hilo conduce, y la resistencia sube. Los submarinos solo reciben radio de frecuencia muy baja.

:::care Dónde termina la fórmula
Supone que el electrón choca muchas veces en un ciclo. En el infrarrojo eso deja de ser cierto, y vale el modelo de Drude completo: el metal refleja hasta la frecuencia de plasma y después se vuelve transparente, como se ve en {ch:scattering} y {ch:optics}. En metales puros y fríos, el recorrido libre medio supera la profundidad calculada, y aparece el efecto pelicular anómalo.
:::

## Ejercicios

1. ¿Qué índice y qué espesor debe tener una capa sobre el vidrio para anular la reflexión de frente?
2. Una luz circular incide en el ángulo de Brewster. ¿Cuál es la polarización de la luz reflejada?
3. Muestra que la energía de una onda plana es mitad eléctrica y mitad magnética.

:::deep Respuestas
1. $n = \sqrt{n_1n_2} \approx 1{,}22$ y un cuarto de onda dentro de la capa. No hay sólido compacto común con ese índice; se usa fluoruro de magnesio, con 1,38, o varias capas.
2. Lineal, solo s.
3. $B^2/2\mu_0 = E^2/2\mu_0c^2 = \varepsilon_0E^2/2$.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué cambia cuando la luz entra del aire al vidrio?
- La frecuencia | Los dos lados deben oscilar juntos en la frontera.
+ La longitud de onda y la velocidad | Correcto. Las dos caen por el factor $n$.
- El color | El ojo y los detectores responden a la frecuencia, que no cambia.
? Miras el agua con un ángulo de 53° y giras un polarizador hasta que el reflejo desaparece. ¿Qué bloquea?
+ La polarización s, la única que refleja en ese ángulo | Eso es. Es el ángulo de Brewster del agua.
- La polarización p | En ese ángulo, no refleja.
- Toda la luz | El fondo sigue visible.
? Un hilo de cobre macizo y un tubo de cobre del mismo diámetro llevan 1 GHz. La resistencia
- del macizo es mucho menor | El centro no participa.
+ es prácticamente la misma | Correcto, si la pared del tubo tiene más de unos micrómetros.
- del tubo es cero | El cobre sigue siendo resistivo.
:::
