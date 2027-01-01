---
lead: Un hilo de cobre y un trozo de vidrio de cuarzo están hechos del mismo tipo de cosa: núcleos y electrones. Uno de ellos conduce la electricidad decenas de cuatrillones de veces mejor que el otro. Explicar por qué es el tema de este libro.
- explicar qué es un sólido cristalino y qué pregunta la física del estado sólido
- usar órdenes de magnitud para comparar materiales
- estimar cuántos átomos hay en un grano y cuántos de ellos están en la superficie
- estudiar este libro de la forma que más enseña, y no solo leerlo
---
## Una pregunta que cabe en un enchufe

Pela un cable. Dentro hay cobre, y alrededor hay plástico. El cobre lleva la corriente, y el plástico protege tu mano. Nadie tuvo que poner "piezas que conducen" en el cobre: está hecho de átomos neutros, cada uno con un núcleo y 29 electrones. El plástico también está hecho de átomos neutros.

Lo que mide esa diferencia es la [[resistivity]]. La de la plata, la menor entre los metales comunes, es $1{,}59\times10^{-8}\ \Omega\,\mathrm{m}$. La del cuarzo fundido llega a $7{,}5\times10^{17}\ \Omega\,\mathrm{m}$ [@hyperres]. La razón entre ambas es cercana a $5\times10^{25}$. Pocas magnitudes de la naturaleza varían tanto de un objeto de tu cocina a otro.

:::sim resist

Mira el silicio en el gráfico. No es un punto, es una franja: su resistividad depende de cuántos átomos extraños hay en medio. El gráfico muestra solo una parte: muy puro, el silicio pasa de 3000 Ω·m. Un material en el que se puede elegir la conducción es un [[semiconductor]], y con ellos Shockley, Bardeen y Brattain descubrieron el efecto transistor, premiado con el Nobel de 1956 [@nobel1956].

## Qué es un sólido, al fin y al cabo

En un gas, cada átomo viaja solo. En un sólido, cada átomo tiene vecinos fijos y solo vibra alrededor de su sitio. Cuando esos sitios están ordenados a lo largo de distancias enormes, el sólido es un [[crystal]]. La sal, el azúcar, la nieve, el hierro y el silicio son cristales. El vidrio es la excepción famosa: los átomos están sujetos, pero sin orden de largo alcance.

La definición que usan hoy los cristalógrafos habla exactamente de eso: un sólido es un cristal cuando sus átomos forman, en promedio, una disposición ordenada de largo alcance [@iucrcrystal]. La palabra es "ordenada", y no "repetida", por un buen motivo que aparece en el capítulo {ch:symmetry}.

:::idea Por qué el orden ayuda tanto
Un milímetro cúbico de cobre tiene cerca de $10^{20}$ átomos. Seguir cada uno es imposible. Pero si la disposición se repite, basta conocer un pedacito y la regla de repetición. El orden transforma un problema imposible en uno pequeño. Casi todo en este libro usa ese truco.
:::

## Más es diferente

Si conocemos las leyes que rigen un electrón y un núcleo, ¿por qué no calcularlo todo de una vez? Philip Anderson respondió en 1972, en un artículo de cuatro páginas llamado *More is different* [@anderson1972]. Conocer las leyes de abajo no permite, por sí solo, reconstruir lo que pasa arriba. Cuando hay muchas partículas juntas, surgen comportamientos que ninguna de ellas tiene: rigidez, magnetismo, superconductividad. Un solo átomo de hierro no es un imán de nevera, y un solo átomo de cobre no "conduce".

Ese surgimiento tiene nombre, [[emergence]], y es la razón de que la física del estado sólido tenga sus propios conceptos. Pronto conocerás tres:

- **Bandas de energía:** las franjas de energía que un electrón puede tener dentro de un cristal. Deciden si el material conduce.
- **Fonones:** las vibraciones colectivas de los átomos. Guardan casi todo el calor y, en los aislantes, también lo conducen.
- **Rotura de simetría:** cuando el conjunto elige un estado menos simétrico que las leyes que lo gobiernan. Es lo que ocurre cuando un líquido se congela o cuando un imán apunta hacia un lado.

:::story
La expresión "física del estado sólido" empezó a difundirse a mediados de los años 1930, y la Sociedad Estadounidense de Física creó su división de estado sólido en 1947, el mismo año del transistor. Con el tiempo el nombre pasó a ser "materia condensada", para incluir líquidos cuánticos y cristales líquidos. Hoy es la mayor rama de la física en Estados Unidos y en la mayoría de los países [@cohen2006].
:::

## Cuántos átomos, y cuántos en la superficie

Vale la pena hacer una cuenta ahora, porque explica de dónde saca su fuerza la palabra "nano".

