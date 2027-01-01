---
lead: Ahora por el otro camino. Empieza con átomos separados, cada uno con sus niveles, y acércalos. Dos átomos dan dos niveles, diez dan diez, y un cristal da una banda. La cuenta entera cabe en una matriz pequeña, y ya sabes resolverla.
- montar la matriz de una molécula con un orbital por átomo
- explicar enlazante y antienlazante
- ver surgir una banda cuando la fila crece
- calcular la energía ganada cuando los electrones se extienden
---
## Dos átomos

Dos átomos iguales, cada uno con un orbital de energía $\varepsilon$. Lejos uno del otro, hay dos estados con la misma energía. Al acercarlos, un electrón pasa a poder saltar, y el acoplamiento $t$ entra fuera de la diagonal de la matriz. El capítulo {ch:spectral} ya resolvió ese caso: las energías se vuelven $\varepsilon - |t|$ y $\varepsilon + |t|$.

En el estado de abajo las dos ondas se suman entre los núcleos. Es el [[bonding-state]]: el electrón está donde lo atraen los dos. En el de arriba se cancelan en medio, el [[antibonding-state]]. Con dos electrones, ambos van al de abajo, y la molécula gana $2|t|$. Con cuatro, los dos niveles se llenan, y la ganancia es cero. Es una versión de la razón por la que el hidrógeno forma moléculas y el helio no.

:::idea Qué es la aproximación
Escribimos el estado de la molécula como una suma de orbitales atómicos, con pesos por determinar. Los químicos lo llaman LCAO, combinación lineal de orbitales atómicos. Los físicos, cuando cambian las integrales por pocos números, lo llaman [[tight-binding]]. **La idea es la misma: las incógnitas son los pesos, y la ecuación es una matriz.**
:::

## Una fila

Con $N$ átomos en fila y saltos solo entre vecinos, la matriz tiene $\varepsilon$ en la diagonal, $t$ a su lado y cero en el resto. Los autovectores son ondas estacionarias, como las de una cuerda sujeta por los extremos:

:::eq row-levels

:::sim molband

Ve de 1 a 60 átomos y observa tres cosas. Los niveles se multiplican. Su intervalo **no** crece sin parar: se acerca a $4|t|$ y ahí se queda. Y se amontonan en los bordes, donde la banda es plana. En el límite, los niveles forman una [[band|banda]], y el histograma se vuelve la [[density-of-states]].

¿Por qué el límite es $4|t|$? Cada átomo tiene dos vecinos, y cada uno puede bajar o subir la energía como máximo $|t|$. En una red cuadrada, con cuatro vecinos, el ancho sería $8|t|$. **En estas redes, el ancho de la banda es el número de vecinos por el doble del salto.** En redes con triángulos de vecinos, es menor.

:::steps Extender los electrones compensa
1. El butadieno tiene cuatro carbonos en fila, con un electrón $\pi$ cada uno. Los niveles son $\pm1{,}618|t|$ y $\pm0{,}618|t|$.
? Es la fórmula con $N = 4$: $2\cos36° = 1{,}618$ y $2\cos72° = 0{,}618$.
2. Cuatro electrones llenan los dos de abajo: $2(1{,}618 + 0{,}618) = 4{,}472|t|$ de ganancia.
? Dos por nivel, por el espín.
3. Si los electrones quedaran presos en dos pares aislados, la ganancia sería $4|t|$.
? Dos electrones en cada enlace, con $|t|$ cada uno.
4. En el benceno, seis carbonos en anillo, los niveles son $-2, -1, -1, 1, 1, 2$ en unidades de $|t|$, y la ganancia es $8|t|$ frente a $6|t|$ de tres pares.
? Son $2|t|$ más. Es la estabilidad especial de los anillos aromáticos. Cambia la simulación a "Anillo" con 6 átomos y compruébalo.
:::

Este modelo de un solo orbital por átomo y un solo número es el [[huckel]]. Se hizo para las moléculas planas de carbono, y es el mismo que usaremos en el grafeno. En 1963, Roald Hoffmann lo extendió a todos los orbitales de valencia, calculando los acoplamientos a partir del solapamiento [@hoffmann1963]. El capítulo {ch:wannier} vuelve a esto.

## De la fila al cristal

Cierra la fila en un anillo, y el teorema de Bloch resuelve todo de una vez: los estados son ondas $e^{ikna}$, y la energía es la que ya conoces.

:::eq ring

Compara con el camino del capítulo {ch:nearly-free}. Allí la banda nacía ancha, y el potencial abría gaps. Aquí nace de un punto, el nivel atómico, y el salto la ensancha. Las dos describen el mismo cristal. Se elige la más conveniente: ondas planas para el sodio, orbitales para el diamante y para los electrones $d$ del hierro.

La receta general para cualquier cristal la organizaron Slater y Koster en 1954 [@slater1954] y se convirtió en una familia de métodos, revisada en [@goringe1997]:

1. Elige los orbitales de cada átomo de la celda.
2. Enumera los vecinos y da un número a cada acoplamiento.
3. Para cada $\mathbf{k}$, suma los vecinos con sus fases.
4. Halla los autovalores.

:::care Lo que se despreció
El modelo de esta página supone orbitales ortogonales, aunque los vecinos se solapan un poco. Ignora saltos a segundos vecinos. Y trata cada electrón solo, con los otros escondidos dentro de los parámetros. Cada hipótesis puede abandonarse, al precio de más números. El capítulo {ch:tb-beyond} dice cuándo vale la pena.
:::

:::check
Un polímero tiene 20 átomos en fila, con $|t| = 2{,}5\ \mathrm{eV}$ y un electrón por átomo. El gap es $0{,}299\,|t| = 0{,}75\ \mathrm{eV}$, y con 60 átomos cae a 0,26 eV. Las moléculas más largas absorben luz de menor energía. Es el motivo de que los colorantes orgánicos cambien de color con la longitud de la cadena.
:::

## Comprueba lo que quedó

:::quiz
? Una molécula tiene 8 orbitales iguales, uno por átomo. ¿Cuántos niveles tiene?
+ 8, contando los repetidos | Eso es. El número de estados se conserva.
- 2 | Son dos solo con dos átomos.
- Infinitos | Eso sería un cristal infinito.
? Una fila de mil átomos tiene $|t| = 1\ \mathrm{eV}$. ¿Cuál es el ancho de la banda?
- Mil electronvoltios | El ancho no crece con el número de átomos.
- 2 eV | Es el caso de dos átomos.
+ Casi 4 eV | Correcto. Dos vecinos, cada uno con $|t|$ hacia arriba o hacia abajo.
? ¿Por qué cuatro electrones en dos átomos no enlazan la molécula, en este modelo?
- Porque la repulsión es demasiado grande | El modelo ni siquiera tiene repulsión.
+ Porque lo que se gana en el nivel de abajo se pierde en el de arriba | Sí. Las dos energías se cancelan.
- Porque solo caben dos electrones | Caben cuatro, dos en cada nivel.
:::
