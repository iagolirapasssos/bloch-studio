---
lead: Este es el último capítulo, y sigue un estudio entero, pequeño y honesto: pregunta, lectura, programa, comparación, un modelo que falla y qué se hace con eso. Puedes repetirlo en una tarde, y seguir desde donde se detiene.
- llevar una pregunta hasta un manuscrito
- correr el estudio en VelloTB, con y sin programar
- mejorar un modelo sin hacer trampa
- saber qué falta para publicar
---
## La pregunta

**¿Estirar una cinta estrecha de grafeno aumenta o disminuye el gap?** Cabe en una frase, tiene respuesta en número y los tres finales son interesantes: aumenta, disminuye, o depende.

¿Qué se sabe ya? Tres lecturas bastan para empezar:

- Las cintas armchair tienen gap, en tres familias según el número de filas, y los enlaces del borde son cerca de 12% más fuertes [@son2006].
- En el grafeno entero, abrir un gap solo tirando exige más de 20% de deformación [@pereira2009].
- Sun y colaboradores ya respondieron a nuestra pregunta con DFT: el gap hace un zigzag [@sun2008]. Lu y Guo la estudiaron con tight binding [@lu2010].

Entonces no es nuevo, y mejor: un primer proyecto debe tener respuesta conocida. Nuestra pregunta se hace menor y más útil: **¿el modelo más simple posible, con un orbital por átomo, acierta esto? Si no, ¿cuál es el menor arreglo?**

## El plan, escrito antes

| decisión | elección | por qué |
| --- | --- | --- |
| estructura | cintas armchair de 12, 13 y 14 filas | una de cada familia, y las mismas de la DFT |
| modelo | $t = 2{,}7$ eV, $t(d) = t\,e^{-3{,}37(d/d_0 - 1)}$ | el del grafeno estirado en la literatura [@pereira2009] |
| deformación | de −8% a +10%, de 1 en 1 | el rango de la DFT |
| anchura | se encoge 0,17 veces lo que crece la longitud | coeficiente de Poisson |
| prueba | posición de los extremos y gaps en reposo | números publicados [@sun2008] |

## Correr

Sin programar: en **Estructura**, elige Cinta, armchair, anchura 13. En **Modelo**, "Graphene pz, hoppings that follow the distance". En **Estudio**, un barrido del gap con la deformación en x. Programando, en la pestaña **VelloScript**:

```
let strain = []
for s in -8..=10 { strain.push(s) }
let curves = {"Strain (%)": strain}
for n in [12, 13, 14] {
  let gap = []
  for s in strain {
    let r = await study({
      model: "graphene-pz-strain",
      structure: {build: {kind: "ribbon", edge: "armchair", width: n, passivate: true},
        steps: [{op: "strain", e: [s / 100, 0 - 0.17 * s / 100, 0]}]},
      study: {dos: false, optics: false, transport: false, charges: false, masses: false,
        energy: false, eos: false, elastic: false, phonons: false}
    })
    gap.push(r.gap.value)
  }
  curves["N = {n}"] = gap
}
plot("Gap of stretched ribbons (eV)", curves, {dots: true})
```

:::vello Lo que salió
Corrimos este estudio en VelloTB 1.10, en el navegador, el 31 de diciembre de 2026: pocos segundos para las tres cintas. Rehicimos la cuenta con otro programa, escrito por separado para este libro, y los gaps coinciden hasta 0,001 eV. Esa segunda cuenta es la que mueve la pantalla de abajo [@vellotb].
:::

:::sim stretch

## Dónde falla el modelo

La forma está bien: el zigzag aparece en las tres cintas, y cada familia empieza en un punto distinto de él. Los números en reposo, no:

| gap en reposo (eV) | 12 | 13 | 14 |
| --- | --- | --- | --- |
| modelo simple | 0,735 | 0,714 | 0,000 |
| con bordes +12% | 0,607 | 0,858 | 0,123 |
| DFT [@sun2008] | 0,55 | 0,90 | 0,19 |

El modelo simple dice que la cinta de 14 filas es un metal. La DFT dice que no. Aquí hay dos caminos.

**El equivocado:** mover $t$, el exponente y el Poisson hasta que las curvas coincidan. Con tres perillas se ajusta casi todo, y no se aprende nada. **El correcto:** preguntar qué física falta. La respuesta ya estaba en la lectura: los enlaces de los dos bordes son más cortos, y por eso más fuertes, en 12% [@son2006]. Ese número no salió de nuestro ajuste. Salió de otro trabajo.

Con él, los tres gaps en reposo quedan a 0,07 eV de la DFT como máximo, y cinco de los seis puntos de giro se acercan a los suyos:

| deformación del extremo | bordes +12% | DFT |
| --- | --- | --- |
| 12, gap casi cero | −3,5% | −4,5% |
| 12, gap máximo | +3,7% | +5,0% |
| 13, gap máximo | −1,1% | −0,8% |
| 13, gap casi cero | +5,7% | +7,3% |
| 14, gap casi cero | +0,8% | +1,3% |
| 14, gap máximo | +8,1% | +9,5% |

