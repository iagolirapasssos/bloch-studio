---
lead: Un electrón pasa junto a cien átomos sin chocar con ninguno. En 1928, un estudiante de 22 años descubrió por qué. Su resultado cabe en una línea, vale para cualquier cristal y es la base de todo lo que viene después. Es también el origen del nombre de este libro.
- enunciar el teorema de Bloch y decir de dónde sale
- explicar por qué un cristal perfecto no estorba al electrón
- distinguir momento y momento cristalino
- hallar bandas y gaps con el modelo de Kronig y Penney
---
## La pregunta del estudiante

Felix Bloch llegó a Leipzig en 1927 y se convirtió en el primer doctorando de Werner Heisenberg. La tesis, *Sobre la mecánica cuántica de los electrones en redes cristalinas*, quedó lista en 1928 [@leipzig; @bloch1929]. La pregunta era la misma que dejamos abierta: ¿cómo atraviesa un electrón un bosque de iones sin dispersarse?

La respuesta usa solo simetría. El cristal se repite. Quien está en una celda ve exactamente lo que vería en la siguiente. Entonces podemos elegir estados en que la *probabilidad* de hallar el electrón también se repite. La onda, sin embargo, no necesita ser igual: puede cambiar de fase, porque la fase desaparece en el cuadrado.

:::steps El teorema en cuatro pasos
1. Desplaza la onda un vector de la red $\mathbf{R}$. El cristal queda igual, y por tanto la energía también.
? El desplazamiento conmuta con el [[hamiltonian|hamiltoniano]]. Se pueden elegir estados que son autovectores de los dos a la vez.
2. Para esos estados, desplazar solo multiplica por un número: $\psi(\mathbf{r}+\mathbf{R}) = c(\mathbf{R})\,\psi(\mathbf{r})$, con $|c| = 1$.
? Si $|c|$ fuera mayor que 1, la onda explotaría al avanzar por el cristal.
3. Dos desplazamientos seguidos valen uno solo: $c(\mathbf{R}_1)\,c(\mathbf{R}_2) = c(\mathbf{R}_1+\mathbf{R}_2)$.
? Solo una exponencial convierte suma en producto. Luego $c = e^{i\mathbf{k}\cdot\mathbf{R}}$, y $\mathbf{k}$ es el nombre del estado.
4. Define $u(\mathbf{r}) = e^{-i\mathbf{k}\cdot\mathbf{r}}\psi(\mathbf{r})$. Al desplazar por $\mathbf{R}$, las dos fases se cancelan, y $u$ se repite.
? Es la forma más conocida del teorema, en la fórmula de abajo.
:::

:::eq bloch

No se dijo nada sobre el tamaño del potencial, la forma de los átomos o el tipo de cristal. **Si la estructura se repite, los estados son ondas de Bloch.**

## Tres consecuencias

**El cristal perfecto no resiste.** Una [[bloch-wave]] es un estado estacionario, extendido por todo el cristal. Un electrón que está en ella se queda en ella. La resistencia viene de lo que rompe la repetición: vibraciones, impurezas, bordes. El propio Bloch dedicó la mayor parte de la tesis a calcular la parte de las vibraciones [@leipzig].

**El problema infinito cabe en una celda.** Basta con hallar $u$ en una celda, para cada $\mathbf{k}$. En un cristal con $10^{23}$ átomos, se resuelve muchas veces una cuenta del tamaño de la celda. Todo programa de estructura electrónica, de tight binding a DFT, empieza por aquí.

**$\mathbf{k}$ solo importa salvo un vector $\mathbf{G}$.** Cambiar $\mathbf{k}$ por $\mathbf{k}+\mathbf{G}$ no cambia la fase de ninguna celda. Por eso todos los estados caben en la zona de Brillouin, y para cada $\mathbf{k}$ hay una escalera de energías $E_1(\mathbf{k}), E_2(\mathbf{k}), \dots$ Cada peldaño, visto en función de $\mathbf{k}$, es una [[band|banda]].

