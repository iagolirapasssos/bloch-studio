---
lead: Cierra enlaces de una red al azar, uno por uno. Durante mucho tiempo no pasa nada. Entonces, de repente, hay un camino de punta a punta. La percolación es la transición de fase más simple que existe, y su versión con tiempo describe epidemias, incendios y la llegada de la turbulencia.
- definir el umbral de percolación y el parámetro de orden
- usar los exponentes exactos de dos dimensiones
- explicar qué es un estado absorbente
- decir qué es la clase de la percolación dirigida y dónde se midió
---
## Cuando surge un camino

Pinta de negro cada cuadrado de una hoja con probabilidad $p$. Los cuadrados negros vecinos forman islas. Con $p$ pequeño, solo hay islas pequeñas. Con $p$ grande, una isla toma casi todo. En una hoja infinita hay un valor exacto en que aparece: el umbral $p_c$. Es el problema de la [[percolation]].

No hay energía, temperatura ni fuerza. Aun así, hay una [[phase-transition|transición de fase]] completa. El [[order-parameter]] es $P_\infty$, la probabilidad de que un cuadrado pertenezca a la isla infinita. El tamaño típico de las islas finitas hace el papel de la [[correlation-length]].

:::sim perc

Arrastra $p$ despacio entre 0,55 y 0,65 en la red mayor. La isla destacada crece a saltos, engullendo vecinas, y cambia de color cuando une la parte de arriba con la de abajo. Sortea de nuevo varias veces en $p = 0{,}593$: cerca de la mitad de las redes tiene camino, y la otra mitad no.

:::steps Dónde está el umbral
1. En una fila, un único hueco corta el camino. La probabilidad de que no haya ninguno en $N$ sitios es $p^N$. Luego $p_c = 1$.
? Es el mismo destino de la cadena de Ising: en una dimensión no hay transición.
2. En un árbol en que cada punto tiene $z$ vecinos, cada punto alcanzado abre $z - 1$ caminos nuevos, y siguen en promedio $p(z-1)$. El umbral es $p_c = 1/(z - 1)$.
? Con menos de 1 descendiente en promedio, la familia se acaba. Es la cuenta del número de reproducción de una epidemia.
3. Uniendo los lados de la cuadrícula, y no las casillas, $p_c = 1/2$ exactamente.
? Viene de una dualidad: o hay un camino de enlaces abiertos de arriba abajo, o hay una barrera de cerrados de izquierda a derecha.
4. Para las casillas de la cuadrícula no se conoce fórmula. El mejor valor es $0{,}592\,746\,050\,792\,10(2)$ [@jacobsen2015].
? Catorce decimales, por un método exacto aplicado a franjas cada vez más anchas. Un problema de enunciado infantil, sin solución cerrada.
:::

## Exponentes que se pueden demostrar

El umbral depende de la red. Los exponentes, no. En dos dimensiones son fracciones:

:::eq percolation

En 2001, Stanislav Smirnov y Wendelin Werner los demostraron para la red triangular [@smirnov2001], a partir de curvas aleatorias que describen el borde de las islas. El $\beta = 5/36 = 0{,}139$ es tan pequeño que la isla infinita, apenas aparece, ya ocupa buena parte de la hoja.

:::idea Percolación y Potts
La percolación es el modelo de Potts en el límite $q \to 1$. El vínculo parece un truco, pero es útil: los cúmulos que invierten Wolff y Swendsen-Wang son exactamente islas de una percolación construida sobre los espines. La transición de Potts es la percolación de esos cúmulos.
:::

En materiales, esto es práctico. Mezcla grafito en plástico. Por debajo de cierta fracción, la mezcla aísla. Un poco por encima, conduce. Quien diseña una pintura conductora, un electrodo de batería o una película de nanotubos está buscando un umbral de percolación.

## Cuando el camino solo va hacia delante

Ahora da una dirección a los enlaces, y llama tiempo a esa dirección. Cada punto activo intenta activar a los vecinos en el instante siguiente. Es la *percolación dirigida*. Sirve de modelo para un rumor, un fuego, un virus.

