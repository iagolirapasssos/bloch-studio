---
lead: Cambia un átomo de silicio de cada cinco millones por fósforo, y la resistencia del cristal cae cientos de miles de veces. Ningún otro material responde tanto a tan poco. Esa sensibilidad cabe en tu bolsillo, miles de millones de veces.
- explicar por qué un poco de fósforo libera tantos electrones
- estimar la energía y el tamaño del estado de una impureza
- usar la ley de acción de masas
- leer las tres regiones de la curva de portadores con la temperatura
---
## El cristal puro casi no conduce

En el capítulo {ch:bands} contamos los electrones que el calor levanta a través del gap. En el silicio a 300 K son cerca de $10^{10}$ por cm³, para $5\times10^{22}$ átomos. Cada uno deja un hueco. Con tan pocos portadores, la resistividad del silicio puro es de $3{,}2\times10^5$ Ω·cm [@ioffesi]. La del cobre es más de cien mil millones de veces menor.

Durante años, las medidas en semiconductores no se repetían de un laboratorio a otro. El motivo solo quedó claro con la teoría de bandas de Alan Wilson, en 1931 [@wilson1931]: quienes mandaban en la conducción eran las impurezas, en cantidades que nadie sabía medir.

## Un electrón de más, casi suelto

El fósforo está a la derecha del silicio en la tabla periódica. Cuatro de sus cinco electrones hacen los enlaces. El quinto sobra, sujeto solo por la carga $+e$ que el ion tiene de más. Es un átomo de hidrógeno dentro del cristal, con dos diferencias: la masa es la efectiva, y la atracción está debilitada por la permitividad del silicio. El átomo que dona se llama [[donor]].

:::eq shallow-donor

:::check Los números del silicio
Con $m^*\approx0{,}26\,m$ y $\varepsilon_r = 11{,}7$, la energía sale $13{,}6\times0{,}26/11{,}7^2 = 26$ meV, y el radio, $0{,}053\times11{,}7/0{,}26 = 2{,}4$ nm. El valor medido para el fósforo es 45 meV [@ioffesi]. El modelo falla cerca del núcleo, donde el apantallamiento no funciona, pero acierta lo esencial: el electrón está sujeto por una energía parecida a la del calor ambiente, y su estado cubre miles de átomos.
:::

El boro está del otro lado, con un electrón de menos. Toma uno de la valencia y deja un hueco casi suelto, también con 45 meV. Es un [[acceptor]]. Con donadores, el material es de **tipo n**; con aceptores, de **tipo p**.

## El balancín

Los electrones y los huecos se crean en pares y se destruyen en pares. En equilibrio, el ritmo de destrucción es proporcional a $np$, y el de creación solo depende de la temperatura. Así que el producto es fijo, con dopaje o sin él.

:::eq mass-action

:::steps Silicio con 10¹⁶ fósforos por cm³
1. A 300 K casi todos los donadores soltaron su electrón: $n \approx 10^{16}\ \mathrm{cm^{-3}}$.
? Un átomo cambiado de cada cinco millones, y un millón de veces más electrones.
2. $p = n_i^2/n = (10^{10})^2/10^{16} = 10^4\ \mathrm{cm^{-3}}$.
? Los huecos caen un millón de veces. Son los portadores **minoritarios**.
3. $E_c - E_F = k_BT\ln(N_c/n) = 0{,}0259\times\ln(2{,}9\times10^{19}/10^{16}) = 0{,}21$ eV.
? El nivel de Fermi subió del medio del gap hasta cerca de la conducción.
:::

:::sim carriers

## Las tres regiones

1. **Congelada**, en frío: los electrones vuelven a los donadores. Por eso muchos chips corrientes dejan de funcionar cerca del cero absoluto.
2. **Meseta**, en el medio: $n = N_d - N_a$, sin depender de la temperatura. Ahí vive la electrónica.
3. **Intrínseca**, en caliente: los pares del propio cristal vencen al dopaje. En silicio con $10^{15}$ donadores eso ocurre cerca de 270 °C; en el germanio, cerca de 120.

:::care Cuando hay demasiado fósforo
Los estados de las impurezas tienen unos 2 nm de radio. Cerca de $4\times10^{18}$ por cm³ se solapan, forman una banda propia y el material se vuelve un metal, incluso en el cero absoluto [@rosenbaum1983]. La simulación trata cada donador como si estuviera solo, y por eso falla por encima de ese dopaje: muestra donadores no ionizados que ya no existen.
:::

## Cómo se sabe cuántos son

El efecto Hall, del capítulo {ch:drude}, da el signo y el número de los portadores. La resistividad da el producto $n\mu$. Juntas, las dos medidas separan cantidad de [[mobility|movilidad]]. Así mapearon Gerald Pearson y John Bardeen, en 1949, el silicio con boro y con fósforo [@pearson1949]. Hoy se puede mover y medir un átomo dopante cada vez [@koenraad2011].

:::story Un número que cambió
Durante décadas, los libros traían $n_i = 1{,}45\times10^{10}$ para el silicio a 300 K. Medidas mejores fueron bajando el valor, y en 2003 Pietro Altermatt y colegas llegaron a $9{,}65\times10^9$, al tener en cuenta que el propio dopaje estrecha el gap [@altermatt2003]. Como la corriente de un diodo va con $n_i^2$, la diferencia es de más de dos veces. Un valor de tabla también tiene fecha.
:::

## Ejercicios

1. Silicio con $10^{17}$ fósforos y $4\times10^{16}$ boros por cm³. Halla $n$ y $p$ a 300 K, con $n_i = 10^{10}$.
2. En el GaAs, $m^* = 0{,}067\,m$ y $\varepsilon_r = 12{,}9$. ¿Cuál es la energía de un donador? ¿Y el radio?
3. Un chip se calienta 10 °C. ¿Cuánto cambia $n_i$ en el silicio? ¿Qué hace eso con las corrientes de fuga?

:::deep Respuestas
1. Los boros consumen parte de los electrones: $n = 6\times10^{16}$ y $p = 10^{20}/6\times10^{16} = 1{,}7\times10^3\ \mathrm{cm^{-3}}$. Es la **compensación**.
2. $13{,}6\times0{,}067/12{,}9^2 = 5{,}5$ meV y $0{,}053\times12{,}9/0{,}067 = 10$ nm. Ya a 77 K están casi todos sueltos.
3. $n_i$ crece 2,2 veces, y $n_i^2$, casi 5. La fuga que viene de $n_i$ se duplica con creces; la que viene de $n_i^2$ se quintuplica.
:::

## Prueba lo que quedó

:::quiz
? ¿De qué signo es la carga eléctrica total de un cristal de silicio de tipo n?
- Negativa | Los electrones de más vinieron con núcleos de carga de más.
+ Ninguno: es neutro | Correcto. "n" habla del portador que se mueve, y no de la carga del cristal.
- Positiva | Los donadores ionizados son positivos, pero los electrones siguen ahí.
? Al dopar con fósforo, ¿qué pasa con los huecos?
- Siguen iguales | Lo que sigue igual es el producto $np$.
+ Disminuyen en la misma proporción en que aumentan los electrones | Eso es.
- Aumentan | Más electrones significan más encuentros, y menos huecos.
? Para electrónica que trabaja a 400 °C, ¿qué material es mejor?
- Germanio, de gap pequeño | Ya sería intrínseco mucho antes.
- Silicio más puro | Cuanto más puro, antes se vuelve intrínseco.
+ Uno de gap ancho, como el nitruro de galio | Sí. $n_i$ cae como $e^{-E_g/2k_BT}$.
:::
