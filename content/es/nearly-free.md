---
lead: Toma un electrón libre y enciende un potencial minúsculo con el período de la red. Casi nada ocurre, salvo en algunos valores de k. Ahí la onda se refleja en cada átomo, los reflejos se suman, y desaparece una franja de energías. Es la difracción de Bragg, vista desde dentro.
- dibujar la parábola libre plegada en la primera zona
- calcular el gap a partir de una componente del potencial
- explicar el gap con dos ondas estacionarias
- decir cuándo falla la aproximación
---
## Plegar la parábola

Un electrón libre tiene energía $\hbar^2k^2/2m$. Por el teorema de Bloch, $\mathbf{k}$ y $\mathbf{k}+\mathbf{G}$ son la misma etiqueta. Entonces cada trozo de la parábola que sale de la primera zona puede traerse de vuelta, desplazado por un $\mathbf{G}$. El resultado es un zigzag de ramas que se cruzan en los bordes y en el centro. Todavía no hay cristal, solo otra manera de dibujar.

Ahora enciende el potencial. Tiene el período de la red, y por tanto solo contiene ondas de vector $\mathbf{G}$. La de vector $\mathbf{G}$ tiene fuerza $V_{\mathbf{G}}$ y une el estado $\mathbf{k}$ con $\mathbf{k}-\mathbf{G}$. Es el mismo problema de dos niveles del capítulo {ch:matrices}:

:::eq two-waves

Lejos del borde, las dos energías libres son muy distintas, y el acoplamiento casi no hace efecto. Donde las ramas se cruzan, son iguales, y **cualquier** acoplamiento las separa. El cruce se vuelve un [[avoided-crossing|cruce evitado]], con abertura

$E_g = 2|V_{\mathbf{G}}|$ [@tongssp].

:::sim nearfree

Aumenta $U$ despacio. La parábola casi no cambia en medio de la zona y se parte en el borde. Con $U = 0{,}15$, la cuenta con nueve ondas da un gap de 0,300, y la fórmula de dos ondas, también 0,300.

:::steps Un gap en electronvoltios
1. Red con $a = 0{,}3\ \mathrm{nm}$. El borde está en $k = \pi/a$, y ahí $E_1 = \hbar^2\pi^2/2ma^2 = 4{,}18\ \mathrm{eV}$.
? Es la escala natural de energía: algunos electronvoltios, como en los metales.
2. Un potencial $V(x) = 2U\cos(2\pi x/a)$ con $U = 0{,}5\ \mathrm{eV}$ tiene una sola componente, $V_G = U$.
? El coseno es la suma de dos exponenciales, cada una con la mitad de la amplitud.
3. El gap es $2U = 1\ \mathrm{eV}$, entre 3,68 y 4,68 eV.
? Un potencial débil, un octavo de la energía del electrón, ya prohíbe una franja casi del tamaño del gap del silicio.
4. El siguiente gap, en $k = 0$ y $4E_1$, es mucho menor: la componente $V_{2G}$ es cero.
? Solo aparece a segundo orden. Cada gap es la huella de una componente del potencial.
:::

## Por qué existe el gap

En el borde, la onda de $k = \pi/a$ tiene longitud $2a$. El reflejo en cada átomo vuelve en fase con el del vecino: es la condición de Bragg del capítulo {ch:diffraction} [@bragg1913]. La onda no puede seguir. Ella y su reflejo, a partes iguales, forman ondas estacionarias, y solo hay dos maneras de combinarlas.

En una, la densidad se acumula **sobre** los átomos, donde el electrón es atraído. En la otra, **entre** ellos. Las dos tienen la misma energía cinética y energías potenciales distintas. La diferencia es el gap. El gráfico de abajo de la simulación muestra las dos: el estado inferior tiene los máximos en los puntos, que son los átomos, y el superior tiene ahí sus ceros.

