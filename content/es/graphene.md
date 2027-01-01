---
lead: Una capa de carbono, dos átomos por celda, un orbital en cada uno y un solo número. La cuenta tiene dos líneas, se hizo en 1947 y predice electrones que se mueven como si no tuvieran masa. Cincuenta y siete años después, alguien logró aislar la lámina y medir.
- montar el hamiltoniano del grafeno a partir de los vecinos
- mostrar por qué las bandas se tocan en K
- calcular la velocidad en el cono
- decir qué abre un gap y qué no
---
## Basta un orbital

Cada carbono del grafeno usa tres electrones en enlaces fuertes en el plano, la combinación sp² del capítulo {ch:atoms}. Sobra uno, en el orbital $p_z$, perpendicular a la lámina. Por simetría, no se mezcla con los otros. Todas las propiedades electrónicas cerca del nivel de Fermi vienen solo de él.

P. R. Wallace hizo la cuenta en 1947, como un paso para entender el grafito [@wallace1947]. La red es la de panal, con dos átomos por celda. Cada uno pertenece a una [[sublattice]], A o B, y **todos los vecinos de A son B**.

:::steps El hamiltoniano en cuatro pasos
1. Un átomo A tiene tres vecinos B: uno en la misma celda, uno desplazado $-\mathbf{a}_1$ y otro $-\mathbf{a}_2$.
? Dibuja la celda y cuenta. La elección de los vectores cambia las fases, no las energías.
2. Suma los tres saltos con sus fases: $t\left(1 + e^{-i\mathbf{k}\cdot\mathbf{a}_1} + e^{-i\mathbf{k}\cdot\mathbf{a}_2}\right) = t f^*(\mathbf{k})$.
? Son tres flechas de tamaño 1, cada una girada por su fase.
3. La matriz tiene ceros en la diagonal y $tf$ fuera de ella, como en el modelo SSH.
? Los dos átomos son carbonos: la misma energía, que tomamos como cero.
4. Los autovalores son $\pm|t||f|$.
? Dos bandas en espejo. Con un electrón por átomo, la de abajo se llena y la de arriba queda vacía.
:::

:::eq graphene

:::sim dirac

En $\Gamma$ las tres flechas están alineadas, $|f| = 3$, y las bandas llegan a $\pm3|t| = \pm8{,}1\ \mathrm{eV}$. En M, dos se cancelan y $|f| = 1$. Y en K las fases son 0°, 120° y 240°: **las tres flechas forman un triángulo cerrado, y la suma es cero.** Las bandas se tocan. No hay gap, ni banda parcialmente llena. Es un [[semimetal]] con el nivel de Fermi exactamente en el punto de contacto.

## El cono

Aléjate un poco de K. La suma deja de ser cero y crece en línea recta con la distancia, igual en todas las direcciones:

:::eq dirac

Es un [[dirac-cone]]. Un electrón común tiene energía $\hbar^2k^2/2m$. Aquí no hay parábola ni masa: la energía es proporcional al momento, como la de la luz, con velocidad $v_F$ en lugar de $c$. Con $t = 2{,}7\ \mathrm{eV}$ y $a = 0{,}246\ \mathrm{nm}$, $v_F = 8{,}7\times10^5\ \mathrm{m/s}$, 1/343 de la velocidad de la luz.

La descripción se hizo famosa en 2005, cuando dos grupos midieron el efecto Hall cuántico en la lámina y encontraron la secuencia propia de esas partículas [@novoselov2005]. La lámina se había aislado un año antes [@novoselov2004]. La revisión de Castro Neto y colaboradores [@castroneto2009] reúne lo que se deduce del cono.

:::idea Por qué el contacto no se deshace
Una perturbación pequeña, que no cambia la celda ni afecta al espín, desplaza el cono, pero no abre gap, si trata a A y B de la misma manera. Sin contar el espín, el contacto está protegido por dos simetrías juntas: la de inversión, que intercambia A y B, y la de inversión temporal. Rompe la primera, y el gap se abre. Es lo que hace el segundo control de la simulación, y lo que ocurre en el nitruro de boro, donde A es boro y B es nitrógeno.
:::

## Lo que el modelo acierta y lo que no

| Pregunta | Un salto | Qué lo mejora |
|---|---|---|
| ¿Se tocan las bandas en K? | Sí, exacto por simetría | Nada que mejorar |
| Velocidad cerca del cono | $0{,}87\times10^6\ \mathrm{m/s}$ | El valor usual es próximo a $10^6$ |
| ¿Bandas en espejo en $\Gamma$? | $\pm8{,}1\ \mathrm{eV}$ | El solapamiento rompe el espejo |
| Interacción entre electrones | Ignorada | La velocidad depende de la densidad |

Mueve el solapamiento a 0,1: en $\Gamma$ las energías pasan a −6,2 y +11,6 eV, y el cono sigue en su sitio. Es la corrección más visible en las bandas completas. El ajuste de Kundu incluye tres capas de vecinos y tres solapamientos [@kundu2011], y el capítulo {ch:wannier} muestra lo que se gana.

La última línea es física que falta. En láminas suspendidas y muy limpias, la velocidad medida crece cerca del punto de contacto y llega a casi tres veces el valor habitual, por la repulsión entre electrones. No se vio ningún gap mayor que 0,1 meV [@elias2011]. Ningún ajuste de $t$ reproduce eso: un solo número no puede valer dos.

:::vello Grafeno en diez segundos
Abre **Nuevo > Grafeno** y pulsa **Correr**. El modelo usa un orbital, $t = 2{,}7\ \mathrm{eV}$ y $a = 2{,}46\ \mathrm{\AA}$. En los resultados, comprueba: gap 0, velocidad de Fermi de $0{,}875\times10^6\ \mathrm{m/s}$ y niveles de $\pm8{,}1\ \mathrm{eV}$ en $\Gamma$. Son los números de esta página. También aparecen energías, fuerzas y constantes elásticas, pero vienen de **otro** modelo, con orbitales sp³. Un modelo solo de $p_z$ no sabe nada sobre la rigidez de la lámina.
:::

:::check
¿Cuántos electrones caben en el cono hasta 0,1 eV? El área del círculo en el espacio de los $k$ es $\pi q^2$, con $q = E/\hbar v_F = 1{,}7\times10^8\ \mathrm{m^{-1}}$. Con dos espines y dos puntos K, $n = q^2/\pi \approx 10^{12}\ \mathrm{cm^{-2}}$. Es la densidad que un voltaje aplicado detrás de la lámina consigue cambiar, y lo que hace del grafeno un conductor ajustable.
:::

## Comprueba lo que quedó

:::quiz
? ¿Por qué la energía es cero en K?
- Porque el salto es cero ahí | El salto es el mismo en todos los puntos.
+ Porque las fases de los tres vecinos se cancelan | Correcto. Tres flechas a 120° cierran un triángulo.
- Porque no hay electrones en K | Hay estados ahí, dos por espín.
? ¿Qué abre un gap en el grafeno?
- Aumentar el salto | Solo cambia la velocidad.
- Sumar una energía igual en A y B | Eso desplaza todo junto.
+ Dar energías distintas a las subredes A y B | Sí. Se pierde la simetría que protegía el contacto.
? El modelo de un solo salto da bandas simétricas alrededor de cero. En el grafeno real no lo son. ¿Qué corrección explica la mayor parte?
+ El solapamiento entre orbitales vecinos | Eso es. Encoge la de abajo y abre la de arriba.
- Un campo magnético | Aquí no hay ningún campo.
- Cambiar $t$ por otro valor | El espejo sigue con cualquier $t$.
:::
