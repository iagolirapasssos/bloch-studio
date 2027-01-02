---
lead: Dos cargas se empujan o se atraen a través del vacío. La idea que lo organizó todo fue cambiar esa fuerza a distancia por un campo, que existe en el espacio aunque no haya nadie para sentirlo.
- calcular fuerzas y campos de cargas dadas
- dibujar y leer líneas de campo
- usar la ley de Gauss cuando hay simetría
- decir con qué precisión se ha probado la ley del inverso del cuadrado
---
## La carga

La carga eléctrica tiene dos signos, se conserva siempre y viene en múltiplos de $e = 1{,}602\times10^{-19}\ \mathrm{C}$ en las partículas libres. Casi nunca notamos su enormidad, porque la materia común es neutra con una precisión asombrosa.

Entre el protón y el electrón del hidrógeno, a una distancia de un radio de Bohr, la fuerza es $\dfrac{e^2}{4\pi\varepsilon_0a_0^2} = 8{,}24\times10^{-8}\ \mathrm{N}$. La atracción gravitatoria entre los dos es $2\times10^{39}$ veces menor. Toda la química y toda la física de los sólidos son la parte que queda cuando esas fuerzas casi se cancelan.

## De la fuerza al campo

La fuerza sobre una carga de prueba es proporcional a ella. Al dividir entre ella, queda algo que solo depende de las otras: el campo eléctrico. Y los campos se suman [@osgauss; @tongem]:

:::eq coulomb-e

Esa suma es la [[superposition]] en acción, y es un hecho experimental, no una obviedad. Dice que la presencia de una tercera carga no altera la fuerza entre las dos primeras.

Las [[field-line|líneas de campo]] lo hacen visible. Salen de las cargas positivas, llegan a las negativas y nunca se cruzan, porque en cada punto el campo tiene una sola dirección.

:::sim emcharges

Empieza con $+1$ y $-1$. Después iguala los signos y busca el punto de campo cero entre las dos. Pon $+3$ y $-1$: dos de cada tres líneas escapan lejos, como si ahí hubiera una carga $+2$.

## La ley de Gauss

El campo cae como $1/r^2$, y el área de una esfera crece como $r^2$. El producto es constante: el flujo de una carga es el mismo por cualquier superficie que la envuelva, redonda o arrugada.

:::eq gauss-em

La forma de la derecha sale de la izquierda por el teorema de Gauss del capítulo {ch:vector-calculus}. Es una de las cuatro ecuaciones de Maxwell y, a diferencia de la ley de Coulomb, sigue valiendo cuando las cargas se mueven.

:::steps Una bola con carga uniforme
1. Por simetría, el campo es radial y solo depende de $r$. Elige una esfera de radio $r$.
? Girar la bola no cambia nada, así que el campo no puede preferir una dirección.
2. Dentro de la bola: $E\cdot4\pi r^2 = \dfrac{1}{\varepsilon_0}\,\rho\,\dfrac{4\pi r^3}{3}$, y $E = \dfrac{\rho\,r}{3\varepsilon_0}$.
? Solo cuenta la carga encerrada. La cáscara de fuera no produce ningún campo ahí.
3. Fuera, toda la carga está dentro: $E = \dfrac{Q}{4\pi\varepsilon_0r^2}$.
? Desde fuera, la bola no se distingue de un punto.
4. El campo crece en línea recta hasta la superficie y después cae como $1/r^2$.
? Los dos valores coinciden en $r = R$.
:::

El mismo truco da los otros dos resultados que conviene saber de memoria: $\lambda/(2\pi\varepsilon_0r)$ para un hilo largo con carga $\lambda$ por metro, y $\sigma/(2\varepsilon_0)$ para un plano con carga $\sigma$ por área, que ni siquiera depende de la distancia.

:::care La ley vale siempre, el truco no
La ley de Gauss es cierta para cualquier superficie. Pero solo entrega el campo cuando la simetría permite sacarlo de la integral. Para un cubo con carga, el flujo es fácil y el campo no.
:::

## Cuánta carga cabe en una superficie

El aire seco deja de aislar cerca de $3\times10^6\ \mathrm{V/m}$. En la superficie de un conductor, $E = \sigma/\varepsilon_0$, y por tanto $\sigma = \varepsilon_0E = 8{,}85\times10^{-12}\times3\times10^6 = 2{,}7\times10^{-5}\ \mathrm{C/m^2}$. Parece poco, y lo es: un electrón de más por cada 6000 nm², cuando la superficie tiene unos diez átomos por nm². Basta que un átomo de cada sesenta mil gane un electrón para que el aire chispee. En un transistor, campos cientos de veces mayores, dentro de un aislante sólido, logran lo que el aire no permite.

## ¿El exponente es de verdad 2?

Si la fuerza fuera como $1/r^{2+q}$, habría campo dentro de una cáscara conductora cargada. Buscar ese campo es una prueba mucho más sensible que medir la fuerza con una balanza. En 1971, Edwin Williams, James Faller y Henry Hill hallaron $q$ igual a $(2{,}7 \pm 3{,}1)\times10^{-16}$: compatible con cero [@williams1971]. La misma idea se puede leer como un límite para la masa del fotón, y hoy los mejores límites vienen del campo magnético en el sistema solar [@goldhaber2010]. Volvemos a esto en {ch:em-field-theory}.

## Ejercicios

1. Dos cargas $+q$ están a una distancia $2a$. ¿Cuál es el campo en el medio? ¿Y en un punto del plano medio, a una distancia $x$?
2. ¿Cuál es el flujo por una cara de un cubo con una carga $q$ en el centro? ¿Y si la carga está en un vértice?
3. Dos planos paralelos tienen cargas $+\sigma$ y $-\sigma$. Halla el campo entre ellos y fuera de ellos.

:::deep Respuestas
1. Cero en el medio. En el plano, $\dfrac{2qx}{4\pi\varepsilon_0(x^2 + a^2)^{3/2}}$, hacia fuera.
2. $q/6\varepsilon_0$. En el vértice, ocho cubos comparten la carga, y solo tres caras de cada uno reciben flujo: $q/24\varepsilon_0$ en cada una de esas tres y cero en las que tocan la carga.
3. $\sigma/\varepsilon_0$ entre ellos y cero fuera.
:::

## Prueba lo que quedó

:::quiz
? Una superficie cerrada no tiene carga dentro. El campo sobre ella
- es cero | Las cargas de fuera producen campo en la superficie.
+ puede no ser cero, pero el flujo total sí lo es | Correcto. Lo que entra sale.
- es uniforme | Nada obliga a eso.
? ¿Por qué no se cruzan las líneas de campo?
- Porque se repelen | Las líneas son dibujos, no objetos.
+ Porque en cada punto el campo tiene una sola dirección | Eso es.
- Se cruzan donde hay carga negativa | Ahí terminan.
? Duplicas el radio de una esfera gaussiana alrededor de una carga. El flujo
- cae a la cuarta parte | El campo cae a la cuarta parte, pero el área se cuadruplica.
- se duplica | El área y el campo se compensan.
+ no cambia | Sí. Es el contenido de la ley de Gauss.
:::
