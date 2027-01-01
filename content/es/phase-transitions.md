---
lead: Un imán de nevera calentado pierde la fuerza cada vez más deprisa, hasta que desaparece a una temperatura exacta. Nada cambió en los átomos. Cambió el acuerdo entre ellos. Este capítulo muestra cómo miles de millones de partes toman una decisión conjunta, con una teoría que cabe en media página y que sirve desde los imanes hasta los superconductores.
- distinguir transiciones continuas y de primer orden
- elegir un parámetro de orden y decir qué simetría se rompe
- deducir la temperatura crítica del campo medio
- usar la energía libre de Landau y saber dónde falla
---
## Una pregunta de sí o no

Entre el agua y el hielo no hay término medio. Eso es extraño, porque la regla de Boltzmann es suave: cada peso $e^{-E/k_BT}$ cambia poco a poco con la temperatura, y una suma finita de funciones suaves es suave. La salida está en la palabra *finita*. Solo en el límite de infinitas partículas la suma puede ganar una esquina. Una [[phase-transition]] es, en rigor, un fenómeno del infinito. Con $10^{22}$ átomos, la diferencia no se nota. En una simulación con mil, se nota mucho, y el capítulo {ch:criticality} convierte esa dificultad en herramienta.

Hay dos tipos de transición:

- **De [[first-order]].** Una magnitud salta, hay calor latente, y las dos fases conviven lado a lado, como hielo flotando en agua.
- **[[continuous-transition|Continua]].** Nada salta. El orden nace de cero, y las fluctuaciones crecen hasta ocupar el sistema entero. Es el caso del hierro al perder el magnetismo.

## Parámetro de orden y simetría

Para describir una transición, busca una magnitud que sea cero de un lado y distinta de cero del otro. Es el [[order-parameter]]. En el imán, es la [[magnetization]] $m$, la media de los espines. En el condensado, es la fracción de átomos en el nivel más bajo.

Mira ahora las reglas del imán. Sin campo externo, cambiar el signo de todos los espines no cambia la energía. Las reglas no prefieren arriba ni abajo. El imán frío, sin embargo, apunta hacia uno de los lados. Las leyes son simétricas, y el estado no. Eso es la [[broken-symmetry]], una de las ideas más fértiles de la física [@anderson1972]. Un cristal rompe la simetría de traslación. Un imán rompe la de rotación.

## Campo medio: cada uno sigue a la media

Construyamos el modelo más simple de un imán. Cada átomo tiene un espín que vale $+1$ o $-1$, y cada par de vecinos iguales ahorra una energía $J$. Lo difícil es que cada espín depende de los vecinos, que dependen de los suyos.

El truco de Pierre Weiss, de 1907, fue cambiar los vecinos reales por la media de todos. Es el [[mean-field]]. Un espín con $z$ vecinos pasa a sentir un campo $zJm$, y su media, por la regla de Boltzmann, es una tangente hiperbólica. Pero esa media tiene que ser el propio $m$:

:::eq mean-field

La ecuación se resuelve mirando la figura. La recta $m$ y la curva $\tanh$ se cruzan siempre en cero. Si la curva sale del origen más inclinada que la recta, hay dos cruces más, y en ellos se queda el sistema. Eso ocurre cuando $zJ/k_BT > 1$.

:::steps La magnetización al 90% de la temperatura crítica
1. Con $h = 0$ y $T = 0{,}9\,T_c$, resuelve $m = \tanh(m/0{,}9)$. Empieza con la apuesta $m = 0{,}9$.
? Dividir todo entre $T_c$ deja la cuenta sin unidades y válida para cualquier material.
2. $\tanh(0{,}9/0{,}9) = 0{,}76$; $\tanh(0{,}76/0{,}9) = 0{,}69$; y así sucesivamente.
? Volver a poner el resultado en la ecuación y repetir es el método del punto fijo. La teoría del funcional de la densidad usa la misma idea, con una densidad en lugar de $m$.
3. Los valores se detienen en $m = 0{,}525$.
? La convergencia se vuelve lenta cerca de $T_c$. Es la primera aparición de una lentitud que nos perseguirá en las simulaciones.
4. La aproximación de Landau, más abajo, daría $\sqrt{3(T_c-T)/T} = 0{,}577$.
? Es buena solo cuando $m$ es pequeño. Más cerca de $T_c$, las dos coinciden.
:::

