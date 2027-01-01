---
lead: Hay decenas de programas de DFT, y la buena noticia es que coinciden. La elección no va de quién tiene razón. Va de lo que exige tu problema, lo que aguanta tu computadora y quién te responderá cuando te atasques.
- separar los programas por el tipo de base y de núcleo
- elegir uno, con un motivo que puedas escribir
- llevar el mismo cálculo de un programa a otro
- saber qué se puede y qué no se puede comparar
---
## Tres preguntas que lo separan todo

Todos resuelven las ecuaciones del capítulo {ch:kohn-sham}. Lo que cambia es cómo escriben las funciones de onda, y cómo tratan los electrones de dentro.

- **¿La base es de ondas o de átomos?** Las ondas planas mejoran con un solo número, el corte, y sirven para cualquier cristal. Los orbitales atómicos usan muchas menos funciones, y por eso llegan a sistemas mayores, pero la base se converge a mano.
- **¿Los electrones del núcleo entran en la cuenta?** Con [[pseudopotential]] o PAW, no. Los programas de todos los electrones son la regla de los demás, y cuestan más.
- **¿Puedes leer y cambiar el código?** Con código abierto, otros rehacen tu cálculo sin pagar.

## Lado a lado

| programa | base | licencia | cuándo pensar en él |
| --- | --- | --- | --- |
| Quantum ESPRESSO | ondas planas | abierta, GPL | cristales, fonones, empezar sin gastar |
| ABINIT | ondas planas | abierta, GPL | respuesta a campos, GW |
| VASP | ondas planas, PAW | de pago, por grupo | tu grupo ya lo usa |
| GPAW | ondas, malla o átomos | abierta | todo en Python |
| SIESTA | orbitales atómicos | abierta, GPL | cientos o miles de átomos, transporte |
| CP2K | gaussianas y ondas | abierta, GPL | líquidos, dinámica molecular |
| WIEN2k | todos los electrones | de pago | comprobar, elementos pesados |
| FHI-aims | todos los electrones, orbitales | de pago o académica | moléculas y cristales con la misma regla |

Las descripciones vienen de los artículos de los propios programas [@qe2017; @abinit2020; @kresse1996; @gpaw2024; @siesta2020; @cp2k2020; @wien2k2020], y las licencias, de la lista de Wikipedia y de las páginas oficiales [@wikidft; @vasplic]. Las licencias cambian: compruébalo antes de decidir.

:::care La licencia del VASP es del grupo
Se vende a un grupo de investigación definido, en un solo lugar, y no a estudiantes sueltos ni a departamentos enteros [@vasplic]. Usar la copia de un amigo de otro grupo viola el contrato, y una revista o un evaluador puede preguntar.
:::

## ¿Coinciden?

En 2016, un grupo grande comparó 40 maneras de hacer la misma cuenta de PBE, en 71 elementos y 15 programas. Los métodos modernos dan curvas de energía por volumen prácticamente iguales, con diferencias del tamaño de las que separan experimentos cuidadosos [@lejaeghere2016]. En 2024, la comparación se amplió a 960 cristales, con una referencia de todos los electrones [@bosoni2024].

Así que, si tu resultado difiere del publicado, la causa casi nunca es el programa. Es el funcional, el pseudopotencial, la malla, el corte o la estructura.

:::steps Llevar un cálculo de un programa a otro
1. Exporta la misma estructura, en CIF o POSCAR, con todos los decimales.
? Una red redondeada a dos decimales ya cambia la energía.
2. Usa el mismo funcional, hasta en el nombre: PBE y PBEsol son otros.
? En el silicio, el cambio mueve la red unos 0,04 Å.
3. Convierte las unidades. 1 Ry son 13,606 eV, y 1 Hartree son 27,211 eV.
? El corte de Quantum ESPRESSO se da en Ry; el de VASP, en eV; el de ABINIT, en Hartree.
4. Converge **de nuevo** en el programa nuevo, y compara diferencias de energía.
? La energía total absoluta depende del pseudopotencial y no se compara entre programas.
:::

:::vello Un DFT en el navegador, y los archivos para los demás
La IDE hace DFT con ondas planas y PBE, inspirada en el código abierto [eminus](https://github.com/wangenau/eminus), sin instalar nada. Es buena para aprender y para sistemas de pocos átomos. Cuando no baste, abre el material, ve a **Estructura > Archivos**, y descarga los archivos de entrada para SIESTA, Quantum ESPRESSO o VASP: el camino de las bandas va incluido. Después trae las bandas de vuelta y compáralas con el tight binding, como en el capítulo {ch:tb-vs-dft} [@vellotb].
:::

## Una recomendación

Si nadie a tu alrededor usa DFT, empieza por **Quantum ESPRESSO**: es abierto, tiene tutoriales, y la biblioteca SSSP ya indica el pseudopotencial y el corte de cada elemento [@sssp2018]. Si alguien a tu lado usa otro, empieza por el suyo. Una persona que responde vale más que cualquier diferencia de esta tabla.

## Ejercicios

1. Quieres la energía de adsorción de CO en una lámina de 200 átomos. ¿Qué tipo de base considerar, y por qué?
2. Un artículo usó VASP con corte de 400 eV. ¿Cuánto es eso en Ry, y por qué no basta con copiar el número?
3. Dos energías totales, de dos programas, difieren en 300 eV. ¿Hay un error?

:::deep Respuestas
1. Los orbitales atómicos cuestan menos con mucho vacío, porque el vacío no tiene funciones de base. Cuidado con el error de superposición de la base. Las ondas planas también sirven, con más computadora.
2. 29,4 Ry. El corte correcto depende del pseudopotencial, y cada programa tiene los suyos.
3. No. Los ceros son distintos. Compara una diferencia, como la energía de formación.
:::

## Prueba lo que quedó

:::quiz
? Tu gap del silicio con PBE es 0,6 eV, y el medido, 1,1. ¿Qué hacer?
- Cambiar de programa | Todos dan 0,6 con PBE.
+ Cambiar de método: híbrido o GW | Correcto. El error es del funcional.
- Subir el corte hasta que dé 1,1 | Converge en 0,6.
? ¿Qué no se compara entre dos programas?
- El parámetro de red | Se compara, y suele coincidir.
- La diferencia de energía entre dos fases | Es justo lo que se compara.
+ La energía total absoluta | Eso es. El cero depende del tratamiento del núcleo.
? ¿Cuál es el mejor motivo para elegir un programa?
+ Hace lo que pide el problema, y hay quien ayude | Sí.
- Es el más citado | Las citas no convergen un cálculo.
- Es el que da el valor esperado | Elegir por el resultado es engañarse.
:::
