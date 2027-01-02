---
lead: Un cristal de átomos crea bandas y gaps para los electrones. Un cristal de agujeros en silicio hace lo mismo con la luz. Todo lo que aprendiste sobre sólidos vuelve aquí, con una ventaja: ahora eres tú quien elige la red.
- escribir Maxwell como un problema de autovalores
- calcular el gap de un espejo de capas
- explicar cómo un defecto atrapa la luz
- decir qué son los metamateriales y las guías topológicas
---
## La luz tiene un hamiltoniano

Elimina $\mathbf{E}$ de las ecuaciones de Maxwell en un material sin pérdidas, con $\varepsilon_r(\mathbf{r})$ cualquiera [@joannopoulos]:

:::eq master-h

El operador es hermítico, y eso trae gratis todo lo de {ch:spectral}: frecuencias reales, modos perpendiculares entre sí y un principio variacional. Con $\varepsilon_r$ periódico, viene también el teorema de Bloch, $\mathbf{H}_{\mathbf{k}}(\mathbf{r}) = e^{i\mathbf{k}\cdot\mathbf{r}}\,\mathbf{u}_{\mathbf{k}}(\mathbf{r})$, con el mismo vector de onda y la misma zona de Brillouin de {ch:bloch}.

| | Electrones | Luz |
|---|---|---|
| Campo | $\psi$, un número complejo | $\mathbf{H}$, un vector sin divergencia |
| Autovalor | $E$ | $\omega^2/c^2$ |
| Quién dibuja | $V(\mathbf{r})$ | $\varepsilon_r(\mathbf{r})$ |
| Interacción | los electrones se repelen | los fotones casi no se ven |
| Escala | fijada por $\hbar$ y $m_e$ | ninguna |

La última fila es preciosa. Encoge el dibujo a la mitad, y todas las frecuencias se duplican; nada más cambia. Un prototipo de centímetros, probado con microondas, predice uno de micrómetros para la luz.

El principio variacional dice dónde quiere estar el campo:

$$\omega_0^2 \;\le\; c^2\,\frac{\int|\nabla\times\mathbf{E}|^2\,dV}{\int\varepsilon_r|\mathbf{E}|^2\,dV}$$

Las frecuencias bajas ponen el campo eléctrico en las regiones de $\varepsilon_r$ alto. La banda siguiente debe ser perpendicular a la primera, y se ve empujada a las regiones de $\varepsilon_r$ bajo. La diferencia entre las dos es el gap. Es el mismo argumento de las dos ondas estacionarias de {ch:nearly-free}.

## Una dimensión: el espejo de capas

En una pila de dos capas la cuenta es exacta:

:::eq phc-eq

Es la fórmula de Kronig y Penney, con otros nombres.

:::sim emphc

El gap es más ancho cuando cada capa tiene un cuarto de onda:

:::eq qw-gap

:::steps Un espejo para 1,55 μm
1. Con silicio ($n_1 = 3{,}5$) y sílice ($n_2 = 1{,}5$), los espesores son $d_1 = \dfrac{\lambda}{4n_1} = 111\ \mathrm{nm}, \quad d_2 = \dfrac{\lambda}{4n_2} = 258\ \mathrm{nm}$.
? Un cuarto de onda en cada una, para la luz del centro.
2. La anchura relativa del gap es $\dfrac{4}{\pi}\arcsin\dfrac{3{,}5 - 1{,}5}{3{,}5 + 1{,}5} = 52\%$.
? Va de 1,23 a 2,10 μm, con luz de frente.
3. Con solo $N = 4$ pares en el aire, $R = \left[\dfrac{1 - (n_2/n_1)^{2N}}{1 + (n_2/n_1)^{2N}}\right]^2 = 99{,}5\%$.
? Un espejo de plata se queda cerca del 97% en el visible, y absorbe el resto. Este no absorbe.
:::

Un contraste de índice minúsculo todavía abre un gap en una dimensión, pero pide muchas capas. Los espejos de los detectores de ondas gravitacionales y de los láseres de chip se hacen así.

## Dos y tres dimensiones

En más dimensiones, el gap debe existir en todas las direcciones y en las dos polarizaciones a la vez, y eso exige contraste alto. En 1987, Eli Yablonovitch propuso usar un gap completo para prohibir que un átomo emita, y Sajeev John, para localizar la luz por el desorden [@yablonovitch1987; @john1987]. Faltaba un diseño. La respuesta de Kai-Ming Ho, Che Ting Chan y Costas Soukoulis, en 1990, fue la red del diamante [@ho1990].

