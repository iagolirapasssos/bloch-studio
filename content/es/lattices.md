---
lead: Para describir un cristal entero bastan tres vectores y una lista corta de átomos. Este capítulo enseña a leer y a escribir esa descripción, que es la primera línea de todo cálculo de estructura electrónica.
- separar red y base en cualquier cristal
- distinguir la celda primitiva de la celda convencional
- calcular la densidad de un material a partir de la celda
- contar vecinos y la fracción del espacio ocupada
---
## Red más base

Mira un papel pintado. Hay un motivo, una flor por ejemplo, y hay una regla que dice dónde repetir la flor. Un cristal es igual. La regla de repetición es la [[lattice|red]]: un conjunto infinito de puntos, todos con el mismo entorno. El motivo es la [[basis|base]]: el átomo o el grupo de átomos que se coloca en cada punto.

La red entera sale de tres vectores:

:::eq lattice-vectors

Los números $n_1, n_2, n_3$ son enteros cualesquiera. Avanza un paso entero a lo largo de uno de los vectores y el paisaje es idéntico.

:::care Los átomos no son la red
En el grafeno, los átomos forman un panal. Pero el panal no es una red. Ponte en un átomo y mira sus tres vecinos. Pasa al átomo de al lado y mira otra vez: los tres vecinos apuntan ahora al lado opuesto. Los entornos son distintos. El grafeno es una red triangular con una base de dos átomos [@castroneto2009]. Ese "dos" es el motivo de todo lo que el grafeno tiene de especial.
:::

## La celda

El paralelepípedo formado por los tres vectores es una [[unit-cell|celda]]. Apilada, llena el espacio sin dejar rendijas. Su volumen es

:::eq cell-volume

Cuando la celda contiene exactamente un punto de la red, es [[primitive-cell|primitiva]]: es la menor posible. Hay muchas formas de elegirla, todas con el mismo volumen [@delftcryst]. Una de ellas es especial. Toma un punto de la red y quédate con toda la región que está más cerca de él que de cualquier otro. Es la [[wigner-seitz]], que siempre muestra toda la simetría de la red. En el espacio recíproco cambiará de nombre a zona de Brillouin.

Muchas veces la celda primitiva está torcida y esconde la simetría. Por eso se usa también la [[conventional-cell|celda convencional]], mayor y más bonita. La del cobre es un cubo con 4 puntos de la red, y la primitiva tiene un cuarto de ese volumen.

:::idea Cuál usar en un cálculo
Usa la primitiva para calcular, porque menos átomos quiere decir una matriz menor. Usa la convencional para dibujar, para hablar de planos y para montar superficies. Confundir las dos es uno de los errores más comunes de quien empieza, y el síntoma es tener cuatro veces más bandas que el artículo.
:::

## Las estructuras que aparecen a todas horas

:::sim lattice

- **Cúbica centrada en las caras (fcc):** cobre, aluminio, plata, oro. Cada átomo tiene 12 vecinos. Es el apilamiento de naranjas.
- **Cúbica centrada en el cuerpo (bcc):** hierro, wolframio, sodio. Son 8 vecinos, más 6 solo un 15% más lejos.
- **Hexagonal compacta (hcp):** magnesio, zinc. También 12 vecinos, si las esferas son perfectas; en el zinc, 6 de ellos quedan un 9% más lejos. La diferencia con la fcc es el orden de las capas: ABAB en vez de ABCABC.
- **Diamante:** carbono, silicio, germanio. Red fcc con base de dos átomos, en $(0,0,0)$ y $(\frac14,\frac14,\frac14)$. Solo 4 vecinos.
- **Sal gema:** NaCl y muchos óxidos. Red fcc con base de dos iones.
- **Cloruro de cesio:** red cúbica *simple* con base de dos iones. Parece bcc, pero no lo es, porque el centro y la esquina son átomos distintos.

¿Cuántas redes distintas existen? En tres dimensiones, Auguste Bravais mostró que son solo 14, agrupadas en 7 sistemas [@iucrbravais; @itahist]. Todo cristal que se repite usa una de ellas. Lo que varía sin límite es la base.

## Cuánto del espacio ocupan los átomos

Imagina esferas iguales que se tocan. La fracción del volumen dentro de ellas es el [[packing-fraction|factor de empaquetamiento]]. Para la fcc:

:::steps El empaquetamiento de la fcc
1. En la cara del cubo, los átomos se tocan a lo largo de la diagonal. Mide $a\sqrt2$ y contiene cuatro radios: $r = a\sqrt2/4$.
? Un radio del átomo de la esquina, dos del átomo del centro de la cara, uno de la otra esquina.
2. El cubo contiene 4 átomos: 8 esquinas que valen $\frac18$ cada una, y 6 caras que valen $\frac12$.
? Un átomo en la esquina se reparte entre 8 cubos. Uno en el centro de la cara, entre 2.
3. El volumen de las esferas es $4\times\frac43\pi r^3 = \frac{16}{3}\pi\frac{2\sqrt2a^3}{64} = \frac{\pi\sqrt2}{6}a^3$.
? El $a^3$ se cancela con el volumen del cubo, y por eso el resultado no depende del material.
4. El factor es $\pi\sqrt2/6 = 0{,}7405$: el 74% del espacio.
? La bcc da 0,680, la cúbica simple da 0,524, y el diamante da solo 0,340.
:::

