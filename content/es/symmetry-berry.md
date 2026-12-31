---
lead: Una simetría dice qué no cambia, y de ahí salen leyes de conservación, niveles que vienen en pares y transiciones prohibidas. Una fase olvidada durante casi sesenta años completa la historia y explica los materiales topológicos.
- usar la paridad para anular integrales
- explicar por qué la inversión del tiempo lleva al par de Kramers
- calcular la fase de Berry de un espín que sigue un campo
- relacionar la curvatura de Berry con las bandas de un cristal
---
## Una simetría es un operador

Una simetría es un cambio que no altera ninguna probabilidad. Eugene Wigner mostró que siempre se escribe como un operador unitario $\hat U$, o como uno antiunitario, que además cambia $i$ por $-i$. Si deja la física igual, $\hat U\hat H\hat U^{-1} = \hat H$, es decir, $[\hat H, \hat U] = 0$. De ahí salen tres regalos [@tongtqm1]:

- **Rótulos.** Los estados de energía pueden ser también autoestados de la simetría.
- **Conservación.** Lo que genera una simetría continua no cambia en el tiempo.
- **Degeneración.** Si $\hat U$ lleva un estado a otro distinto, los dos tienen la misma energía.

| Simetría | Operador | Qué se conserva |
| --- | --- | --- |
| desplazar | $e^{-i\hat pa/\hbar}$ | momento |
| girar | $e^{-i\hat{\mathbf J}\cdot\mathbf n\theta/\hbar}$ | momento angular |
| desplazar una celda | $\hat T_{\mathbf R}$ | momento cristalino |
| invertir el espacio | $\hat\Pi$ | paridad |

:::steps Paridad: anular sin integrar
1. $\hat\Pi\,\psi(\mathbf{r}) = \psi(-\mathbf{r})$, con $\hat\Pi^2 = 1$: los autovalores son $\pm1$, par e impar.
? Los orbitales s y d son pares; p y f, impares.
2. La posición es impar: $\hat\Pi\hat{\mathbf{r}}\hat\Pi = -\hat{\mathbf{r}}$.
? Voltear el espacio voltea el vector.
3. Entre estados de la misma paridad, $\langle a|\hat{\mathbf{r}}|b\rangle = -\langle a|\hat{\mathbf{r}}|b\rangle = 0$.
? Solo el cero es igual a su opuesto. Un cristal con centro de inversión no tiene polarización espontánea por la misma razón.
:::

## Pasar la película al revés

Invertir el tiempo mantiene la posición y cambia el signo del momento y del espín. Para preservar $[\hat x, \hat p] = i\hbar$, el operador $\hat\Theta$ debe cambiar también el signo de $i$: es antiunitario. Para una partícula sin espín, es solo conjugar la función de onda. Para espín 1/2, $\hat\Theta = -i\sigma_yK$, con $K$ la conjugación. Y entonces una cuenta de una línea lo cambia todo:

:::eq kramers

:::deep Por qué los niveles vienen en pares
$\hat\Theta^2 = (-i\sigma_y)(-i\sigma_y)^* = (-i\sigma_y)(-i\sigma_y) = -\sigma_y^2 = -1$, porque $-i\sigma_y$ es una matriz real.

Sea $|\psi\rangle$ un nivel de energía $E$. $\hat\Theta|\psi\rangle$ tiene la misma energía. ¿Sería el mismo estado, $\hat\Theta|\psi\rangle = e^{i\alpha}|\psi\rangle$? Aplícalo otra vez: $\hat\Theta^2|\psi\rangle = \hat\Theta e^{i\alpha}|\psi\rangle = e^{-i\alpha}\hat\Theta|\psi\rangle = e^{-i\alpha}e^{i\alpha}|\psi\rangle = |\psi\rangle$. Pero $\hat\Theta^2 = -1$. Contradicción: son dos estados.
:::

Es el teorema de Kramers: con un número impar de electrones y sin campo magnético, **todo** nivel es al menos doble, por torcido que sea el cristal. En las bandas, $E_\uparrow(\mathbf{k}) = E_\downarrow(-\mathbf{k})$, y en $\mathbf{k} = 0$ y en puntos especiales del borde de la zona las dos bandas de espín se tocan por obligación. Los aislantes topológicos en dos dimensiones nacen de esa obligación.

## La fase que nadie miraba

Cambia el hamiltoniano muy despacio, dando una vuelta completa: gira un campo magnético y tráelo de vuelta. El estado fundamental lo acompaña y termina donde empezó, salvo una fase. Parte de ella es la conocida, $-\tfrac1\hbar\int E\,dt$. En 1984, Michael Berry mostró que queda otra parte, que no depende del tiempo empleado, solo del camino [@berry1984]:

:::eq berry-phase

