---
lead: Entre una medida y otra, el estado cuántico gira con una regularidad perfecta. Aprende a predecir ese movimiento, a verlo en una esfera y a dirigirlo con pulsos, que es como se programa una computadora cuántica y se hace una resonancia magnética.
- predecir el estado en cualquier instante a partir de los autoestados de energía
- pasar de la imagen de Schrödinger a la de Heisenberg
- dibujar un qubit en la esfera de Bloch
- calcular oscilaciones de Rabi y pulsos de control
---
## El operador que lleva al futuro

Un estado aislado cambia de forma que la probabilidad total siga siendo 1. La única manera lineal de hacerlo es una matriz unitaria. Basta esa exigencia, para todo intervalo de tiempo, para obtener la ecuación de Schrödinger, en la que el generador hermítico es el hamiltoniano [@zw805dyn]:

:::eq tdse

Si $\hat H$ no depende del tiempo, la solución es la exponencial del capítulo {ch:matrix-functions}. En la base de los autoestados de energía es trivial: **cada componente gira con su propia frecuencia, $E_n/\hbar$, y no pasa nada más**.

:::eq energy-expansion

De ahí la receta que resuelve cualquier problema con $\hat H$ fijo:

1. Diagonaliza $\hat H$: halla $E_n$ y $|n\rangle$.
2. Descompón el estado inicial: $c_n = \langle n|\psi(0)\rangle$.
3. Pon la fase $e^{-iE_nt/\hbar}$ en cada término.
4. Suma y proyecta en lo que quieras medir.

:::steps El electrón que va y vuelve entre dos átomos
1. $H = \begin{pmatrix}0&-t_0\\-t_0&0\end{pmatrix}$, y al comienzo el electrón está en el átomo 1: $|\psi(0)\rangle = |1\rangle$.
? No es autoestado de energía, por eso se moverá.
2. Autoestados: $|\pm\rangle = (|1\rangle \pm |2\rangle)/\sqrt2$, con energías $\mp t_0$. Luego $|1\rangle = (|+\rangle + |-\rangle)/\sqrt2$.
? Hecho en el capítulo {ch:dirac-notation}.
3. $|\psi(t)\rangle = \tfrac{1}{\sqrt2}\left(e^{it_0t/\hbar}|+\rangle + e^{-it_0t/\hbar}|-\rangle\right) = \cos\tfrac{t_0t}{\hbar}\,|1\rangle + i\sin\tfrac{t_0t}{\hbar}\,|2\rangle$.
? Las fases se separan, y la suma deja de apuntar al átomo 1.
4. $P_2(t) = \sin^2(t_0t/\hbar)$. Con $t_0 = 1\ \mathrm{eV}$, el primer paso completo tarda $\pi\hbar/(2t_0) = 1{,}03\ \mathrm{fs}$.
? El salto $t$ del tight binding es literalmente la prisa con la que el electrón cambia de átomo.
:::

El mismo cálculo describe la molécula de amoniaco, en la que el nitrógeno atraviesa el plano de los hidrógenos. La separación entre los dos niveles es de $0{,}99\times10^{-4}\ \mathrm{eV}$, y la frecuencia, 23,87 GHz [@zw805two]. Esa oscilación fue la base del primer máser.

## ¿Quién se mueve, el estado o el operador?

Solo las medias pueden compararse con el laboratorio, y $\langle\psi(t)|\hat A|\psi(t)\rangle = \langle\psi(0)|\hat U^\dagger\hat A\hat U|\psi(0)\rangle$. Puedes dejar $\hat U$ en el estado (imagen de Schrödinger) o unirlo al operador, $\hat A_H(t) = \hat U^\dagger\hat A\hat U$ (imagen de Heisenberg). En la segunda, la ecuación de movimiento es

:::eq heisenberg-eq

Tiene el aspecto de la mecánica clásica, y revela dos cosas. **Lo que conmuta con $\hat H$ se conserva.** Y, para una partícula en un potencial, $d\langle\hat x\rangle/dt = \langle\hat p\rangle/m$ y $d\langle\hat p\rangle/dt = -\langle V'(\hat x)\rangle$: el momento medio cambia con la media de la fuerza. Es el teorema de Ehrenfest. Si el paquete es estrecho frente a la distancia en que varía la fuerza, las medias siguen la ley de Newton, y por eso una pelota no necesita mecánica cuántica.

## La esfera de Bloch

Un sistema de dos niveles usado para guardar información se llama [[qubit]]. Quitando la fase global, que no se mide, su estado tiene dos ángulos, y cabe en la superficie de una esfera:

:::eq bloch-sphere

