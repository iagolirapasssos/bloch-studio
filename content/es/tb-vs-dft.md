---
lead: Ya sabes los dos oficios: ajustar un modelo y resolver las ecuaciones de la densidad. El investigador maduro no elige bando. Pregunta cuál de los dos responde a la pregunta de hoy, y usa el otro para desconfiar.
- decidir entre tight binding y DFT para una pregunta concreta
- medir el error de un modelo, y decir en qué franja vale
- reconocer parámetros que el ajuste no determina
- combinar los dos en un proyecto de investigación
---
## Dos mapas del mismo lugar

Un mapa de metro no muestra calles, y por eso es ideal para tomar el metro. El tight binding es así: guarda los orbitales que importan y unos pocos números. La DFT es el mapa de satélite: muestra casi todo, tarda en cargar, y aun así deforma ciertas alturas.

| Pregunta | Tight binding | DFT |
| --- | --- | --- |
| ¿De dónde salen los números? | de un ajuste | de las leyes y de un funcional |
| Tamaño de la matriz por átomo | 1 a 10 | decenas a miles |
| Átomos en una computadora común | miles | decenas |
| Estructura nueva, enlaces nuevos | arriesgado | es su trabajo |
| Entender **por qué** | directo | necesita análisis |
| Gap absoluto | el del ajuste | subestimado en LDA y GGA |

## Cuánto cabe en un número

Calculamos las bandas $\pi$ del grafeno con PBE y ajustamos el modelo más simple que existe. Intenta hacerlo mejor a mano antes de pulsar el botón.

:::sim tbdft

:::steps Leer el ajuste como investigador
1. En toda la franja, un solo salto da $t = 2{,}57$ eV, con un error de 0,29 eV.
? Los puntos van de $-7{,}7$ a 4,5 eV. Un número acierta todo con un error cercano al 2% de esa anchura.
2. Solo cerca del nivel de Fermi, $t = 2{,}35$, con un error de 0,11 eV.
? El valor cambió porque la pregunta cambió. No existe "el" $t$ del grafeno: existe un $t$ para cada franja de energía.
3. Con tres saltos, en la misma franja estrecha: $t = 3{,}36$, $t_2 = 0{,}22$, $t_3 = 0{,}42$, y el error baja a 0,024 eV.
? Cuatro veces mejor. Parece la victoria.
4. Usa **esos** números en toda la franja: el error sube a 2,5 eV.
? Cerca de K, solo importa la combinación $t - 2t_3$, y vale 2,52. Muchos pares $(t, t_3)$ dan el mismo cono. El ajuste eligió uno de ellos sin tener cómo saber.
:::

Stephanie Reich y colegas hicieron esto con cuidado en 2002: con saltos y solapamientos hasta los terceros vecinos, un ajuste llega a 4 meV en la franja óptica, pero pasa de 1 eV fuera de ella [@reich2002]. **Un parámetro ajustado es una propiedad del ajuste, y no del material.**

:::care Cuenta los parámetros
Un buen ajuste no prueba que el modelo sea correcto. Guarda datos que el ajuste nunca vio: otra dirección, otra deformación, una cinta. Si el modelo los predice, aprendió física. Si no, aprendió la tabla.
:::

## De la DFT al modelo, sin ajuste

El capítulo {ch:wannier} mostró el camino: transformar las ondas de Bloch de la DFT en funciones de Wannier localizadas [@marzari1997]. Los saltos salen entonces de integrales, y no de un ajuste. El programa Wannier90 lo hace conectado a casi todos los códigos de DFT [@pizzi2020], y la revisión de Nicola Marzari y colegas es la puerta de entrada [@marzari2012].

Un término medio es el DFTB: un tight binding cuyas tablas de saltos se calcularon con DFT para cada par de elementos, con un ciclo para las cargas [@elstner1998]. Relaja miles de átomos, con la precisión que tengan las tablas.

## Una ruta que funciona

