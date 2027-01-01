---
lead: Rehacer un artículo es el mejor entrenamiento que existe. Ya tienes la respuesta correcta y descubres, línea por línea, lo que el texto no dice. El ejemplo aquí es un trabajo brasileño de 2017, sobre cintas de carbono montadas con trozos de C60 abierto. Vamos a repetir las bandas, los gaps y la tendencia con el ancho.
- extraer de un artículo todo lo que exige un cálculo
- montar el cálculo activando solo lo necesario
- comparar números de modo que la comparación diga algo
- clasificar una diferencia antes de acusar a alguien
---
## El artículo

El carbono forma el C60, una bola de 60 átomos con hexágonos y pentágonos. Abre la bola, extiéndela en el plano, y une varias copias lado a lado: surgen cintas y láminas nuevas. F. I. Lira Passos y colaboradores calcularon la estructura electrónica de varias de ellas en 2017 con DFT, y usaron un tight binding de un orbital por átomo para entender los resultados [@lira2017].

Es una buena elección para entrenar. El sistema es poco común, y por eso no puedes copiar la respuesta de un libro. El modelo es simple. Y hay dos cuentas que comparar: la tuya con el tight binding del artículo, y el tight binding con la DFT.

## Antes de calcular: la ficha

| Qué necesito saber | Qué da el artículo |
|---|---|
| Estructura | Cintas de C60 abierto, con nombres como l-AB, t-AB, o-AA y o-AB |
| Bordes | Cerrados con hidrógeno ([[passivation]]) |
| Modelo | Un orbital $\pi$ por carbono, salto de $-3\ \mathrm{eV}$ entre primeros vecinos |
| ¿Entra el hidrógeno en el modelo? | No: no tiene orbital $\pi$ |
| Qué comparar | Gap, tipo de gap, forma de las bandas, gap frente al ancho |

Rellena esta ficha para cualquier artículo. Si una línea queda vacía, busca en el material suplementario, después en las referencias, y solo entonces escribe a los autores. **La línea vacía es, muchas veces, el motivo de que el resultado no coincida.**

## Qué activar y qué desactivar

:::steps Bandas y estados de una cinta
1. **Nuevo > Cinta de C60 abierto**. El proyecto abre con la cinta l-AB, la más estrecha: $\mathrm{C_{20}H_8}$, 28 átomos.
? Cuenta: 20 carbonos, y por tanto 20 orbitales y 20 bandas. Si aparece otro número, la estructura no es esa.
2. En **Modelo**, comprueba el salto de $-3\ \mathrm{eV}$ y el alcance de primeros vecinos.
? El modelo estándar del grafeno usa 2,7. Aquí no sirve: estamos rehaciendo el artículo, no mejorándolo.
3. En **Estudio**, activa **Bandas** y **Estados en los átomos**. Desactiva **Barrido del gap**.
? Son las dos cosas que muestra la figura del artículo.
4. **Correr**.
? Aquí tardó 2,4 segundos: gap de 1,247 eV, directo, en $\Gamma$. El tight binding del artículo da 1,27 eV, y la causa de los 0,02 eV no se encontró: anótalo. Nivel de Fermi en $-0{,}261\ \mathrm{eV}$.
:::

:::steps El gap frente al ancho
1. En el mismo proyecto, activa **Barrido del gap**: el ancho, de 1 a 10, paso 1.
? Son diez cálculos seguidos, repartidos entre los núcleos de tu ordenador.
2. Desactiva **Luz**, **Conductancia** y **Densidad de estados**.
? Ninguna entra en la comparación, y todas cuestan tiempo.
3. Repite para las otras cintas, cambiando el tipo en **Estructura > Forma > C60 abierto**.
? Anota el nombre de cada una como lo escribe el artículo.
4. Para las láminas, usa **Nuevo > Lámina de C60 abierto**, con **Bandas** y **Mapa de la zona**.
? Compara también el **camino** en la zona. Las letras del artículo pueden no ser las del programa.
:::

## Comparar

Gaps en electronvoltios. La línea de arriba de cada par es el tight binding rehecho aquí; la de abajo, la DFT del artículo:

| Cinta | Ancho 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| l-AB, tight binding | 1,25 | 0,51 | 0,23 | 0,13 |
| l-AB, DFT | 1,30 | 0,48 | 0,17 | 0,05 |
| o-AA, tight binding | 0,68 | 0,23 | 0,07 | 0,003 |
| o-AA, DFT | 0,74 | 0,18 | 0,01 | |
| t-AB (α-β), tight binding | 1,12 | 0,87 | 0,76 | 0,71 |
| t-AB (α-β), DFT | 1,23 | 1,05 | 0,96 | 0,91 |
| t-AB (β-β), tight binding | 1,12 | 0,99 | 0,93 | 0,89 |
| t-AB (β-β), DFT | 1,23 | 0,99 | 0,90 | 0,85 |

