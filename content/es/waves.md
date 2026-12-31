---
lead: Los electrones, las vibraciones y los rayos X tienen algo en común: son ondas. Este capítulo enseña a describir una onda, a sumar muchas y a descubrir de qué ondas está hecha una forma.
- describir una onda por su número de onda, su frecuencia y su fase
- usar números complejos para sumar ondas sin trigonometría
- distinguir la velocidad de fase de la velocidad de grupo
- descomponer una función periódica en ondas y reconocer por qué eso revela un cristal
---
## Una onda en cuatro números

Agita el extremo de una cuerda. Una ondulación corre por ella. Para describirla bastan cuatro números: la altura, la distancia entre dos crestas, el tiempo entre dos crestas y dónde estaba la onda al principio.

:::eq wave

La distancia entre crestas es la [[wavelength]] $\lambda$. El tiempo entre crestas es el periodo $T_0$. En la física del estado sólido casi nunca se usa $\lambda$ directamente. Se usa el [[wavenumber]] $k = 2\pi/\lambda$, que dice cuántos radianes avanza la onda por metro, y la [[angular-frequency]] $\omega = 2\pi/T_0$, que dice cuántos avanza por segundo.

:::steps El sonido de una nota
1. Un sonido de $1000\ \mathrm{Hz}$ viaja por el aire a unos $340\ \mathrm{m/s}$. La longitud de onda es $\lambda = 340/1000 = 0{,}34\ \mathrm{m}$.
? En un segundo pasan 1000 crestas, y la primera ya ha recorrido 340 m. Las 1000 crestas se reparten esa distancia.
2. El número de onda es $k = 2\pi/0{,}34 = 18{,}5\ \mathrm{rad/m}$.
? Una vuelta completa de la fase vale $2\pi$ radianes y ocupa 0,34 m.
3. La frecuencia angular es $\omega = 2\pi\times1000 = 6283\ \mathrm{rad/s}$, y $\omega/k = 340\ \mathrm{m/s}$, como tenía que ser.
? Dividir "radianes por segundo" entre "radianes por metro" da metros por segundo. Comprobar unidades atrapa la mayoría de los errores.
:::

La combinación $kx - \omega t + \varphi$ es la [[phase]]: dice en qué punto de la ondulación estamos. Dos ondas con fases iguales se refuerzan. Dos ondas cuyas fases difieren en $\pi$ se cancelan. Toda la difracción, y buena parte de la mecánica cuántica, sale de esa frase.

## Números complejos: una flecha que gira

Sumar senos y cosenos da trabajo. Hay una forma mejor. Dibuja una flecha de longitud 1 que gira en el plano. Su sombra en el eje horizontal es un coseno, y su sombra en el eje vertical es un seno. Un [[complex-number]] guarda las dos sombras a la vez:

:::eq euler

La letra $i$ es el número cuyo cuadrado es $-1$. Puedes pensarla solo como una etiqueta: "esta parte va en el eje vertical". Multiplicar por $e^{i\theta}$ gira la flecha un ángulo $\theta$, y eso es lo que acorta las cuentas. Sumar dos ondas pasa a ser sumar dos flechas, punta con cola.

La longitud de la flecha es el módulo. Si $z = a + ib$, entonces $|z|^2 = a^2 + b^2$, que también es $z$ por su conjugado $z^* = a - ib$. En mecánica cuántica, ese cuadrado es una probabilidad. En difracción, es el brillo de un punto.

Con esto, una onda que viaja en tres dimensiones tiene una forma compacta, la [[plane-wave]]:

:::eq plane-wave

El vector $\mathbf{k}$ apunta hacia donde va la onda, y su tamaño es $2\pi/\lambda$. Esta expresión aparecerá cientos de veces de aquí en adelante [@zwiebach4].

## Dos velocidades

Suma dos ondas casi iguales. El resultado es una ondulación fina dentro de una envolvente ancha, como el sonido de dos cuerdas de guitarra un poco desafinadas. La ondulación fina avanza con la velocidad de fase, $\omega/k$. La envolvente avanza con otra velocidad:

:::eq group-velocity

La derivada $d\omega/dk$ es solo la pendiente del gráfico de $\omega$ frente a $k$. Ese gráfico se llama [[dispersion]], y casi todo resultado de este libro será uno de ellos.

:::sim packet

Compara las tres reglas. En el sonido, la recta $\omega = vk$ tiene la misma pendiente en todas partes, y las dos velocidades coinciden. Para un electrón libre, $\omega$ crece con $k^2$, y la envolvente va al doble que la ondulación. Es la envolvente la que corresponde al electrón que vemos moverse: para una partícula libre, la velocidad de grupo es exactamente $p/m$ [@zwiebach4]. En la tercera opción, la onda vive en una fila de átomos. Lleva $k$ a 12: la velocidad de grupo se va a cero. Guarda esa imagen. Volverá como "borde de la zona de Brillouin".

## Construir cualquier forma con ondas

A principios del siglo XIX, Joseph Fourier defendió una idea que parecía exagerada: toda función que se repite puede escribirse como suma de ondas simples. Si la función se repite cada distancia $a$, las únicas ondas que caben son las que también se repiten cada $a$:

:::eq fourier-series

Los números $f_n$ dicen cuánto de cada onda entra. Para hallarlos, se multiplica la función por la onda correspondiente y se toma la media en un periodo [@mitfourier]:

