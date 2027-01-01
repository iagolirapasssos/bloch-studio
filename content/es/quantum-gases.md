---
lead: El aire de esta sala y los electrones de este hilo son gases. El primero obedece a la física de 1870, y el segundo no obedece en absoluto. Un único número separa los dos mundos. Y, cuando ese número crece en un gas de bosones, los átomos hacen algo que ninguna intuición clásica predice.
- decidir si un gas es clásico o cuántico con una cuenta de una línea
- explicar por qué los electrones de los metales son cuánticos a temperatura ambiente
- decir qué es un condensado de Bose-Einstein y por qué surge sin atracción
- calcular la temperatura crítica en una trampa
---
## El tamaño cuántico de una partícula

Una partícula a temperatura $T$ tiene una velocidad típica, y por tanto una longitud de onda típica. Es la [[thermal-wavelength]]:

:::eq thermal-wavelength

Piensa en ella como el tamaño de la mancha que ocupa cada partícula. Si las manchas son mucho menores que la distancia entre ellas, cada partícula es una bolita con dirección propia, y basta la física clásica. Si se tocan, la pregunta "¿qué partícula es cuál?" pierde el sentido, y hay que contar a la manera cuántica.

El número que decide es $n\lambda_T^3$: cuántas partículas caben en una mancha.

:::steps Aire, electrones y átomos fríos
1. Nitrógeno a 300 K y 1 atm: $\lambda_T = 1{,}9\times10^{-11}\ \mathrm{m}$, y las moléculas están a $3{,}4\times10^{-9}\ \mathrm{m}$ unas de otras.
? La densidad sale de $n = P/k_BT = 2{,}45\times10^{25}\ \mathrm{m^{-3}}$. La distancia típica es $n^{-1/3}$.
2. $n\lambda_T^3 = 1{,}7\times10^{-7}$. El aire es clásico con mucho margen.
? Por eso $PV = Nk_BT$ funciona tan bien sin nada de mecánica cuántica.
3. Electrones en el cobre a 300 K: $\lambda_T = 4{,}3\ \mathrm{nm}$, y la distancia entre ellos es $0{,}23\ \mathrm{nm}$. El resultado es $n\lambda_T^3 \approx 6750$.
? El electrón es unas 51 mil veces más ligero que la molécula de nitrógeno, y la masa está debajo de la raíz.
4. Átomos de rubidio-87 a 100 nK: $\lambda_T = 0{,}59\ \mathrm{\mu m}$.
? Es un tamaño comparable al de la luz visible. Átomos enteros se vuelven ondas que se tocan, siempre que se consiga enfriarlos hasta ahí.
:::

## Qué hace cada familia con el frío

Cuando las manchas se tocan, pasa a mandar la naturaleza de la partícula. Las dos fórmulas de ocupación ya aparecieron en {ch:statistics}, y se diferencian en un signo.

Los **fermiones** no comparten estados. Al enfriar, se apilan, uno por estado, hasta la energía de Fermi. Incluso en el cero absoluto hay electrones rápidos, y esa prisa crea una presión que no depende de la temperatura. Ayuda a explicar por qué los metales resisten la compresión y qué sostiene a una estrella enana blanca [@tongstat].

Los **bosones** hacen lo contrario. La probabilidad de que un bosón entre en un estado aumenta con el número de los que ya están allí. Con fotones, eso es la radiación de un cuerpo caliente y el láser. Con átomos, lleva a algo más extraño.

## Una transición de fase sin fuerzas

Toma un gas de bosones sin ninguna interacción y ve enfriándolo. Los estados excitados solo admiten un número limitado de átomos: la suma de las ocupaciones tiene un techo, porque el potencial químico no puede superar la energía del nivel más bajo. El techo baja con la temperatura. Cuando es menor que el número de átomos, el sobrante no tiene adónde ir. Va entero al nivel más bajo. Es el [[condensate]].

