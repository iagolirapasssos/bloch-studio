---
lead: El grafeno no tiene gap, y sin gap no hay transistor que se apague. Hay dos remedios, y ambos usan solo geometría. Corta una cinta estrecha, o enrolla la lámina en un tubo. Las ondas que no caben en el ancho desaparecen, y con ellas puede desaparecer el punto K.
- prever si un nanotubo es metálico por sus dos números
- estimar el gap de un tubo por el diámetro
- explicar las tres familias de cintas armchair
- decir dónde falla el modelo simple, y por qué
---
## Enrollar

Un [[nanotube]] es una tira de grafeno cerrada en cilindro. Su nombre son dos números: $(n, m)$ son los pasos, a lo largo de los dos vectores de la red, que llevan un átomo hasta aquel con el que va a coincidir. Al dar la vuelta, la onda tiene que regresar igual. Solo sirven los $\mathbf{k}$ en que un número entero de longitudes de onda cabe en la circunferencia:

:::eq tube

Esa condición corta el espacio de los $\mathbf{k}$ en líneas paralelas. Las bandas del tubo son las del grafeno leídas sobre ellas. El truco se llama [[zone-folding]].

:::sim rolltube

:::steps La regla del tres
1. El tubo es metálico si una de las líneas pasa por K, donde el grafeno no tiene gap.
? En las otras líneas, la energía mínima es la del cono a la distancia de la línea hasta K.
2. En K, las fases de los dos pasos de la red son $2\pi/3$ y $-2\pi/3$, salvo vueltas enteras.
? De ahí vienen los 120° del capítulo {ch:graphene}.
3. La fase en una vuelta es $2\pi(n - m)/3$. Solo es múltiplo de $2\pi$ si $n - m$ es múltiplo de 3.
? Un tercio de los tubos, por tanto, es metálico, y dos tercios son semiconductores.
4. Si no lo es, la línea más próxima pasa a un tercio del espaciado. Por el cono, $E_g = 2|t|d_0/d$.
? El espaciado entre líneas es $2/d$. El gap cae con el inverso del diámetro, y no depende del ángulo.
:::

El resultado lo predijeron en 1992 dos grupos [@hamada1992; @saito1992], cuando nadie conseguía medir un solo tubo. En 1998, el grupo de Cees Dekker hizo las dos medidas en el mismo tubo, con un microscopio de efecto túnel: la forma de los hexágonos y el gap. Los semiconductores tenían gaps de 0,5 a 0,6 eV, y los valores seguían la fórmula con $|t| = 2{,}7 \pm 0{,}1\ \mathrm{eV}$ [@wildoer1998]. Una teoría de una línea, confirmada seis años después.

## Dónde falla la regla

El modelo trata la lámina como plana. En un tubo fino, los enlaces se curvan, los orbitales dejan de ser paralelos, y los tres enlaces de un átomo quedan distintos entre sí. El cono se mueve un poco y sale de la línea. Los tubos zigzag como $(9,0)$, "metálicos" por la regla, tienen un gap pequeño. Solo los armchair $(n,n)$ se libran, por simetría.

| Tubo | Salto igual | Con los orbitales curvos |
|---|---|---|
| (9,0) | 0 | 0,075 eV |
| (10,0) | 0,95 eV | 0,91 eV |
| (13,0) | 0,74 eV | 0,71 eV |
| (16,0) | 0,60 eV | 0,59 eV |

La segunda columna se calculó aquí con $t = 2{,}7\ \mathrm{eV}$. La tercera es de [@kienle2006], con Hückel extendido, que calcula cada acoplamiento a partir de la forma de los orbitales.

## Cortar

En una [[nanoribbon]] la onda no necesita regresar igual, sino **anularse** fuera del borde. El corte define el tipo. En el borde armchair, las líneas de $k$ permitidas también forman una cuadrícula, y el gap depende del resto de dividir el ancho $N$ entre 3.

:::sim ribbon

Recorre $N$ de 3 a 30. Los gaps caen en tres curvas, y la de $N = 3p + 2$ queda en cero. Cambia al borde zigzag: dos bandas planas aparecen en el nivel de Fermi. Son estados que viven en el borde, previstos por Nakada y colaboradores en 1996 [@nakada1996].

:::care Lo que cambia la DFT
En cintas reales, **ninguna** de las familias armchair es metálica. Los enlaces del borde son un poco más cortos que los del medio, lo que el salto único ignora, y eso abre un gap también en $N = 3p + 2$. En las zigzag, la banda plana junta tantos estados en una misma energía que los electrones se organizan: los espines se alinean en cada borde, en sentidos opuestos en los dos, y surge otro gap. Es el resultado de Son, Cohen y Louie [@son2006]. El primer efecto se arregla con un salto mayor en el borde. El segundo exige la repulsión entre electrones.
:::

## Hacer una cinta con precisión atómica

Cortar con litografía deja bordes ásperos, y un solo átomo fuera de lugar cambia la familia. La salida vino de la química: en 2010, moléculas elegidas se depositaron en oro, se unieron y se calentaron hasta volverse cintas armchair de 7 líneas, todas iguales [@cai2010]. En 2016 llegó el borde zigzag [@ruffieux2016]. El ancho pasó a ser una elección, y la unión entre anchos, también. Así se hacen las cadenas SSH del capítulo {ch:chain-tb}.

:::vello Dos métodos lado a lado
El proyecto **Nuevo > Nanocinta de 7 filas: tight binding y DFT** calcula la misma cinta de las dos maneras, dentro de la IDE. Compara los gaps y pregunta de dónde viene la diferencia. Para los tubos, abre [Un nanotubo a partir de sus orbitales](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals), el $(10,0)$ de la tabla, y mira cómo la curvatura entra en la cuenta.
:::

:::check
¿Cuál es el gap de un tubo $(17,0)$? $17 - 0$ no es múltiplo de 3: semiconductor. El diámetro es $0{,}246\times17/\pi = 1{,}33\ \mathrm{nm}$, y $E_g = 2\times2{,}7\times0{,}142/1{,}33 = 0{,}58\ \mathrm{eV}$. Cae en el intervalo medido en 1998.
:::

## Comprueba lo que quedó

:::quiz
? El tubo (12, 3) es...
+ metálico | Correcto. $12 - 3 = 9$, múltiplo de 3.
- semiconductor | Haz la cuenta $n - m$.
- imposible de saber sin medir | La regla decide, salvo el efecto pequeño de la curvatura.
? Un tubo semiconductor tiene el doble de diámetro que otro. Su gap es...
- igual | El gap depende del diámetro.
+ la mitad | Eso es. $E_g$ varía con $1/d$.
- el doble | Es lo contrario: más ancho, más cerca del grafeno.
? En el modelo de un solo salto, la cinta armchair de 8 líneas no tiene gap. La DFT encuentra uno. ¿Qué le falta al modelo?
- Segundos vecinos | Desplazan las bandas, pero casi no abren gap. Los terceros, sí, también ayudan.
+ Enlaces distintos en el borde | Sí. Un salto mayor en el borde ya abre el gap.
- Orbitales d del carbono | No intervienen cerca del nivel de Fermi.
:::