:::eq fourier-coef

:::idea Por qué funciona
La media de $e^{i2\pi nx/a}$ en un periodo es cero, salvo que $n = 0$: la flecha da vueltas enteras y apunta por igual a todos los lados. Al multiplicar por la onda de índice $n$ con el signo cambiado, todas las demás siguen girando y desaparecen en la media. Solo queda la parte que dejó de girar. Es como un filtro que deja pasar una nota.
:::

:::sim fourier

En la forma cuadrada, suma 40 ondas y mira cerca del escalón. Un pico se empeña en quedarse, con cerca del 9% del tamaño del salto, por más ondas que se sumen. Es el fenómeno de Gibbs [@mitgibbs]. Tiene una consecuencia práctica que reencontrarás en DFT: las formas con esquinas vivas piden demasiadas ondas, y por eso los programas cambian el potencial puntiagudo del núcleo por uno más suave.

Ahora elige "Picos de un cristal". Una fila de átomos es una función periódica, y sus coeficientes de Fourier aparecen en posiciones igualmente espaciadas, $k = 2\pi n/a$. Un experimento que mide esos coeficientes mide el cristal. Eso es lo que hace un patrón de difracción.

:::deep Cuenta: la onda cuadrada
Toma $f(x) = 1$ en la primera mitad del periodo y $-1$ en la segunda. La media es cero, así que $f_0 = 0$. Para $n \neq 0$:

$f_n = \frac{1}{a}\left[\int_0^{a/2} e^{-i2\pi nx/a}\,dx - \int_{a/2}^{a} e^{-i2\pi nx/a}\,dx\right] = \frac{1 - e^{-i\pi n}}{i\pi n}$.

Como $e^{-i\pi n} = (-1)^n$, los $n$ pares desaparecen y los impares valen $2/(i\pi n)$. Juntando $n$ y $-n$, queda $f(x) = \frac{4}{\pi}\left[\sin\frac{2\pi x}{a} + \frac{1}{3}\sin\frac{6\pi x}{a} + \frac{1}{5}\sin\frac{10\pi x}{a} + \dots\right]$.

Compruébalo en la simulación: en las ondas 1, 3 y 5, las barras valen $4/\pi = 1{,}27$, $0{,}42$ y $0{,}25$.
:::

## Corto en un sitio, ancho en el otro

Para hacer un pulso estrecho hay que sumar muchas ondas distintas. Si se usan pocas, el pulso es ancho. No es un defecto del método, es una propiedad de las ondas:

:::eq width-product

El producto de las anchuras es un número de orden uno, y eso viene de la matemática de Fourier, no de la mecánica cuántica [@zwiebach7]. La mecánica cuántica solo añade que el momento de una partícula es $\hbar k$. Con ello la relación se convierte en el principio de incertidumbre de Heisenberg.

## Cuando solo existen puntos

En un cristal, los átomos están en posiciones $x = na$, con $n$ entero. Si una onda solo importa en esos puntos, ondas distintas pueden ser indistinguibles:

:::eq alias

El factor $e^{i2\pi n}$ vale 1 para todo $n$ entero. Así, $k$ y $k + 2\pi/a$ describen la misma situación. Es el efecto que hace que la rueda de un coche parezca girar al revés en una película: la película solo ve instantes separados. Aquí la consecuencia es enorme. Todos los valores de $k$ que importan caben en un intervalo de anchura $2\pi/a$, por ejemplo de $-\pi/a$ a $\pi/a$ [@tongssp]. Ese intervalo es la [[brillouin-zone|primera zona de Brillouin]] de una fila de átomos.

:::check
Una fila tiene átomos cada $0{,}25\ \mathrm{nm}$. ¿Qué número de onda dentro de la primera zona equivale a $k = 30\ \mathrm{rad/nm}$? El intervalo es $2\pi/0{,}25 = 25{,}1\ \mathrm{rad/nm}$. Restando una vez, $30 - 25{,}1 = 4{,}9\ \mathrm{rad/nm}$, que está entre $-12{,}6$ y $12{,}6$. Listo.
:::

## Prueba lo que quedó

:::quiz
? La longitud de onda de una onda se reduce a la mitad. ¿Qué ocurre con el número de onda k?
+ Se duplica | Correcto. Como k = 2π/λ, la mitad de la longitud da el doble de radianes por metro.
- Cae a la mitad | k y λ van en sentidos opuestos.
- No cambia | k depende solo de λ, y λ cambió.
? En la simulación de las dos ondas, ¿qué velocidad corresponde al movimiento de un electrón libre?
- La de fase, ω/k | Sería la mitad de la velocidad medida del electrón.
+ La de grupo, dω/dk | Sí. La envolvente es donde es probable hallar el electrón, y avanza con p/m.
- Las dos, porque son iguales | Solo son iguales cuando ω es proporcional a k, como en el sonido.
? ¿Por qué bastan los valores de k entre −π/a y π/a para una fila de átomos?
- Porque las ondas más cortas tienen demasiada energía | No es una cuestión de energía.
+ Porque sumar 2π/a a k no cambia el valor de la onda en ningún átomo | Exacto. En los puntos x = na, las dos ondas son iguales.
- Porque la fila tiene un tamaño finito | El argumento vale también para una fila infinita.
:::
