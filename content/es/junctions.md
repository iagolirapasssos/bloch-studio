---
lead: Pon silicio tipo p contra silicio tipo n. Por sí sola, la frontera crea un campo eléctrico, deja pasar la corriente en un solo sentido, convierte luz en electricidad y electricidad en luz. Casi toda la electrónica está hecha de esa frontera.
- explicar de dónde viene la barrera de una unión p-n
- calcular la anchura y el campo de la región vacía
- explicar el LED, la célula solar y el límite de su rendimiento
- decir cómo se enciende un transistor y por qué hay un límite para la tensión
---
## La frontera se ordena sola

De un lado sobran electrones; del otro, huecos. En el contacto se esparcen y se anulan. Pero los donadores y aceptores no se mueven: quedan atrás cargas positivas en el lado n y negativas en el lado p. Crean un campo que empuja a los portadores de vuelta. El equilibrio llega cuando el empujón iguala al esparcimiento.

:::idea Un solo nivel
En equilibrio, el nivel de Fermi es el mismo en todas partes, como el agua en vasos comunicantes. En el lado p está cerca de la valencia; en el n, cerca de la conducción. Para alinearlo, las bandas tienen que curvarse. La altura de esa curva es la barrera.
:::

:::eq pn-width

:::steps De dónde viene la anchura
1. En la [[depletion-region]] solo hay dopantes ionizados, y el campo crece en línea recta hasta la unión: $E_{\max} = eN_ax_p/\varepsilon = eN_dx_n/\varepsilon$.
? Es la ley de Gauss con carga constante. La igualdad dice que las cargas de los dos lados se compensan.
2. La barrera es el área del triángulo: $V_{bi} - V = \tfrac12E_{\max}(x_n+x_p)$.
? El potencial es la integral del campo.
3. Junta las dos y despeja $W = x_n + x_p$.
? Con $N_a = 10^{17}$ y $N_d = 10^{16}$: $V_{bi} = 0{,}77$ V, $W = 0{,}33$ µm y 47 kV/cm. Es un campo enorme, que nadie fabricó.
:::

:::sim pnjunc

## Una calle de sentido único

¿Cuántos electrones pasan por encima de la barrera? Una fracción $e^{-e(V_{bi}-V)/k_BT}$. Bajar la barrera en $V$ multiplica esa corriente por $e^{eV/k_BT}$. En el sentido contrario, la corriente no depende de la barrera: solo se deslizan los raros minoritarios que llegan hasta ella. La diferencia es la ecuación de William Shockley, de 1949 [@shockley1949].

:::eq diode-eq

Con $k_BT/e = 25{,}9$ mV, cada 60 mV de más multiplican la corriente por diez. A 0,6 V, es $10^{10}$ veces la inversa.

:::care Lo que el diodo ideal olvida
Un diodo real tiene recombinación dentro de la región vacía, resistencia en serie y fuga por el borde. Por eso se escribe $e^{eV/nk_BT}$, con $n$ entre 1 y 2 sacado del gráfico. Y la tensión inversa no crece para siempre: cerca de $3\times10^5$ V/cm el silicio rompe.
:::

## Luz que sale

En polarización directa, electrones y huecos se encuentran en la unión. En un cristal de gap directo, cada encuentro puede soltar un fotón con la energía del gap. Es el **LED**. El color es el gap: 1240 nm·eV dividido entre él.

:::story El azul que faltaba
El rojo existía desde los años 1960. El azul pedía un gap ancho, y el nitruro de galio era difícil de crecer y parecía imposible de dopar con huecos. Isamu Akasaki, Hiroshi Amano y Shuji Nakamura insistieron durante años, y a comienzos de los 1990 había LED azules brillantes [@nakamura1994]. Con un polvo que convierte parte del azul en amarillo, sale luz blanca. Las lámparas LED de 2014 daban hasta 300 lúmenes por vatio, frente a 16 de una incandescente [@nobel2014].
:::

## Luz que entra

Al revés: un fotón crea un par en la unión, el campo separa el electrón del hueco, y aparece corriente. Es la **célula solar**. ¿Cuánto puede rendir? Shockley y Hans Queisser respondieron en 1961, solo con termodinámica [@sq1961]. Los fotones por debajo del gap pasan de largo. Los muy por encima pierden el exceso como calor. Y una célula que absorbe también tiene que emitir.

