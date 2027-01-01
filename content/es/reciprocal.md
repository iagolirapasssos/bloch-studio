---
lead: Todo diagrama de bandas tiene en el eje horizontal letras misteriosas, Γ, X, L, K. Son direcciones en un mapa que no es el del espacio común. Este capítulo construye ese mapa y enseña a caminar por él.
- construir los vectores de la red recíproca de cualquier red
- dibujar la primera zona de Brillouin
- leer los puntos y los caminos de un diagrama de bandas
- contar cuántos estados caben en una banda
---
## Las ondas que encajan con la red

En el capítulo {ch:waves}, una función que se repite cada $a$ solo aceptaba ondas con $k = 2\pi n/a$. En tres dimensiones la pregunta es la misma. ¿Qué ondas planas $e^{i\mathbf{G}\cdot\mathbf{r}}$ tienen el mismo valor en todos los puntos de la red? Las que obedecen

:::eq bragg-g

Los vectores $\mathbf{G}$ que lo cumplen forman, ellos mismos, una red: la [[reciprocal-lattice|red recíproca]]. Sus vectores básicos salen de una regla simple, "mi producto con mi pareja es $2\pi$, y con los otros es cero":

:::eq reciprocal

La primera fórmula es la definición, y la segunda es la receta [@tongssp]. Josiah Willard Gibbs ya usaba esta construcción en 1881, para hacer cuentas con vectores, y fue Paul Ewald, en 1913, quien la puso al servicio de la cristalografía [@iucrrec].

:::idea Cómo imaginarlo
En el espacio real, un vector dice *dónde*. En el espacio recíproco, un vector dice *con qué ritmo*. Cerca del origen están las variaciones lentas, de largo alcance. Lejos del origen están las rápidas, los detalles finos. Es como la partitura de una música: otro dibujo de lo mismo, en el que lo que se repite en el tiempo se vuelve un punto en el papel.
:::

:::sim brillouin

Aumenta la longitud $a_1$, que estira toda la red, y mira cómo encogen los dos vectores recíprocos. Cambia solo la razón entre las longitudes, y solo $\mathbf{b}_2$ cambia de tamaño. Compara las áreas: el producto es siempre $(2\pi)^2$. En tres dimensiones, el volumen de la zona es $(2\pi)^3$ dividido entre el volumen de la celda. Celda grande, zona pequeña.

## Cada G es una familia de planos

El vector $\mathbf{G} = h\mathbf{b}_1 + k\mathbf{b}_2 + l\mathbf{b}_3$ es perpendicular a los planos $(hkl)$, y su tamaño da la distancia entre ellos:

:::eq g-spacing

Los índices de Miller, que parecían una receta arbitraria, son las coordenadas de un punto en la red recíproca [@iucrrec; @authier]. Ahora queda claro por qué se invierte: este es el espacio de los inversos.

:::steps La recíproca de la fcc es bcc
1. Los vectores primitivos de la fcc son $\mathbf{a}_1 = \frac a2(0,1,1)$, $\mathbf{a}_2 = \frac a2(1,0,1)$, $\mathbf{a}_3 = \frac a2(1,1,0)$. El volumen es $a^3/4$.
? Son las mitades de las diagonales de las tres caras que se encuentran en una esquina.
2. El producto vectorial $\mathbf{a}_2\times\mathbf{a}_3$ es $\frac{a^2}{4}(-1, 1, 1)$.
? Componente a componente: $(0\cdot0 - 1\cdot1,\ 1\cdot1 - 1\cdot0,\ 1\cdot1 - 0\cdot1)$.
3. Entonces $\mathbf{b}_1 = 2\pi\,\frac{a^2/4}{a^3/4}(-1,1,1) = \frac{2\pi}{a}(-1,1,1)$.
? Comprueba: $\mathbf{b}_1\cdot\mathbf{a}_1 = \frac{2\pi}{a}\cdot\frac a2(0 + 1 + 1) = 2\pi$. Y $\mathbf{b}_1\cdot\mathbf{a}_2 = \pi(-1 + 0 + 1) = 0$.
4. Los tres vectores son $\frac{2\pi}{a}(-1,1,1)$ y sus permutaciones: una red cúbica centrada en el cuerpo, con un cubo de arista $4\pi/a$.
? Por la misma cuenta al revés, la recíproca de la bcc es fcc. La recíproca de la recíproca es la red original.
:::

## La primera zona de Brillouin

Vimos que, en una fila de átomos, $k$ y $k + 2\pi/a$ son lo mismo. En tres dimensiones, $\mathbf{k}$ y $\mathbf{k} + \mathbf{G}$ son equivalentes para cualquier $\mathbf{G}$. Basta, por tanto, una celda del espacio recíproco. La elección de todos es la de Wigner-Seitz: los puntos más próximos al origen que a cualquier otro $\mathbf{G}$. Es la [[brillouin-zone]].

Las paredes de la zona son los planos que cortan cada $\mathbf{G}$ por la mitad, a medio camino del origen. Una onda que llega a la pared tiene una propiedad especial: ella y su pareja $\mathbf{k} - \mathbf{G}$ tienen la misma longitud, y por tanto la misma energía, si el electrón fuera libre. Dos ondas de igual energía, unidas por la red. Ya sabes lo que ocurre: un anticruce. En las paredes de la zona nacen los [[gap|gaps]].

