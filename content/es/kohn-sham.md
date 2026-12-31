---
lead: En 1964, un teorema de una página mostró que la densidad de electrones, una función de tres coordenadas, lo contiene todo. Al año siguiente, un truco la hizo calculable. Es la base de decenas de miles de artículos al año.
- enunciar y probar el teorema de Hohenberg y Kohn
- escribir las ecuaciones de Kohn-Sham y explicar cada término
- seguir el ciclo autoconsistente de un átomo de verdad
- decir qué son los autovalores y qué no son
---
## La densidad lo sabe todo

La densidad $n(\mathbf{r})$ dice cuántos electrones hay, en media, en cada punto. Mira la densidad de una molécula. Tiene picos en los núcleos, y así sabes dónde están. Lo agudo de cada pico dice la carga del núcleo. La suma dice el número de electrones. Con eso, escribes el hamiltoniano, y el hamiltoniano lo determina todo.

Pierre Hohenberg y Walter Kohn probaron que esto vale para cualquier potencial, y no solo para el de los núcleos [@hohenbergkohn1964]: **dos densidades iguales del estado fundamental solo pueden venir del mismo potencial**.

:::deep La prueba, en seis líneas
Supón dos potenciales, $v_1$ y $v_2$, que difieren en más que una constante y dan la misma densidad $n$. Sean $\Psi_1$ y $\Psi_2$ los estados fundamentales, con energías $E_1$ y $E_2$. Por el principio variacional,

$E_1 < \langle\Psi_2|\hat H_1|\Psi_2\rangle = E_2 + \int(v_1 - v_2)\,n\,d^3r$,

y, cambiando los papeles, $E_2 < E_1 + \int(v_2 - v_1)\,n\,d^3r$. Suma las dos: $E_1 + E_2 < E_1 + E_2$. Absurdo. La prueba supone que el estado fundamental es único. Mel Levy la rehízo en 1979 sin esa exigencia, con una búsqueda en dos etapas: entre todas las funciones de onda que dan una densidad, toma la de menor energía; después, varía la densidad [@levy1979].
:::

Se sigue que existe un funcional universal $F[n]$, el mismo para el hidrógeno, el silicio y el ADN, y que la energía es el mínimo de

:::eq hk-functional

El teorema garantiza que $F[n]$ existe. No dice cuál es. Nadie lo sabe.

## El truco de Kohn y Sham

La parte más difícil de $F$ es la energía cinética. Kohn y Lu Sham tuvieron una idea: imagina electrones ficticios, **que no se repelen**, en un potencial inventado para que su densidad sea igual a la verdadera [@kohnsham1965]. Su energía cinética es fácil de calcular, y es casi toda la verdadera. Junta la repulsión clásica, y pon todo lo demás en un solo término:

:::eq ks-energy

$E_{xc}$, la energía de intercambio y correlación, es la alfombra bajo la que se barrió todo lo que no se sabe. En el átomo de carbono es solo el 13% de la energía total, pero es el pegamento de la naturaleza: sin ella, casi ninguna molécula quedaría unida.

Minimizar respecto a los orbitales da ecuaciones de un electrón a la vez:

:::eq ks-eq

Compara con Hartree. La única diferencia es $v_{xc}(\mathbf{r})$. Pero Hartree era una aproximación, y esto, con la $E_{xc}$ correcta, es **exacto** para la densidad y para la energía total.

## Un cálculo de verdad

:::sim scfatom

Esto no es una animación grabada. Tu aparato está resolviendo las ecuaciones de arriba para un átomo, con la aproximación LDA del próximo capítulo.

:::steps Qué pasa en cada vuelta
1. De $n(r)$, calcula $v_H$ y $v_{xc}$.
? El primero es una integral, y el segundo, una fórmula punto a punto.
2. Resuelve la ecuación radial para 1s, 2s, 2p… y ocupa los niveles de abajo arriba.
? En un cristal, este paso es diagonalizar una matriz grande en cada punto k, y consume casi todo el tiempo.
3. Suma $f_i|\phi_i|^2$ para obtener la densidad nueva.
? Si es igual a la que entró, terminó.
4. Si no, mezcla: $n \leftarrow (1 - \alpha)\,n + \alpha\,n_{\text{nueva}}$.
? Con $\alpha = 1$, los electrones huyen de donde estaban, exageran, vuelven, exageran de nuevo. Los programas usan mezclas más listas, que aprenden de las vueltas anteriores.
:::

:::check
El NIST publica energías LDA de referencia para todos los átomos [@nistatoms]. Para el carbono, $-37{,}4257$ hartree. La página obtiene $-37{,}4253$: la diferencia es de la malla usada, pensada para ser rápida.
:::

## Qué significan los autovalores

Los orbitales de Kohn-Sham son de electrones que no existen. Los $\varepsilon_i$ no son, en principio, energías de quitar electrones. Hay una excepción exacta: con el funcional exacto, el más alto ocupado es menos la energía de ionización.

Aun así, las bandas de Kohn-Sham se parecen tanto a las medidas por fotoemisión que todo el mundo las usa como bandas. Funciona bien para las ocupadas y para las formas. Falla en el gap, como muestra {ch:gap-problem}.

:::care La suma de los autovalores no es la energía
Cuenta la repulsión de cada par dos veces. La energía total es $\sum f_i\varepsilon_i - E_H + E_{xc} - \int v_{xc}\,n$. Y la DFT del estado fundamental no da, sin extensiones, los estados excitados.
:::

:::story Un químico entre los físicos
Kohn recibió en 1998 el Nobel de Química, y no el de Física, compartido con John Pople, que hizo los programas de química cuántica [@kohn1999]. Kieron Burke, que enseña el método desde hace décadas, repasa sus éxitos y lo que falta por resolver en una revisión que vale la pena leer [@burke2012].
:::

## Ejercicios

1. ¿Permite el teorema de Hohenberg-Kohn calcular el gap a partir de $n(\mathbf{r})$?
2. Para un solo electrón, ¿cuánto debería valer $E_H + E_{xc}$?
3. En la simulación, compara el nivel 1s del hidrógeno con $-13{,}6\ \mathrm{eV}$. ¿Qué concluyes?

:::deep Respuestas
1. En principio, sí: la densidad determina el hamiltoniano, y este determina el gap. Pero nadie conoce la fórmula.
2. Cero. Un electrón no se repele a sí mismo.
3. Sale $-6{,}4\ \mathrm{eV}$. La LDA deja que el electrón se repela en parte, y el nivel queda demasiado alto. La energía total, $-12{,}1\ \mathrm{eV}$, falla mucho menos.
:::

## Prueba lo que quedó

:::quiz
? ¿Cuál de estas partes de la DFT de Kohn-Sham es una aproximación?
- El uso de electrones que no interactúan | Es un truco exacto para la densidad.
+ La fórmula elegida para la energía de intercambio y correlación | Correcto. Todo lo demás es exacto en principio.
- La energía de Hartree | Es la repulsión clásica, calculada sin aproximar.
? El ciclo oscila sin converger. ¿Qué probar primero?
- Cambiar el funcional | Eso cambia el problema, y no la estabilidad del ciclo.
+ Reducir la mezcla | Eso es. Pasos menores evitan la exageración.
- Aceptar la última energía | Una energía no convergida no significa nada.
? ¿Los autovalores de Kohn-Sham son las energías medidas en fotoemisión?
- Sí, por construcción | Solo el más alto ocupado, y solo en el funcional exacto.
- No, y nunca se parecen | Suelen parecerse bastante.
+ No en principio, pero suelen ser una buena aproximación | Sí. El gap es el punto débil.
:::