:::care ħk no es el momento
El producto $\hbar\mathbf{k}$ se llama [[crystal-momentum]]. Para un electrón libre es el momento. En el cristal, no: la onda de Bloch mezcla $\mathbf{k}, \mathbf{k}+\mathbf{G}, \dots$, y la red puede absorber cualquier $\hbar\mathbf{G}$. Se conserva en los choques **salvo** un $\hbar\mathbf{G}$, la misma regla de la difracción del capítulo {ch:reciprocal}.
:::

## Ver nacer las bandas

En 1931, Kronig y Penney resolvieron el cristal más simple posible: una fila de barreras rectangulares [@kronig1931]. Dentro de cada celda la onda es un seno o una exponencial, y sabemos unir una con otra. Al imponer el teorema de Bloch de una celda a la siguiente, queda una condición:

:::eq kp

El lado derecho es un número que se calcula para cada energía. Cuando cae entre −1 y 1, existe un $k$ y la onda atraviesa. Cuando pasa de 1, ningún $k$ real sirve. Esa energía está prohibida.

:::sim kronig

Con las barreras del inicio, la primera banda va de 0,49 a 1,54 eV, y el primer gap mide 1,02 eV. Sube la altura a 12 eV: la banda se encoge hasta 0,44 eV de ancho, y quedamos cerca de los niveles de un pozo aislado. Bájala a 0,1 eV: los gaps casi desaparecen, y la curva continua toca la discontinua, la del electrón libre.

:::idea Dos caminos al mismo lugar
De un lado, electrones casi libres con un potencial débil. Del otro, átomos casi aislados con un poco de túnel. El próximo capítulo parte del primer lado. La parte de tight binding parte del segundo. El cristal real está en medio, y las dos descripciones se encuentran.
:::

## Cuántos estados hay en una banda

En un cristal de $N$ celdas, solo sirven los $\mathbf{k}$ en que un número entero de ondas cabe en la longitud. Son exactamente $N$ dentro de la zona. Con dos espines, cada banda recibe $2N$ electrones, dos por celda. Este es el número que separa metales de aislantes, en el capítulo {ch:bands}.

:::check
Un centímetro de una cadena con $a = 0{,}5\ \mathrm{nm}$ tiene $2\times10^7$ celdas. Los valores de $k$ están separados por $2\pi/L = 628\ \mathrm{m^{-1}}$, en una zona de ancho $1{,}26\times10^{10}\ \mathrm{m^{-1}}$. La banda está hecha de puntos, pero nadie los ve separados.
:::

:::story Lo que el autor no vio
Bloch contó más tarde que, al principio, no percibió la importancia de las franjas prohibidas para distinguir metales de aislantes [@leipzig]. Otros dieron ese paso poco después. Una buena lección de investigación: quien abre la puerta no siempre ve toda la sala.
:::

## Comprueba lo que quedó

:::quiz
? ¿Qué exige del cristal el teorema de Bloch?
- Que el potencial sea débil | Vale para potenciales de cualquier tamaño.
+ Que la estructura se repita | Solo eso. La prueba usa únicamente la simetría de traslación.
- Que los átomos sean iguales | La celda puede tener átomos distintos, siempre que se repita.
? ¿Por qué un cristal perfecto, sin vibraciones, no tendría resistencia eléctrica?
- Porque los electrones pasan lejos de los átomos | Pasan por encima de ellos todo el tiempo.
- Porque los átomos son pequeños | El tamaño no entra en la cuenta.
+ Porque las ondas de Bloch son estados estacionarios del cristal entero | Correcto. Solo dispersa lo que rompe la repetición.
? En el modelo de Kronig-Penney, una energía en que el lado derecho vale 1,3 está...
+ en un gap | Eso es. Ningún coseno de $k$ real llega a 1,3.
- en la cima de una banda | En la cima o en el fondo, vale exactamente 1 o −1.
- en una banda | En las bandas queda entre −1 y 1.
:::
