---
lead: Basta de cuentas a mano. Este capítulo es un guion para el ordenador que tienes al lado: abrir una IDE gratuita, calcular el grafeno, comprobar cada número con lo que ya sabes y solo entonces estropear un átomo para ver qué pasa. El hábito que importa no es pulsar el botón. Es no creerle.
- hacer un cálculo completo, de la estructura al informe
- comprobar un resultado con tres pruebas independientes
- estudiar un defecto con una supercelda
- repetir un cálculo con un programa
---
## Antes de abrir

[VelloTB](https://iagolirapasssos.github.io/vello-tb/) funciona en el navegador, sin instalar nada y sin enviar tus datos a un servidor. Es de código abierto, y el repositorio trae la tabla de validación frente a valores publicados [@vellotb; @vellotbval]. Las pestañas siguen el orden del razonamiento: **Estructura**, **Modelo**, **Estudio**, **Resultados**, **Figuras** y **Artículo**.

:::idea Escribe primero la predicción
Antes de correr, anota lo que esperas: ¿hay gap? ¿De qué tamaño? ¿Cuántas bandas? Un cálculo sin predicción solo puede aceptarse. Con una predicción, puede **ponerse a prueba**.
:::

## El primer cálculo

:::steps Grafeno, de principio a fin
1. **Nuevo > Grafeno**. En **Estructura**, comprueba: red de panal, $a = 2{,}46\ \mathrm{\AA}$, dos átomos.
? Si la estructura está mal, nada de lo que viene después importa. Mira el dibujo y cuenta los vecinos.
2. En **Modelo**, lee lo que está elegido: un orbital $p_z$ por átomo, salto de $2{,}7\ \mathrm{eV}$ entre primeros vecinos [@castroneto2009].
? El nombre del artículo de donde salieron los números aparece debajo de cada modelo. Es tu cita.
3. En **Estudio**, deja todo en **Auto** y pulsa **Correr** (Ctrl + Enter).
? En automático, cada parte solo corre si tiene sentido para la estructura.
4. En **Resultados**, compara con tu predicción.
? Cuando hice este cálculo, tardó 10 segundos en un solo núcleo.
:::

Lo que apareció, y de dónde conoces ya cada número:

| Resultado | Valor | Dónde comprobarlo |
|---|---|---|
| Orbitales | 2 | Dos átomos, un orbital cada uno |
| Gap | 0 | Capítulo {ch:graphene}: las fases se cancelan en K |
| Niveles en $\Gamma$ | $\pm8{,}1\ \mathrm{eV}$ | $\pm3t$ |
| Velocidad de Fermi | $0{,}875\times10^6\ \mathrm{m/s}$ | $\sqrt3\,a\,t/2\hbar = 0{,}874\times10^6$ |
| Área de la celda | $5{,}22\ \mathrm{\AA^2}$ | $\sqrt3\,a^2/2 = 5{,}24$ |

La última línea no coincide exactamente. El área de la tabla es la de **equilibrio**, calculada por la energía total, y tu cuenta usó el $a$ que estaba en la estructura. Son preguntas distintas con el mismo nombre. Aprender a notarlo vale más que el cálculo.

:::care Tres pruebas para cualquier resultado
1. **Un límite conocido.** ¿Tiene el modelo un caso en que la respuesta es exacta? Córrelo primero.
2. **La [[convergence]].** Duplica los puntos $\mathbf{k}$. Si el número cambia, todavía no es un resultado.
3. **Otro camino.** Cambia el modelo, o usa **Comparar con DFT**. Lo que los dos dicen igual es más seguro que lo que solo dice uno.
:::

## Estropear un átomo

Ahora una pregunta de investigación en miniatura: ¿qué le hace una vacante al grafeno?

:::steps Una vacante en una supercelda
1. En **Estructura > Multiplicar la celda**, usa $5\times5$.
? Evita múltiplos de 3. Con ellos, el punto K cae sobre $\Gamma$ de la zona menor, y el cono se mezcla con el efecto del defecto.
2. En **Quitar átomos**, saca uno solo. Quedan 49.
? Si era de la [[sublattice]] A, quedan 24 de A y 25 de B.
3. **Predicción:** aparece un estado con energía cero, que vive solo en B.
? Con saltos solo entre A y B, hay más incógnitas en B que ecuaciones para anularlas. El álgebra garantiza al menos una solución con energía cero, en todo $\mathbf{k}$.
4. Activa **Bandas** y **Estados en los átomos**, desactiva **Luz** y **Conductancia**, y corre.
? Desactivar lo que no responde a la pregunta ahorra tiempo y evita distracciones.
5. Busca la banda plana en cero y mira en qué átomos vive.
? En una cuenta independiente, el estado queda en cero en todo $\mathbf{k}$, con el 100% del peso en B. El nivel siguiente empieza en 0,67 eV con $5\times5$ y en 0,42 eV con $7\times7$, en el punto K de la zona menor: ese intervalo depende del tamaño de la celda, y por tanto **no** es una propiedad de una vacante aislada.
:::

El cálculo ignora que los átomos alrededor del hueco se desplazan, y que un estado a medio llenar en energía cero tiende a volverse magnético. Escríbelo junto al resultado. Un cálculo honesto viene con la lista de lo que quedó fuera.

## Repetir con un programa

Pulsar botones diez veces da diez oportunidades de equivocarse. La pestaña **VelloScript** corre el mismo estudio dentro de un bucle. Este programa, adaptado de la guía del proyecto, calcula el gap de trece nanotubos y dibuja el gráfico:

```
let gaps = []
for n in 4..=16 {
  let r = await study({
    model: {use: "graphene-pz", frames: "scalar"},
    structure: {build: {kind: "nanotube", n: n, m: 0, cells: 1}},
    study: {optics: false, transport: false, energy: false}
  })
  gaps.push(r.gap.value)
}
plot("Gap of (n, 0) tubes", {"n": Array.from({length: 13}, (_, i) => i + 4), "Gap (eV)": gaps}, {dots: true})
```

Ya sabes qué esperar: valores cercanos a cero en 6, 9, 12 y 15, y los demás cayendo con $1/n$. Si no es eso, la culpa es del programa, del modelo o de tu predicción, y descubrir cuál de las tres es el trabajo. Después, quita la opción `frames`, que aquí apaga la curvatura, y mira qué cambia.

## Guardar

Un resultado que no se puede rehacer no es un resultado. Guarda el archivo del proyecto, y no solo la figura: contiene la estructura, el modelo y todas las opciones. Anota la versión del programa. Los datos salen en CSV, JSON o HDF5, y la pestaña **Artículo** escribe un borrador con métodos, ecuaciones y referencias de lo calculado. Es un borrador: el texto final y la responsabilidad son tuyos.

:::check
Corre los casos $n = 9$ y $n = 10$ del bucle y compara con el capítulo {ch:ribbons-tubes}. Con $t = 2{,}7\ \mathrm{eV}$ y lámina plana, los valores son 0 y 0,95 eV. Sin programar, piden **Modelo > Ejes de los orbitales** en **sin ángulos**. En automático, los orbitales siguen la superficie, y este modelo, que no tiene la parte σ, exagera la curvatura: da cerca de 0,20 y 0,75 eV.
:::

## Comprueba lo que quedó

:::quiz
? Duplicaste el número de puntos k, y el gap cambió de 0,50 a 0,43 eV. ¿Qué hacer?
- Publicar 0,43, el más preciso | No sabes si ya dejó de cambiar.
+ Duplicar otra vez, hasta que deje de cambiar | Correcto. Solo entonces hay un resultado.
- Usar el promedio | Un promedio de números no convergidos no es nada.
? ¿Por qué evitar una supercelda $6\times6$ para una vacante en el grafeno?
+ Porque K se pliega sobre Γ, y el cono se mezcla con el efecto del defecto | Eso es. Compara tamaños de la misma familia.
- Porque es demasiado grande | El tamaño no es el problema.
- Porque el programa no la acepta | La acepta. El problema es la interpretación.
? El programa da un área de celda distinta de la que calculaste con el $a$ de la estructura. La causa más probable es...
- un error en el programa | Posible, pero no empieces por ahí.
- error de redondeo | 0,3% es demasiado grande para eso.
+ que informa el área de equilibrio, y no la de la estructura dada | Sí. Lee la etiqueta antes de comparar.
:::
