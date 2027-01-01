---
lead: Un imán, un líquido a punto de hervir y una aleación metálica no tienen nada en común. Cerca del punto crítico, obedecen a los mismos números, con cuatro decimales. Este capítulo muestra qué números son, cómo sacarlos de una simulación pequeña y cómo llegó la investigación al octavo decimal.
- leer y usar los exponentes críticos
- explicar qué quiere decir universalidad, y qué no
- extraer T_c y exponentes de redes finitas
- decir por qué los algoritmos de cúmulos vencen la lentitud crítica
---
## Leyes de potencia

Lejos de la transición, cada sistema tiene un tamaño típico de mancha, $\xi$. Al acercarse, $\xi$ crece sin límite, y el sistema pierde su regla. Una figura sin regla es igual a una ampliación de sí misma. Las únicas funciones con esa propiedad son las potencias:

:::eq exponents

Los números $\beta$, $\gamma$ y $\nu$ son los [[critical-exponent|exponentes críticos]]. Hay algunos más, para el calor específico, para la respuesta al campo y para las correlaciones, pero no son libres. Bastan dos para conocerlos todos [@tongsft]:

:::eq scaling-relations

| | Campo medio | Ising 2D (exacto) | Ising 3D |
|---|---|---|---|
| $\alpha$ | 0 | 0 (logaritmo) | 0,1101 |
| $\beta$ | 1/2 | 1/8 | 0,3264 |
| $\gamma$ | 1 | 7/4 | 1,2371 |
| $\nu$ | 1/2 | 1 | 0,6300 |
| $\eta$ | 0 | 1/4 | 0,0363 |

## Universalidad

La última columna no habla solo de imanes. Los mismos números describen la diferencia de densidad entre líquido y vapor en el punto crítico, la separación de dos líquidos que dejan de mezclarse y el orden de los átomos en ciertas aleaciones. Eso es la [[universality]]. Solo cuentan la dimensión del espacio, la simetría del parámetro de orden y el alcance de las interacciones. Todo lo demás, la red, la química, la fuerza del acoplamiento, cambia $T_c$ y las constantes delante de las potencias, y no los exponentes.

:::idea Por qué es una gran noticia
Si los exponentes no dependen de los detalles, puedo calcularlos en el modelo más simple de la clase y aplicarlos a un material complicado. Elegir el modelo de Ising deja de ser una simplificación grosera. Para esa pregunta, es exacto. El motivo aparece en {ch:renormalization}.
:::

## Sacar el infinito de una red pequeña

Una simulación tiene siempre un tamaño $L$. Cerca de la transición, $\xi$ quiere ser mayor que $L$ y no puede. El pico de la susceptibilidad queda redondeado y fuera de su sitio. Parece un problema sin salida, y es lo contrario. Como solo hay dos reglas, $L$ y $\xi$, todo depende de la razón entre ellas:

:::eq finite-size

Es la [[finite-size-scaling|escala de tamaño finito]]. Dice que, con los ejes multiplicados por las potencias correctas de $L$, las curvas de todos los tamaños caen en una sola. Y esa exigencia fija los exponentes.

Kurt Binder encontró en 1981 una magnitud en la que ni siquiera hace falta conocer el segundo exponente [@binder1981]:

:::eq binder

En $T_c$ vale casi lo mismo para cualquier tamaño. Basta dibujar las curvas y ver dónde se cruzan.

:::sim fss

Los datos se calcularon para este libro, con el algoritmo de Wolff, y están en el código del sitio. Primero mira el cumulante crudo: las cuatro curvas se cruzan cerca de 2,27. Después elige "Reescalados" e intenta juntar las curvas solo con los controles, sin mirar el botón de los valores exactos. Un desajuste de pocos por ciento ya es un buen ajuste para redes de este tamaño.

:::steps Dos exponentes a partir de cuatro redes
1. En $T = 2{,}269$, la susceptibilidad de nuestros datos es 1,23; 4,12; 13,4 y 48,5 para $L = 8, 16, 32, 64$.
? En $T_c$ el argumento de la función de escala es cero, y solo queda la potencia de $L$.
2. En escala log-log, la pendiente de la mejor recta es $\gamma/\nu = 1{,}76$.
? El valor exacto es $7/4 = 1{,}75$.
3. Lo mismo con $\langle|m|\rangle$, que cae de 0,775 a 0,599, da $\beta/\nu = 0{,}123$.
? El valor exacto es $1/8 = 0{,}125$.
4. Comprueba la relación entre los exponentes: $2\beta/\nu + \gamma/\nu = 2{,}01$, y lo previsto es la dimensión, $d = 2$.
? Una prueba que no usa la respuesta exacta vale más que una que la usa. En un problema nuevo, es la única que tendrás.
:::

