---
lead: Una medida de resistencia en un trozo de silicio, con todos sus defectos, dio un número entero con muchas cifras correctas. Nada en el material es tan perfecto. La explicación es geométrica, y abrió una nueva forma de clasificar la materia.
- explicar los escalones del efecto Hall cuántico
- decir qué es un número de Chern y cómo calcularlo
- relacionar el volumen con el borde de un material
- reconocer aislantes topológicos y semimetales de Weyl
---
## Escalones perfectos en un cristal imperfecto

En el efecto Hall corriente, la resistencia transversal crece en línea recta con el campo. En la noche del 4 al 5 de febrero de 1980, Klaus von Klitzing midió una capa fina de electrones en silicio, muy fría y en campo fuerte, y vio escalones [@vonklitzing1980; @klitzingpoincare]:

:::eq qhe-eq

En los escalones, la resistencia a lo largo de la muestra va a cero. Y el valor no depende del material, del tamaño ni de la suciedad. Hoy define el ohmio en los laboratorios.

:::steps De dónde vienen
1. En un campo $B$, las órbitas de los electrones en un plano solo pueden tener ciertas energías, los **niveles de Landau**.
? Es el oscilador armónico otra vez: $\hbar\omega_c(n+\tfrac12)$, con $\omega_c = eB/m$.
2. Cada nivel guarda $eB/h$ electrones por área: uno por cuanto de flujo. Con $\nu$ niveles llenos, la densidad es $\nu eB/h$, y $R_H = B/ne = h/\nu e^2$.
? Esto explica el valor, pero solo en campos exactos. ¿Por qué hay un **escalón**?
3. El desorden ensancha los niveles y atrapa a la mayoría de los electrones. Los atrapados no conducen. Cambiar el campo llena y vacía estados atrapados, y la corriente no lo nota.
? La suciedad es lo que hace existir el escalón. Sin ella, la curva sería la recta clásica [@tongqhe].
:::

:::sim qhe

El modelo de la pantalla ignora la separación entre espines, que en campo alto crea también los escalones impares.

## Por qué un entero

Una taza tiene un agujero. Puedes deformarla hasta una rosquilla, pero no hay medio agujero en el camino. Un número que solo puede ser entero no cambia poco a poco. En 1982, David Thouless, Mahito Kohmoto, Peter Nightingale y Marcel den Nijs mostraron que la conductancia Hall es un número de ese tipo [@tknn1982].

:::eq chern-eq

Lo que se integra es la curvatura de Berry, del capítulo {ch:symmetry-berry}: cuánto gira la función de onda en torno a cada $\mathbf k$. Sumada en toda la zona, que es cerrada como la superficie de una rosquilla, da $2\pi$ por un entero, el [[chern-number]]. Para cambiarlo hay que **cerrar el gap**.

## Sin ningún campo

En 1988, Duncan Haldane escribió un modelo que hace lo mismo **sin** campo magnético medio [@haldane1988]. Es el grafeno con un salto entre segundos vecinos con una fase $\phi$, y una diferencia de energía $M$ entre los dos átomos de la celda. En su momento le pareció improbable que alguien lo realizara.

:::eq haldane-eq

:::sim haldane

:::try Cruza la frontera
Empieza dentro del lóbulo de la derecha y sube $M$ despacio. El gap disminuye, se cierra en $M = 3\sqrt3\,t_2\sin\phi$ y se reabre. Del otro lado, las líneas que cruzaban la cinta de una banda a la otra han desaparecido.
:::

Esas líneas son la [[bulk-boundary]]. El vacío tiene número cero. Para ir de 1 a 0 el gap tiene que cerrarse en algún sitio, y se cierra en el borde. Ahí pasa una corriente en un solo sentido. Un defecto no la hace volver, porque no hay ningún estado que vaya en sentido contrario.

El modelo salió del papel dos veces: en 2013, en una película de aislante topológico con cromo, con la resistencia en el valor $h/e^2$ sin campo [@chang2013], y en 2014, con átomos fríos en una red de luz [@jotzu2014].

