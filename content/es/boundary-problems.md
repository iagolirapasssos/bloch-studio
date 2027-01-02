---
lead: En la práctica nadie dice dónde están las cargas. Se dice que esta placa está a 5 voltios y aquella a tierra, y que las cargas se las arreglen. Este capítulo enseña a hallar el campo a partir de los bordes.
- reconocer cuándo la solución es única
- usar cargas imagen
- separar variables en cajas y esferas
- escribir el campo lejano con pocos números
---
## Laplace y la media de los vecinos

Donde no hay carga, el potencial obedece a la ecuación de Laplace, $\nabla^2V = 0$. Tiene una lectura sencilla: el valor en cada punto es la media de los valores de alrededor. En una malla, la receta cabe en una línea: cambia cada número por la media de los cuatro vecinos y repite hasta que deje de cambiar.

:::sim emlaplace

Con la punta, los colores se aprietan en el pico y el campo crece. Con la caja hueca, el campo dentro es cero, sea cual sea la tensión. Es la misma cuenta en los dos casos; solo cambió la [[boundary-condition]].

:::idea La licencia para adivinar
Dadas las tensiones en todos los bordes, la solución es **única** [@griffithsem; @tongem]. La prueba: si hubiera dos, su diferencia también obedecería a Laplace y sería cero en los bordes. Como no puede tener máximo ni mínimo en el medio, es cero en todas partes. Consecuencia: no importa cómo hallaste la solución. Si sirve en los bordes y en la ecuación, es ella.
:::

## Cargas imagen

Una carga $q$ está a una distancia $d$ de una placa de metal a tierra. Las cargas de la placa se acomodan de un modo complicado. En vez de buscarlas, olvida la placa y pon una carga $-q$ del otro lado, a la misma distancia. En el plano del medio, los dos potenciales se cancelan. El borde está bien; luego, de este lado, la solución está bien [@fey206]:

:::eq image-eq

:::steps Un electrón cerca de un metal
1. Un electrón a 1 nm de la superficie siente $F = -\dfrac{e^2}{16\pi\varepsilon_0d^2} = -0{,}36\ \mathrm{eV/nm} = -58\ \mathrm{pN}$.
? Es la atracción de su imagen, que está a $2d$ de él.
2. La energía es $U = -\dfrac{e^2}{16\pi\varepsilon_0d} = -0{,}36\ \mathrm{eV}$, la mitad de la de un par de cargas de verdad a la distancia $2d$.
? Al alejar el electrón, la imagen también se mueve, y solo uno de los dos lados tiene campo.
3. Sumada a un campo externo que tira del electrón hacia fuera, esa energía baja la barrera de la superficie.
? Es el efecto Schottky. Ayuda a los electrones a salir del metal en un contacto o en un filamento.
:::

Demasiado cerca, la receta falla: por debajo de unos 0,2 nm la superficie no es un plano, y la energía de la fórmula iría a menos infinito. Ahí hace falta mecánica cuántica.

Para una esfera a tierra de radio $R$ con una carga a una distancia $d$ del centro, la imagen vale $-qR/d$ y queda a $R^2/d$ del centro.

## Separar variables

En una caja rectangular, busca soluciones que sean un producto, $X(x)\,Y(y)$. La ecuación se parte en dos, y cada una tiene senos o exponenciales como respuesta. Para una ranura de anchura $a$ con las dos paredes a tierra:

$$V(x, y) = \sum_n C_n\,\sin\frac{n\pi x}{a}\;e^{-n\pi y/a}$$

Los $C_n$ salen de la serie de Fourier de la tensión en el fondo de la ranura. Fíjate en la exponencial: un detalle de tamaño $a/n$ muere a una distancia $a/n\pi$. El potencial **olvida los detalles** del borde, y los menores primero. Por eso un microscopio de fuerza electrostática tiene que acercarse.

En una esfera, con simetría alrededor de un eje, la misma idea da polinomios de Legendre:

:::eq legendre-eq