:::steps Un grano de cobre de 1 mm
1. El cobre cristaliza en cubos de arista $a = 0{,}3615\ \mathrm{nm}$, medida con rayos X [@nbs539v1]. Cada cubo contiene 4 átomos.
? Los 4 átomos vienen de la estructura cúbica centrada en las caras, contada en el capítulo de redes cristalinas. Por ahora, acepta el número.
2. El volumen de un cubo es $a^3 = 0{,}3615^3 = 0{,}0472\ \mathrm{nm^3}$.
? Usamos nanómetros porque es la escala natural: los números quedan cerca de 1 y los errores se notan.
3. En $1\ \mathrm{mm^3} = 10^{18}\ \mathrm{nm^3}$ caben $10^{18}/0{,}0472 = 2{,}12\times10^{19}$ cubos. Por 4, son $8{,}5\times10^{19}$ átomos.
? Un milímetro tiene $10^6$ nanómetros, y el cubo de eso es $10^{18}$.
4. Ahora la superficie. Cada cuadrado $a^2$ de una cara tiene 2 átomos. Las 6 caras suman $6 \times 2 \times (10^6/0{,}3615)^2 = 9{,}2\times10^{13}$ átomos.
? El número de cuadraditos en una cara es el lado del grano dividido entre $a$, al cuadrado.
5. La fracción en la superficie es $9{,}2\times10^{13}/8{,}5\times10^{19} \approx 10^{-6}$: un átomo de cada millón.
? Por eso, en un objeto común, la superficie apenas pesa en las propiedades del volumen.
6. Repite con un grano de $10\ \mathrm{nm}$ de lado: son $8{,}5\times10^{4}$ átomos, de los cuales $9{,}2\times10^{3}$ en la superficie. La fracción sube al 11%.
? El volumen cae con el cubo del lado y el área con el cuadrado. Al encoger, gana la superficie. Ese cambio hace que un material nanométrico se comporte de otra manera.
:::

## El camino del libro

El libro tiene once partes. Están en orden, y cada una usa las anteriores.

1. **Herramientas.** Ondas, matrices, mecánica cuántica y estadística, desde cero.
2. **Estructura.** Dónde están los átomos y cómo lo sabemos.
3. **Física estadística, vibraciones y electrones.** Lo que hacen juntos muchos cuerpos.
4. **[[tight-binding|Tight binding]] y [[dft|DFT]].** Los dos métodos con que se calculan materiales hoy.
5. **Simuladores e investigación.** Qué programa usar, cómo formular una pregunta y cómo publicar la respuesta.

No necesitas saber cálculo para empezar. Cuando aparezca una derivada o una integral, el texto dirá qué significa. Lo que necesitas es paciencia con cuentas pequeñas.

:::care Un modelo no es el material
Todo cálculo de este libro usa un [[model]]: una versión simplificada de la realidad, buena para unas preguntas y mala para otras. Un modelo que acierta el color de un cristal puede fallar en la dureza. Guarda siempre dos preguntas: ¿qué se dejó fuera, y con qué medida se comparó el resultado?
:::

## Cómo estudiar con este libro

Un análisis que reunió cientos de estudios sobre técnicas de aprendizaje encontró dos que destacan: ponerse a prueba y repartir el estudio en varios días [@donoghue2021]. Releer y subrayar rinden mucho menos. El libro se construyó en torno a eso:

- **Toca los "?".** Cada término, fórmula y control tiene una explicación corta con la definición, la unidad y lo que cambia cuando cambia el valor.
- **Juega antes de leer la conclusión.** Intenta predecir lo que hará la simulación y solo después mueve el control.
- **Responde a las preguntas del final.** Fallar y leer el motivo enseña más que acertar a la primera.
- **Vuelve días después.** El índice muestra lo que ya leíste. Repite las preguntas de un capítulo antiguo antes de abrir uno nuevo.

:::vello Un adelanto del destino
[VelloTB](https://iagolirapasssos.github.io/vello-tb/) es una IDE gratuita que calcula materiales en el navegador. Abre el proyecto [Un nanotubo a partir de sus orbitales](https://iagolirapasssos.github.io/vello-tb/#project=tube-orbitals) y pulsa Correr. Aún no sabes leer el resultado, y no pasa nada: al terminar la parte de tight binding, podrás rehacer a mano este tipo de cálculo.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué el orden de un cristal hace posible calcular sus propiedades?
- Porque los átomos ordenados no se mueven | Vibran todo el tiempo, incluso en el cero absoluto. Lo que ayuda es la repetición, no la inmovilidad.
+ Porque basta conocer un trozo que se repite y la regla de repetición | Exacto. El problema de 10²⁰ átomos se vuelve el problema de una celda pequeña.
- Porque los cristales tienen pocos átomos | Un grano de 1 mm tiene cerca de 10²⁰ átomos.
? ¿Qué quiere decir la frase "más es diferente"?
- Que las leyes de la física cambian cuando hay muchas partículas | Las leyes de abajo siguen valiendo. Lo que surge son comportamientos nuevos del conjunto.
- Que los materiales grandes son siempre más fuertes | El artículo no trata de resistencia mecánica.
+ Que el conjunto tiene comportamientos que no se ven en las partes, y necesita conceptos propios | Correcto. Rigidez, magnetismo y superconductividad son ejemplos.
? Un cubo de cobre encoge de 100 nm a 10 nm de lado. ¿Qué ocurre con la fracción de átomos en la superficie?
+ Se hace unas 10 veces mayor | Sí. La fracción va con el área dividida entre el volumen, es decir, con 1 entre el lado.
- Se hace unas 100 veces mayor | El área cae 100 veces, pero el volumen cae 1000. Lo que importa es la razón entre ambos.
- No cambia, porque el material es el mismo | El material es el mismo, pero la geometría cambió.
:::