:::steps Los dos, en el orden correcto
1. **DFT en sistemas pequeños.** Relaja la celda y dos o tres cintas estrechas.
? Aquí es insustituible: nadie sabe todavía las distancias.
2. **Modelo mínimo.** Empieza con un orbital y un salto. Añade un término solo cuando sepas decir qué error corrige.
? Es el término que explicarás en el artículo.
3. **Prueba fuera del ajuste.** Predice con el modelo una cinta que no vio, y solo después corre su DFT.
? El orden importa. Una predicción hecha después es una descripción.
4. **Ve adonde la DFT no va.** Anchuras grandes, defectos raros, desorden, campo magnético, transporte.
? Es aquí donde el modelo compensa su coste.
:::

Ese fue el camino del estudio de las estructuras de C60 abierto, en el capítulo {ch:vellotb-paper}: la DFT dio la geometría y las bandas de las cintas estrechas, y un tight binding de un orbital explicó por qué el gap se cierra al ensancharlas [@lira2017].

:::vello Seis experimentos para una tarde
En **Estudio**, elige **Los dos, comparados** y anota el error de cada caso: grafeno con el salto del libro; grafeno con $t$ ajustado; nitruro de boro; una cinta armchair de 7 líneas; la misma cinta con **Relajar los átomos con el DFT antes**; y la misma con hidrógeno en los bordes. ¿En cuál falla primero el modelo? La respuesta es un buen comienzo de proyecto.
:::

:::care Coincidir entre sí no es acertar
Un tight binding ajustado a la PBE falla el gap junto con la PBE. Dos métodos solo sirven de testigo uno del otro cuando sus errores tienen orígenes distintos. El juez final sigue siendo el experimento.
:::

## Ejercicios

1. Para cada pregunta, elige el método: (a) la distancia entre dos capas de un material nuevo; (b) la conductancia de una cinta con 50 mil átomos y vacancias al azar; (c) qué orbital forma el borde de la conducción.
2. La diagonalización cuesta $N^3$. Si 100 orbitales tardan 1 ms, ¿cuánto tardan 10 mil?
3. En el laboratorio, ajusta $t$, $t_2$ y $t_3$ solo en la franja estrecha. Cambia $t$ en 0,2 y corrige $t_3$ para mantener $t - 2t_3$. ¿Cambió mucho el error en la franja?

:::deep Respuestas
1. (a) DFT con corrección de dispersión. (b) Tight binding, con muchos sorteos. (c) Cualquiera: la DFT con proyección en los orbitales, el modelo si tiene los orbitales correctos.
2. $100^3 = 10^6$ veces más: 1000 s, unos 17 minutos, por punto $\mathbf k$.
3. Cambia poco. Es la señal de que los datos no separan los dos parámetros.
:::

## Prueba lo que quedó

:::quiz
? Un artículo usa $t = 2{,}35$ eV para el grafeno y otro, $t = 2{,}7$. ¿Está mal uno de ellos?
- Sí, la naturaleza tiene un solo valor | El salto es un parámetro del modelo, y no una medida directa.
+ No necesariamente: pueden haberse ajustado a datos o franjas distintos | Correcto. Busca en el artículo a qué se ajustó.
- No, $t$ no influye en nada | Fija toda la escala de energía.
? El modelo con tres saltos tiene un error de 24 meV en la franja del ajuste. ¿Qué falta mostrar?
+ Que predice algo que no entró en el ajuste | Sí. Fuera de la franja, este mismo modelo fallaba 2,5 eV.
- Nada, 24 meV es excelente | Es excelente donde fue entrenado.
- Que un cuarto salto lo mejora | Más parámetros siempre mejoran el ajuste.
? Quieres la geometría de un borde que nadie ha estudiado. ¿Por dónde empezar?
- Por el tight binding, que es más rápido | Sus parámetros suponen distancias que no conoces.
- Por el artículo más parecido, copiando los ángulos | Sirve de punto de partida, y no de resultado.
+ Por la DFT en una celda pequeña, relajando los átomos | Eso es. Después el modelo lleva el resultado a sistemas grandes.
:::
