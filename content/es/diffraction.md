---
lead: Un átomo es menor que la longitud de onda de la luz, y ninguna lente común lo muestra. Aun así sabemos dónde están los átomos del silicio con cinco cifras. Este capítulo explica cómo, y termina con un difractograma calculado y comparado con el medido.
- deducir y usar la ley de Bragg
- predecir qué picos aparecen y cuáles desaparecen, con el factor de estructura
- hallar la red y el parámetro de red a partir de un difractograma
- elegir entre rayos X, electrones y neutrones
---
## La primavera de 1912

En 1912 nadie sabía si los rayos X eran ondas, ni si los cristales estaban hechos de átomos en filas. Max von Laue juntó las dos dudas. Si las dos ideas eran correctas, un cristal debería dispersar rayos X en direcciones bien definidas, como un CD dispersa la luz. Walter Friedrich y Paul Knipping hicieron el experimento en Múnich, y el 4 de mayo dejaron constancia del resultado [@schmahl2012]. Había manchas. Las dos ideas eran correctas a la vez.

Pocos meses después, Lawrence Bragg encontró un modo más simple de leer las manchas. Piensa en planos de átomos como espejos débiles. Cada uno refleja un poquito. Las reflexiones solo se suman cuando la onda que baja hasta el plano siguiente vuelve retrasada un número entero de longitudes de onda [@bragg1913]:

:::eq bragg

El ángulo $\theta$ se mide desde el plano, no desde la perpendicular. El detector se mueve $2\theta$ respecto al haz, y por eso los gráficos llevan $2\theta$ en el eje.

:::check
El plano $(111)$ del silicio tiene $d = 3{,}136\ \mathrm{\AA}$. Con el rayo X más usado en laboratorio, la línea K$\alpha_1$ del cobre, $\lambda = 1{,}54059\ \mathrm{\AA}$ [@deutsch2004]: $\mathrm{sen}\,\theta = 1{,}54059/(2\times3{,}136) = 0{,}2456$, luego $2\theta = 28{,}44°$. Es el primer pico del silicio en cualquier laboratorio del mundo.
:::

## La misma ley en el espacio recíproco

Una onda entra con vector $\mathbf{k}$ y sale con $\mathbf{k}'$, de la misma longitud. Todos los átomos de la red suman en fase cuando el cambio $\mathbf{k}' - \mathbf{k}$ es un vector de la red recíproca:

:::eq laue

Es la condición de Laue. Dice lo mismo que la de Bragg: $\mathbf{G}$ es perpendicular a los planos, y su tamaño es $2\pi/d$. La forma geométrica de esto es la esfera de Ewald. Dibuja una esfera de radio $2\pi/\lambda$ que pasa por el origen de la red recíproca. Solo hay reflexión para los puntos que toca la superficie.

:::sim laue

Con electrones, la longitud de onda es tan corta que la esfera es casi un plano, y muchos puntos se encienden a la vez. El patrón se vuelve una fotografía directa de una rebanada de la red recíproca. Gira el cristal y mira cómo cambia la rebanada.

## Por qué algunos picos desaparecen

La ley de Bragg dice *dónde* puede haber picos. Quien decide si los hay, y con qué fuerza, son los átomos dentro de la celda. Cada uno dispersa con su fuerza $f_j$ y su fase, que depende de la posición:

:::eq structure-factor

Es el [[structure-factor]], y la intensidad es proporcional a $|F|^2$ [@delftxray]. Las fases pueden cancelarse exactamente. Es lo que se llama una [[systematic-absence]].

:::steps Las reglas de la bcc, la fcc y el diamante
1. **bcc:** átomos en $(0,0,0)$ y $(\frac12,\frac12,\frac12)$. $F = f\left[1 + e^{i\pi(h+k+l)}\right]$: vale $2f$ si $h+k+l$ es par, y cero si es impar.
? El átomo del centro queda exactamente entre dos planos $(100)$. Su onda llega en oposición y borra el pico.
2. **fcc:** cuatro átomos. $F = 4f$ si $h, k, l$ son todos pares o todos impares, y cero si están mezclados.
? Las dos reglas están en las tablas internacionales como condiciones de reflexión [@iucrabs].
3. **Diamante:** fcc con un segundo átomo en $(\frac14,\frac14,\frac14)$. Entra un factor más, $1 + e^{i\pi(h+k+l)/2}$, que borra también los casos con $h + k + l = 2, 6, 10, \dots$
? Por eso el silicio tiene $(111)$, $(220)$, $(311)$, $(400)$, y no tiene $(200)$ ni $(222)$.
:::

Un conjunto de picos es, así, una huella digital. Para una red cúbica, $\mathrm{sen}^2\theta$ es proporcional a $h^2 + k^2 + l^2$. La cúbica centrada en el cuerpo da la secuencia $2, 4, 6, 8, \dots$; la centrada en las caras, $3, 4, 8, 11, 12, \dots$; el diamante, $3, 8, 11, 16, 19, \dots$

## El difractograma de un polvo

Muele el cristal. Cada grano apunta a un lado, y siempre hay alguno en la posición correcta para cada plano. En vez de manchas aparecen anillos, y un barrido en $2\theta$ muestra todos los picos de una vez. Es el examen más común de la ciencia de materiales.

:::sim powder

