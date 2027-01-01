---
lead: Antes de calcular un material, averigua quién ya lo midió, quién ya lo calculó y qué guardaron. Las bases de datos abiertas cambiaron el comienzo de una investigación: la estructura que tardaba un mes en encontrarse ahora tarda un minuto. Y trajeron un error nuevo, el de confiar sin leer la etiqueta.
- encontrar la estructura de un material y juzgar si sirve
- leer la energía sobre el casco
- saber qué error carga cada base
- descargar datos con un programa, y no con el ratón
---
## ¿Medido o calculado?

Esta es la primera pregunta, y la más olvidada.

| base | qué guarda | origen |
| --- | --- | --- |
| COD | más de 500 mil estructuras publicadas, en dominio público | medido |
| Materials Project | estructura, energía, bandas, elasticidad | DFT, PBE |
| OQMD | energías de formación y diagramas de fase | DFT, PBE |
| C2DB | materiales de una capa | DFT |

Fuentes: [@cod2012; @codweb; @mp2013; @mpfaq; @oqmd2015; @haastrup2018].

El propio Materials Project avisa: la PBE subestima los gaps de modo sistemático, y las redes salen de 1 a 3% mayores que las medidas en la mayoría de los cristales, con más error entre las capas de los materiales laminares [@mpfaq]. El dato no está mal. Responde a otra pregunta.

## Leer una estructura

Un archivo CIF trae la celda, el grupo espacial, las posiciones y, si fue medido, cómo. Antes de usarlo, comprueba:

1. **Temperatura y presión** de la medida. El material puede tener otra fase en tu caso.
2. **Ocupación parcial.** Un sitio con 0,5 Fe y 0,5 Co es un promedio, y un cálculo corriente de DFT pide átomos enteros. Monta una celda mayor con los dos, o usa un método propio para mezclas, como el del cristal virtual.
3. **Hidrógenos.** Los rayos X casi no los ven, y a veces faltan en el archivo ({ch:diffraction}).
4. **Distancias.** Dos átomos a 0,8 Å son un error de lectura del archivo.

**VESTA** muestra todo esto en 3D, y también densidades de carga. Es gratuito para uso no comercial [@vesta2011; @vestaweb].

## El casco convexo

Inventaste un material. ¿Existe? Compararlo con los elementos puros no basta. Tiene que ganarle a **cualquier mezcla** de los compuestos vecinos:

:::eq formation

:::sim hull

Con el candidato en −0,16 eV por átomo pierde ante la mezcla de A₃B y AB por 73 meV. Baja el control y mira quebrarse la línea cuando empieza a ganar.

Estar sobre el casco no es una sentencia. En 2016, Wenhao Sun y colegas miraron 29 902 fases que **ya se han hecho**: la mitad es metaestable, con mediana de 15 meV por átomo sobre el casco, y una de cada diez pasa de 67 [@sun2016]. El diamante es una de ellas.

:::care Dos millones de materiales nuevos
En 2023, un modelo de aprendizaje señaló 2,2 millones de estructuras por debajo del casco conocido, de las cuales 736 ya habían sido hechas por otros grupos [@gnome2023]. Cheetham y Seshadri examinaron la lista y encontraron poco que fuera a la vez nuevo, plausible y útil [@cheetham2024]. Una predicción de estabilidad a 0 K es el comienzo de un material. El final es que alguien lo haga.
:::

## Pedir con un programa

Hacer clic sirve para un material. Para cien, usa un programa, y guárdalo: es la lista exacta de lo que pediste.

```
from ase.build import bulk
from ase.io import write
si = bulk("Si", "diamond", a=5.431, cubic=True)
write("si.cif", si)
print(si.get_all_distances(mic=True)[0].round(3))   # 2.352 Å
```

**ASE** crea y convierte estructuras [@ase2017]. **pymatgen** encuentra simetrías, monta diagramas de fase y conversa con el Materials Project [@pymatgen2013]. Y **OPTIMADE** es un acuerdo entre las bases: la misma pregunta, escrita una vez, vale para todas [@optimade2021].

:::steps De la base a tu cálculo
1. Encuentra el material en los dos tipos de base, medido y calculado.
? Si las redes difieren más de 3%, desconfía: otra fase, o un error. La excepción es la distancia entre capas de un material laminar, que la PBE falla mucho.
2. Anota el identificador, la fecha y la versión de la base.
? Las bases se recalculan. El número de hoy puede cambiar.
3. Relaja con **tu** funcional antes de cualquier otra cuenta.
? La red de otro funcional llega tensionada al tuyo.
4. Cita la base **y** el artículo original de la estructura.
? Quien hizo el cristal merece el crédito.
:::

:::vello Abrir un CIF
En **Estructura > Archivos**, abre el CIF, el POSCAR o el XYZ que descargaste. La regla mide cualquier distancia o ángulo en 3D, y sirve para la comprobación de la lista de arriba. Mira si hay un modelo publicado para el par de elementos. Si no lo hay, **Hückel extendido** trabaja con 62 elementos, y da una primera estimación [@vellotb].
:::

## Ejercicios

1. En la pantalla, ¿hasta dónde tiene que bajar A₂B para quedar en el casco? Haz la cuenta con A₃B (−0,18 en 1/4) y AB (−0,34 en 1/2).
2. Una base da gap 0 para el germanio. El medido es 0,66 eV a 300 K. ¿Quién se equivocó?
3. Quieres aislantes transparentes entre 10 mil materiales. ¿Cómo usar una base cuyo gap sale bajo?

:::deep Respuestas
1. En 1/3, la línea vale $-0{,}18 - 0{,}16/3 = -0{,}233$ eV por átomo.
2. Nadie: la PBE cierra el gap del germanio. La base informa de lo que da la PBE.
3. Pide un corte holgado, como gap de PBE por encima de 1,5 eV, y recalcula solo los que queden con un híbrido.
:::

## Prueba lo que quedó

:::quiz
? Un compuesto tiene energía de formación de −0,5 eV por átomo. ¿Es estable?
- Sí, porque es negativa | Solo dice que le gana a los elementos puros.
+ No se puede saber sin los compuestos vecinos | Correcto.
- No, tendría que pasar de −1 | No existe ese límite.
? El candidato está 20 meV por átomo sobre el casco. ¿Qué decir?
- Que no existe | La mitad de los materiales conocidos está por encima.
- Que es estable | No según el cálculo.
+ Que puede hacerse, y que el error de la DFT es del mismo tamaño | Eso es.
? ¿Qué información no puede faltar al citar un dato de una base?
+ El identificador, la fecha, el método y la fuente original | Sí.
- Una captura de pantalla | Nadie puede rehacerlo a partir de ella.
- Solo el nombre de la base | Son millones de entradas.
:::