## Leer las letras

Algunos puntos de la zona tienen simetría alta, y recibieron nombres. El centro es siempre $\Gamma$.

| Red | Punto | Dónde está |
|---|---|---|
| fcc | X | centro de la cara cuadrada, $\frac{2\pi}{a}(1, 0, 0)$ |
| fcc | L | centro de la cara hexagonal, $\frac{\pi}{a}(1, 1, 1)$ |
| fcc | W, K, U | vértices y aristas |
| bcc | H, N, P | un vértice, el centro de una cara, otro vértice |
| triangular | M | mitad de un lado del hexágono |
| triangular | K | vértice del hexágono |

Un [[band-diagram|diagrama de bandas]] es un paseo por esos puntos. Recorre líneas rectas entre ellos, por ejemplo $\Gamma$–X–W–K–$\Gamma$–L, y dibuja las energías en cada paso. Los caminos usados hoy en la mayoría de los programas los estandarizaron Setyawan y Curtarolo para todas las redes [@setyawan2010].

:::care El diagrama no lo muestra todo
Un paseo por líneas de alta simetría visita una parte ínfima de la zona. El gap verdadero puede estar fuera de él. En la mayoría de los materiales comunes los extremos caen en las líneas, pero eso es una costumbre de la naturaleza, no un teorema. Para afirmar el valor de un gap, compruébalo también con la densidad de estados, calculada en toda la zona.
:::

:::steps Los números del grafeno
1. La red triangular tiene lado $a = 2{,}46\ \mathrm{\AA}$, que es $\sqrt3$ veces el enlace de $1{,}42\ \mathrm{\AA}$ [@castroneto2009].
? La distancia entre átomos y el parámetro de red son cosas distintas. Confundirlos es un error clásico.
2. Los vectores recíprocos miden $4\pi/(\sqrt3a) = 2{,}95\ \mathrm{\AA^{-1}}$, y la zona es un hexágono.
? El factor $2/\sqrt3$ viene del ángulo de 60° entre los vectores de la red.
3. La distancia de $\Gamma$ a M es la mitad de eso: $1{,}47\ \mathrm{\AA^{-1}}$. La de $\Gamma$ a K es $4\pi/(3a) = 1{,}70\ \mathrm{\AA^{-1}}$.
? K es el vértice, más lejos del centro que la mitad del lado, por un factor $2/\sqrt3$.
4. En K, las dos bandas del grafeno se encuentran.
? Ahí viven los conos de Dirac, del capítulo sobre grafeno.
:::

## Cuántos estados caben

Un cristal real es finito. Con $N$ celdas, las ondas tienen que encajar en el tamaño total, como en el anillo del capítulo {ch:eigenvalues}, y eso permite exactamente $N$ valores de $\mathbf{k}$ dentro de la zona. Cada banda tiene entonces $N$ estados, y cada estado admite dos electrones:

:::eq states-per-band

Esta frase decide la mitad de este libro. Si cada celda aporta un número impar de electrones, la última banda queda medio llena, y el material tiende a ser un metal. Con un número par, hay una posibilidad de que las bandas se llenen por completo y el material sea un aislante. La palabra es "tiende": las bandas pueden solaparse, y la repulsión entre electrones puede cambiarlo todo.

:::check
El sodio tiene un electrón de valencia y un átomo por celda primitiva: su banda queda medio llena, y es un metal. El silicio tiene $2\times4 = 8$ electrones de valencia por celda, que llenan 4 bandas: puede tener un gap, y lo tiene.
:::

:::vello El camino en VelloTB
Cuando pidas un diagrama de bandas, el programa te preguntará el camino y cuántos puntos usar en cada tramo. El camino debe ser el de *tu* celda. Si la celda tiene el doble de tamaño en una dirección, la zona tiene la mitad, y las letras cambian de sitio.
:::

## Prueba lo que quedó

:::quiz
? Duplicas el tamaño de la celda en una dirección. ¿Qué ocurre con la zona de Brillouin?
- Se duplica en esa dirección | El espacio recíproco funciona al revés.
+ Se reduce a la mitad en esa dirección | Correcto. Y por eso las bandas se pliegan y parecen el doble de numerosas.
- No cambia | La zona depende de los vectores de la celda.
? ¿Por qué aparecen los gaps en las paredes de la zona de Brillouin?
+ Porque allí dos ondas de igual energía están unidas por la red | Sí. Es el anticruce de dos niveles.
- Porque las ondas no pueden salir de la zona | Nada las retiene. Los puntos de fuera son copias de los de dentro.
- Porque allí hay átomos | La zona está en el espacio recíproco, donde no hay átomos.
? Una celda tiene 3 electrones de valencia. ¿Qué tiende a ser el material, según la teoría de bandas?
+ Metal, porque una banda queda medio llena | Eso es. Cada banda admite dos electrones por celda, y sobra uno.
- Aislante, porque 3 es poco | Lo que importa es si el número es par o impar.
- Semiconductor | Haría falta un número par y un gap pequeño.
:::
