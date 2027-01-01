---
lead: Un cristal perfecto no existe, y sería poco útil. El acero es fuerte, el silicio se vuelve chip y el rubí es rojo por culpa de lo que está fuera de su sitio. Este capítulo cuenta cuántos defectos tiene un cristal, por qué la naturaleza los exige y qué hace cada tipo.
- explicar por qué todo cristal caliente tiene vacantes
- calcular cuántas son, con energías medidas
- decir qué es una dislocación y por qué decide la resistencia de un metal
- estimar el efecto de una impureza en la conducción del silicio
---
## El desorden obligatorio

Sacar un átomo de su sitio cuesta energía. Entonces, ¿por qué el cristal no se queda sin ninguna [[vacancy|vacante]]? Porque la naturaleza no minimiza solo la energía. Minimiza la energía *libre*, que descuenta la entropía. En un cristal con $N$ sitios, hay $N$ maneras de tener una vacante y solo una de no tener ninguna. Las primeras vacantes rinden tanta entropía que compensan su coste.

El equilibrio entre las dos cosas da un factor de Boltzmann:

:::eq vacancies

:::deep Cuenta: minimizar la energía libre
Con $n$ vacantes en $N$ sitios, hay $\Omega = N!/[n!(N-n)!]$ disposiciones. La energía libre cambia en $F = nE_v - nTS_v - k_BT\ln\Omega$, donde $S_v$ es la entropía de vibración creada alrededor de cada hueco.

Para números grandes, $\ln n! \approx n\ln n - n$ (Stirling), y la derivada de $\ln\Omega$ respecto a $n$ es $\ln[(N-n)/n] \approx \ln(N/n)$.

Igualando $dF/dn$ a cero: $E_v - TS_v = k_BT\ln(N/n)$, o $n/N = e^{S_v/k_B}e^{-E_v/k_BT}$.
:::

¿Cómo se mide algo así? La idea es limpia, y Ralph Simmons y Robert Balluffi la llevaron a la precisión en los años 1960. Calentaron un metal y midieron dos dilataciones a la vez: la de la longitud de la barra y la de la celda, con rayos X. Si todos los sitios siguieran ocupados, las dos serían iguales. La barra creció un poco más que la celda. La diferencia son sitios nuevos, vacíos.

:::sim vacancy

| Metal | $E_v$ (eV) | Fracción vacía cerca de la fusión |
|---|---|---|
| Aluminio | 0,76 | $9{,}4\times10^{-4}$ |
| Oro | 0,94 | $7{,}2\times10^{-4}$ |
| Cobre | 1,17 | $1{,}9\times10^{-4}$ (a 1075 °C) |

Los valores son medidos: aluminio [@simmons1960], oro [@simmons1962] y cobre [@simmons1963]. Fíjate en el resultado común. En el punto de fusión faltan algunos átomos de cada diez mil, el mismo orden de magnitud para metales muy distintos.

:::steps Enfriar un grano de cobre
1. A 1075 °C, $n/N = e^{1{,}5}\,e^{-1{,}17/(k_B\cdot1348)} = 1{,}9\times10^{-4}$. En $1\ \mathrm{mm^3}$, con $8{,}5\times10^{19}$ átomos, son $1{,}6\times10^{16}$ vacantes.
? El factor $e^{1{,}5} = 4{,}5$ es la entropía medida. Olvidarlo desvía la cuenta casi cinco veces.
2. A 300 K, la misma fórmula da $10^{-19}$. En $1\ \mathrm{mm^3}$, unas ocho vacantes.
? La energía de 1,17 eV vale 45 veces $k_BT$ a temperatura ambiente.
3. Un grano real a 300 K tiene muchas más que ocho.
? Para desaparecer, una vacante tiene que caminar hasta la superficie, y en frío casi no camina. El cristal guarda la memoria del calor. El equilibrio dice adónde iría el sistema, no dónde está.
:::

## Un átomo diferente

El segundo defecto es el huésped. Una [[impurity|impureza]] puede ocupar el sitio de un átomo (sustitucional) o meterse entre ellos (intersticial, como el carbono en el acero).

En un semiconductor, el efecto es drástico. Un fósforo tiene cinco electrones de valencia. En el silicio, cuatro hacen enlaces, y el quinto sobra, casi suelto. Basta la agitación térmica para que salga andando. Este es el [[doping|dopaje]], y los números impresionan:

| Fósforo por cm³ | Un fósforo por cada | Resistividad (Ω·cm) |
|---|---|---|
| $3{,}3\times10^{14}$ | 150 millones de Si | 13,5 |
| $4{,}8\times10^{15}$ | 10 millones de Si | 1,02 |
| $1{,}3\times10^{19}$ | 3800 Si | 0,0048 |

Son medidas de la antigua oficina de patrones estadounidense, la base de la norma que la industria usa todavía hoy [@thurber1981; @thurber]. El silicio tiene $5{,}0\times10^{22}$ átomos por cm³. Cambiar un átomo de cada diez millones ya decide la conducción. Ahora sabes por qué la franja del silicio era tan ancha en el gráfico del capítulo {ch:why-solids}.

