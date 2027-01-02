---
lead: En un aislante las cargas no viajan, pero se estiran. Ese pequeño estirón, de milésimas de un átomo, debilita campos, multiplica capacitancias y, en algunos cristales, queda congelado para siempre.
- unir la polarización con las cargas que deja a la vista
- usar el campo D y las condiciones en la frontera
- ir de la polarizabilidad del átomo a la permitividad del material
- decir cuándo falla el modelo simple
---
## Un átomo estirado

Pon un átomo en un campo eléctrico. El núcleo va hacia un lado, la nube hacia el otro, hasta que la atracción entre ellos equilibra el campo. Queda un [[electric-dipole]] proporcional al campo, $\mathbf{p} = \alpha\mathbf{E}$, y $\alpha$ se llama polarizabilidad.

:::steps Estimar la polarizabilidad
1. Trata la nube como una bola uniforme de radio $R$ y carga $-Ze$, y desplaza el núcleo una distancia $x$.
? Es tosco, pero da el orden de magnitud.
2. El campo de la nube en el núcleo crece en línea recta con $x$. En el equilibrio, $Ze\,E = \dfrac{(Ze)^2\,x}{4\pi\varepsilon_0R^3}$.
? Es el campo de dentro de una bola cargada, del capítulo {ch:electric-field}.
3. El dipolo es $p = Ze\,x = 4\pi\varepsilon_0R^3\,E$, y por tanto $\alpha = 4\pi\varepsilon_0R^3$.
? La polarizabilidad es, salvo constantes, el **volumen** del átomo.
:::

Los átomos grandes y blandos, como el xenón, se polarizan mucho. Los pequeños y duros, como el helio, casi nada.

## Polarización y cargas a la vista

Un [[dielectric]] es un montón de esos dipolos. El dipolo por volumen es la polarización $\mathbf{P}$. Donde es uniforme, la punta positiva de un dipolo toca la negativa del vecino, y no aparece nada. Donde cambia, sobra carga:

:::eq bound-charge

En la superficie de una placa polarizada aparece $+P$ de un lado y $-P$ del otro. Esas cargas producen un campo contrario al de fuera. Por eso el campo dentro es menor.

## El campo D

Las cargas de polarización son molestas: dependen del campo que ellas mismas ayudan a producir. El truco es juntarlas con el campo y guardar solo las cargas libres:

:::eq d-field

En la frontera entre dos medios, las ecuaciones de Maxwell fijan qué pasa y qué salta [@griffithsem; @wolski]:

$$D_{1\perp} - D_{2\perp} = \sigma_f, \qquad \mathbf{E}_{1\parallel} = \mathbf{E}_{2\parallel}$$

:::care D no es "el campo en el material"
El campo que empuja un electrón es $\mathbf{E}$. El $\mathbf{D}$ es un atajo de contabilidad. Y la divergencia no basta para determinarlo: en un electrete, una barra con polarización permanente, $\mathbf{D}$ no es cero, aunque no haya ninguna carga libre.
:::

Con el condensador lleno de dieléctrico, la capacitancia se multiplica por $\varepsilon_r$ [@oscap]. Con la misma carga, la tensión cae. La densidad de energía se vuelve $\tfrac12\mathbf{E}\cdot\mathbf{D}$.

## Una esfera en el campo

La cuenta de la esfera del capítulo {ch:boundary-problems}, ahora con $\mathbf{D}$ continuo en el borde, da un resultado bonito: el campo dentro es **uniforme**, y vale $3/(\varepsilon_r + 2)$ del campo de fuera.

:::sim emsphere

Con $\varepsilon_r = 1$ la esfera no existe. Con $\varepsilon_r = 100$ casi imita un metal: el campo dentro va a cero y, en el polo, por fuera, llega cerca de tres veces el original. El factor $(\varepsilon_r - 1)/(\varepsilon_r + 2)$, que mide el dipolo de la esfera, reaparecerá en la dispersión de la luz, en {ch:scattering}.

## Del átomo al material

