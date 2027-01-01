---
lead: Diamante, silicio y cobre tienen electrones de sobra. Uno aísla, otro hace ordenadores, el tercero hace cables. La diferencia cabe en una cuenta: cuántos electrones hay por celda, y si se detienen en medio de una banda o en su cima.
- prever si un cristal puede ser aislante contando electrones
- leer el gap, su tipo y las masas en un diagrama de bandas
- explicar qué es un hueco y el signo del efecto Hall
- calcular los portadores del silicio puro
---
## Una banda llena no conduce

Cada banda recibe dos electrones por celda. Llena los estados de abajo arriba, como en el gas de Sommerfeld, y mira dónde paraste.

Si la última banda quedó a medias, hay estados vacíos pegados a los ocupados. Un campo eléctrico mínimo empuja todos los $\mathbf{k}$ hacia un lado, quedan más electrones yendo que viniendo, y pasa corriente. Es un metal.

Si la banda se llenó hasta la cima, para cada electrón con velocidad $v$ hay otro con $-v$. El campo empuja los $\mathbf{k}$, pero lo que sale por un lado de la zona entra por el otro, y el conjunto sigue lleno. **Banda llena, corriente cero**, por muchos electrones que tenga. Para conducir, alguien tiene que saltar el [[gap]].

:::sim filling

Empieza con 2 electrones por celda y gap de 1,1 eV: un semiconductor. Pasa a 1: metal, con el nivel de Fermi en medio de la banda. Vuelve a 2 y lleva el gap a −0,4 eV. Las bandas se solapan en energía, la de abajo derrama electrones en la de arriba, y surge un [[semimetal]].

:::idea La regla de la cuenta
Número **impar** de electrones por celda: el cristal tiene que ser metal, porque queda una banda a medias. Número **par**: puede ser aislante, si hay un gap en todas las direcciones, o metal, si las bandas se solapan. El berilio tiene dos electrones de valencia por átomo y conduce, justamente por eso.
:::

La regla supone que cada electrón ignora a los otros, salvo por su promedio. Cuando la repulsión es fuerte, un cristal con número impar puede ser aislante. Es el aislante de Mott, del capítulo {ch:correlation}.

## Leer un diagrama

| Cristal | Gap a 300 K | Tipo | Dónde está el fondo de la conducción |
|---|---|---|---|
| Germanio | 0,66 eV | indirecto | en L |
| Silicio | 1,12 eV | indirecto | cerca de X |
| Arseniuro de galio | 1,42 eV | directo | en Γ |

Valores de [@ioffege; @ioffesi; @ioffegaas]. El tipo importa tanto como el tamaño. Un fotón casi no tiene momento, y por eso solo une estados con el mismo $\mathbf{k}$. En el [[direct-gap|gap directo]] del arseniuro de galio, un electrón baja y emite luz de 871 nm, en el infrarrojo. En el silicio, el electrón del fondo de la conducción está lejos en $\mathbf{k}$ de la cima de la valencia. Necesita una vibración de la red para cuadrar la diferencia, y eso es raro. Por eso hay LED de arseniuro de galio, y no de silicio.

## La masa que da la banda

Cerca del fondo, cualquier banda parece una parábola. Compárala con $\hbar^2k^2/2m$, y la curvatura se vuelve una masa:

:::eq eff-mass

Es la [[effective-mass]]. Resume en un número todo lo que el cristal hace con el electrón. En el arseniuro de galio vale 0,063 de la masa libre [@ioffegaas]: la banda es muy curva, el electrón es ágil, y el material sirve para circuitos rápidos. En el silicio, los fondos son elipses, con masa 0,98 en una dirección y 0,19 en las otras dos [@ioffesi].

:::steps La masa de una cadena
1. En una cadena, $E = -2|t|\cos ka$. Cerca de $k = 0$, $E \approx -2|t| + |t|a^2k^2$.
? El coseno es $1 - x^2/2$ para $x$ pequeño.
2. Comparando con $\hbar^2k^2/2m^*$: $m^* = \hbar^2/(2|t|a^2)$.
? Salto mayor, electrón más ligero. Es el primer puente entre los parámetros de tight binding y una medida.
3. Con $|t| = 1\ \mathrm{eV}$ y $a = 0{,}25\ \mathrm{nm}$, $m^* = 0{,}61\,m$.
? Bandas de algunos electronvoltios de ancho dan masas próximas a la libre. No es casualidad que el modelo de Drude funcione.
4. En la cima de la banda, la misma cuenta da $m^* = -0{,}61\,m$.
? La curvatura es hacia abajo. Una fuerza hacia la derecha acelera el electrón hacia la izquierda. El próximo tema arregla esa rareza.
:::

