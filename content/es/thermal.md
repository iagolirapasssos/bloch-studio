---
lead: Un cristal de muelles perfectos no se dilataría, y conduciría el calor sin ninguna resistencia. Todo lo interesante de este capítulo viene de la imperfección de los muelles. Y el silicio, en frío, hace lo contrario de lo que se espera.
- explicar la dilatación por la asimetría del pozo
- usar el parámetro de Grüneisen, incluso cuando es negativo
- estimar la conductividad térmica de un cristal
- identificar qué frena a los fonones en cada temperatura
---
## El muelle que no es simétrico

Acercar dos átomos es difícil; alejarlos se vuelve fácil después de cierto punto. El pozo de energía es empinado de un lado y tendido del otro. Un átomo caliente pasea más, y pasa más tiempo del lado tendido. La distancia media crece.

:::sim anharm

:::steps Cuánto se desplaza la media
1. Cerca del fondo, $V(x) \approx \tfrac12Kx^2 - \tfrac13 g x^3$.
? El término cúbico es la asimetría. Con $g > 0$, el lado de afuera es más blando.
2. La fuerza media es cero: $\langle -Kx + gx^2\rangle = 0$.
? Un átomo sujeto no se va, y por eso la fuerza se cancela en el tiempo.
3. $\langle x\rangle = \dfrac{g}{K}\langle x^2\rangle \approx \dfrac{g\,k_BT}{K^2}$.
? La equipartición da $K\langle x^2\rangle = k_BT$. La dilatación crece con $T$, y desaparece si $g = 0$.
:::

Esto es [[anharmonicity]]: todo lo que una parábola no describe.

## Un número para todo el cristal

En un cristal, la pregunta correcta es: **¿cómo cambia la frecuencia de cada modo cuando cambia el volumen?** Eduard Grüneisen la respondió en 1912 con un número sin unidades [@gruneisen1912], el [[gruneisen]].

:::eq gruneisen-eq

La lógica es económica. Estirar cuesta energía elástica, medida por $B$. Pero si estirar ablanda los modos ($\gamma > 0$), se vuelven más fáciles de llenar de calor, y la entropía gana. El volumen se acomoda donde los dos se equilibran.

:::check El silicio a 300 K
Con $\alpha = 2{,}62\times10^{-6}$/K, $B = 98$ GPa, $V = 12{,}06\ \mathrm{cm^3/mol}$ y $C_V = 20{,}0$ J/(mol K), sale $\gamma = 3BV\alpha/C_V = 0{,}46$. Es pequeño: en muchos sólidos está entre 1 y 3. Algo en el silicio tira hacia el otro lado.
:::

## El cristal que encoge al calentarse

Entre unos 18 y 120 K, el silicio **encoge** al calentarse [@swenson1983]. Los físicos del instituto de metrología alemán lo midieron con interferometría en 2015, con incertidumbre de una parte en mil millones por kelvin [@middelmann2015].

:::sim siexpand

:::steps La explicación está en un capítulo anterior
1. Calculamos los fonones en tres redes. El óptico en $\Gamma$ da $\gamma = +0{,}96$: estirar lo ablanda.
? Es el comportamiento común, el del muelle asimétrico.
2. El transversal acústico en X da $\gamma = -2{,}3$: estirar lo **endurece**.
? Es como una cuerda de guitarra: estirada, vibra de lado más deprisa.
3. En frío, solo esos modos de baja frecuencia están despiertos.
? La media de $\gamma$ queda negativa, y el cristal encoge. En caliente los ópticos despiertan y vencen.
:::

Nuestra cuenta acierta el signo y la franja sin ningún ajuste, y se pasa a 300 K, con 3,3 frente a 2,6.

:::care Acertar por el motivo equivocado
Este método, el **cuasiarmónico**, cambia las frecuencias solo con el volumen. En 2018, Dennis Kim y colegas midieron los fonones del silicio de 100 a 1500 K y vieron que los desplazamientos de cada modo contradicen esa idea, muchos con el signo cambiado [@kim2018]. El cuasiarmónico acierta la dilatación total porque los errores se cancelan en la suma. Un resultado correcto no prueba el mecanismo.
:::

Hay materiales que encogen en casi toda la franja en que existen. El ZrW₂O₈ lo hace de 0,3 a 1050 K, por igual en todas las direcciones [@mary1996].

## Un gas de fonones

En un aislante, el calor viaja en los fonones. La cuenta es la de un gas: capacidad de carga, velocidad y distancia entre choques.

:::eq kappa-gas

Pero ¿por qué chocarían? Con muelles perfectos las ondas se atraviesan sin verse. Es el término cúbico el que deja que dos fonones se vuelvan uno, o uno se vuelva dos. Y no todo choque estorba.

