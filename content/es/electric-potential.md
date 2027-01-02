---
lead: Un campo vectorial tiene tres números por punto. El campo eléctrico estático necesita uno solo. Ese número, el potencial, es lo que miden los voltímetros y lo que entra en la ecuación de Schrödinger.
- pasar del campo al potencial y volver
- calcular la energía de un arreglo de cargas
- explicar por qué el campo es cero dentro de un conductor
- estimar capacitancias y campos cerca de puntas
---
## Por qué existe un potencial

El campo de una carga en reposo no gira: $\nabla\times\mathbf{E} = 0$. Las sumas de campos así tampoco giran. Luego, por la identidad del capítulo {ch:vector-calculus}, hay un escalar cuyo gradiente es el campo. Es el [[voltage]] [@tongem]:

:::eq potential-em

El signo menos es una elección: el campo apunta cuesta abajo, y una carga positiva suelta "cae" hacia potenciales menores. El trabajo entre dos puntos no depende del camino. Solo se miden diferencias, y el cero está donde quieras, en general en el infinito.

Las superficies de igual potencial son las [[equipotential|equipotenciales]]. Moverse sobre ellas no cuesta nada, y el campo las atraviesa en ángulo recto.

:::care Potencial no es energía
$V$ es energía por unidad de carga. Un electrón, con carga negativa, tiene energía $-eV$ y cae hacia potenciales **mayores**. La mitad de los errores de signo en física de semiconductores nace aquí.
:::

## Dónde vive la energía

Para juntar cargas hace falta trabajo. Sumándolo todo, sin contar cada par dos veces:

:::eq es-energy

Las dos formas dan el mismo total, pero cuentan historias distintas. La primera pone la energía en las cargas; la segunda, en el campo. Con campos estáticos no hay modo de decidir. Con ondas, solo la segunda sobrevive, porque la luz lleva energía por donde no hay carga.

Una bola de radio $R$ con carga uniforme guarda $U = \dfrac{3}{5}\,\dfrac{Q^2}{4\pi\varepsilon_0R}$. Si $R \to 0$, la energía explota. La carga puntual con energía infinita es un defecto real de la teoría clásica, y volverá en {ch:moving-charges}.

## Conductores

En un metal hay cargas libres. Si hubiera campo dentro, se moverían. En equilibrio, no se mueven. De ahí sale todo [@osgauss; @fey206]:

- El campo dentro es cero, y el conductor entero está al mismo potencial.
- Por la ley de Gauss, no hay carga en el interior: todo el exceso queda en la superficie.
- Justo fuera, el campo es perpendicular a la superficie y vale $\sigma/\varepsilon_0$.
- Una cavidad vacía dentro de él no siente nada de lo que pasa fuera. Es la [[faraday-cage]].

:::deep Por qué la cavidad vacía tiene campo cero
La pared de la cavidad es una equipotencial. Si hubiera un punto dentro con potencial mayor que el de la pared, existiría un máximo en el vacío. Pero donde no hay carga, $\nabla^2V = 0$, y eso prohíbe máximos y mínimos: el valor en cada punto es la media de los vecinos. Entonces el potencial es constante y el campo, cero. El razonamiento no usó la forma de la caja.
:::

El mismo argumento da el teorema de Earnshaw: ninguna carga queda atrapada en equilibrio estable solo con campos eléctricos estáticos. Por eso un cristal iónico necesita la repulsión cuántica entre las nubes, y una trampa de iones necesita campos que oscilan.

## Condensadores

Dos conductores con cargas opuestas forman un condensador [@oscap]:

:::eq capacitor-eq

Dos placas de 1 cm² separadas 1 mm tienen casi 0,9 pF. El faradio es una unidad enorme. El flash de una cámara usa algo como 100 μF a 300 V, y guarda 4,5 J.

:::steps ¿Hasta qué tensión se puede cargar una esfera?
1. Una esfera de 10 cm de radio a 100 kV tiene $Q = 4\pi\varepsilon_0RV = 1{,}1\times10^{-6}\ \mathrm{C}$.
? El potencial en la superficie es el de una carga puntual en el centro.
2. El campo en la superficie es $E = V/R = 10^6\ \mathrm{V/m}$.
? Divide $Q/4\pi\varepsilon_0R^2$ entre $Q/4\pi\varepsilon_0R$.
3. El aire aguanta cerca de $3\times10^6\ \mathrm{V/m}$, y el máximo es $V_{\max} = E_{\max}R = 3\times10^6\times0{,}1 = 300\ \mathrm{kV}$.
? Para ir más lejos, aumenta el radio. Por eso los generadores de Van de Graaff tienen cúpulas grandes.
:::

El campo en el límite de la chispa guarda solo $\tfrac12\varepsilon_0E^2 = 40\ \mathrm{J/m^3}$. La gasolina guarda cerca de mil millones de veces más por volumen. Los condensadores ganan en rapidez, y no en energía.

## Puntas

Une con un hilo dos esferas de radios distintos. El potencial es igual, y como $E = V/R$, la menor tiene el mayor campo. Una punta es una esfera de radio minúsculo. Con un radio de 100 nm y unos miles de voltios, el campo pasa de algunos V/nm y arranca electrones del metal, o ioniza átomos de gas de la vecindad. Así se hicieron las primeras imágenes de átomos individuales, en el microscopio de iones de campo [@fey206].

## Ejercicios

1. Halla el potencial en el centro de un anillo de radio $a$ y carga $Q$. ¿Y el campo ahí?
2. Dos condensadores, $C_1$ y $C_2$, se conectan en serie. ¿Cuál es la capacitancia?
3. Un condensador cargado se desconecta de la batería, y la distancia entre las placas se duplica. ¿Qué pasa con la energía, y de dónde viene?

:::deep Respuestas
1. $Q/4\pi\varepsilon_0a$ y campo cero. Un potencial alto no quiere decir campo alto.
2. $C_1C_2/(C_1 + C_2)$: la carga es la misma y las tensiones se suman.
3. Se duplica: $U = Q^2/2C$ y $C$ cayó a la mitad. Viene de quien separó las placas, que se atraen.
:::

## Prueba lo que quedó

:::quiz
? Un electrón se suelta en reposo en un campo eléctrico. Va
- hacia potenciales menores | Eso vale para carga positiva.
+ hacia potenciales mayores | Correcto: la energía $-eV$ disminuye.
- a lo largo de una equipotencial | El campo es perpendicular a ella.
? Una caja de metal hueca se pone cerca de una carga. Dentro de ella
+ no hay campo, y las cargas de la pared se reordenaron | Eso es.
- no hay campo, y la pared sigue sin carga | La pared gana carga de los dos signos en la cara de fuera.
- hay un campo débil | En equilibrio, es cero.
? El campo es cero en un punto. El potencial ahí
- es cero | El centro de un anillo cargado es un contraejemplo.
+ puede tener cualquier valor | Correcto. El campo es la pendiente, y no la altura.
- es máximo | Puede ser un punto de silla.
:::