:::deep Calcular el número sin elegir fases
El ordenador devuelve cada autovector con una fase cualquiera, y derivar eso no tiene sentido. Takahiro Fukui, Yasuhiro Hatsugai y Hiroshi Suzuki dieron la salida en 2005 [@fukui2005]: en cada cuadradito de la malla, multiplica los cuatro productos $\langle u_1|u_2\rangle\langle u_2|u_3\rangle\langle u_3|u_4\rangle\langle u_4|u_1\rangle$ y toma el ángulo. Las fases sueltas se cancelan, y la suma, dividida entre $2\pi$, da un entero exacto, incluso en mallas gruesas. Es lo que hace la simulación.
:::

## Con inversión temporal

Un número de Chern distinto de cero exige romper la simetría de inversión temporal. En 2005, Charles Kane y Eugene Mele juntaron dos modelos de Haldane, uno para cada espín, con signos opuestos [@kane2005]. El total es cero, pero en el borde los espines hacia arriba van a un lado y los de abajo, al otro. Es el **aislante topológico**. El acoplamiento espín-órbita hace el papel de la fase $\phi$.

- **2006 y 2007.** Andrei Bernevig, Taylor Hughes y Shou-Cheng Zhang predijeron el efecto en pozos de HgTe [@bernevig2006], y el grupo de Laurens Molenkamp lo midió al año siguiente [@konig2007].
- **2008.** En tres dimensiones, toda la superficie conduce, con un cono de Dirac. Se vio por fotoemisión en aleaciones de bismuto y antimonio [@hsieh2008].
- **2015.** En los semimetales de Weyl, como el TaAs, son puntos del volumen los que llevan carga topológica, unidos en la superficie por arcos abiertos [@xu2015].

¿Son rarezas? Un estudio por ordenador de 26 938 compuestos conocidos concluyó que cerca de un cuarto de los materiales es topológico [@vergniory2019].

## Fracciones

En 1982, Daniel Tsui, Horst Störmer y Arthur Gossard vieron un escalón en $1/3$ [@tsui1982]. Ningún electrón solo lo explica. Es un líquido de muchos electrones, cuyas excitaciones tienen un tercio de la carga. En 2023, dos láminas giradas de MoTe₂ mostraron escalones fraccionarios, $2/3$ y $3/5$, sin ningún campo [@park2023].

## Ejercicios

1. Un gas de electrones tiene $3\times10^{15}$ electrones por m². ¿En qué campo hay exactamente 2 niveles llenos?
2. En el modelo de Haldane con $t_2 = 0{,}1$ y $\phi = \pi/2$, ¿cuál es el gap con $M = 0$? ¿Y el $M$ en que cambia la fase?
3. Dos aislantes tienen bandas iguales sobre el papel, pero números de Chern 0 y 1. ¿Qué medida los distingue?

:::deep Respuestas
1. $B = nh/2e = 3\times10^{15}\times4{,}136\times10^{-15}/2 = 6{,}2$ T.
2. Gap: $6\sqrt3\,t_2 = 1{,}04$. La fase cambia en $M = 3\sqrt3\,t_2 = 0{,}52$.
3. La resistencia Hall sin campo, que vale $h/e^2$ en uno de ellos. O un microscopio que vea la corriente en el borde. Las bandas solas no bastan: lo que importa son los autovectores.
:::

## Prueba lo que quedó

:::quiz
? ¿Puede un número de Chern pasar de 1 a 0 sin que el gap se cierre?
+ No: mientras haya gap, no cambia | Correcto. Eso es lo que lo protege.
- Sí, si el cambio es lento | Lento o rápido, un entero no cambia poco a poco.
- Solo a temperatura alta | El número es del estado de energía mínima.
? ¿Por qué la corriente en el borde de un aislante de Chern no la frena un defecto?
- Porque no hay defectos en el borde | Los hay, y muchos.
- Porque es un superconductor | No hay pares ni expulsión del campo.
+ Porque no existe estado para volver | Eso es.
? ¿Qué hace el desorden en el efecto Hall cuántico?
- Estropea la precisión | El valor del escalón no cambia.
+ Crea la anchura de los escalones | Sí, al atrapar los electrones entre los niveles.
- Nada | Sin él no habría escalón.
:::