:::care El signo del potencial
Si cambias el signo de $V_{\mathbf{G}}$, el gap no cambia, pero los dos estados intercambian su lugar: el que se acumula entre los átomos pasa abajo. Las energías solas no dicen cuál es cuál. Para saberlo, hay que mirar las funciones de onda.
:::

## En tres dimensiones

El borde de la zona es una superficie, y a cada cara le corresponde un $\mathbf{G}$ con su gap. Un electrón puede encontrar un gap en una dirección y, con la misma energía, pasar libre en otra. Por eso no todo cristal con gaps en los bordes es aislante: **solo hay gap de verdad si las franjas prohibidas de todas las direcciones tienen un trozo en común.**

El sodio y el aluminio son los ejemplos clásicos en que todo esto funciona. Las bandas medidas son parábolas casi perfectas, con pequeños escalones en los bordes. Esto intriga: cerca del núcleo la atracción es enorme. ¿Cómo puede ser débil el potencial? Los electrones internos ya ocupan esa región, y el principio de Pauli mantiene a los otros fuera de ella. El efecto sumado, llamado pseudopotencial, es suave. El capítulo {ch:plane-waves} usa esa idea para hacer DFT con pocas ondas.

:::deep Ver la banda con luz
Un fotón de energía conocida arranca un electrón del cristal. Midiendo la energía y el ángulo con que sale, se descubre la energía y el $\mathbf{k}$ que tenía dentro. Es la fotoemisión resuelta en ángulo, o ARPES, hoy la manera más directa de fotografiar bandas [@sobota2021]. Los escalones en el borde de la zona aparecen en la imagen.
:::

## Cuando la cuenta falla

La aproximación de dos ondas vale si $|V_{\mathbf{G}}|$ es pequeño frente a la distancia hasta la siguiente rama. En la simulación, con $U = 0{,}40$, el gap todavía sigue la fórmula, pero toda la banda de abajo se hundió, incluso en el centro de la zona, lejos de cualquier borde. Con potenciales más fuertes, ni el gap obedece. La salida es incluir más ondas: la matriz crece, y el ordenador la resuelve. Hecho con cuidado, ese es el método de ondas planas, usado en los programas de DFT.

Del lado opuesto, los electrones $d$ y $f$ viven tan cerca de los núcleos que las ondas planas son un pésimo punto de partida. Para ellos, es mejor empezar por los átomos. Es el tema de la próxima parte.

:::check
Un cristal unidimensional con $a = 0{,}4\ \mathrm{nm}$ tiene un gap de 0,8 eV en el borde de la primera zona. ¿Cuál es la componente del potencial? $V_G = 0{,}4\ \mathrm{eV}$, con $G = 2\pi/a = 15{,}7\ \mathrm{nm^{-1}}$. La energía libre ahí es $2{,}35\ \mathrm{eV}$, y entonces las bandas terminan cerca de 1,95 y empiezan cerca de 2,75 eV.
:::

## Comprueba lo que quedó

:::quiz
? ¿Por qué un potencial débil cambia mucho la energía en el borde de la zona y casi nada en medio?
+ Porque en el borde dos estados libres tienen la misma energía | Correcto. Estados iguales se mezclan con cualquier acoplamiento.
- Porque el potencial es mayor en el borde | El potencial está en el espacio, no en $k$. Es el mismo.
- Porque el electrón está quieto en el borde | Es consecuencia, no la causa.
? ¿Qué decide el tamaño del gap en una cara de la zona?
- La masa del electrón | Fija la posición en energía, no la abertura.
+ La componente del potencial con ese vector $\mathbf{G}$ | Eso es. El gap es el doble.
- El número de electrones | Decide quién está ocupado, no la estructura de las bandas.
? Un cristal tiene gap en todas las caras de la zona. ¿Es aislante?
- Sí, siempre | Franjas prohibidas en energías distintas no forman un gap común.
- No, nunca | Puede serlo, si las franjas se solapan y el número de electrones es el correcto.
+ Solo si las franjas prohibidas tienen energías en común, y los electrones llenan bandas enteras | Correcto. Son dos condiciones.
:::
