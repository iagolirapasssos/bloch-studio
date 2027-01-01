---
lead: Un cristal es igual a sí mismo después de ciertos giros, espejos y desplazamientos. Esa lista de movimientos dice, sin ninguna cuenta, qué propiedades puede tener el material y cuáles no tendrá nunca.
- nombrar planos y direcciones con índices de Miller
- calcular la distancia entre planos y la densidad de átomos en cada uno
- reconocer las operaciones de simetría de una estructura
- explicar por qué una red no acepta simetría de orden cinco
---
## Dar nombre a los planos

Corta un cristal de silicio. Cortado en una dirección, se parte liso como el vidrio. En otra, resiste. Para hablar de "una dirección" hace falta un nombre preciso, y ese nombre son los [[miller-indices]].

La receta usa los puntos en que el plano corta los ejes de la celda [@iucrmiller]:

:::steps Hallar los índices de un plano
1. Anota dónde corta el plano los tres ejes, en unidades de las aristas. Ejemplo: $x = 1$, $y = 2$, y nunca corta $z$.
? Un plano paralelo a un eje lo corta "en el infinito".
2. Invierte los tres números: $1$, $\frac12$, $0$.
? El inverso de infinito es cero, y el caso difícil se vuelve fácil.
3. Multiplica para llegar a los enteros menores: $(2\,1\,0)$.
? Así, los planos paralelos de la misma familia reciben el mismo nombre.
:::

Un índice negativo lleva una barra encima: $(\bar1\,1\,0)$. Cada tipo de paréntesis quiere decir una cosa. $(hkl)$ es un plano, $\{hkl\}$ son todos los planos equivalentes por simetría, $[uvw]$ es una dirección, y $\langle uvw\rangle$ son todas las direcciones equivalentes.

:::sim miller

En un cristal cúbico, la dirección $[hkl]$ es perpendicular al plano $(hkl)$, y la distancia entre planos vecinos es

:::eq d-spacing

En una red cúbica simple, cuanto mayores los índices, más juntos los planos y menos átomos en cada uno. En la fcc y la bcc hay planos de átomos también a mitad de camino: en el cobre, los $(100)$ están a $a/2$, y los más llenos y más separados son los $(111)$. Un plano con muchos átomos queda lejos de sus vecinos y poco ligado a ellos. Por ahí se abren muchos cristales.

:::steps Cuántos átomos hay en cada cara del cobre
1. En el plano $(111)$, los átomos forman triángulos de lado $d = 2{,}556\ \mathrm{\AA}$. Cada uno ocupa $\frac{\sqrt3}{2}d^2 = 5{,}66\ \mathrm{\AA^2}$: son $17{,}7$ átomos por $\mathrm{nm^2}$.
? Es la disposición más apretada posible en un plano.
2. En el plano $(100)$ hay 2 átomos por cuadrado de lado $a = 3{,}615\ \mathrm{\AA}$: son $15{,}3$ átomos por $\mathrm{nm^2}$.
? Un átomo en el centro, y cuatro esquinas que valen un cuarto cada una.
3. En el plano $(110)$ hay 2 átomos en un rectángulo $a \times a\sqrt2$: son $10{,}8$ átomos por $\mathrm{nm^2}$.
? La cara más abierta. En química de superficies, estas tres caras reaccionan de formas distintas, aunque todas sean cobre.
:::

## Qué es una simetría

Una operación de simetría es un movimiento tras el cual el cristal parece intacto. Hay pocos tipos:

- **Traslación** por un vector de la red.
- **Rotación** de $360°/n$ en torno a un eje.
- **Reflexión** en un espejo.
- **Inversión**: cambiar $\mathbf{r}$ por $-\mathbf{r}$.
- **Combinaciones**, como girar y deslizar medio paso (eje helicoidal) o reflejar y deslizar (plano de deslizamiento).

Las operaciones que dejan un punto quieto forman el [[point-group]]. Hay 32 compatibles con una red, listados ya en el siglo XIX [@itahist]. Sumando las traslaciones se llega al [[space-group]], y son 230 tipos [@itspace]. Todo cristal que se repite está en uno de ellos. El diamante es el número 227, $Fd\bar3m$. El cobre es el 225, $Fm\bar3m$.

:::idea Por qué esto ahorra trabajo
Si dos átomos están ligados por simetría, basta calcular uno. Si dos direcciones son equivalentes, basta medir una. En un cálculo de bandas del cobre, las 48 operaciones del cubo permiten resolver solo $\frac{1}{48}$ de la zona de Brillouin. La simetría es el único atajo que no cuesta precisión.
:::

