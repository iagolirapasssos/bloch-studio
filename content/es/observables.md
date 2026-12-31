---
lead: En 1922, un haz de átomos de plata entró en un imán y salió dividido en dos, sin nada en medio. Ese resultado contiene casi toda la mecánica cuántica: resultados discretos, probabilidad y medidas que cambian lo que se mide.
- enunciar las reglas de la mecánica cuántica en Dirac y en matrices
- calcular probabilidades y medias de una medida
- escribir el estado de un espín en cualquier dirección
- probar el principio de incertidumbre
---
## El haz que se partió en dos

Walther Gerlach y Otto Stern enviaron átomos de plata por un campo magnético más fuerte de un lado que del otro [@gerlach1922]. Un campo así empuja un pequeño imán hacia arriba o hacia abajo, según su inclinación. Si los átomos fueran imanes comunes, con todas las inclinaciones posibles, la placa mostraría una mancha continua. Mostró dos.

Hoy sabemos que el imán es el [[spin|espín]] del electrón más externo de la plata, y que medir el espín en **cualquier** eje da siempre $+\hbar/2$ o $-\hbar/2$. Dos resultados, luego dos estados de base, luego matrices 2 × 2 [@zw805spin].

:::sim sterngerlach

Prueba tres cosas. Con el segundo imán en 0°, todos los que pasaron el primero pasan de nuevo: medir dos veces seguidas da el mismo resultado. En 90°, pasa la mitad, **y el tercer imán vuelve a encontrar la mitad hacia abajo**, aunque solo entraron espines hacia arriba. La medida en el eje $x$ borró lo que se sabía del eje $z$. Apaga el segundo imán, y el tercero vuelve a dar solo ↑.

## Las reglas del juego

Toda la mecánica cuántica cabe en unas pocas reglas, que se llaman postulados porque no se deducen de nada más simple.

1. **Estado.** Un sistema aislado se describe con un ket $|\psi\rangle$ de longitud 1. En matrices, una columna con $\boldsymbol\psi^\dagger\boldsymbol\psi = 1$.
2. **Observable.** Cada magnitud que se mide es un operador hermítico $\hat A$, una matriz con $A^\dagger = A$.
3. **Resultado.** Una medida de $\hat A$ da uno de sus autovalores $a$, y nada más.
4. **Probabilidad.** La probabilidad de obtener $a$ es el cuadrado de la proyección del estado en el autoestado (regla de Born).
5. **Después.** Justo después de dar $a$, el estado pasa a ser el autoestado correspondiente.
6. **Movimiento.** Entre medidas, el estado sigue la ecuación de Schrödinger. Es el próximo capítulo.

Las reglas 4 y 5, en fórmulas:

:::eq born-dirac

Si varios autoestados tienen el mismo autovalor, el proyector es la suma de sus proyectores. La media de muchas medidas, hechas en muchas copias del mismo estado, tiene una forma corta:

:::eq expectation

:::deep De dónde sale la fórmula de la media
Suma cada resultado por su probabilidad: $\sum_a a\,|\langle a|\psi\rangle|^2 = \sum_a \langle\psi|a\rangle\,a\,\langle a|\psi\rangle = \langle\psi|\left(\sum_a a\,|a\rangle\langle a|\right)|\psi\rangle$. El paréntesis es la forma espectral de $\hat A$.
:::

## Un espín en cualquier dirección

Los operadores de espín son $\hat S_x$, $\hat S_y$ y $\hat S_z$, iguales a $\hbar/2$ por las [[pauli-matrices]]. En la dirección $\hat{\mathbf{n}}$, con ángulos $\theta$ y $\varphi$, el operador es $\hat S_n = \tfrac{\hbar}{2}\,\hat{\mathbf{n}}\cdot\boldsymbol\sigma$, y sus autoestados son

:::eq spin-n

:::steps De ↑ en z a un eje inclinado
1. El átomo sale del primer imán en $|{\uparrow}\rangle$, la columna $(1, 0)$. El segundo imán mide en un eje a $\theta$ de $z$, con $\varphi = 0$.
? El estado es un autovector de $\hat S_z$, y no de $\hat S_n$.
2. **Dirac:** $\langle{+}_n|{\uparrow}\rangle = \cos(\theta/2)$. **Matrices:** $\begin{pmatrix}\cos\frac\theta2&\sin\frac\theta2\end{pmatrix}\begin{pmatrix}1\\0\end{pmatrix} = \cos\frac\theta2$.
? El bra del autoestado es la fila conjugada.
3. La probabilidad de pasar es $\cos^2(\theta/2)$: 100% en 0°, 75% en 60°, 50% en 90° y 0 en 180°.
? En la simulación, compara con la primera lectura.
4. La media es $\langle\hat S_n\rangle = \tfrac{\hbar}{2}(\cos^2\tfrac\theta2 - \sin^2\tfrac\theta2) = \tfrac{\hbar}{2}\cos\theta$.
? La **media** se comporta como la sombra de una flecha común. Cada resultado, no.
:::

## Lo que no se puede saber junto