Todos los valores, bandas y estados están en la [página de resultados](https://iagolirapasssos.github.io/vello-tb/results/) del proyecto [@vellotb]. Lee la tabla en tres niveles:

- **Tendencia:** las familias l y o cierran el gap con el ancho, y la t no lo cierra. El modelo de un parámetro acierta eso, pero en la t-AB (α-β) queda hasta 0,20 eV por debajo de la DFT. Las letras griegas dicen cómo se unen las unidades de naftaleno vecinas: α-β cierra un pentágono, β-β, un hexágono.
- **Número:** en la l-AB la diferencia típica es de 0,06 eV. Es menor que la incertidumbre de la propia DFT, que suele equivocar gaps por mucho más.
- **Error relativo:** en el ancho 4, 0,13 frente a 0,05 es un factor de casi tres. Cerca de cero, un error absoluto pequeño esconde una mala predicción.

:::care Lo que prueba esta coincidencia
Que la física de estas cintas cerca del nivel de Fermi está en los orbitales $\pi$ y en la forma de la red de enlaces. **No** prueba que los gaps medidos serían esos. La DFT del artículo y el tight binding pueden equivocarse juntos, y la DFT con funcionales comunes subestima gaps. Coincidir con otra teoría no es coincidir con la naturaleza.
:::

## Cuando no coincide

Antes de decir que alguien se equivocó, recorre esta lista, de la causa más común a la más rara:

1. **La magnitud es otra.** ¿Gap directo o el menor gap? ¿Por celda o por átomo?
2. **La estructura es otra.** ¿Relajada o ideal? ¿Con qué hidrógenos?
3. **El modelo es otro.** Un signo, una unidad, un vecino más, una convención de $V(x,x)$ o de $V_{pp\sigma}$.
4. **No convergió.** El tuyo, o el de ellos.
5. **Hay una errata.** Ocurre hasta en tablas famosas.
6. **Hay un error de física.** Solo ahora.

Los casos difíciles existen. En la validación de VelloTB, un nivel del silicio en X de una tabla de 1983 es 1,13 eV en el artículo y 1,63 en el cálculo con los parámetros **del propio artículo**, mientras que dieciséis materiales coinciden en $\Gamma$ hasta 0,01 eV [@vogl1983; @vellotbval]. La cuenta de este libro también da 1,63. El camino correcto es registrar la diferencia, decir qué se probó, y no elegir en silencio el número más bonito.

:::idea Rehacer es publicar la mitad
Un artículo rehecho, con el archivo del proyecto, la tabla de comparación y la lista de diferencias, ya es un comienzo de investigación. La pregunta siguiente aparece sola: ¿y si cambio un átomo del borde? ¿Y si estiro la cinta? Cambia **una** cosa, y tienes un resultado que nadie tiene. La última parte del libro muestra cómo convertirlo en artículo.
:::

:::check
Calcula el error cuadrático medio de la línea l-AB. Las diferencias son $-0{,}05$, $0{,}03$, $0{,}06$ y $0{,}08\ \mathrm{eV}$. La suma de los cuadrados es $0{,}0134$, y la raíz de la media, $0{,}058\ \mathrm{eV}$. El mayor error es 0,08 eV. Son los dos números que deben ir al texto.
:::

## Comprueba lo que quedó

:::quiz
? El artículo usa un salto de $-3\ \mathrm{eV}$, y tú prefieres 2,7 porque es más común. Al rehacer el artículo, usa...
+ $-3\ \mathrm{eV}$ | Correcto. Primero reproduce, después cambia y di que cambiaste.
- 2,7 eV | Todos los gaps saldrían un 10% menores, y no sabrías por qué.
- el promedio | No correspondería a ningún trabajo.
? Tu gap es 1,247 y el de la DFT, 1,30. ¿Qué escribir?
- "Coincidencia perfecta" | Di el número. El lector juzga.
- "La DFT está equivocada" | Nada en esta comparación muestra eso.
+ "Diferencia de 0,05 eV, con un único parámetro" | Eso es. El tamaño del error y el costo del modelo, juntos.
? El modelo y la DFT coinciden en las tendencias. ¿Garantiza eso los valores medidos?
- Sí, dos métodos independientes coinciden | Tienen aproximaciones en común, y los dos son teoría.
- Sí, si la diferencia es menor que 0,1 eV | El tamaño no cambia la naturaleza de la comparación.
+ No: los dos pueden equivocarse igual | Correcto. Solo una medida prueba los valores.
:::