:::sim contagion

Hay un detalle que lo cambia todo. Si en un instante ningún punto está activo, ninguno vuelve a estarlo. Es un [[absorbing-state]]: se entra, y no se sale. Ningún sistema en equilibrio térmico tiene un estado así, porque el balance detallado exige que toda puerta abra hacia los dos lados. Esta es, entonces, una transición de fase **genuinamente fuera del equilibrio** [@hinrichsen2000].

Exactamente en el umbral, la actividad no desaparece deprisa ni se estabiliza. Cae como una potencia:

:::eq directed-decay

:::check ¿Nuestro programa acierta el exponente?
Hicimos 12 sorteos de una red con 8000 puntos, en el umbral conocido $p_c = 0{,}644\,700\,185(5)$. La caída entre los tiempos 50 y 1000 dio $\delta = 0{,}158$. El valor de Iwan Jensen, por desarrollos en serie, es $0{,}159\,464(6)$ [@jensen1999]. La percolación dirigida en $1+1$ dimensiones no tiene solución exacta, aunque parezca más simple que el Ising 2D.
:::

| | Islas en 2D | Dirigida en 1 + 1 |
|---|---|---|
| Umbral (enlaces, cuadrícula) | 1/2 | 0,6447 |
| $\beta$ | 5/36 | 0,2765 |
| Longitud en el espacio | 4/3 | 1,0969 |
| Longitud en el tiempo | no hay | 1,7338 |
| Exponentes demostrados | sí | no |

## Una clase a la espera de un experimento

En los años 1980, Hans-Karl Janssen y Peter Grassberger sugirieron que casi toda transición continua hacia un único estado absorbente, con interacciones de corto alcance y sin simetría especial, cae en esa misma clase. Sería entonces lo más común del mundo. Y, durante más de veinte años, nadie consiguió medirla con claridad [@hinrichsen2000].

En 2007, Kazumasa Takeuchi y colegas la encontraron en un cristal líquido agitado por un voltaje. Dos formas de turbulencia compiten, y una nunca nace espontáneamente dentro de la otra: un estado absorbente casi perfecto. El conjunto de exponentes coincidió con la predicción en $2+1$ dimensiones [@takeuchi2007].

Después llegó un problema de 150 años: ¿cómo pasa el agua en un tubo de un flujo liso a uno turbulento? Cerca del paso, la turbulencia existe en manchas, que se dividen o mueren. El flujo liso es el estado absorbente. El vínculo con la percolación dirigida se construyó poco a poco, con experimentos y modelos [@hof2023]. En 2024, un trabajo midió la interacción entre las manchas en un tubo y concluyó que la transición pertenece a esa clase, con una fase justo por encima en que las manchas se atascan, como coches [@lemoult2024].

:::care Un modelo de epidemia no es una epidemia
El modelo de arriba pone a las personas en una fila y contagia solo a los vecinos. Las redes de contacto reales tienen atajos y personas con miles de contactos, y eso cambia el umbral y los exponentes [@pastor2015]. En algunas redes muy desiguales, el umbral tiende a cero. Usa el modelo para entender qué es un umbral, y no para predecir un brote.
:::

## Comprueba lo que quedó

:::quiz
? ¿Cuál es el parámetro de orden de la percolación?
- La probabilidad p | Ese es el botón de control, como la temperatura.
+ La probabilidad de que un sitio pertenezca a la isla infinita | Correcto. Es cero por debajo de p_c.
- El número de islas | No desaparece en ninguna de las fases.
? ¿Qué es un estado absorbente?
+ Un estado del que el sistema no puede salir | Sí. Por eso la transición está fuera del equilibrio.
- El estado de menor energía | Aquí ni siquiera hay energía.
- Un estado que absorbe calor | El nombre no tiene que ver con el calor.
? Dos redes 2D distintas tienen umbrales de percolación 0,5 y 0,593. Sus exponentes son...
- proporcionales a los umbrales | No hay esa relación.
- distintos, porque las redes son distintas | El umbral cambia, los exponentes no.
+ iguales | Eso es. Es la universalidad otra vez.
:::
