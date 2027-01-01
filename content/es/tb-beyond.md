---
lead: El modelo mínimo tiene un salto por enlace y nada más. Cada término nuevo cuesta parámetros y responde a una pregunta distinta. Este capítulo es un catálogo: qué hace cada uno, cuánto cambia y cuándo vale el trabajo. Al final, un campo magnético transforma una banda simple en un fractal.
- decidir qué términos pide un problema
- resolver un problema con orbitales que se solapan
- estimar el efecto del acoplamiento espín-órbita
- poner un campo magnético en los saltos
---
## Empieza por la pregunta

| Si la pregunta implica... | Suma | Costo |
|---|---|---|
| Energías lejos del nivel de Fermi | Solapamiento y segundos vecinos | Pocos números |
| Elementos pesados, espín, topología | Espín-órbita | Un número por elemento; la matriz se duplica |
| Campo magnético | Fase en los saltos | Ningún parámetro |
| Campo eléctrico, dopaje | Energía de cada átomo | Ninguno o pocos |
| Átomos distintos, bordes polares | Cargas autoconsistentes | Resolver varias veces |
| Magnetismo, estados muy localizados | Repulsión en el mismo átomo | Un número, y mucho cuidado |
| Átomos fuera de lugar | Leyes de distancia | Ajustadas o publicadas |

Sumar todo no mejora un modelo. Cada parámetro que no puedes justificar es un lugar para esconder un error.

## Orbitales que se solapan

Los orbitales de átomos vecinos ocupan en parte el mismo espacio. La integral de su producto es el [[overlap]], $S$. Con él la ecuación gana una matriz en el lado derecho:

:::eq gen-eig

:::steps El efecto en dos átomos
1. Sin solapamiento: $E = \varepsilon \mp |t|$. Simétrico.
? Lo que baja el enlazante, lo sube el antienlazante.
2. Con él: $E = (\varepsilon \mp |t|)/(1 \pm s)$. Con $\varepsilon = 0$, $|t| = 2{,}7$ y $s = 0{,}1$: $-2{,}45$ y $+3{,}00\ \mathrm{eV}$.
? El estado antienlazante sube más de lo que baja el enlazante.
3. En el grafeno, en $\Gamma$, los tres vecinos se suman: $-8{,}1/1{,}3 = -6{,}2$ y $8{,}1/0{,}7 = 11{,}6\ \mathrm{eV}$.
? Los mismos valores de la simulación del capítulo {ch:graphene}.
4. En K, la suma de las fases es cero, y el solapamiento no hace nada.
? Por eso el modelo ortogonal es tan bueno cerca del cono.
:::

## Espín atado a la órbita

Cerca de un núcleo pesado, el electrón se mueve a una fracción de la velocidad de la luz, y la relatividad une su espín a su giro. El término es $\lambda\,\mathbf{L}\cdot\mathbf{S}$, dentro de cada átomo. Es el [[spin-orbit]].

En los orbitales p, seis estados iguales se separan en cuatro, que suben $\lambda/2$, y dos, que bajan $\lambda$. La distancia es $\tfrac32\lambda$. En la cima de la valencia del silicio vale 0,044 eV [@ioffesi], y en el arseniuro de galio, 0,34 eV [@ioffegaas]: ocho veces más, con átomos una fila más abajo en la tabla periódica.

:::deep Poco puede ser mucho
En 2005, Charles Kane y Eugene Mele mostraron que, en el grafeno, un espín-órbita minúsculo bastaría para cambiar el tipo del material: abriría un gap en el interior y dejaría canales conductores en el borde, uno para cada espín [@kane2005]. En el carbono el gap es demasiado pequeño para usarlo. La idea, sin embargo, creó la búsqueda de los aislantes topológicos, y átomos más pesados cumplieron la promesa. El capítulo {ch:topology} cuenta el resto.
:::

## Un campo magnético, sin ningún parámetro

El campo no cambia el tamaño de los saltos. Cambia la **fase**: al dar una vuelta cerrada, el electrón gana una fase de $2\pi$ veces el flujo dentro de ella, medido en unidades de $h/e$, el [[flux-quantum]].