:::sim squeisser

Nuestro Sol es un cuerpo negro, y el máximo sale 30%. Con el espectro real que llega al suelo, ya filtrado por la atmósfera, queda cerca del 33%, para gaps en torno a 1,1 a 1,4 eV [@guillemoles2019; @ruhle2016]. El silicio tiene otro freno, la recombinación Auger, que baja su techo al 29,4% [@richter2013]. Las mejores células de silicio ya superaron el 27% [@longi2024].

El límite vale para **un** gap. Apila dos materiales, uno para la luz azul y otro para la roja, y sube. Una célula de perovskita sobre silicio llegó al 34,85% en 2025, con una medida certificada por el laboratorio estadounidense NREL [@longitandem].

## El transistor

En diciembre de 1947, Bardeen y Walter Brattain apoyaron dos contactos de oro en un bloque de germanio y vieron una señal pequeña controlar otra mayor [@bardeen1948; @nobel1956]. El transistor de hoy es otro, el de efecto de campo. Dos islas tipo n en silicio tipo p forman dos diodos opuestos: nada pasa. Sobre el espacio entre ellas hay un aislante fino y un metal, la **puerta**. Una tensión en la puerta atrae electrones a la superficie, y aparece un canal.

:::steps Por qué la tensión dejó de bajar
1. En 1974, Robert Dennard mostró cómo encoger: divide tamaños y tensiones entre el mismo factor [@dennard1974].
? El campo queda igual, el transistor se vuelve más rápido y la potencia por área no sube.
2. Pero apagar es una barrera, y la corriente sobre ella cae como mucho 10 veces cada $\ln(10)\,k_BT/e = 60$ mV.
? Es la misma exponencial del diodo. Depende de la temperatura, y no de la ingeniería.
3. Para una corriente apagada $10^5$ veces menor, hacen falta 0,3 V, por pequeño que sea el transistor.
? Por eso las tensiones se estancaron por debajo de 1 V, y la potencia pasó a limitar los chips.
:::

Las salidas en estudio cambian la forma, con puertas que abrazan el canal, los materiales y el propio principio, con efecto túnel en vez de barrera [@cao2023].

## Ejercicios

1. ¿Qué gap da luz azul de 450 nm? ¿Por qué el silicio no sirve para LED, ni con otro tamaño de gap?
2. Duplica los dos dopajes. ¿Qué pasa con $W$ y con el campo máximo, si $V_{bi}$ casi no cambia?
3. ¿Enfriar un procesador a 77 K permite bajar la tensión? ¿Cuánto vale el límite por década ahí?

:::deep Respuestas
1. $1240/450 = 2{,}76$ eV. El problema del silicio es el gap indirecto: electrón y hueco tienen $k$ distintos, y el fotón casi nunca sale.
2. $W \propto 1/\sqrt N$: cae 1,41 veces. El campo, $2V_{bi}/W$, sube 1,41 veces.
3. Sí: el límite cae a $60\times77/300 = 15$ mV por década. El coste es mantener todo a 77 K.
:::

## Prueba lo que quedó

:::quiz
? ¿Por qué la región de la unión queda sin portadores?
+ Electrones y huecos se encontraron ahí, y el campo de los dopantes aleja a los demás | Correcto.
- Porque ahí no hay dopantes | Los hay, y ionizados. Son ellos los que crean el campo.
- Porque el cristal está roto en la frontera | En general es un solo cristal, con dopajes distintos.
? Una célula solar de gap muy pequeño rinde poco porque...
- absorbe poca luz | Absorbe casi todo.
+ da mucha corriente, pero con tensión baja: el resto se vuelve calor | Eso es.
- los fotones son demasiado débiles | Eso pasa con el gap grande.
? ¿De dónde viene el límite de 60 mV por década?
- Del tamaño del átomo de silicio | Vale para cualquier material.
- De la calidad de la fábrica | Mejorar la fábrica solo acerca al límite.
+ De la distribución de energía de los electrones, fijada por la temperatura | Sí.
:::