Una comparación ayuda. Camina por la superficie de la Tierra con una lanza que nunca giras. Del polo Norte baja al ecuador, sigue un cuarto de vuelta y sube otra vez al polo. La lanza llega apuntando 90° a un lado. Nadie la giró: fue la curvatura de la esfera. En la fase de Berry, la "superficie" es la de los estados cuánticos.

:::deep De dónde viene la fórmula
Escribe $|\psi(t)\rangle = e^{i\gamma(t)}e^{-\frac{i}{\hbar}\int E\,dt}|n(\mathbf{R}(t))\rangle$ y ponlo en la ecuación de Schrödinger. El término de la energía se cancela, y queda $i\dot\gamma|n\rangle + |\dot n\rangle = 0$ en la dirección de $|n\rangle$. Cierra con $\langle n|$: $\dot\gamma = i\langle n|\dot n\rangle = i\langle n|\nabla_{\mathbf R}n\rangle\cdot\dot{\mathbf{R}}$. Integra, y el tiempo desaparece.

Cambiar $|n\rangle$ por $e^{i\chi(\mathbf{R})}|n\rangle$ modifica el integrando en un gradiente, que no contribuye en una vuelta cerrada. Por eso solo la vuelta completa es medible, salvo $2\pi$.
:::

:::sim berry

El campo describe un cono de apertura $\theta$. El ángulo sólido es $\Omega = 2\pi(1 - \cos\theta)$, y la fase del espín que sigue el campo es $\gamma = -\Omega/2$. En $60°$, $\Omega = \pi$ y $\gamma = -\pi/2$. La simulación suma los productos $\langle n_j|n_{j+1}\rangle$ a lo largo de una vuelta en pasos, y llega al mismo número. Así calculan los programas fases de Berry en cristales.

## En el cristal, el camino es la zona de Brillouin

Cambia $\mathbf{R}$ por $\mathbf{k}$ y $|n\rangle$ por la parte periódica de la onda de Bloch, $|u_{\mathbf{k}}\rangle$. El campo que produce la fase se llama curvatura de Berry, $\Omega_z(\mathbf{k})$. Tiene consecuencias que se miden [@xiao2010]:

- **Un cono de Dirac.** Dar la vuelta a un punto K del grafeno da una fase $\pi$, y desplaza los escalones del efecto Hall cuántico.
- **Una zona entera.** La suma de la curvatura sobre toda la zona es $2\pi$ por un entero, el número de Chern, y la conductancia Hall es ese entero por $e^2/h$.
- **La polarización.** La de un cristal, en una dimensión, es una fase de Berry de la banda, y no una suma de cargas.

Las simetrías mandan aquí también. La inversión impone $\Omega(\mathbf{k}) = \Omega(-\mathbf{k})$; la inversión temporal, $\Omega(\mathbf{k}) = -\Omega(-\mathbf{k})$. Con las dos, la curvatura es cero en todo $\mathbf{k}$ sin degeneración. Para tener efecto Hall sin campo, hay que romper la del tiempo.

## Ejercicios

1. Sin hacer integrales: ¿son cero $\langle2p_x|x|1s\rangle$, $\langle2s|x|1s\rangle$ y $\langle3d_{xy}|x|1s\rangle$?
2. El campo da una vuelta por el ecuador ($\theta = 90°$). ¿Cuál es la fase? ¿Qué le hace al estado?
3. El ion Fe³⁺ tiene 5 electrones d. ¿Se aplica el teorema de Kramers? ¿Y Fe²⁺, con 6?

:::deep Respuestas
1. Solo el primero puede ser distinto de cero. Los otros unen estados de la misma paridad.
2. $\Omega = 2\pi$, $\gamma = -\pi$: el estado vuelve con el signo cambiado. Es el mismo signo del giro de 360° de un espín 1/2.
3. Sí para Fe³⁺, con número impar. Para Fe²⁺, no: el cristal puede separar todos los niveles.
:::

## Prueba lo que quedó

:::quiz
? Se enciende un campo magnético en un material con número impar de electrones. ¿Qué pasa con los pares de Kramers?
+ Pueden separarse | Correcto. El campo rompe la inversión temporal.
- Siguen juntos | Solo mientras vale la inversión temporal.
- Desaparecen | Los estados siguen ahí, con energías distintas.
? Haces la misma vuelta el doble de despacio. ¿Qué pasa con la fase de Berry?
- Se duplica | La que se duplica es la fase de la energía.
- Cae a la mitad | No depende del tiempo.
+ No cambia | Eso es. Solo depende del camino.
? Un cristal tiene inversión espacial y temporal. ¿Qué se puede decir de la curvatura de Berry?
- Es máxima en k = 0 | Una función par e impar a la vez solo puede ser nula.
+ Es cero donde las bandas no se tocan | Sí. De ahí el interés en romper una de las dos.
- La suma da un número de Chern distinto de cero | La inversión temporal sola ya lo anula.
:::
