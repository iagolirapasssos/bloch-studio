---
lead: El electromagnetismo ya era relativista cuarenta años antes de la relatividad. Quien se mueve junto a un hilo ve campo eléctrico donde tú ves campo magnético, y los dos tienen razón. Los campos E y B son trozos de una sola cosa.
- escribir cargas y potenciales como cuadrivectores
- transformar los campos de un observador a otro
- usar los dos invariantes
- calcular el campo de una carga rápida
---
## Un hilo, dos observadores

Un imán se mueve cerca de una espira, o la espira cerca del imán: la corriente es la misma, y la explicación de 1900 era distinta en cada caso. Einstein abrió con eso su artículo de 1905 [@einstein1905em]. La salida fue tomar en serio que las leyes son iguales para todos los observadores en movimiento uniforme, con el mismo $c$. El tiempo y el espacio se mezclan por la [[lorentz-transformation]], y con ellos las fuentes y los campos. El libro de Edward Purcell se hizo famoso por enseñar así el magnetismo [@purcellmorin].

:::steps El magnetismo como efecto de la relatividad
1. Un hilo neutro lleva corriente $I$. Una carga $q$ avanza con velocidad $v$ a lo largo de él. Para ti, la fuerza es magnética, $qvB$.
? El hilo es neutro: no hay campo eléctrico.
2. En el referencial de la carga, ella está en reposo, y una fuerza magnética sobre ella es imposible. Pero la densidad de carga del hilo cambió: $\rho' = \gamma\left(\rho - \dfrac{vJ}{c^2}\right) = -\dfrac{\gamma vJ}{c^2}$.
? Las cargas positivas y negativas van a velocidades distintas, y se contraen de modo distinto.
3. El hilo cargado produce un campo eléctrico $E' = \dfrac{\lambda'}{2\pi\varepsilon_0r} = -\dfrac{\gamma vI}{2\pi\varepsilon_0c^2r}$.
? Es el campo de un hilo con carga $\lambda'$ por metro.
4. Su tamaño es $|E'| = \gamma v\,\dfrac{\mu_0I}{2\pi r} = \gamma vB$. La fuerza es la misma, con el factor $\gamma$ que ganan las fuerzas transversales al cambiar de referencial.
? Los electrones de un hilo van a décimas de milímetro por segundo. El efecto es de una parte en $10^{25}$, y aun así mueve motores, porque la carga que casi se cancela es enorme.
:::

## Cuadrivectores

Un [[four-vector]] es un conjunto de cuatro números que cambia como $(ct, \mathbf{r})$. La carga y la corriente forman uno. Los potenciales, en el calibre de Lorenz, forman otro [@tongem; @landaufields]:

$$J^\mu = (c\rho,\ \mathbf{J}), \qquad A^\mu = (\varphi/c,\ \mathbf{A}), \qquad \partial_\mu J^\mu = 0$$

La conservación de la carga se vuelve una sola línea, igual para todos. Este libro usa la métrica $(+,-,-,-)$. Muchos textos usan la contraria, y los signos cambian de lugar. Compruébalo antes de copiar una fórmula.

## El tensor del campo

Los campos son derivadas de los potenciales. Juntas, forman una matriz antisimétrica $4\times4$, con seis números independientes: tres de $\mathbf{E}$ y tres de $\mathbf{B}$.

:::eq tensor-eq

Y las ecuaciones de Maxwell quedan así:

:::eq cov-maxwell

La fuerza de Lorentz también cabe en una línea, con $u^\nu$ la velocidad en cuatro dimensiones y $\tau$ el tiempo propio:

$$\frac{dp^\mu}{d\tau} = q\,F^{\mu\nu}u_\nu$$

## Cambiar de observador

Transformar el tensor mezcla los seis números:

:::eq boost-eq

La componente a lo largo del movimiento no cambia. Las otras intercambian trozos. A velocidad baja, quien se mueve en un campo $\mathbf{B}$ siente un campo eléctrico $\mathbf{v}\times\mathbf{B}$: queda resuelta la coincidencia de {ch:induction}. Y un electrón rápido en el campo eléctrico de un núcleo siente un campo magnético, que actúa sobre su espín. Es el origen del [[spin-orbit]].

