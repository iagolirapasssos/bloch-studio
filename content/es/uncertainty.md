---
lead: Un número sin incertidumbre no es una medida, es una opinión. En cálculo el error no viene de una aguja que tiembla, y por eso mucha gente piensa que no existe. Existe, y son al menos cuatro.
- separar error de cuenta, de convergencia, de modelo y de estadística
- dar barra de error a un promedio de simulación
- escribir un resultado con el número correcto de cifras
- validar antes de predecir
---
## Cuatro errores, cuatro remedios

| error | pregunta | remedio |
| --- | --- | --- |
| de cuenta | ¿Calculé lo que quería? | rehacer un caso conocido |
| de convergencia | ¿El número dejó de cambiar? | duplicar cada parámetro ({ch:convergence}) |
| estadístico | ¿Y si sorteara de nuevo? | promedios por bloque, varias semillas |
| de modelo | ¿La naturaleza hace esto? | comparar con medidas de materiales parecidos |

Los tres primeros los reduces con trabajo. El cuarto, no: ningún corte de energía arregla el gap de la PBE ({ch:gap-problem}). Por eso se informan por separado.

## Escribir un resultado

La guía internacional de incertidumbre separa dos formas de evaluarla: por la **estadística** de repeticiones, y por **otra información**, como la especificación de un aparato o la comparación con una tabla [@gum2008]. En las dos, el resultado viene con la incertidumbre y la unidad:

- $1{,}247 \pm 0{,}002$ eV, o $1{,}247(2)$ eV.
- La incertidumbre lleva una o dos cifras, y el valor termina en la misma posición.
- Di qué quiere decir el ±: una desviación, dos, o la mayor diferencia vista.

Los errores independientes se suman en cuadrado:

:::eq combine-err

:::check Qué error manda
Corte: 2 meV. Malla: 5 meV. Vacío: 1 meV. Juntos, $\sqrt{4 + 25 + 1} = 5{,}5$ meV. Anular el error del corte y del vacío solo mejora de 5,5 a 5. Ataca la malla.
:::

## El promedio que engaña

Una simulación da 4096 medidas. La fórmula de la escuela divide la desviación estándar entre $\sqrt{4096} = 64$. Pero las medidas vecinas son casi iguales, y medir dos veces lo mismo no cuenta dos veces.

:::sim blocking

:::steps El método de los bloques
1. Divide la serie en bloques y saca el promedio de cada uno.
? Los promedios de bloques largos ya se olvidaron unos de otros.
2. Calcula la barra de error usando los promedios de los bloques como si fueran las medidas.
? Con bloques pequeños sale demasiado pequeña.
3. Agranda los bloques hasta que la barra deje de crecer.
? La meseta es la respuesta, como mostraron Flyvbjerg y Petersen en 1989 [@flyvbjerg1989]. En la pantalla, con memoria de 20 pasos, queda seis veces por encima del valor ingenuo.
:::

Si nunca hay meseta, la simulación es demasiado corta, y la respuesta honesta es "todavía no lo sé".

## El error del modelo

Se mide por comparación. Calcula, con el **mismo** método, cinco o diez materiales parecidos cuyo valor medido conoces. La diferencia media dice hacia qué lado falla el método. La dispersión alrededor de ella es tu barra de error para el material nuevo.

Kurt Lejaeghere y decenas de colegas hicieron esto a escala: 40 maneras de resolver la misma PBE coinciden entre sí mucho mejor de lo que la PBE coincide con el experimento [@lejaeghere2016]. Una precisión de 1 meV no es una exactitud de 1 meV.

:::care Eres fácil de engañar
Quien espera 1,1 eV busca errores cuando sale 0,9 y deja de buscar cuando sale 1,1. Los físicos de partículas lo resuelven escondiéndose la respuesta a sí mismos hasta que el análisis esté listo [@klein2005]. Puedes hacer una versión simple: decide los criterios de convergencia **antes**, y busca errores con el mismo empeño cuando el número agrada.
:::

:::vello Un cuadro de validación listo
VelloTB publica, modelo por modelo, el valor del artículo de origen junto al valor que da el programa, en [validation.md](https://github.com/iagolirapasssos/vello-tb/blob/main/docs/validation.md) [@vellotbval]. Copia la idea: haz la misma tabla para tu trabajo, con de tres a diez casos conocidos, y ponla en el material suplementario.
:::

## Ejercicios

1. Escribe bien: gap de 1,24738 eV, con incertidumbre de 0,0163 eV.
2. En seis semiconductores, tu método falla el gap en −0,45, −0,52, −0,38, −0,61, −0,49 y −0,55 eV. Da 1,20 eV para un séptimo, parecido. ¿Qué predices?
3. En la pantalla, pon memoria 60 y 512 medidas. ¿Se puede confiar en la barra de error?

:::deep Respuestas
1. $1{,}247 \pm 0{,}016$ eV.
2. Error medio −0,50, dispersión 0,08. Predicción: $1{,}70 \pm 0{,}08$ eV, diciendo que se corrigió y cómo.
3. No. Son solo unas cuatro memorias independientes: no hay meseta.
:::

## Prueba lo que quedó

:::quiz
? Duplicaste el corte y el gap cambió 1 meV. ¿El gap es correcto hasta 1 meV?
- Sí | Solo el error del corte es de ese tamaño.
+ No: la cuenta convergió, el modelo puede fallar mucho más | Correcto.
- Depende de la computadora | No.
? El resultado salió igual a lo esperado al primer intento. ¿Y ahora?
- Publicar | Los errores también aciertan por casualidad.
+ Comprobarlo con el mismo rigor que un resultado extraño | Eso es.
- Ajustar los parámetros hasta que mejore | Entonces eliges la respuesta.
? La meseta de los bloques no apareció. ¿Qué escribir?
+ Que la simulación es corta para esa magnitud | Sí.
- El último punto de la curva | Todavía está subiendo.
- El error ingenuo | Es el menor y el más equivocado.
:::