:::care Una recta en log-log convence demasiado fácil
Casi cualquier conjunto de cuatro puntos parece una recta en escala log-log. Un ajuste serio cubre más tamaños, da las barras de error, prueba si el resultado cambia al quitar las redes menores y busca correcciones a la ley de potencia. Sin eso, un exponente publicado no vale mucho.
:::

## La lentitud crítica y su cura

Hay un precio. Para un algoritmo que cambia un espín cada vez, una mancha de tamaño $\xi$ solo se deshace por los bordes. El tiempo de autocorrelación crece como $\tau \sim L^z$, con $z = 2{,}1665(12)$ en el Ising 2D [@walter2015]. Duplicar el lado multiplica el trabajo total por 18. Es la [[critical-slowing]].

La salida fue dejar de pelear con las manchas e invertirlas de una vez. Robert Swendsen y Jian-Sheng Wang abrieron el camino en 1987 [@swendsen1987], y Ulli Wolff simplificó la idea en 1989 [@wolff1989]:

:::steps El algoritmo de Wolff
1. Elige un espín al azar. Él empieza el cúmulo.
? Es la semilla. Las regiones mayores se eligen con más frecuencia, lo que ayuda.
2. Para cada vecino igual a él, añádelo al cúmulo con probabilidad $P = 1 - e^{-2J/k_BT}$.
? Con ese valor exacto de $P$, los pesos de los dos lados del balance detallado se cancelan. No hace falta ningún rechazo.
3. Repite con los vecinos de los nuevos miembros, hasta que nadie más entre.
? A 1,5 el cúmulo es casi toda la red. A 5, solo algunos espines. En $T_c$ tiene el tamaño de las manchas.
4. Inviértelos todos de una vez.
? El exponente $z$ cae a casi cero en el Ising 2D [@walter2015]. Un cálculo de meses se vuelve uno de minutos.
:::

## El estado del arte

El Ising 3D no tiene solución exacta conocida, y se volvió el campo de pruebas de métodos muy distintos. En 2018, Ferrenberg, Xu y Landau usaron redes de hasta $1024^3$ y obtuvieron $K_c = 0{,}221\,654\,626(5)$ y $\nu = 0{,}629\,912(86)$ [@ferrenberg2018]. El otro camino no usa ninguna red: el *bootstrap* conforme parte de la simetría en el punto crítico y exige consistencia. En 2016 ya superaba a la simulación en los exponentes [@kos2016]. En 2025, un nuevo cálculo llegó a $\Delta_\sigma = 0{,}518\,148\,806(24)$ y $\Delta_\varepsilon = 1{,}412\,625\,28(29)$ [@chang2025].

:::steps Traducir el resultado de 2025
1. La relación entre los lenguajes es $\nu = 1/(3 - \Delta_\varepsilon)$ y $\eta = 2\Delta_\sigma - 1$, en tres dimensiones.
? $\Delta$ mide cómo cae con la distancia la fluctuación de cada magnitud en el punto crítico.
2. $\nu = 1/1{,}58737472 = 0{,}629\,971$.
? La simulación de 2018 dio 0,629 912 con error de 0,000 086. La diferencia es de 0,7 desviaciones: los dos coinciden.
3. $\eta = 0{,}036\,298$, y de ahí $\beta = 0{,}326\,419$ y $\gamma = 1{,}237\,08$.
? Son los números de la tabla de arriba, rehechos por ti.
:::

Dos métodos sin nada en común, la misma respuesta en cuatro decimales. Así se construye la confianza en ciencia.

## Comprueba lo que quedó

:::quiz
? Dos imanes tienen temperaturas críticas de 45 K y 1000 K y están en la misma clase de universalidad. ¿Qué tienen en común?
- La temperatura crítica | Acabamos de decir que no.
+ Los exponentes críticos | Correcto. T_c depende de los detalles; los exponentes, no.
- La magnetización a 40 K | Depende de lo lejos que esté cada uno de su T_c.
? ¿Por qué es tan útil el cumulante de Binder?
- Porque es fácil de derivar | El motivo es otro.
+ Porque en T_c casi no depende del tamaño, y las curvas se cruzan allí | Sí. El cruce marca T_c sin conocer ningún exponente.
- Porque vale cero en T_c | Es cero solo muy por encima, en redes grandes.
? Con z ≈ 2,17, duplicar el lado de una red 2D multiplica el trabajo de una simulación de un espín cada vez por cerca de...
- 4 | Eso cuenta solo el número de espines.
- 8 | Falta el crecimiento del tiempo de autocorrelación.
+ 18 | Eso es: 2² de los espines por 2^2,17 del tiempo.
:::