Dos números no cambian:

:::eq invariants-eq

Dicen qué es posible:

- Si $\mathbf{E}\cdot\mathbf{B} = 0$ y $E < cB$, hay un referencial sin campo eléctrico. Va con velocidad $E/B$, y en él la carga solo gira. Vista desde aquí, gira **y** avanza de lado. Es la deriva del efecto Hall.
- Si $E > cB$, hay un referencial sin campo magnético, y la carga se acelera sin parar.
- En una onda plana, los dos invariantes son cero. Ningún observador la convierte en campo estático.

## El campo de una carga rápida

Empieza con la carga en reposo, con su campo de Coulomb, y cambia de referencial:

$$\mathbf{E} = \frac{q}{4\pi\varepsilon_0r^2}\,\frac{1 - \beta^2}{(1 - \beta^2\sin^2\theta)^{3/2}}\,\hat{\mathbf{r}}, \qquad \mathbf{B} = \frac{1}{c^2}\,\mathbf{v}\times\mathbf{E}$$

:::sim emboost

El campo apunta hacia donde la carga **está ahora**, y no hacia donde estaba cuando salió la señal, siempre que no haya cambiado de velocidad. Se aplana: crece $\gamma$ veces de lado y cae por $\gamma^2$ al frente. Una carga con $\gamma = 1000$ pasa junto a un átomo como un destello de luz, un pulso cortísimo con $E$ y $cB$ casi iguales.

:::check
Un electrón suelto en un campo de 1 MV/m: $x = \dfrac{mc^2}{qE}\left[\sqrt{1 + \left(\dfrac{qEt}{mc}\right)^2} - 1\right]$. La distancia característica $mc^2/eE$ es 0,51 m. Antes de ella vale la mecánica de Newton; después, la velocidad se pega a $c$ y solo crece la energía.
:::

:::care Un hilo neutro, ¿para quién?
"Neutro" depende del observador cuando hay corriente. La carga total de un objeto aislado, no: es la misma para todos. Lo que cambia es cómo se reparte en un circuito en movimiento, con carga de más en un lado y de menos en el otro.
:::

## Ejercicios

1. Un condensador de placas paralelas pasa junto a ti, con velocidad paralela a las placas. ¿Qué campos ves?
2. Muestra que $\partial_tB$ y $\nabla\times\mathbf{E}$ salen de $\partial_\mu\tilde F^{\mu\nu} = 0$, para $\nu = x$.
3. Una onda plana la ve alguien que huye de ella a $v$. ¿Cómo cambian $E$ y $\omega$?

:::deep Respuestas
1. $E' = \gamma E$, porque las placas se contraen y la carga por área crece, y $B' = \gamma vE/c^2$, de las corrientes que forman las placas en movimiento.
2. $\nu = x$ da $-\tfrac1c\left(\partial_tB_x + (\nabla\times\mathbf{E})_x\right) = 0$, salvo un signo global.
3. Los dos caen por el mismo factor $\sqrt{(1 - \beta)/(1 + \beta)}$. La razón entre la energía y $\omega$ no cambia: es lo que se espera de un número fijo de fotones.
:::

## Prueba lo que quedó

:::quiz
? En un referencial hay solo campo eléctrico. ¿Puede haber otro con solo campo magnético?
- Sí, basta con ir deprisa | El signo de $B^2 - E^2/c^2$ no cambia.
+ No | Correcto. El invariante es negativo en uno y sería positivo en el otro.
- Solo para velocidades mayores que $c$ | Esas no existen para observadores.
? ¿Por qué se nota el magnetismo de un hilo, si $v/c$ de los electrones es tan pequeño?
+ Porque la cantidad de carga en movimiento es gigantesca y la parte eléctrica se cancela | Eso es.
- Porque los electrones van casi a la velocidad de la luz | Van a décimas de milímetro por segundo.
- Porque el hilo es un imán | El cobre no lo es.
? El campo eléctrico de una carga en movimiento uniforme apunta
- hacia la posición que tenía cuando salió la señal | Parece razonable, y es incorrecto.
+ hacia su posición actual | Correcto. La cuenta del retraso y la transformación de Lorentz coinciden.
- en la dirección de la velocidad | Solo para quien está justo delante.
:::
