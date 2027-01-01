---
lead: Un modelo tight binding es tan bueno como sus números. Pueden venir de un ajuste, de una receta química, de un cálculo de primeros principios o, hoy, de una red neuronal. Cada origen tiene un uso y un riesgo. Aquí vas a ajustar un modelo con tus propias manos y descubrir cómo engaña un ajuste.
- ajustar parámetros e informar el error de forma honesta
- explicar qué es una función de Wannier
- elegir entre ajuste, Wannier, Hückel extendido y DFTB
- reconocer el sobreajuste
---
## Ajustar

El camino más antiguo: elige la forma del modelo, compara con una referencia, medida o calculada, y mueve los números hasta que coincidan. La nota es el error cuadrático medio:

:::eq rmse

:::sim fitbands

La referencia es un modelo publicado del grafeno con tres capas de vecinos [@kundu2011]. Intenta reproducirla con tres números. Después pulsa "Ajustar solo" en las dos opciones de error y compara con esta tabla, calculada aquí:

| Modelo | Ajustado en | Error cerca del cono | Error en la zona entera |
|---|---|---|---|
| Solo $t = 2{,}57$ | cono | 49 meV | |
| Solo $t = 2{,}92$ | zona entera | | 938 meV |
| $t$, $t'$ y $s$ | cono | 22 meV | **629 meV** |
| $t$, $t'$ y $s$ | zona entera | **123 meV** | 187 meV |

Las dos últimas líneas son el mismo modelo, con los mismos tres parámetros. Ajustado cerca del cono, es excelente ahí y malo en el resto. Ajustado en todo, es razonable en todo y bueno en nada. **No existe "el" valor de $t$ del grafeno: existe el mejor valor para una pregunta.** Por eso artículos serios usan 2,7, 2,8 o 3,0 eV sin que ninguno esté equivocado.

:::care Cuatro reglas de un ajuste honesto
1. Di en qué bandas y en qué puntos $\mathbf{k}$ se midió el error.
2. Da el error medio **y** el mayor error.
3. Alinea el cero de energía antes de comparar, y di dónde está.
4. Prueba en algo que no entró en el ajuste: otra región, una masa, otro ancho de cinta.
:::

Con demasiados parámetros, el ajuste copia la referencia punto a punto y falla entre los puntos. Es el [[overfitting]]. Una señal común: saltos a vecinos lejanos mayores que los de los próximos. Físicamente, deberían caer con la distancia.

## Sacar los orbitales de las bandas

Hay un camino sin ajuste. Las ondas de Bloch de un grupo de bandas, sumadas con las fases correctas, se concentran en una celda. El resultado es una [[wannier-function]]:

:::eq wannier

Los saltos son las integrales del hamiltoniano entre esas funciones, y el modelo que sale reproduce las bandas de origen, porque es la misma información escrita de otra manera. Solo hay un problema: cada $\psi_{\mathbf{k}}$ puede multiplicarse por una fase cualquiera, y la elección cambia la forma del orbital. Marzari y Vanderbilt propusieron, en 1997, elegir las fases que dejan las funciones lo más localizadas posible [@marzari1997]. La revisión de 2012 es la lectura de referencia [@marzari2012], y el programa Wannier90 hace la cuenta a partir de la mayoría de los códigos de DFT [@pizzi2020].

Los buenos orbitales de Wannier son pequeños. Si el tuyo no cupo en la celda, desconfía: o las bandas elegidas se mezclan con otras, o el punto de partida era malo. Y en un caso especial es imposible: las bandas con número de Chern distinto de cero no tienen funciones de Wannier localizadas. El capítulo {ch:topology} explica por qué.

## La receta química

El Hückel extendido calcula todo a partir de la forma de los orbitales [@hoffmann1963]:

:::eq eht

Son pocos números por **elemento**, y no por enlace. Eso lo hace útil cuando la geometría es complicada: un tubo curvo, una molécula en una superficie. No hay acoplamiento nuevo que ajustar, porque el solapamiento ya sabe de la distancia y del ángulo. Con parámetros revisados para bandas, acierta los gaps de nanotubos en centésimas de electronvoltio [@kienle2006].

El DFTB parte de la misma idea y calcula las tablas de $H$ y $S$ con DFT, para cada par de elementos, una sola vez [@elstner1998]. Incluye una energía de repulsión, y con eso también predice estructuras.

## Aprender con máquinas

Desde finales de la década de 2010 se entrenan redes neuronales para predecir la matriz $H$ directamente a partir de las posiciones de los átomos, primero en moléculas. En 2022 la idea llegó a los cristales. DeepH aprende el hamiltoniano de DFT y lo extiende a estructuras con miles de átomos [@li2022]. DeePTB aprende un tight binding del tipo Slater-Koster cuyos parámetros dependen del entorno, y ya se usó en simulaciones con temperatura [@gu2024].

Es un avance real y tiene el mismo límite de siempre: la red interpola. Fuera de lo que vio en el entrenamiento, responde con la misma confianza y sin aviso.

:::idea Qué origen elegir
- **Entender un mecanismo:** pocos parámetros, a mano.
- **Reproducir un material con precisión:** Wannier, a partir de DFT.
- **Geometría irregular, muchos elementos:** Hückel extendido o DFTB.
- **Miles de átomos con precisión de DFT:** aprendizaje automático, con pruebas tuyas.
:::

:::vello Traer parámetros de fuera
En **Modelo**, usa **Pegar valores ya calculados** para una lista de saltos, o abre un archivo de Wannier90 (`_hr.dat`) o de DFTB+ (`.skf`). La opción **Calcular los hoppings a partir de los orbitales** es el Hückel extendido. Y como la IDE tiene DFT, **Comparar con DFT** pone las dos bandas en el mismo gráfico, con el error calculado. La biblioteca PythTB, en Python, también lee archivos de Wannier90 [@pythtb].
:::

## Comprueba lo que quedó

:::quiz
? Dos artículos usan $t = 2{,}7$ y $t = 3{,}0\ \mathrm{eV}$ para el grafeno. ¿Qué concluir?
- Uno de los dos se equivocó | No necesariamente.
+ Que ajustaron magnitudes o regiones distintas | Correcto. Busca en el texto cuál fue la referencia.
- Que el grafeno varía de muestra a muestra | La variación entre muestras es mucho menor que eso.
? Un modelo de Wannier reproduce las bandas de DFT con error de 1 meV. ¿Es correcto?
- Sí, el error es minúsculo | Hereda los errores de la DFT.
+ Es fiel a la DFT, con sus aciertos y sus errores | Eso es. Si la DFT falla en el gap, él falla igual.
- No, porque 1 meV es mucho | Para esto, es excelente.
? ¿Qué señal sugiere sobreajuste?
+ Saltos lejanos mayores que los próximos | Sí. El ajuste está usando números sin sentido físico.
- Un error distinto de cero | Todo modelo pequeño tiene error.
- Pocos parámetros | Eso protege contra el sobreajuste.
:::