¿Qué campo siente un átomo dentro de un cristal? No es el campo medio $\mathbf{E}$, porque ese incluye el campo del propio átomo. Quitando una bolita alrededor de él, Lorentz halló, para un gas o una red cúbica, $\mathbf{E}_{\mathrm{loc}} = \mathbf{E} + \dfrac{\mathbf{P}}{3\varepsilon_0}$. Con eso sale la relación de Clausius-Mossotti:

:::eq clausius-eq

:::check
El argón tiene $\alpha/4\pi\varepsilon_0 = 1{,}64\times10^{-30}\ \mathrm{m^3}$. En el líquido, $N = 2{,}11\times10^{28}\ \mathrm{m^{-3}}$: $\dfrac{N\alpha}{3\varepsilon_0} = \dfrac{4\pi}{3}\times2{,}11\times10^{28}\times1{,}64\times10^{-30} = 0{,}145$, y $\varepsilon_r = \dfrac{1 + 2\times0{,}145}{1 - 0{,}145} = 1{,}51$. Las medidas dan cerca de 1,5.
:::

La misma relación avisa dónde se rompe. Si $N\alpha$ llegara a $3\varepsilon_0$, $\varepsilon_r$ iría a infinito: cada dipolo alinearía a sus vecinos sin ayuda de fuera. Es la idea, simplificada, de lo que ocurre en un [[ferroelectric]], como el titanato de bario, en que la red entera se desplaza y queda polarizada. En cristales covalentes, como el silicio, los electrones no pertenecen a un solo átomo, y Clausius-Mossotti no sirve. Ahí $\varepsilon_r = 11{,}7$ viene de las transiciones entre bandas, como en {ch:optics}.

:::story El aislante que salvó al transistor
La puerta de un transistor es un condensador. Con 2 nm de óxido de silicio, $\dfrac{C}{A} = \dfrac{\varepsilon_0\varepsilon_r}{d} = \dfrac{8{,}85\times10^{-12}\times3{,}9}{2\times10^{-9}} = 1{,}7\times10^{-2}\ \mathrm{F/m^2}$. Para encoger el transistor hacía falta más capacitancia, y por tanto menos espesor. Pero por debajo de 2 nm los electrones cruzan por efecto túnel. La salida fue cambiar el material: con óxido de hafnio, de $\varepsilon_r$ cercano a 20, la misma capacitancia cabe en 10 nm, y la fuga se desploma.
:::

## Ejercicios

1. Un bloque tiene polarización uniforme $P$ perpendicular a las caras. ¿Cuáles son $E$ y $D$ dentro de él, sin cargas libres?
2. Un condensador conectado a la batería recibe un dieléctrico. ¿Es atraído hacia dentro o empujado hacia fuera?
3. La mitad del área de un condensador se llena con $\varepsilon_r$. ¿Cuál es la capacitancia?

:::deep Respuestas
1. $E = -P/\varepsilon_0$ y $D = 0$.
2. Atraído, con la batería conectada o no. Los bordes del campo agarran los dipolos.
3. $C_0(1 + \varepsilon_r)/2$: dos condensadores en paralelo.
:::

## Prueba lo que quedó

:::quiz
? Una placa tiene polarización uniforme. ¿Dónde hay carga de polarización?
- En todo el volumen | La divergencia de un campo uniforme es cero.
+ Solo en las superficies | Correcto. Es donde la polarización termina.
- En ninguna parte, porque la placa es neutra | La suma es cero, pero hay carga en las dos caras.
? Un condensador cargado y aislado recibe un dieléctrico. La tensión
+ cae | Eso es. La carga es la misma y la capacitancia crece.
- crece | Al contrario.
- no cambia | No cambiaría si estuviera conectado a la batería.
? ¿Por qué falla Clausius-Mossotti en el silicio?
- Porque no es cúbico | Su red es cúbica.
- Porque es un metal | Es un semiconductor.
+ Porque los electrones se comparten, y no están atados a cada átomo | Sí. Falta el "átomo aislado" de la deducción.
:::