No es que los átomos queden todos casi quietos por falta de energía. A 100 nK, en una trampa común, $k_BT$ aún vale más de diez veces la separación entre los niveles. Aun así, una fracción enorme se concentra en uno solo de ellos.

En los experimentos, el gas queda sujeto en una trampa que se comporta como un muelle. Para muchos átomos, la cuenta da [@dalfovo1999]:

:::eq bec-trap

:::steps La temperatura de un experimento real
1. En una trampa con separación $\hbar\omega/k_B = 9\ \mathrm{nK}$ hay 40 000 átomos. Los números son de uno de los primeros experimentos en Boulder, citados en la revisión de Dalfovo y colegas [@dalfovo1999].
? Escribir la energía en nanokelvin ahorra varias potencias de diez.
2. $(1/\zeta(3))^{1/3} = 0{,}9405$ y $40\,000^{1/3} = 34{,}2$.
? La constante $\zeta(3) = 1{,}202$ viene de sumar el número de átomos en todos los niveles excitados.
3. $T_c = 0{,}9405\times9\times34{,}2 = 289\ \mathrm{nK}$.
? La revisión cita unos 300 nK para el mismo caso. Es 32 veces la separación de los niveles.
4. A la mitad de esa temperatura, la fracción condensada es $1 - 0{,}5^3 = 0{,}875$.
? Siete de cada ocho átomos en el mismo estado cuántico.
:::

:::sim bec

Empieza con 10 000 átomos y lleva la temperatura por debajo de la crítica. Después reduce el gas a 100 átomos. La línea discontinua, la fórmula, tiene una esquina. Los puntos, la suma exacta, no. Es la primera vez que esto aparece en el libro, y aparecerá muchas más: **una transición de fase solo es realmente brusca en un sistema infinito**. En un sistema finito es una curva cada vez más cerrada.

:::story Setenta años de espera
La predicción es de Albert Einstein, a partir de una idea de Satyendra Nath Bose sobre fotones, a mediados de la década de 1920. La primera observación en un gas diluido llegó en 1995, con rubidio [@anderson1995]. Lo que faltaba era la técnica para llegar a tanto frío sin que el gas se volviera sólido.
:::

## ¿Y los sólidos?

Este capítulo parece lejos de los cristales, pero es la base de medio libro. Los electrones de un metal son un gas de Fermi, tema de {ch:sommerfeld}. Las vibraciones de un cristal son un gas de bosones, los fonones. La luz dentro de un láser de semiconductor es otro. Y un superconductor es, en cierto modo, un condensado hecho de pares de electrones, con la diferencia esencial de que allí las interacciones importan.

:::care El gas ideal y el gas real
La fórmula de arriba desprecia las interacciones entre los átomos. En gases diluidos, corrigen $T_c$ en algunos por ciento y cambian bastante el tamaño y la forma de la nube. En el helio líquido, donde los átomos se tocan, el cálculo ideal sirve solo de guía. Decir en qué límite vale una fórmula forma parte de la respuesta.
:::

## Comprueba lo que quedó

:::quiz
? Un gas tiene nλ³ mucho menor que 1. ¿Qué quiere decir?
+ Las partículas están lejos unas de otras, comparadas con su tamaño cuántico | Correcto. Basta el recuento clásico.
- El gas está cerca del cero absoluto | Es al revés: enfriar aumenta λ.
- Las partículas son fermiones | La condición vale para cualquier tipo.
? ¿Por qué los electrones del cobre son cuánticos a 300 K, y el aire no?
- Porque tienen carga | La carga no entra en nλ³.
+ Porque son muy ligeros y están muy próximos | Sí. Los dos factores aumentan nλ³.
- Porque el cobre es un cristal | El argumento vale también para un metal líquido.
? ¿Qué provoca la condensación de Bose-Einstein en un gas ideal?
- La atracción entre los átomos | El gas ideal no tiene ninguna.
- La falta total de energía térmica | k_BT aún es mucho mayor que la separación de los niveles.
+ El límite de cuántos átomos caben en los estados excitados | Eso es. El sobrante va al nivel más bajo.
:::