¿Se puede hacer mejor que el 74%? Johannes Kepler apostó que no, en 1611. La prueba tardó casi cuatro siglos, y la publicó Thomas Hales en 2005, con ayuda de ordenador [@hales2005]. La fcc y la hcp empatan en el máximo.

En la hcp hay un segundo parámetro, la altura $c$. Las esferas perfectas piden $c/a = \sqrt{8/3} = 1{,}633$. El magnesio tiene $5{,}2103/3{,}2094 = 1{,}623$, casi esferas. El zinc tiene $4{,}947/2{,}665 = 1{,}856$, bien estirado [@nbs539v1]. Cuando la medida se aparta de la esfera, es señal de que el enlace tiene dirección.

## De la celda a la balanza

Con la celda en la mano, la densidad sale de una división:

:::eq density

:::steps El silicio, de los rayos X a la balanza
1. La celda convencional tiene 8 átomos y arista $a = 0{,}54311\ \mathrm{nm}$ [@srm640g].
? Son 4 puntos de la red fcc por 2 átomos de la base.
2. La masa es $8\times28{,}0855\times1{,}6605\times10^{-27}\ \mathrm{kg} = 3{,}731\times10^{-25}\ \mathrm{kg}$.
? La unidad de masa atómica convierte la tabla periódica en kilogramos.
3. El volumen es $a^3 = 1{,}6020\times10^{-28}\ \mathrm{m^3}$, y la densidad es $2329\ \mathrm{kg/m^3}$.
? Una regla de rayos X predice lo que mide una balanza. Invertida, esta cuenta sirvió para contar átomos en esferas de silicio y determinar la constante de Avogadro.
:::

## Escribir un cristal en un archivo

Todo programa pide lo mismo: los tres vectores, los elementos y las posiciones. Las posiciones suelen ser [[fractional-coordinates|fraccionarias]], es decir, medidas en unidades de los vectores de la celda. Así es la celda primitiva del silicio, en angstroms, en el formato que VASP llama POSCAR:

```text
Si primitiva
1.0
0.00000 2.71555 2.71555
2.71555 0.00000 2.71555
2.71555 2.71555 0.00000
Si
2
Direct
0.00 0.00 0.00
0.25 0.25 0.25
```

Tres líneas de vectores, dos átomos. Comprueba el volumen: $2\times2{,}71555^3 = 40{,}05\ \mathrm{\AA^3}$, un cuarto de $5{,}4311^3 = 160{,}2\ \mathrm{\AA^3}$. Es una prueba de diez segundos que atrapa la mayoría de los errores de tecleo.

:::vello En VelloTB
El panel de estructura pide la misma información: vectores, átomos y posiciones. El proyecto de ejemplo [grafeno enrollado en tubo](https://iagolirapasssos.github.io/vello-tb/#project=tube-zigzag) muestra una celda con muchos átomos, generada a partir de la red de dos átomos del grafeno.
:::

:::check
¿Cuál es la distancia entre vecinos en el cobre? En la fcc es $a/\sqrt2 = 3{,}615/1{,}4142 = 2{,}556\ \mathrm{\AA}$. ¿Y en el silicio? Es un cuarto de la diagonal del cubo: $a\sqrt3/4 = 2{,}352\ \mathrm{\AA}$. Comprueba las fracciones en la simulación.
:::

## Prueba lo que quedó

:::quiz
? El cloruro de cesio tiene un átomo en la esquina del cubo y otro, distinto, en el centro. ¿Cuál es su red?
- Cúbica centrada en el cuerpo | Lo sería, si los dos átomos fueran iguales.
+ Cúbica simple, con base de dos átomos | Correcto. Solo los puntos equivalentes cuentan para la red.
- Cúbica centrada en las caras | No hay átomos en las caras.
? ¿Cuántos átomos tiene la celda primitiva del diamante?
- 8 | Ese es el número de la celda convencional.
+ 2 | Eso es: un punto de la red fcc, con base de dos átomos.
- 4 | Cuatro es el número de puntos de la red en la celda convencional.
? Alguien calculó las bandas del aluminio y halló cuatro veces más bandas que el artículo. ¿Qué ocurrió, probablemente?
+ Usó la celda convencional en vez de la primitiva | Sí. Cuatro veces más átomos da cuatro veces más bandas, plegadas en una zona menor.
- Usó un parámetro de red equivocado | Eso cambia las energías, no el número de bandas.
- Contó demasiados electrones | El número de electrones cambia el nivel de Fermi, no la cantidad de bandas.
:::