Tres factores se multiplican en la altura de cada pico: $|F|^2$, la [[multiplicity]] (cuántos planos equivalentes existen) y un factor geométrico de Lorentz y polarización [@beaucage]. La fuerza de dispersión $f$ de cada átomo cae con el ángulo, porque la nube de electrones no es un punto, y los valores están tabulados [@hadleyff].

La simulación hace esta cuenta átomo por átomo. Compara con las intensidades medidas por la oficina de patrones de Estados Unidos en 1953 [@nbs539v2]:

| Pico del silicio | $2\theta$ calculado | Intensidad calculada | Intensidad medida |
|---|---|---|---|
| (111) | 28,44° | 100 | 100 |
| (220) | 47,30° | 64 | 60 |
| (311) | 56,12° | 37 | 35 |
| (400) | 69,13° | 10 | 8 |
| (331) | 76,37° | 14 | 13 |
| (422) | 88,03° | 19 | 17 |
| (511) | 94,95° | 11 | 9 |

El acuerdo es bueno, con un patrón: el cálculo queda un poco por encima en ángulos grandes. Los átomos vibran, la posición media queda borrosa, y eso debilita más los picos lejanos. Es el factor de Debye-Waller, que aparecerá en la parte sobre vibraciones. La cuenta ya lo incluye, con un valor medio; sin él, el $(511)$ subiría de 11 a 14. El pequeño exceso puede venir de ese valor medio o de la propia medida, de 1953.

## Hacer el camino inverso

En la práctica el problema llega al revés: tienes los picos y quieres la red.

:::steps Identificar un metal
1. Un polvo cúbico da picos en $2\theta = 38{,}47°$, $44{,}72°$, $65{,}10°$ y $78{,}23°$, con rayos X de cobre. Calcula $\mathrm{sen}^2\theta$: $0{,}1085$, $0{,}1447$, $0{,}2895$, $0{,}3980$.
? Usa $\theta$, que es la mitad del ángulo del gráfico. Olvidar la mitad es el error más frecuente.
2. Divide todos entre el primero: $1$, $1{,}334$, $2{,}67$, $3{,}67$. Multiplica por 3: $3$, $4$, $8$, $11$.
? Son las razones entre valores de $h^2+k^2+l^2$. Busca el multiplicador que los deja todos enteros.
3. La secuencia $3, 4, 8, 11$ es la de la fcc: $(111)$, $(200)$, $(220)$, $(311)$.
? La bcc daría $1 : 2 : 3 : 4$, es decir, $2, 4, 6, 8$.
4. El parámetro de red sale de cualquier pico: $a = \frac{\lambda\sqrt{3}}{2\,\mathrm{sen}\,19{,}235°} = 4{,}050\ \mathrm{\AA}$.
? El valor tabulado del aluminio es $4{,}0494\ \mathrm{\AA}$ [@nbs539v1]. El cobre tendría $3{,}615$, la plata $4{,}086$. La plata está cerca, y solo un dato cuidadoso separa las dos.
:::

:::care Lo que la difracción no ve sola
El detector registra $|F|^2$, no $F$. La fase se pierde. Por tanto, no se puede invertir la transformada de Fourier y leer las posiciones directamente. Es el famoso problema de las fases. En la práctica se propone una estructura, se calcula el patrón y se ajusta hasta que coincide, lo que funciona muy bien, pero exige un buen punto de partida.
:::

## Tres sondas

- **Los rayos X** ven electrones. Son baratos y precisos, pero un hidrógeno, con un electrón, casi desaparece al lado de un oro.
- **Los neutrones** ven núcleos. La fuerza no crece con el número atómico, y el hidrógeno aparece bien. Como el neutrón es un pequeño imán, también muestra el orden magnético. Un neutrón de 25 meV tiene $\lambda = 1{,}81\ \mathrm{\AA}$. Clifford Shull y Bertram Brockhouse compartieron el Nobel de 1994 por estas técnicas [@nobel1994].
- **Los electrones** interactúan con fuerza. Bastan capas finas y haces minúsculos, y por eso sirven para un grano o una superficie. A 200 kV, $\lambda = 0{,}025\ \mathrm{\AA}$.

## Prueba lo que quedó

:::quiz
? ¿Por qué no aparece el pico (100) en el difractograma del hierro, que es bcc?
- Porque el ángulo es demasiado grande | El ángulo es pequeño y estaría en el gráfico.
+ Porque el átomo del centro de la celda dispersa en oposición a los de las esquinas | Correcto. Con h + k + l impar, el factor de estructura es cero.
- Porque el hierro es magnético | El magnetismo casi no afecta a los rayos X.
? Una muestra se calienta y todos los picos se mueven a ángulos menores. ¿Qué ocurrió?
+ La red se dilató | Sí. Un d mayor pide un θ menor en la ley de Bragg.
- La red encogió | Sería lo contrario.
- Los átomos vibran más | La vibración debilita los picos, pero no los desplaza.
? Necesitas localizar los átomos de hidrógeno en un cristal con metales pesados. ¿Qué sonda eliges?
- Rayos X | Ven electrones, y el hidrógeno tiene solo uno.
+ Neutrones | Eso es. La fuerza de la dispersión nuclear no crece con el número de electrones.
- Luz visible | La longitud de onda es miles de veces mayor que la distancia entre átomos.
:::