:::eq peierls

Si el flujo por celda es una fracción $p/q$, la repetición solo vuelve después de $q$ celdas. La zona se encoge, y la banda se parte en $q$ trozos [@tongqhe]. En 1976, Douglas Hofstadter dibujó las energías para todas las fracciones y encontró una figura que contiene copias de sí misma [@hofstadter1976].

:::sim butterfly

Destaca 1/5: cinco subbandas, con el fondo en −2,966. Aumenta el denominador, y a las alas les salen alas. Un número racional y su vecino irracional tienen espectros parecidos, pero cuentas de bandas completamente distintas.

:::steps ¿Se puede ver esto en el laboratorio?
1. Un cuanto de flujo es $h/e = 4136\ \mathrm{T\,nm^2}$. En un cristal con $a = 0{,}25\ \mathrm{nm}$, la celda tiene $0{,}0625\ \mathrm{nm^2}$.
? La cuenta pide 66 mil teslas.
2. Los mayores campos continuos disponibles para usuarios son de unos 45 T [@maglab].
? Falta un factor de mil. No es cuestión de esperar imanes mejores.
3. Entonces agranda la celda. El grafeno sobre nitruro de boro forma un [[moire]] con período de hasta unos 13 nm.
? Las dos redes son casi iguales, y la diferencia se repite de tarde en tarde.
4. Con 13 nm, un cuanto por celda cuesta 28 T.
? En 2013 tres grupos vieron las primeras señales de la mariposa en ese sistema; uno de ellos es [@dean2013].
:::

En el grafeno común, en campo débil, la misma fase da los niveles de Landau. No quedan igualmente espaciados: $E_n = v_F\sqrt{2e\hbar Bn}$. Con 10 T, el primero está en 0,10 eV [@castroneto2009], cuatro veces $k_BT$ a temperatura ambiente. Por eso el efecto Hall cuántico del grafeno sobrevive fuera del frío extremo.

## Dejar que la carga se acomode

Si el borde de una cinta tiene átomos distintos, la carga cambia de lugar, y la energía de cada átomo cambia con ella. Se resuelve el modelo, se calculan las cargas, se corrigen las energías y se repite hasta que deje de cambiar. El método SCC-DFTB lo hizo sistemático, con parámetros sacados de DFT [@elstner1998]. La misma idea de ciclo vuelve en el capítulo {ch:kohn-sham}.

:::vello Dónde activar cada término
En **Modelo**: **Orbitales con overlap** para el solapamiento, **Acoplamiento espín-órbita**, **Cargas autoconsistentes (SCC)** y **Hubbard U**. En **Campos y carga**: campo eléctrico, magnético y dopaje. Activa **uno cada vez** y anota lo que cambió. El proyecto **MoS2 con espín-órbita** muestra un caso en que el término es esencial, y **Cinta zigzag magnética**, el papel de $U$.
:::

## Comprueba lo que quedó

:::quiz
? Quieres la velocidad de los electrones del grafeno cerca del nivel de Fermi. ¿Qué corrección es prescindible?
+ El solapamiento | Correcto. En K la suma de las fases es cero, y casi no actúa.
- El valor del salto | Decide la velocidad.
- La distancia entre los átomos | Entra en la fórmula.
? Un campo magnético entra en un modelo tight binding...
- multiplicando los saltos por un número menor | Su tamaño no cambia.
+ como una fase en cada salto | Eso es. Lo que cuenta es el flujo en cada vuelta cerrada.
- como una fuerza en los átomos | Los núcleos no entran en esta cuenta.
? ¿Por qué el acoplamiento espín-órbita es esencial en el arseniuro de galio y despreciable en el grafeno?
- Porque el arseniuro de galio tiene gap | El gap no tiene relación con eso.
- Porque el grafeno es plano | La forma ayuda, pero el motivo principal es otro.
+ Porque crece deprisa con la carga del núcleo | Sí. El carbono tiene 6 protones; el galio y el arsénico, más de 30.
:::