Si dos operadores conmutan, tienen una base común de autoestados, y las dos magnitudes pueden tener valor definido a la vez. Si no conmutan, hay un límite. Llama $\Delta A$ a la desviación estándar de los resultados, $\sqrt{\langle A^2\rangle - \langle A\rangle^2}$. Howard Robertson probó en 1929, para cualquier par [@robertson1929; @zw805unc]:

:::eq robertson

Para posición y momento, $[\hat x, \hat p] = i\hbar$, y sale la forma de Heisenberg, $\Delta x\,\Delta p \ge \hbar/2$.

:::deep La prueba, en cuatro líneas
Define $|f\rangle = (\hat A - \langle A\rangle)|\psi\rangle$ y $|g\rangle = (\hat B - \langle B\rangle)|\psi\rangle$. Los cuadrados de las longitudes son las varianzas: $\langle f|f\rangle = (\Delta A)^2$ y $\langle g|g\rangle = (\Delta B)^2$.

La desigualdad de Schwarz dice que $\langle f|f\rangle\langle g|g\rangle \ge |\langle f|g\rangle|^2$. Y el módulo de un número complejo nunca es menor que su parte imaginaria, que vale $\tfrac{1}{2i}(\langle f|g\rangle - \langle g|f\rangle)$.

Desarrolla los productos: las medias se cancelan, y queda $\langle f|g\rangle - \langle g|f\rangle = \langle[\hat A, \hat B]\rangle$. Saca la raíz, y está probado.
:::

:::check
En el estado $|{\uparrow}\rangle$, $\langle\hat S_x^2\rangle = \hbar^2/4$ y $\langle\hat S_x\rangle = 0$, luego $\Delta S_x = \hbar/2$, y lo mismo para $y$. El producto es $\hbar^2/4$. El límite es $\tfrac12|\langle i\hbar\hat S_z\rangle| = \tfrac12\hbar\cdot\tfrac\hbar2 = \hbar^2/4$. Se cumple la igualdad.
:::

:::care Lo que la incertidumbre no dice
No habla de aparatos malos ni de un electrón que recibe un empujón. $\Delta x$ y $\Delta p$ son las dispersiones de medidas perfectas, hechas en copias distintas del mismo estado. El estado simplemente no posee los dos valores.
:::

## ¿Y el tiempo?

La relación $\Delta E\,\Delta t \ge \hbar/2$ también existe, pero el tiempo no es un operador. $\Delta t$ es el tiempo que tarda una media en cambiar de forma perceptible [@zw805unc]. Un estado con energía exacta no cambia nunca. Un estado que vive poco tiene energía repartida: un nivel que dura 1 ns tiene una anchura de unos $\hbar/\tau = 0{,}66\ \mu\mathrm{eV}$. Así se mide la vida de un estado por la anchura de la línea que emite.

## Ejercicios

1. Un espín está en $|{\uparrow}\rangle$. Pasa por un imán en 45° (salida +) y por otro en 90° (salida +). ¿Qué fracción llega al final? Compara con un solo imán en 90°.
2. En el estado $(3, 4i)/5$, halla las probabilidades de $\uparrow$ y $\downarrow$ y la media de $\hat\sigma_y$.
3. Un electrón está confinado en 0,1 nm. Estima la energía cinética mínima.

:::deep Respuestas
1. $\cos^4(22{,}5°) = 0{,}73$, frente a $0{,}5$. Medir a mitad de camino **ayuda** a girar el espín. Con infinitos imanes intermedios, llegan todos.
2. $36\%$ y $64\%$. $\langle\hat\sigma_y\rangle = 2\,\mathrm{Im}(\psi_1^*\psi_2) = 2\cdot12/25 = 0{,}96$.
3. Con $\Delta x = 0{,}1\ \mathrm{nm}$, $\Delta p \ge \hbar/(2\Delta x)$ y $E \ge \hbar^2/(8m\Delta x^2) = 0{,}95\ \mathrm{eV}$.
:::

## Prueba lo que quedó

:::quiz
? Un espín salió + en x. Justo después se mide z. ¿Qué sale?
- El valor de z que tenía antes | La medida en x borró esa información.
+ ↑ o ↓, 50% cada uno | Correcto. El estado + en x es una suma igual de los dos.
- Cero | Cero no es autovalor del espín ½.
? Una magnitud tiene una matriz con autovalores 1 y 3. Su media en cierto estado es 2,2. ¿Qué puede dar una medida?
+ 1 o 3 | Eso es. El 2,2 es la media de muchas medidas.
- 2,2 | La media no tiene por qué ser un resultado posible.
- Cualquier valor entre 1 y 3 | Solo aparecen los autovalores.
? ¿Cuándo pueden dos magnitudes tener valor definido en el mismo estado, en toda una base?
- Cuando los aparatos son buenos | El límite no viene de los aparatos.
- Solo cuando una es el cuadrado de la otra | Ese es un ejemplo, pero hay muchos otros.
+ Cuando los operadores conmutan | Sí. Entonces hay una base común.
:::
