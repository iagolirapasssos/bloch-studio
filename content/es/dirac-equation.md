---
lead: En 1928, Paul Dirac quiso una ecuación cuántica que respetara la relatividad. De ella salieron, sin que lo pidiera, el espín, el magnetismo del electrón y la antimateria. Casi ochenta años después, reapareció dentro de un lápiz.
- montar la ecuación de Dirac con matrices
- mostrar que el espín y el factor g = 2 salen de ella
- deducir el acoplamiento espín-órbita y la estructura fina
- decir cuándo un cálculo de un sólido necesita relatividad
---
## Una raíz cuadrada de matrices

La relatividad dice $E^2 = p^2c^2 + m^2c^4$. La ecuación de Schrödinger pide $E$, y no $E^2$. Dirac buscó una raíz **lineal** en el momento [@dirac1928]:

:::eq dirac-h

Elévala al cuadrado. Para que los términos cruzados desaparezcan y el resto cuadre, hace falta $\alpha_i\alpha_j + \alpha_j\alpha_i = 2\delta_{ij}$, $\alpha_i\beta + \beta\alpha_i = 0$ y $\beta^2 = 1$. Los números no hacen eso. Las matrices, sí. Las tres de Pauli anticonmutan entre sí, pero falta una cuarta, y no existe cuarta en $2\times2$. El menor tamaño que sirve es $4\times4$:

$$\alpha_i = \begin{pmatrix}0&\sigma_i\\\sigma_i&0\end{pmatrix}, \qquad \beta = \begin{pmatrix}I&0\\0&-I\end{pmatrix}$$

La función de onda ganó cuatro componentes. Dos son el espín. Las otras dos corresponden a energías negativas, $E = -\sqrt{p^2c^2 + m^2c^4}$, y se leyeron, tras cierta lucha, como la antipartícula del electrón. Carl Anderson fotografió el positrón en 1932.

:::check
$\hat H^2$ en bloques: la diagonal es $c^2(\boldsymbol\sigma\cdot\mathbf{p})^2 + m^2c^4 = p^2c^2 + m^2c^4$, y fuera de ella $mc^3(\boldsymbol\sigma\cdot\mathbf{p} - \boldsymbol\sigma\cdot\mathbf{p}) = 0$.
:::

## De vuelta a las velocidades bajas

Los electrones en los sólidos casi siempre andan muy por debajo de $c$. En ese caso, las dos componentes de abajo son pequeñas, y pueden eliminarse con la misma partición de Löwdin del capítulo {ch:perturbation}.

:::steps De cuatro componentes a dos
1. Escribe el estado como $(\chi, \eta)$, con la energía medida desde $mc^2$: $E\chi = V\chi + c\,\boldsymbol\sigma\cdot\mathbf{p}\,\eta$ y $(E - V + 2mc^2)\,\eta = c\,\boldsymbol\sigma\cdot\mathbf{p}\,\chi$.
? Son las dos filas de la matriz en bloques.
2. Como $2mc^2 = 1{,}02\ \mathrm{MeV}$ es enorme, $\eta \approx \dfrac{\boldsymbol\sigma\cdot\mathbf{p}}{2mc}\chi$.
? Es del orden de $v/2c$: por eso se llama la componente pequeña.
3. De vuelta en la primera: $E\chi = \left[\dfrac{(\boldsymbol\sigma\cdot\mathbf{p})^2}{2m} + V\right]\chi$.
? Sin campo magnético, $(\boldsymbol\sigma\cdot\mathbf{p})^2 = p^2$, y ahí está Schrödinger.
4. Con campo, $\mathbf{p}$ se vuelve $\boldsymbol\pi = \mathbf{p} + e\mathbf{A}$, y $(\boldsymbol\sigma\cdot\boldsymbol\pi)^2 = \pi^2 + e\hbar\,\boldsymbol\sigma\cdot\mathbf{B}$.
? Las componentes de $\boldsymbol\pi$ no conmutan entre sí, y lo que queda es el campo. El término nuevo, $\tfrac{e\hbar}{2m}\boldsymbol\sigma\cdot\mathbf{B}$, es un imán con $g = 2$. El valor medido es 2,0023, y la diferencia viene de la electrodinámica cuántica.
:::

Un paso más en la expansión, aparecen tres correcciones [@simonsdirac]:

:::eq fw-h

La primera dice que la masa crece con la velocidad. La última, de Darwin, existe solo donde el potencial es muy curvo: para un núcleo, afecta a los estados s. La del medio es el [[spin-orbit]]. Una manera de verlo: en el referencial del electrón, el campo eléctrico del núcleo parece en parte magnético, y ese campo actúa sobre el espín. Un factor 2 de esa imagen simple debe corregirse, y la ecuación de Dirac ya lo trae correcto.

## La estructura fina

Juntas, las tres correcciones dan un resultado que solo depende de $n$ y de $j$:

:::eq fine-structure

:::sim finestructure

