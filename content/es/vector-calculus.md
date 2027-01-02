---
lead: Todo el electromagnetismo cabe en cuatro líneas, y las cuatro se escriben con tres derivadas: el gradiente, la divergencia y el rotacional. Quien entiende qué mide cada una lee las ecuaciones de Maxwell como frases.
- calcular gradiente, divergencia y rotacional
- decir con palabras qué mide cada uno
- usar los teoremas de Gauss y de Stokes
- tratar la singularidad de una carga puntual
---
## Campos: un valor en cada punto

La temperatura de una sala es un campo escalar: un número en cada punto. El viento es un campo vectorial: una flecha en cada punto. El electromagnetismo usa los dos tipos, y siempre pregunta lo mismo: ¿cómo cambia el campo de un punto al vecino?

Para un campo escalar, la respuesta es el [[gradient]] [@strangcalc]:

:::eq grad-eq

En un mapa de alturas, el gradiente apunta cuesta arriba, por el camino más empinado. Caminando de lado, sobre una curva de nivel, la altura no cambia. Por eso el gradiente es siempre perpendicular a las superficies en que el campo es constante.

## La divergencia: cuánto nace aquí

Imagina una caja minúscula en un río. Si sale más agua de la que entra, hay un manantial dentro. El [[em-flux]] que sale, dividido entre el volumen de la caja, es la [[divergence]]. Al sumar muchas cajas vecinas, lo que sale de una entra en la otra, y queda solo la superficie de fuera. Ese es el teorema de Gauss:

:::eq div-thm

:::steps Comprobar el teorema en un cubo
1. Toma $\mathbf{F} = (x^2,\ y,\ 0)$ en el cubo de lado 1, con un vértice en el origen.
? Un campo sencillo, para que las dos cuentas quepan aquí.
2. La divergencia es $2x + 1$. La suma en el volumen es $\int_0^1(2x + 1)\,dx = 1 + 1 = 2$.
? Solo depende de $x$; las otras dos integrales dan 1.
3. Por la cara $x = 1$ sale $1$. Por la cara $y = 1$ sale $1$. En las otras cuatro, la componente perpendicular es cero.
? En $x = 0$ e $y = 0$ el campo perpendicular se anula, y en las caras $z$ no existe.
4. El flujo total es 2, igual a la suma de dentro.
? Dos cuentas distintas, un solo número.
:::

## El rotacional: cuánto gira aquí

Ahora pon una ruedita de paletas en el río. Si el agua pasa más deprisa por un lado que por el otro, la rueda gira, aunque el río sea recto. El [[curl]] mide ese giro: la circulación en una curva minúscula, dividida entre el área. El teorema de Stokes suma los giros:

:::eq stokes-thm

Un disco que gira con velocidad angular $\omega$ tiene $\mathbf{v} = \boldsymbol\omega\times\mathbf{r} = (-\omega y,\ \omega x,\ 0)$, y el rotacional es $2\omega$, igual en todo punto.

:::sim emfields

Elige "Hilo con carga" y lleva el cuadrado lejos del centro: el flujo cae a cero, aunque el campo sigue ahí. Lo que entra por un lado sale por el otro. Con "Hilo con corriente", pasa lo mismo con la circulación. El campo existe en todas partes; la fuente, solo en el hilo.

:::care Curva no es giro
Las líneas de un "Hilo con corriente" son círculos, y aun así el rotacional es cero fuera del hilo. Las líneas de "Desliza" son rectas, y el rotacional no es cero. Mira la ruedita de paletas, y no el dibujo de las líneas.
:::

## Dos identidades que trabajan en todo el libro

Dos combinaciones dan siempre cero [@strangcalc]:

- $\nabla\times(\nabla f) = 0$: un gradiente no gira. Si un campo no gira en ningún lugar de una región sin agujeros, es el gradiente de algún escalar. De ahí viene el potencial eléctrico.
- $\nabla\cdot(\nabla\times\mathbf{F}) = 0$: un rotacional no tiene manantiales. Si un campo no tiene manantiales, se puede escribir como rotacional. De ahí viene el potencial vector.

Una tercera, $\nabla\times(\nabla\times\mathbf{F}) = \nabla(\nabla\cdot\mathbf{F}) - \nabla^2\mathbf{F}$, va a convertir las ecuaciones de Maxwell en una ecuación de onda.

:::idea Basta conocer las fuentes
El teorema de Helmholtz dice que un campo que se anula en el infinito con bastante rapidez queda determinado por su divergencia y su rotacional [@griffithsem; @zangwill]. Por eso las ecuaciones de Maxwell son exactamente esto: la divergencia y el rotacional de $\mathbf{E}$ y de $\mathbf{B}$.
:::

## Coordenadas esféricas y la carga puntual

Con simetría esférica, las áreas crecen con $r^2$, y las derivadas deben descontarlo:

$$\nabla\cdot\left(F_r\,\hat{\mathbf{r}}\right) = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2F_r\right), \qquad \nabla^2f(r) = \frac{1}{r^2}\frac{\partial}{\partial r}\left(r^2\frac{\partial f}{\partial r}\right)$$

Pon $F_r = 1/r^2$, el campo de una carga. La divergencia es cero en todo punto con $r \neq 0$. Pero el flujo por cualquier esfera es $4\pi$. Los dos hechos solo encajan si toda la fuente está en el origen, en un punto: $\nabla\cdot\left(\hat{\mathbf{r}}/r^2\right) = 4\pi\,\delta^3(\mathbf{r})$. Es la [[delta-function]] del capítulo {ch:function-spaces}, ahora en tres dimensiones.

## Ejercicios

1. Calcula el gradiente de $f = 1/r$.
2. ¿Tiene potencial el campo $\mathbf{F} = (y, x, 0)$? ¿Cuál?
3. Muestra que el volumen de un cuerpo es $\tfrac13\oint\mathbf{r}\cdot d\mathbf{A}$.

:::deep Respuestas
1. $-\hat{\mathbf{r}}/r^2$. Apunta hacia dentro, donde $f$ crece.
2. Sí: el rotacional es $\partial_xx - \partial_yy = 1 - 1 = 0$, y $f = xy$.
3. $\nabla\cdot\mathbf{r} = 3$, y el teorema de Gauss hace el resto.
:::

## Prueba lo que quedó

:::quiz
? La divergencia de un campo es cero en toda una región. Entonces
- el campo es cero en ella | El campo uniforme tiene divergencia cero.
+ todo lo que entra en cualquier volumen de ella también sale | Eso es. No hay manantiales ni sumideros.
- las líneas son rectas | El campo de un hilo con corriente tiene divergencia cero y líneas circulares.
? ¿Por qué el gradiente es perpendicular a las curvas de nivel?
+ Porque a lo largo de ellas el campo no cambia | Correcto: $df = 0$ pide producto escalar cero.
- Porque su rotacional es cero | Es verdad, pero la razón es otra.
- Solo es perpendicular en los mapas | Vale para cualquier campo suave.
? El campo $\hat{\mathbf{r}}/r^2$ tiene divergencia
- cero en todas partes | El flujo por la esfera sería cero, y no lo es.
- $4\pi$ en todas partes | Fuera del origen es cero.
+ cero fuera del origen y una delta en él | Sí. La fuente es un punto.
:::