:::steps Una esfera de metal en un campo uniforme
1. Lejos de ella el campo es el de antes: $V \to -E_0\,r\cos\theta$.
? Solo el término $l = 1$ crece. Los otros $A_l$ son cero.
2. El borde esférico mezcla solo $l$ iguales: $V = -E_0\,r\cos\theta + \dfrac{B_1}{r^2}\cos\theta$.
? La condición en la superficie debe valer en todos los ángulos a la vez.
3. En $r = R$ el metal tiene $V = 0$: $B_1 = E_0R^3$, y $V = -E_0\left(r - \dfrac{R^3}{r^2}\right)\cos\theta$.
? Es el campo antiguo más el de un dipolo $p = 4\pi\varepsilon_0R^3E_0$.
4. El campo en la superficie es $E_r(R) = 3E_0\cos\theta$, y la carga, $\sigma = 3\varepsilon_0E_0\cos\theta$.
? En el polo, el campo se triplica, sea cual sea el tamaño de la esfera.
:::

## Visto de lejos

De lejos, los detalles se pierden y quedan pocos números. La expansión en multipolos los pone en orden:

:::eq multipole-eq

El primero es la carga total. Si es cero, manda el [[electric-dipole]], con campo

$$\mathbf{E}_{\mathrm{dip}} = \frac{1}{4\pi\varepsilon_0r^3}\left[3(\mathbf{p}\cdot\hat{\mathbf{r}})\hat{\mathbf{r}} - \mathbf{p}\right]$$

Si también es cero, el [[quadrupole]]. La molécula de agua tiene un dipolo de $6{,}2\times10^{-30}\ \mathrm{C\,m}$, y por eso disuelve la sal. La de dióxido de carbono es recta y simétrica: no tiene dipolo, solo cuadrupolo [@fey206]. Un núcleo alargado también tiene cuadrupolo, y su energía en el gradiente del campo eléctrico del cristal es lo que mide la resonancia cuadrupolar.

:::care ¿El dipolo depende del origen?
Solo cuando la carga total no es cero. El primer momento distinto de cero no depende del origen; los siguientes, sí. Al leer "el dipolo de esta molécula cargada", pregunta respecto a qué.
:::

## Ejercicios

1. Una carga está en la esquina de dos placas a tierra en ángulo recto. ¿Cuántas imágenes hacen falta?
2. ¿Cuáles son los momentos dipolar y cuadrupolar de tres cargas en línea, $+q$, $-2q$, $+q$, separadas por $a$?
3. Muestra, por la media de los vecinos, que el potencial en el centro de un cubo con una cara a 60 V y las otras a cero es 10 V.

:::deep Respuestas
1. Tres: dos con el signo cambiado y una, en la diagonal, con el signo original.
2. Dipolo cero. En el eje, $Q_{zz} = 2qa^2(3 - 1) = 4qa^2$.
3. Suma seis problemas girados: con las seis caras a 60 V el centro está a 60 V, y cada cara contribuye igual.
:::

## Prueba lo que quedó

:::quiz
? Hallaste una función que obedece a Laplace y tiene los valores correctos en los bordes. Ella
+ es la solución, aunque haya sido una conjetura | Eso es. El teorema de unicidad lo garantiza.
- puede ser una entre varias | Con el potencial dado en todo el borde, solo hay una.
- debe comprobarse con las cargas | Las cargas salen de ella, por $\sigma = \varepsilon_0E$.
? ¿Dónde está la carga imagen en realidad?
- En el interior del metal | Ahí dentro el campo es cero.
+ En ninguna parte: representa la carga repartida en la superficie | Correcto. Solo sirve del lado de fuera.
- En el infinito | Es la cuenta la que la pone detrás del espejo.
? Un objeto neutro tiene dipolo cero. Su campo, lejos, cae como
- $1/r^2$ | Eso sería una carga.
- $1/r^3$ | Eso sería un dipolo.
+ $1/r^4$ o más deprisa | Sí. El cuadrupolo viene después.
:::