- **Choque normal:** $\mathbf k_1 + \mathbf k_2 = \mathbf k_3$. El flujo sigue en el mismo sentido, solo repartido de otro modo.
- **Choque [[umklapp]]:** la suma sale de la zona de Brillouin, y la red devuelve un $\mathbf G$. El fonón resultante va **hacia atrás**. Este es el que crea la resistencia, como mostró Rudolf Peierls en 1929 [@peierls1929].

:::sim kappasi

:::steps Las tres regiones de la curva
1. **Muy frío:** $\kappa$ crece con $T^3$.
? Los fonones solo se detienen en las paredes. El camino libre es el tamaño de la muestra, y lo que cambia es el calor específico.
2. **En el pico:** mandan los isótopos.
? Un átomo un 4% más pesado es una piedra en el camino. En el silicio casi puro de ²⁸Si, el pico, cerca de 26 K, mide unas 8 veces el del natural; a 300 K, solo un 10% más [@kremer2004].
3. **Caliente:** $\kappa$ cae con $1/T$, aproximadamente.
? El número de fonones crece con $T$, y con él el de choques umklapp.
:::

La pantalla usa el modelo de Joseph Callaway, de 1959, sin el término de los choques normales [@callaway1959]. El freno de los isótopos salió de la teoría, y el umklapp se ajustó al silicio natural cerca de 300 K. Fíjate en que subestima la ganancia de la pureza en el pico: 4 veces, frente a 8. Los modelos simples enseñan, y también avisan dónde se detienen.

## Conducir de más, conducir de menos

**Para enfriar un chip,** se quiere un $\kappa$ enorme: átomos ligeros, enlaces duros, isótopo puro. El diamante de ¹²C al 99,9% llegó a 41 000 W/(m K) a 104 K [@wei1993].

**Para generar electricidad con calor,** se quiere lo contrario: un material que conduzca electrones y frene fonones. En 2014, Li-Dong Zhao y colegas mostraron que los cristales de SnSe tienen una conductividad térmica ultrabaja, y rinden mucho como termoeléctricos [@zhao2014].

:::story Una predicción que se volvió cristal
En 2007, David Broido y colegas calcularon la conductividad del silicio y del germanio sin ningún parámetro ajustado, con un error del 5% [@broido2007]. En 2013, con el mismo método, Lucas Lindsay, Broido y Thomas Reinecke predijeron que el arseniuro de boro, un compuesto que nadie buscaba, rivalizaría con el diamante, por encima de 2000 W/(m K) [@lindsay2013]. Cinco años después, Joon Sang Kang y colegas hicieron crecer cristales lo bastante buenos y midieron 1300 [@kang2018]. Menos que lo previsto, y aun así más que cualquier metal. Así se empujan la teoría y el laboratorio.
:::

## Ejercicios

1. Un riel de acero de 20 m tiene $\alpha = 12\times10^{-6}$/K. ¿Cuánto crece entre 10 y 45 °C?
2. Con $\kappa = 144$ W/(m K), $C = 1{,}65\times10^6\ \mathrm{J/(m^3K)}$ y $v = 6400$ m/s, ¿cuál es el camino libre medio en el silicio? ¿Qué pasa en un hilo de 20 nm?
3. ¿Por qué un choque umklapp exige al menos un fonón con $k$ grande, y qué hace eso con la conductividad en frío?

:::deep Respuestas
1. $20\times12\times10^{-6}\times35 = 8{,}4$ mm.
2. $\ell = 3\kappa/Cv = 41$ nm. En un hilo de 20 nm los fonones golpean la pared antes, y $\kappa$ se desploma.
3. La suma debe salir de la zona, lo que no pasa con dos vectores cortos. En frío, los modos de $k$ grande están congelados, el umklapp desaparece como $e^{-C/T}$, y la conductividad se dispara hasta que las paredes la limitan.
:::

## Prueba lo que quedó

:::quiz
? Se calienta un cristal con pozo perfectamente parabólico. ¿Qué pasa con su tamaño?
- Crece más de lo normal | Falta la asimetría que empuja hacia fuera.
+ Nada: los átomos vibran más, en torno al mismo punto | Correcto.
- Encoge | Encoger también exige anarmonicidad.
? ¿Por qué purificar los isótopos del silicio casi no ayuda a 300 K?
+ Porque ahí el freno principal son los choques entre fonones | Eso es. El freno menor desaparece, y el mayor sigue.
- Porque los isótopos se evaporan | Son átomos corrientes del cristal.
- Porque el calor viaja en los electrones | En el silicio puro viaja en los fonones.
? El cálculo cuasiarmónico reprodujo la dilatación medida. ¿Qué se puede concluir?
- Que el mecanismo está probado | En el silicio, los modos medidos uno a uno lo contradicen.
- Que no hace falta medir más | Es lo contrario.
+ Que la suma de los efectos salió bien; el mecanismo pide una prueba propia | Sí.
:::