## Lo que la simetría prohíbe

Franz Neumann enseñaba en 1873 un principio que lleva su nombre: toda propiedad física de un cristal tiene al menos la simetría de su grupo puntual [@neumann]. Parece obvio, y tiene dientes.

Toma un cristal con centro de inversión, como el silicio. La inversión cambia el signo de cualquier vector. Una polarización eléctrica espontánea es un vector. Si existiera, la inversión la cambiaría por menos ella misma, pero el cristal no ha cambiado. La única salida es polarización cero. No hace falta ningún experimento. Por la misma razón, un cristal con centro de inversión no es piezoeléctrico: apretarlo no genera tensión eléctrica. El cuarzo y el arseniuro de galio no tienen ese centro, y sí la generan.

## El número cinco

:::sim rotations

Intenta cubrir el suelo con pentágonos. Sobra una rendija. Con triángulos, cuadrados y hexágonos cierra. El motivo es una cuenta corta, y vale para cualquier red.

:::eq restriction

:::deep Cuenta: por qué solo 1, 2, 3, 4 y 6
Una rotación de ángulo $\theta$ que lleva la red a sí misma lleva vectores de la red a vectores de la red. Escrita en la base $\mathbf{a}_1, \mathbf{a}_2$, su matriz solo tiene números enteros, porque cada vector girado es una suma entera de los dos. Por tanto la traza es entera.

Pero la traza no depende de la base (lo viste en el capítulo de matrices). En ejes perpendiculares, la matriz de rotación tiene traza $2\cos\theta$. Entonces $2\cos\theta$ tiene que ser entero: $-2, -1, 0, 1$ o $2$. Los ángulos son $180°$, $120°$, $90°$, $60°$ y $0°$. El pentágono pediría $2\cos72° = 0{,}618$, que no es entero.
:::

La ley parecía una sentencia final. En abril de 1982, Dan Shechtman vio en el microscopio electrónico una aleación de aluminio y manganeso con un patrón de difracción nítido y simetría de orden diez, algo que ningún cristal podía tener. El artículo salió en 1984 [@shechtman1984]. La aleación está ordenada, pero no se repite: es un [[quasicrystal]]. El teorema es correcto, y era la definición de cristal la demasiado estrecha. La Unión Internacional de Cristalografía la cambió, y por eso el capítulo {ch:why-solids} habló de "ordenado", y no de "repetido".

:::story
A Shechtman le dijeron que releyera los libros básicos y lo invitaron a salir de su grupo de investigación. En 2011 recibió en solitario el Nobel de Química [@nobel2011]. Vale la pena guardar las dos mitades de la lección. Un dato limpio gana a una regla famosa. Y solo convenció porque se comprobó durante dos años antes de publicarse.
:::

:::check
¿Cuál es la distancia entre los planos $(220)$ del silicio? $d = 5{,}431/\sqrt{8} = 1{,}920\ \mathrm{\AA}$. ¿Y los $(111)$? $5{,}431/\sqrt3 = 3{,}136\ \mathrm{\AA}$. Guarda estos dos números. Se vuelven ángulos en el capítulo de difracción.
:::

## Prueba lo que quedó

:::quiz
? Un plano corta los ejes en x = 1, y = 1 y z = 1/2. ¿Cuáles son los índices?
- (1 1 1/2) | Falta invertir, y los índices son enteros.
+ (1 1 2) | Correcto. Los inversos son 1, 1 y 2.
- (2 2 1) | Ese plano corta en 1/2, 1/2 y 1.
? ¿Por qué el silicio puro no puede tener polarización eléctrica espontánea?
- Porque no tiene cargas | Tiene núcleos y electrones, como todo.
+ Porque tiene centro de inversión, y ningún vector sobrevive a él | Sí. Es el principio de Neumann en acción.
- Porque es un semiconductor | Hay semiconductores polares, como el óxido de zinc.
? ¿Qué mostraron los cuasicristales?
- Que el teorema de la restricción es falso | El teorema vale para redes periódicas, y sigue valiendo.
+ Que existe orden de largo alcance sin repetición periódica | Exacto. Lo que cambió fue la definición de cristal.
- Que los pentágonos cubren el plano | Los pentágonos regulares iguales siguen dejando rendijas.
:::