:::check
Con $Z = 1$, la distancia entre $2p_{3/2}$ y $2p_{1/2}$ es $\alpha^4mc^2/32 = 45{,}3\ \mu\mathrm{eV}$, como en el espectro del hidrógeno [@hyperfine]. En $Z = 32$, el del germanio, $Z^4$ es un millón.
:::

Según Dirac, $2s_{1/2}$ y $2p_{1/2}$ tienen la misma energía. En 1947, Willis Lamb y Robert Retherford midieron una diferencia, hoy conocida como 1057 MHz o 4 μeV [@hyperlamb]. Viene del vacío del campo electromagnético, y explicarla dio origen a la electrodinámica cuántica moderna.

## Cuándo un sólido necesita a Dirac

Cerca del núcleo, el electrón es rápido: $v/c \approx Z/137$ en el 1s. En el oro, con $Z = 79$, eso es más de la mitad de la velocidad de la luz. Las capas s se encogen, las d se alejan, y el color del oro cambia por eso.

- **Átomos ligeros (C, Si).** La relatividad queda escondida en el pseudopotencial. El espín-órbita cuenta solo en detalles finos, como el tope de la valencia.
- **Átomos medios (Ga, As, Mo).** Sin espín-órbita, los gaps salen mal en cerca de una décima de eV, y las masas de los huecos también.
- **Átomos pesados (W, Pb, Bi).** Puede cambiar el tipo de material. Sin él, el seleniuro de bismuto no sería un aislante topológico.

## Dirac en el grafeno

Cerca del punto K, los electrones del grafeno obedecen a $\hat H = v_F\,\boldsymbol\sigma\cdot\mathbf{p}$. Es la ecuación de Dirac en dos dimensiones, sin masa, con $v_F \approx c/300$ en lugar de $c$. Pero lee con cuidado: ese $\boldsymbol\sigma$ no es el espín. Es el pseudoespín, que dice en cuál de los dos átomos de la celda está el electrón.

:::story La paradoja de Klein
En 1929, Oskar Klein notó que, según la ecuación de Dirac, una barrera altísima se vuelve **transparente**, al contrario que la de Schrödinger. Con electrones comunes, haría falta un campo absurdo. En 2006, Mikhail Katsnelson, Kostya Novoselov y Andre Geim mostraron que en el grafeno bastan barreras comunes: de frente, la transmisión es del 100% [@katsnelson2006]. La razón es el pseudoespín: volver atrás exigiría invertirlo, y un potencial suave no hace eso. Es estupendo para la movilidad y pésimo para quien quiere un transistor que se apague.
:::

:::care Relativista, pero no por la velocidad
Los electrones del grafeno andan 300 veces más despacio que la luz. La ecuación se parece por la red, y no por la relatividad. La relatividad de verdad en el grafeno es el espín-órbita, y es minúscula.
:::

## Ejercicios

1. Comprueba que $\sigma_x\sigma_y + \sigma_y\sigma_x = 0$ y calcula $(\boldsymbol\sigma\cdot\mathbf{p})^2$.
2. En un nivel p, $\lambda\,\mathbf{L}\cdot\mathbf{S}/\hbar^2$ separa $j = 3/2$ de $j = 1/2$. Halla las dos energías.
3. Añade $\Delta\sigma_z$ al hamiltoniano del grafeno. ¿Qué energías salen, y qué es $\Delta$?

:::deep Respuestas
1. $\sigma_x\sigma_y = i\sigma_z$ y $\sigma_y\sigma_x = -i\sigma_z$. Los términos cruzados desaparecen, y queda $p^2I$.
2. $+\lambda/2$ para $j = 3/2$ (cuatro estados) y $-\lambda$ para $j = 1/2$ (dos). La suma ponderada es cero.
3. $E = \pm\sqrt{v_F^2p^2 + \Delta^2}$: $\Delta$ hace el papel de $mc^2$, y el gap es $2\Delta$. Es lo que pasa en el nitruro de boro, donde los dos átomos son distintos.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué la ecuación de Dirac necesita matrices 4×4?
- Porque el espacio-tiempo tiene cuatro dimensiones | Es coincidencia: en dos dimensiones de espacio bastan matrices 2×2.
+ Porque es el menor tamaño con cuatro matrices que anticonmutan | Correcto. En 2×2 solo hay tres.
- Porque el electrón tiene cuatro espines | Son dos espines y dos signos de energía.
? ¿En cuál de estos cálculos no puede faltar el espín-órbita?
- Longitud de enlace del diamante | El carbono es ligero.
- Bandas π del grafeno en escala de eV | El efecto es minúsculo ahí.
+ Tope de la valencia de un semiconductor con bismuto | Eso es. El Z alto hace el efecto comparable al gap.
? ¿Qué representa el símbolo σ en el hamiltoniano del grafeno cerca de K?
- El espín del electrón | La matemática es igual, el significado no.
+ El peso de la onda en cada uno de los dos átomos de la celda | Sí. Es el pseudoespín.
- La carga del electrón | La carga no es una matriz.
:::
