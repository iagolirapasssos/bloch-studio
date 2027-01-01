---
lead: Quien recibe tu artículo mira las figuras antes de leer una palabra, y muchas veces solo ellas. Una buena figura no es adorno: es el argumento. Y hay formas de que mienta sin que ningún número esté mal.
- elegir el gráfico por la pregunta
- elegir colores que todos puedan leer
- reconocer un eje que engaña
- exportar en el tamaño y el formato de la revista
---
## Una figura, una frase

Antes de dibujar, escribe lo que el lector debe concluir, en una frase. "El gap de la cinta de 13 filas se cierra cerca de 6% de deformación." Ahora quita de la figura todo lo que no ayude a esa frase. Es el espíritu de las diez reglas de Rougier y colegas: sabe a quién hablas y qué dices [@rougier2014].

## Lo que el ojo mide bien

En 1984, William Cleveland y Robert McGill probaron con qué precisión lee la gente los gráficos [@cleveland1984]. De la mejor a la peor lectura:

1. posición en una escala común
2. longitud, dirección, ángulo
3. área
4. volumen, y por último la claridad y la fuerza del color

Por eso lo importante va a la posición, y el color queda para separar grupos. Las tartas piden ángulos, y las barras en 3D piden volúmenes: el lector se equivoca, y la culpa es del gráfico.

| quieres mostrar | use | |
| --- | --- |
| cómo cambia una magnitud con otra | puntos, y línea solo como guía o modelo |
| cálculo contra experimento | uno contra otro, con la diagonal |
| pocos valores, uno por material | puntos con error, o una tabla |
| una magnitud en un plano | mapa de color con claridad que solo sube |
| distribución | todos los puntos, y no solo la media |

La última fila tiene un motivo: conjuntos de datos muy diferentes pueden dar exactamente la misma barra y el mismo error [@weissgerber2015].

## El eje cortado

:::sim cutaxis

Tres materiales con gaps de 1,20, 1,27 y 1,34 eV difieren en 12%. Con el eje empezando en 1,0, la barra mayor parece 70% más alta. Las barras empiezan en cero, siempre. Si el cero esconde la diferencia, no uses barras: usa puntos, que pueden empezar en cualquier lugar, con la barra de error.

## El color que miente

:::sim cmaps

La escala arcoíris es bonita, y mala. El amarillo y el cian son claros, y aparecen como escalones que no existen en los datos. El máximo y el mínimo son los dos oscuros. Quien no distingue rojo de verde pierde el orden. Crameri, Shephard y Heron piden abandonarla, y dan alternativas listas [@crameri2020].

- **De poco a mucho:** una escala cuya claridad solo sube, como *viridis*.
- **Con un cero en medio**, como la magnetización: dos colores, y blanco en el cero.
- **Grupos:** pocos colores, y también un símbolo o un trazo distinto para cada uno.

La pantalla imita la visión sin el cono verde con el modelo de Machado, Oliveira y Fernandes [@machado2009].

## Lista para la revista

:::steps Seis minutos que evitan una devolución
1. Dibuja ya en el tamaño final: unos 8,5 cm para una columna, 17 cm para dos.
? Reducir después deja las letras ilegibles.
2. Letras del tamaño de la leyenda del artículo, unos 8 puntos.
? Imprímela y léela a un brazo de distancia.
3. Ejes con nombre, símbolo y unidad: "Energía, $E - E_F$ (eV)".
? En bandas, di dónde está el cero.
4. Curvas en formato vectorial, PDF o SVG. Fotografías y mapas finos, a 300 puntos por pulgada o más.
? El vectorial no pierde nitidez en ningún tamaño.
5. Leyenda que se entiende sola: qué es, con qué método, qué notar.
? Mucha gente lee solo eso.
6. Guarda el script y los datos junto.
? El revisor pedirá "la misma figura, con una curva más".
:::

```
import numpy as np, matplotlib.pyplot as plt
e, gap = np.loadtxt("datos/limpios/agnr13.csv", delimiter=",", unpack=True)
fig, ax = plt.subplots(figsize=(3.35, 2.4), layout="constrained")   # 8.5 cm
ax.plot(e, gap, "o-", ms=4, lw=1)
ax.set(xlabel="Deformación (%)", ylabel="Gap (eV)", ylim=(0, None))
fig.savefig("figuras/gap.pdf")
```

:::vello Figuras de la IDE
En **Resultados**, cada gráfico tiene un botón de descarga, en SVG, PNG o con los números en CSV. En **Figuras**, estructuras y orbitales salen con hasta 1200 puntos por pulgada. Y el artículo exportado en LaTeX ya trae los gráficos como código editable, y no como imagen [@vellotb].
:::

## Ejercicios

1. Toma una figura de cualquier artículo y escribe la frase que defiende. ¿Lo lograste? ¿Qué le quitarías?
2. Una barra va de 2,0 a 2,1 en un eje que empieza en 1,9. ¿Cuántas veces mayor que la de 2,0 parece?

:::deep Respuesta de la segunda
$(2{,}1 - 1{,}9)/(2{,}0 - 1{,}9) = 2$. El doble, para una diferencia de 5%.
:::

## Prueba lo que quedó

:::quiz
? Tienes cinco puntos calculados y trazas una curva suave por ellos. ¿Qué hacer?
- Mostrar solo la curva, más bonita | El lector piensa que hay cientos de cálculos.
+ Mostrar los puntos, y decir que la curva es solo una guía | Correcto.
- No mostrar nada | Cinco puntos pueden bastar.
? ¿Qué escala para un mapa de densidad de carga, que va de cero a mucho?
+ Una en que la claridad solo sube | Eso es.
- Arcoíris | Crea escalones falsos.
- Azul y rojo con blanco en medio | Sirve cuando el cero está en medio.
? ¿Por qué el eje de barras empieza en cero?
- Es una tradición | Hay un motivo.
- Para gastar menos tinta | Gasta más.
+ Porque el ojo compara longitudes | Sí.
:::
