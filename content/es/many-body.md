---
lead: La ecuación que describe cualquier material cabe en una línea. Resolverla para un grano de arena es imposible, y seguirá siéndolo. Este capítulo muestra el tamaño del problema y las dos primeras maneras de rodearlo.
- escribir el hamiltoniano completo de un material
- explicar por qué los núcleos pueden quedarse quietos
- derivar las ideas de Hartree y de Hartree-Fock
- decir qué es la correlación, con números
---
## Todo en una línea

Un material está hecho de núcleos y electrones que se atraen y se repelen por la ley de Coulomb. Nada más entra en la cuenta, salvo la relatividad de los átomos pesados. En unidades atómicas ($\hbar = m_e = e = 4\pi\varepsilon_0 = 1$, energía en hartree, distancia en radios de Bohr), la parte de los electrones es

:::eq electron-h

Los dos primeros términos son fáciles: cada electrón por su cuenta. El tercero une a todos con todos, y es el que estropea la fiesta.

:::check
La función de onda de $N$ electrones depende de $3N$ coordenadas. Guárdala en una malla gruesa, con 10 puntos por eje. Un átomo de silicio tiene 14 electrones: $10^{42}$ números. La Tierra tiene unos $10^{50}$ átomos. Walter Kohn, en su discurso del Nobel, lo llamó muro exponencial [@kohn1999].
:::

## Los núcleos casi no se mueven

Un protón pesa 1836 veces más que un electrón. Mientras el núcleo da un paso, los electrones ya se han reacomodado. La [[born-oppenheimer]] separa el problema en dos: congela los núcleos en posiciones $\mathbf{R}$, halla la energía de los electrones $E(\mathbf{R})$, y después usa $E(\mathbf{R})$ como el relieve en el que se mueven los núcleos.

Ese relieve da casi todo lo que se quiere de un cristal. El fondo del valle es la estructura, la pendiente son las fuerzas, la curvatura son las vibraciones.

:::care Cuando los núcleos no obedecen
La separación falla cuando dos niveles electrónicos casi se tocan, como en muchas reacciones con luz. Y el hidrógeno es tan ligero que su energía de punto cero, de décimas de eV, puede cambiar resultados.
:::

## Hartree: cada uno en la media de los demás

En 1928, Douglas Hartree propuso cambiar la repulsión exacta por una media. Cada electrón siente la nube de los otros, como si estuviera quieta. La DFT usa la versión más simple, con la nube $n(\mathbf{r})$ de todos, el propio electrón incluido:

:::eq hartree-pot

Pero la nube está hecha por los mismos electrones que se quiere hallar. La salida es girar: propón una densidad, calcula el potencial, resuelve, obtén otra densidad y repite hasta que deje de cambiar. Es el [[self-consistency|ciclo autoconsistente]], y todo programa de DFT sigue haciendo exactamente eso.

## Hartree-Fock: un determinante

Hartree olvidó a Pauli. Vladimir Fock y John Slater lo arreglaron: usa un determinante de Slater y busca, con el principio variacional, los orbitales que dan la menor energía. Aparece un término nuevo, el intercambio, que aleja a los electrones del mismo espín, como viste en {ch:identical-particles}.

:::eq hf-energy

Fíjate en un detalle que va a importar mucho. En las sumas, el término $a = b$ de $J$ es un electrón repeliéndose a sí mismo, un absurdo. Pero $J_{aa} = K_{aa}$, y los dos se cancelan. Hartree-Fock no tiene [[self-interaction]]. Los funcionales comunes de DFT sí.

## Lo que sobra se llama correlación

$E_c = E_{\text{exacta}} - E_{HF}$. En el átomo de helio: Hartree-Fock da $-2{,}862$ hartree, el exacto es $-2{,}904$, y la correlación es $-0{,}042$ hartree [@burkeabc]. Es el 1,4% del total. Parece despreciable. Son 1,1 eV, un cuarto de un enlace químico.

:::steps Cuánto cuesta equivocarse en la correlación
1. Calculamos con PySCF la energía para separar moléculas en átomos. En Hartree-Fock: H₂, 3,63 eV; N₂, 4,97 eV; O₂, 1,41 eV; F₂, $-1{,}61$ eV.
? Base def2-TZVPP, geometrías experimentales.
2. Los valores de referencia son 4,75; 9,91; 5,22 y 1,66 eV [@mgae109].
? Hartree-Fock pierde la mitad del enlace del nitrógeno y dice que el flúor no existe.
3. La lección: la correlación es pequeña en el total y enorme en las diferencias, y solo las diferencias importan.
? Las energías totales de N₂, O₂ y F₂ son de miles de eV. Un enlace, de unos pocos.
:::

:::sim h2curve

Estira el H₂. Cerca del mínimo, Hartree-Fock falla por 1 eV. Lejos, por más de 6. Un único determinante con dos electrones en el mismo orbital insiste en que, la mitad de las veces, los dos están en el mismo átomo, incluso a una distancia enorme. Es correlación fuerte, la misma del modelo de Hubbard con $U \gg t$. La PBE va mejor, pero también termina 2,2 eV por encima. Guarda esta figura.

:::idea Dos caminos
A partir de aquí hay dos carreteras. Una mejora la función de onda, sumando determinantes: es la química cuántica, precisa y cara. La otra abandona la función de onda y trabaja con la densidad. Es la DFT, y es el tema de los próximos capítulos.
:::

## Ejercicios

1. ¿Cuántas coordenadas tiene la función de onda de los electrones de una celda de silicio, con 2 átomos?
2. Escribe la energía de Hartree-Fock del helio en términos de $h_1$ y $J_{11}$.
3. ¿Por qué Hartree-Fock es exacto para el átomo de hidrógeno?

:::deep Respuestas
1. 28 electrones, 84 coordenadas, más 28 espines.
2. $E = 2h_1 + J_{11}$: la suma da $\tfrac12(4J_{11} - 2K_{11})$, con $K_{11} = J_{11}$.
3. Con un solo electrón no hay correlación, y el intercambio cancela la autointeracción por completo.
:::

## Prueba lo que quedó

:::quiz
? ¿Qué busca el ciclo autoconsistente?
+ Una densidad que genera el potencial que genera esa misma densidad | Correcto. Es un punto fijo.
- La posición de los núcleos | Están quietos durante el ciclo.
- El funcional exacto | El funcional se elige antes.
? ¿Qué es la energía de correlación?
- La repulsión entre los electrones | La mayor parte está en Hartree.
- La energía de intercambio | Hartree-Fock ya incluye el intercambio exacto.
+ Lo que le falta al mejor determinante único | Eso es. Siempre es negativa o cero.
? ¿Por qué se pueden tratar los núcleos como quietos?
- Porque la temperatura es cero | Vale también en caliente.
+ Porque son miles de veces más pesados que los electrones | Sí. Los electrones se ajustan mucho antes.
- Porque tienen carga positiva | La carga no explica la lentitud.
:::