## El paisaje de Landau

Lev Landau se dio cuenta de que los detalles no importan cerca de la transición. Allí $m$ es pequeño, y la energía libre puede escribirse como un polinomio. La simetría elige qué términos entran: sin campo, $m$ y $-m$ tienen que dar lo mismo, y las potencias impares desaparecen [@tongsft].

:::eq landau

Cuando $T > T_c$, el coeficiente de $m^2$ es positivo y hay un solo valle, en $m = 0$. Cuando $T < T_c$, cambia de signo, y el centro se vuelve una colina con un valle a cada lado. Minimizando, $m = \pm\sqrt{a(T_c - T)/b}$: el orden nace como una raíz cuadrada.

:::sim landau

Deja el campo en cero y baja la temperatura despacio. Después fija $T = 0{,}8$ y lleva el campo de negativo a positivo. Al cruzar el cero, la bolita salta de un valle al otro. El mismo imán tiene una transición continua en la temperatura y una de primer orden en el campo. La línea de las transiciones de primer orden termina exactamente en el punto crítico, igual que la línea entre líquido y vapor termina en el punto crítico del agua.

:::idea Por qué tan poco sirve para tanto
La deducción no usó espines. Usó solo un parámetro de orden y una simetría. Cambiando $m$ por la diferencia de densidad entre líquido y vapor, o por un número complejo que describe pares de electrones, la misma cuenta describe el agua en el punto crítico y un superconductor. Es una primera señal de la [[universality]].
:::

## Dónde falla el campo medio

Cambiar los vecinos por la media ignora las fluctuaciones, es decir, las manchas en que los espines discrepan de la media. El error depende de la dimensión del espacio, porque ella decide cuántos caminos llevan una influencia de un lugar a otro.

| Red | $k_BT_c/J$ en el campo medio | Valor mejor | Razón |
|---|---|---|---|
| Cadena, $z = 2$ | 2 | 0 (exacto) | 0 |
| Cuadrada, $z = 4$ | 4 | 2,269 (exacto) [@onsager1944] | 0,57 |
| Cúbica, $z = 6$ | 6 | 4,5115 (simulación) [@ferrenberg2018] | 0,75 |

En una dimensión, el campo medio falla hasta en el tipo de respuesta: prevé una transición que no existe. En tres, da una temperatura un 33% demasiado alta y falla también en los exponentes. La magnetización real no nace como una raíz cuadrada, con exponente $1/2$, sino con exponente $0{,}326$ en tres dimensiones y $1/8$ en dos [@tongsft]. Solo a partir de cuatro dimensiones son correctos los exponentes del campo medio.

:::care Para qué sirve, entonces
El campo medio es la primera cuenta que hay que hacer, siempre. Muestra qué fases existen, da una temperatura del orden correcto y avisa de dónde mirar. Lo que no hace es dar números finales en sistemas de baja dimensión. En materiales de una sola capa, desconfía de cualquier $T_c$ calculada así: tiende a ser demasiado alta.
:::

Para hacerlo mejor hace falta un modelo que se pueda resolver de verdad. Es el próximo capítulo.

## Comprueba lo que quedó

:::quiz
? ¿Un sistema con mil átomos puede tener una transición de fase rigurosamente brusca?
- Sí, si está bastante frío | La temperatura no cambia el argumento.
+ No, porque una suma finita de funciones suaves es suave | Correcto. La esquina solo aparece en el límite infinito.
- Solo si es un cristal perfecto | La perfección no ayuda: falta tamaño.
? En la energía libre de Landau sin campo, ¿por qué no aparece un término en m³?
- Porque m es pequeño | Entonces m³ sería mayor que m⁴, y debería entrar antes.
+ Porque cambiar m por −m no puede cambiar la energía libre | Sí. Lo prohíbe la simetría.
- Porque es difícil de medir | El motivo no es experimental.
? El campo medio suele fallar más en...
+ redes de baja dimensión, con pocos vecinos | Eso es. Con pocos vecinos, la media es un mal sustituto.
- redes con muchos vecinos | Ahí mejora.
- cristales muy grandes | El tamaño no es el problema.
:::