Todo hamiltoniano 2 × 2 tiene la forma $H = g_0I + \mathbf{g}\cdot\boldsymbol\sigma$, y el estado gira en torno a $\mathbf{g}$ con velocidad angular $2|\mathbf{g}|/\hbar$. Dos niveles son **siempre** un imán en un campo, aunque no haya ningún imán: dos átomos, dos niveles de un átomo, una corriente que circula en los dos sentidos [@zw805two].

## Empujar al ritmo correcto

Para llevar un qubit de un polo al otro, usa un campo débil que oscila. Isidor Rabi mostró en 1937 que el efecto es grande solo cuando la frecuencia del campo coincide con la del salto entre los niveles [@rabi1937]. En el referencial que gira con el campo, queda un hamiltoniano quieto:

:::eq rabi-eq

:::sim rabi

Con $\Delta = 0$, el estado recorre el meridiano y la inversión es total. Un pulso que dura $\pi/\Omega$ se llama **pulso π** y cambia 0 por 1. La mitad, el pulso π/2, pone el qubit en el ecuador, en una superposición igual. Con $\Delta \neq 0$, el eje se inclina: el vaivén se vuelve más rápido y nunca completo.

:::check
Con $\Omega/2\pi = 5\ \mathrm{MHz}$ y $\Delta = 0$, el pulso π dura $1/(2\times5\ \mathrm{MHz}) = 100\ \mathrm{ns}$. Con $\Delta/2\pi = 5\ \mathrm{MHz}$, la probabilidad máxima cae al 50%, en $1/(2\times7{,}07\ \mathrm{MHz}) = 71\ \mathrm{ns}$.
:::

Es la misma física en tres lugares. En la resonancia magnética, los espines son los de los protones del cuerpo. En los relojes atómicos, dos niveles de un átomo. En los procesadores cuánticos de circuito superconductor, dos niveles de una corriente [@krantz2019]. Que un circuito entero tenga niveles cuantizados lo mostraron en 1985 John Martinis, Michel Devoret y John Clarke [@martinis1985], trabajo reconocido con el Nobel de Física de 2025.

:::deep El paso al referencial giratorio
Sea $H(t) = \tfrac{\hbar\omega_0}{2}\sigma_z + \hbar\Omega\cos(\omega t)\,\sigma_x$. Define $|\psi\rangle = e^{-i\omega t\sigma_z/2}|\tilde\psi\rangle$. La derivada de la exponencial suma $-\tfrac{\hbar\omega}{2}\sigma_z$ al hamiltoniano, y el término de $\sigma_x$ se vuelve una parte quieta más una que oscila en $2\omega$.

La parte rápida se cancela en la media cuando $\Omega \ll \omega$, y se desprecia. Es la aproximación de onda rotante. Queda $\tilde H = \tfrac\hbar2(\Delta\,\sigma_z + \Omega\,\sigma_x)$, con $\Delta = \omega_0 - \omega$, y la exponencial de Pauli da la fórmula de Rabi.
:::

## Ejercicios

1. Un estado es la suma igual de dos autoestados con energías 1 eV y 3 eV. ¿Con qué período oscilan las medias?
2. Muestra que la probabilidad de hallar un autoestado de energía no cambia nunca con el tiempo.
3. Un espín está en $|{+x}\rangle$, en un campo a lo largo de $z$, con $H = \tfrac{\hbar\omega}{2}\sigma_z$. Halla $\langle\sigma_x\rangle(t)$.

:::deep Respuestas
1. $T = 2\pi\hbar/\Delta E = 4{,}136/2 = 2{,}07\ \mathrm{fs}$.
2. $|\langle n|\psi(t)\rangle|^2 = |e^{-iE_nt/\hbar}c_n|^2 = |c_n|^2$. Solo cambia la fase.
3. El estado gira alrededor de $z$: $\langle\sigma_x\rangle = \cos\omega t$ y $\langle\sigma_y\rangle = \sin\omega t$.
:::

## Prueba lo que quedó

:::quiz
? Un sistema está en un autoestado de energía. ¿Qué cambia con el tiempo?
+ Solo una fase global, que no se mide | Correcto. Por eso se llama estado estacionario.
- La posición media | Todas las medias quedan quietas.
- La energía media | Es el propio autovalor.
? Aplicaste un pulso π dos veces seguidas, en resonancia. ¿Dónde está el qubit?
- En el otro polo | Un pulso lo llevaría allí, y el segundo lo trae de vuelta.
- En el ecuador | Eso es el pulso π/2.
+ De vuelta al comienzo | Eso es. Una vuelta completa, con una fase global de −1.
? ¿Cuándo se conserva una magnitud?
- Cuando es hermítica | Todos los observables lo son.
+ Cuando su operador conmuta con el hamiltoniano | Sí. La ecuación de Heisenberg da derivada cero.
- Cuando se mide muchas veces | La conservación es una propiedad de las ecuaciones.
:::