En la práctica se usa más una lámina fina de silicio con agujeros. El dibujo encierra la luz en el plano, y la reflexión total la sujeta en la vertical.

## Defectos que sirven

Quita un agujero. Como un dopante en {ch:semiconductors}, el defecto crea un nivel dentro del gap. La luz de esa frecuencia no tiene adónde ir: es una cavidad, con volumen cercano a $(\lambda/n)^3$ y $Q$ que pasa de un millón. Quita una fila de agujeros y tienes una guía, que toma curvas cerradas. El [[photonic-crystal]] se vuelve una placa de circuito para la luz.

## Metamateriales

Si los detalles son mucho menores que la onda, ella no los ve: siente un material medio, con $\varepsilon$ y $\mu$ efectivos. Anillos de metal cortados responden al campo magnético como minúsculos circuitos RLC, y justo por encima de la resonancia $\mu$ se vuelve negativo. Victor Veselago había mostrado en 1968 que, con $\varepsilon$ y $\mu$ negativos a la vez, la luz se refracta hacia el lado contrario [@veselago1968]. En 2001, Richard Shelby, David Smith y Sheldon Schultz lo midieron con microondas en un prisma de hilos y anillos [@shelby2001].

El paso siguiente fue usar un cambio de coordenadas como diseño. Las ecuaciones de Maxwell tienen la misma forma en cualquier sistema de coordenadas, y una deformación del espacio equivale a un material. John Pendry, David Schurig y David Smith mostraron cómo desviar la luz alrededor de un objeto [@pendry2006].

:::care Lo que un [[metamaterial]] no hace
Obedece a Kramers-Kronig. El índice negativo solo existe cerca de una resonancia, en una banda estrecha y con pérdidas. En el visible, las pérdidas del metal son grandes. Un manto que escondiera un objeto grande en todos los colores violaría la causalidad.
:::

## Topología con luz

El [[chern-number]] es una propiedad de las ondas de Bloch, y no de los electrones. Duncan Haldane y Srinivas Raghu notaron que las bandas de luz también pueden tenerlo, si un material magnético rompe la inversión del tiempo. En el borde surge una guía de sentido único, en que la luz no puede volver al encontrar un obstáculo [@haldaneraghu]. En 2009, Zheng Wang y colegas lo vieron con microondas, rodeando una pieza de metal [@wang2009].

En la luz visible, la respuesta magnética es demasiado débil, y la investigación sigue otros caminos: cadenas de resonadores, guías torcidas y pseudoespines. No todos tienen protección total contra el retorno, y la revisión de Tomoki Ozawa y colegas separa los casos [@ozawa2019].

## Ejercicios

1. ¿Por qué el operador $\hat\Theta$ se escribe para $\mathbf{H}$, y no para $\mathbf{E}$?
2. Muestra que la primera banda empieza en $\omega = 0$ con $\omega \approx ck/n_{\mathrm{ef}}$. ¿Quién es $n_{\mathrm{ef}}$ en la pila?
3. ¿Qué cambia en las bandas si $\varepsilon_r$ se multiplica por 4 en todas partes?

:::deep Respuestas
1. Con $\mathbf{E}$ la ecuación es $\nabla\times\nabla\times\mathbf{E} = (\omega/c)^2\varepsilon_r\mathbf{E}$, un problema generalizado, con $\varepsilon_r$ en el papel de la matriz de solapamiento.
2. Expande la fórmula hasta segundo orden: $n_{\mathrm{ef}}^2 = (d_1n_1^2 + d_2n_2^2)/a$, la media de $\varepsilon_r$.
3. Todas las frecuencias caen a la mitad, y la forma de las bandas queda igual.
:::

## Prueba lo que quedó

:::quiz
? Quieres un cristal fotónico que funcione con la mitad de la longitud de onda. Basta con
+ reducir todas las dimensiones a la mitad, si el índice es el mismo | Correcto. No hay escala propia.
- duplicar el índice | Eso cambia la frecuencia, pero los índices no se duplican a voluntad.
- cambiar el material | No hace falta.
? ¿Por qué un espejo de capas refleja mejor que uno de plata?
- Porque las capas son más duras | La dureza no entra.
+ Porque refleja por interferencia, sin absorber | Eso es.
- Porque el vidrio es más reflectante | Cada superficie refleja poco.
? La guía de sentido único de Haldane y Raghu necesita
- un índice negativo | No tiene relación.
+ un material que rompa la inversión del tiempo | Correcto. Solo así el número de Chern puede no ser cero.
- luz polarizada | La topología está en las bandas.
:::