El orden está bien en los seis. Cinco de los seis quedan demasiado cerca del reposo, por cerca de un punto porcentual. Es un error **sistemático**, y el texto tiene que decirlo. El arreglo siguiente, si alguien lo hace, debe explicarlo.

:::care Dos cosas que mostró la lectura atenta
El artículo de DFT da dos posiciones distintas para el mismo máximo de la cinta de 12 filas: 5,0% en un fragmento, 9,5% en otro. Las otras cintas y el paso del zigzag apuntan a 5,0%, y es lo que usamos. Y la PBE y sus parientes fallan los gaps ({ch:gap-problem}): "cerca de la DFT" no es "cerca del experimento". Anota dudas así en el cuaderno, y ponlas en el texto.
:::

## ¿Por qué el zigzag?

Un buen artículo explica. Una cinta solo acepta ciertas ondas a lo ancho, como una cuerda sujeta en los extremos: son rectas paralelas en el espacio recíproco ({ch:ribbons-tubes}). El gap es la distancia del punto de Dirac a la recta más próxima. Estirar **desplaza el punto de Dirac** de lado. Se acerca a una recta y el gap se cierra; la pasa y el gap se abre; llega a la mitad del camino, y la recta siguiente queda más cerca. Una ida y vuelta en línea recta, con giros bruscos.

Esta explicación hace una predicción: las cintas más anchas tienen rectas más juntas, y por tanto zigzags más cortos y más bajos. Compruébalo en la pantalla.

## Del resultado al manuscrito

:::steps Lo que falta, en orden
1. Guarda programa, datos y versión en un repositorio, y la copia congelada en Zenodo.
? {ch:reproducible}. Los dos programas de este capítulo están en [calculos](https://github.com/iagolirapasssos/bloch-studio/tree/main/calculos).
2. Da barra de error: repite con exponente 3,0 y 3,7, Poisson 0 y 0,3, y borde 10% y 14%.
? Ya lo hicimos para un punto: cambiando un número cada vez, la cinta de 13 se cierra entre 5,2% y 6,7% de deformación. Cambiando los tres juntos, entre 4,6% y 7,7%. La DFT dice 7,3%, dentro del rango mayor, pero solo con Poisson cerca de cero: esta prueba no decide si la diferencia es de parámetro o de física ({ch:uncertainty}).
3. Tres figuras: la estructura, los zigzags contra la DFT, y las rectas con el punto de Dirac.
? {ch:figures}.
4. Cinco frases de resumen, y después el texto.
? {ch:writing} ya trae una versión. La pestaña **Artículo** da el borrador de los métodos.
5. Pregúntate lo que un revisor va a preguntar: "¿qué hay de nuevo?"
? Tal como está, poco: es una reproducción con un arreglo. Vale como ejercicio, informe de iniciación científica o clase. Para convertirse en artículo necesita el paso siguiente.
:::

:::try Cinco continuaciones que puedes hacer
1. Lo mismo para cintas con defectos. ¿El cierre del gap sobrevive a 1% de vacantes?
2. Cizallar en vez de estirar.
3. Cintas de un C₆₀ abierto: hay un estudio original del autor de VelloTB, todavía sin revisión por pares, con datos y programas abiertos [@vellotbstrain].
4. Rehacer tres puntos con DFT, con lo que aprendiste en {ch:dft-practice}.
5. Buscar en la literatura quién midió esto, y comparar.
:::

## Ejercicios

1. En la pantalla, con el borde en 12%, halla la menor anchura de la familia del 13 (13, 16, 19, 22) que cierra el gap antes de 4%.
2. Rehaz la tabla de los extremos con el borde en 0%. ¿Cuál de los seis empeora con el arreglo?
3. Escribe el párrafo de limitaciones de este estudio.

:::deep Respuestas
1. La de 19, que se cierra en 3,9%. La de 16 se cierra en 4,6%.
2. El cierre de la cinta de 12: sin el arreglo cae en −4,3%, casi encima de la DFT; con él, en −3,5%. Un acierto aislado del modelo peor no lo hace mejor, pero tiene que aparecer en el texto.
3. Debe tener, al menos: un orbital por átomo, sin curvatura ni corrugación; estructura estirada a mano, sin relajar; comparación solo con DFT, cuyo gap también falla; tres anchuras.
:::

## Prueba lo que quedó

:::quiz
? El modelo simple falló. ¿Qué arreglo enseña algo?
- Ajustar todos los parámetros a las curvas de la DFT | Copiaste la respuesta.
+ Añadir una física que otro trabajo ya midió o calculó | Correcto.
- Cambiar de material | La pregunta era sobre este.
? Nuestro modelo coincide con la DFT hasta 0,07 eV. ¿Coincide con la naturaleza hasta 0,07 eV?
- Sí | La DFT no es la naturaleza.
- No, por eso el estudio no sirve | Responde a otra pregunta.
+ No se sabe: falta comparar con medidas | Eso es.
? ¿Y ahora?
+ Elegir una pregunta tuya, pequeña, y empezar | Buena investigación.
- Leer diez libros más antes | Vas a leer mientras haces.
- Esperar una idea genial | Llegan en medio del trabajo.
:::