## Una línea fuera de su sitio

Toma un cristal metálico e intenta deslizar un plano entero sobre el otro. Todos los enlaces del plano tendrían que romperse juntos. Yakov Frenkel estimó en 1926 la fuerza necesaria y halló algo del orden de una décima parte de la rigidez del material [@foll]. Los metales puros ceden con una fuerza miles de veces menor. Algo en el argumento estaba mal.

La respuesta llegó en 1934, de tres personas a la vez: Egon Orowan, Michael Polanyi y Geoffrey Taylor [@foll]. El plano no se desliza de golpe. Hay en el cristal una línea donde termina un medio plano extra, la [[dislocation|dislocación]]. Avanza paso a paso, rompiendo una fila de enlaces y rehaciendo la anterior. Es como mover una alfombra pesada empujando un pliegue. Al final, la alfombra entera se ha movido, sin que nadie la haya arrastrado.

El tamaño y la dirección del paso son el [[burgers-vector]], propuesto por Jan Burgers en 1939. Para verlo, da la vuelta a la línea contando pasos iguales en cada sentido. En un cristal perfecto vuelves al punto de partida. Alrededor de la dislocación, falta un paso.

La idea estuvo veinte años sin verse. En 1956, Peter Hirsch y sus colegas mostraron dislocaciones en el microscopio electrónico [@foll].

:::idea Cómo hacer más fuerte un metal
Si el metal cede porque las dislocaciones se mueven, basta con estorbarlas. Átomos extraños, granos pequeños, partículas de otra fase, u otras dislocaciones en cantidad: todo eso es obstáculo. Martillar el cobre crea dislocaciones que se enredan, y se endurece. Casi toda la metalurgia cabe en esta frase.
:::

## Superficies por dentro

La mayor parte de los sólidos de cada día está hecha de muchos cristales pequeños pegados, los [[grain|granos]]. Entre ellos hay [[grain-boundary|fronteras de grano]], donde el orden se rompe. Dispersan electrones, frenan dislocaciones y son el camino preferido de la corrosión. Una oblea de silicio para chips es el extremo opuesto: un único cristal, prácticamente sin dislocaciones.

## Defectos en una lámina

:::sim sheet

En un material de una sola capa, cada defecto está a la vista. En el grafeno, girar un único enlace 90° transforma cuatro hexágonos en dos pentágonos y dos heptágonos. Es el defecto de Stone-Wales, que cuesta cerca de 5 eV y no quita ningún átomo. Una vacante cuesta cerca de 7,5 eV. El valor alto quiere decir que, en equilibrio, casi no habría ninguna, y las que existen vinieron del crecimiento o de irradiación [@tian2017].

:::vello Defectos en un cálculo
Un defecto rompe la repetición, y el teorema de Bloch exige repetición. La salida es la [[supercell|supercelda]]: repetir la celda varias veces, estropear un solo átomo y dejar que todo se repita. Hay que probar tamaños crecientes, porque los defectos de las copias vecinas se ven entre sí. En VelloTB, empieza por una lámina pequeña de grafeno, quita un átomo y busca el estado que aparece cerca de la energía cero. El capítulo {ch:vellotb-first} lo hace paso a paso.
:::

:::check
Una energía de vacante de 7,5 eV en el grafeno, a 1000 K: $e^{-7{,}5/0{,}0862} = e^{-87} \approx 10^{-38}$. En una lámina de $1\ \mathrm{cm^2}$, con $3{,}8\times10^{15}$ átomos, el número esperado es cero. Si tu microscopio muestra vacantes, no son de equilibrio.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué un cristal en equilibrio, a una temperatura por encima de cero, siempre tiene vacantes?
- Porque está mal fabricado | Hasta el cristal ideal tendría vacantes en equilibrio.
+ Porque la entropía de las primeras vacantes compensa la energía que cuestan | Correcto. Lo que queda mínimo es la energía libre.
- Porque los átomos se evaporan | La evaporación existe, pero no es el motivo.
? Un metal puro cede con una fuerza mucho menor que la prevista para planos perfectos. ¿Por qué?
+ Porque las dislocaciones dejan que el plano se deslice una fila cada vez | Eso es. Es el pliegue de la alfombra.
- Porque tiene muchas vacantes | Las vacantes son puntos, y no ayudan a que un plano se deslice.
- Porque el enlace metálico es débil | El cobre tiene 3,5 eV por átomo. El enlace no es el problema.
? ¿Por qué se usa una supercelda para calcular un defecto?
- Porque los defectos reales son periódicos | No lo son. La repetición es un artificio.
+ Porque el método exige periodicidad, y la celda grande mantiene lejos las copias | Sí. Y por eso se comprueba la convergencia con el tamaño.
- Porque el cálculo es más rápido | Es bastante más lento.
:::