## El hueco

Quita un electrón de la cima de una banda llena. En vez de seguir a los miles de millones que quedaron, sigue la vacante. Una banda llena no lleva corriente. Sin un electrón de carga $-e$ y velocidad $v$, lleva $+ev$: la misma corriente que **una partícula positiva con velocidad $v$**. Y como la masa negativa y la carga negativa cambian de signo juntas, la vacante responde a los campos como una partícula de carga positiva y masa positiva. Es el [[hole]].

Aquí se resuelve el misterio del efecto Hall. En el berilio y el aluminio, partes de la [[fermi-surface]] rodean regiones vacías en vez de llenas. En ellas la corriente es de huecos, y el signo puede invertirse. En el aluminio, eso solo aparece en campo magnético fuerte. No hace falta ninguna carga positiva de verdad moviéndose por el metal.

## Cuántos portadores crea el calor

:::eq intrinsic

:::steps El silicio puro a 300 K
1. $N_c = 3{,}2\times10^{19}$ y $N_v = 1{,}8\times10^{19}\ \mathrm{cm^{-3}}$ [@ioffesi]. La media geométrica es $2{,}4\times10^{19}$.
? Son los estados disponibles cerca de los bordes de las bandas.
2. $E_g/2k_BT = 1{,}12/(2\times0{,}02585) = 21{,}7$, y $e^{-21{,}7} = 3{,}9\times10^{-10}$.
? El 2 aparece porque el nivel de Fermi queda en medio del gap.
3. $n_i = 9{,}4\times10^{9}\ \mathrm{cm^{-3}}$.
? La tabla del Instituto Ioffe trae $1\times10^{10}$. Para comparar, hay $5\times10^{22}$ átomos por cm³: un electrón libre por cada cinco billones de átomos.
4. Con 10 °C más, el número se duplica.
? Está en el exponente. Por eso el termistor es un termómetro tan sensible, y el silicio demasiado caliente deja de funcionar como se diseñó.
:::

Entre semiconductor y aislante no hay frontera nítida, solo el tamaño del gap. El diamante es el silicio con enlaces más fuertes.

:::vello Pedir las bandas
En VelloTB, abre **Nuevo > Silicio** y activa **Bandas** y **Gap y masas**. La ventana de resultados dice el gap, si es directo o indirecto y en qué punto está cada extremo. Las masas vienen de la curvatura en esos puntos. Compara con la tabla de este capítulo y desconfía de todo lo que no coincida: los modelos ajustados a las energías pueden equivocar las curvaturas.
:::

:::check
Con $E_g = 0{,}66\ \mathrm{eV}$, la exponencial del germanio es $e^{-12{,}8} = 2{,}9\times10^{-6}$, siete mil veces la del silicio. Por eso los primeros transistores, de germanio, fallaban con el calor.
:::

## Comprueba lo que quedó

:::quiz
? Un cristal tiene tres electrones de valencia por celda. Sin repulsión fuerte, es...
+ necesariamente un metal | Correcto. Una banda queda a medias.
- necesariamente un aislante | Con número impar, siempre queda una banda parcialmente llena.
- un semiconductor, si el gap es pequeño | El gap no ayuda: el nivel de Fermi está dentro de una banda.
? ¿Por qué una banda llena no lleva corriente?
- Porque sus electrones están quietos | Se mueven, y deprisa.
+ Porque para cada velocidad hay otra opuesta, y el campo no cambia eso | Eso es. No hay estado vacío para cambiar la cuenta.
- Porque está lejos del nivel de Fermi | Incluso pegada a él, llena no conduce.
? Dos semiconductores tienen el mismo gap. En el primero la banda de conducción es más curva. ¿Qué dice eso?
- Que tiene más electrones | La curvatura no cuenta electrones.
- Que su gap es directo | Son cosas independientes.
+ Que sus electrones son más ligeros | Sí. La masa efectiva es el inverso de la curvatura.
:::
