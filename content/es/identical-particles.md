---
lead: Todos los electrones del universo son exactamente iguales. No parecidos: iguales. De esa frase salen la tabla periódica, la dureza de la mesa en la que te apoyas y el imán de la nevera.
- escribir estados simétricos y antisimétricos
- usar un determinante de Slater
- calcular las integrales directa y de intercambio
- explicar por qué el intercambio parece una fuerza magnética
---
## Intercambiar sin cambiar nada

Dos bolas de billar iguales aún pueden seguirse con los ojos. Dos electrones que se cruzan, no: no existe trayectoria, ni marca, ni prueba que diga cuál es cuál. Si los intercambias, ninguna medida puede notarlo. El operador de intercambio $\hat P_{12}$ conmuta con todo lo que se mide, y aplicarlo dos veces no hace nada: $\hat P_{12}^2 = 1$. Los autovalores son $+1$ y $-1$.

La naturaleza usa los dos, y cada tipo de partícula se queda siempre con el mismo [@zw806c8]:

:::eq exchange-sym

Los [[boson|bosones]] tienen espín entero: fotones, fonones, átomos de helio-4. Los [[fermion|fermiones]] tienen espín semientero: electrones, protones, neutrones. El vínculo entre espín y simetría solo se prueba con relatividad. Aquí es un hecho.

Con dos estados ocupados, $a$ y $b$, el estado permitido es $\tfrac{1}{\sqrt2}\left(|a\rangle|b\rangle \pm |b\rangle|a\rangle\right)$. Con el signo menos y $a = b$, queda cero: dos electrones no caben en el mismo estado. Es el [[pauli-principle]].

## Distancia sin fuerza

:::sim exchange

En esta caja las partículas **no interactúan**. Aun así, compara las tres opciones. Distintas: 32% de la caja de distancia típica. Simétrica: 20%. Antisimétrica: 41%, con la diagonal vacía. Solo la simetría ya aleja a unas y acerca a otras. El vacío alrededor de cada electrón, hecho por los otros del mismo espín, se llama hueco de intercambio.

## Muchos electrones: el determinante

Para $N$ electrones, hay que antisimetrizar todos los intercambios. El determinante lo hace solo [@slater1929]:

:::eq slater-n

Cada $\phi$ incluye el espín. Un determinante solo es la mejor descripción posible de electrones que se evitan **solo** por Pauli. Elegir los orbitales que dan la menor energía es el método de Hartree-Fock. El estado exacto de electrones que se repelen es una suma de muchos determinantes, y lo que le falta a uno solo es, por definición, la energía de correlación.

:::check
¿Cuántos determinantes? Con 10 electrones en 20 orbitales con espín, son $\binom{20}{10} = 184\,756$. Con 20 en 80, $3{,}5\times10^{18}$. Es la pared exponencial otra vez.
:::

## La repulsión tiene dos partes

Dos electrones, orbitales $a$ y $b$, repulsión $e^2/4\pi\varepsilon_0r_{12}$. Calcula la energía media en la parte espacial simétrica o antisimétrica. De los cuatro términos del producto, dos son iguales y dos son cruzados:

:::eq direct-exchange

$J_{ab}$, la integral **directa**, es la repulsión entre dos nubes de carga: física clásica. $K_{ab}$, la integral de **intercambio**, no tiene pariente clásico. Viene de los términos en los que los rótulos aparecen intercambiados.

:::steps De la simetría al magnetismo
1. El estado completo, espacio por espín, es antisimétrico. Luego el espacio simétrico va con el espín antisimétrico, el [[singlet]], y el antisimétrico, con el [[triplet]].
? El espín decide la forma de la parte espacial, sin que haya ninguna fuerza sobre él.
2. $E_{\text{singlete}} = E_0 + J_{ab} + K_{ab}$ y $E_{\text{triplete}} = E_0 + J_{ab} - K_{ab}$, con $K_{ab} > 0$.
? Con los mismos orbitales, los electrones del triplete se evitan y se repelen menos. En el átomo de verdad los orbitales se reajustan, y la ganancia aparece como más atracción del núcleo.
3. La diferencia $2K_{ab}$ puede escribirse como una energía entre espines: $-2K_{ab}\,\mathbf{S}_1\cdot\mathbf{S}_2/\hbar^2$, más una constante.
? $\mathbf{S}_1\cdot\mathbf{S}_2$ vale $\hbar^2/4$ y $-3\hbar^2/4$: la distancia es 1.
4. En el helio excitado, $1s2s$, el triplete queda 0,80 eV por debajo del singlete [@nisthe].
? La fuerza magnética entre los dos espines sería diez mil veces menor. El alineamiento es electricidad disfrazada.
:::

Es el origen de la regla de Hund, que manda ocupar orbitales distintos con espines paralelos, y del ferromagnetismo del hierro. Pero cuidado con el signo: entre átomos vecinos que intercambian electrones por salto, gana el efecto contrario, antiferromagnético, que calcula el capítulo {ch:second-quantization}.

:::care "Fuerza de intercambio" es una manera de hablar
No hay una quinta fuerza en la naturaleza. Está la repulsión eléctrica de siempre, calculada en estados con la simetría correcta. En DFT, el término "de intercambio" del funcional intenta acertar justamente esa $K$, y casi todos sus defectos famosos vienen de no acertar del todo.
:::

## Ejercicios

1. Tres bosones y tres estados: ¿cuántos estados del conjunto hay? ¿Y para fermiones?
2. Muestra que dos filas proporcionales en un determinante de Slater dan cero, y di qué significa eso para posiciones iguales con el mismo espín.
3. Un átomo de helio-3 tiene 2 protones, 1 neutrón y 2 electrones. ¿Es bosón o fermión?

:::deep Respuestas
1. Bosones: 10. Fermiones: 1. Partículas distinguibles tendrían 27.
2. Un determinante con filas dependientes es nulo. Dos electrones con el mismo espín nunca están en el mismo punto.
3. Cinco fermiones: espín total semientero, luego fermión. El helio-4, con seis, es bosón, y por eso los dos líquidos se comportan de modo tan distinto.
:::

## Prueba lo que quedó

:::quiz
? Dos electrones en el mismo orbital espacial. ¿Qué se puede decir de los espines?
+ Forman un singlete | Correcto. El espacio es simétrico, luego el espín es antisimétrico.
- Forman un triplete | Entonces la parte espacial sería antisimétrica, y nula.
- Cualquier cosa | La simetría no deja elección.
? ¿Por qué el triplete del helio excitado tiene menor energía?
- Porque los espines se atraen magnéticamente | Ese efecto es diez mil veces menor.
+ Porque el intercambio cambia la forma de las nubes y, en él, los electrones quedan más sujetos al núcleo | Eso es. Con orbitales fijos parece que solo baja la repulsión; en el átomo de verdad, lo que más cuenta es la atracción del núcleo.
- Porque tiene menos electrones | Son dos en los dos casos.
? ¿Qué deja fuera un único determinante de Slater?
- El principio de Pauli | Está incorporado en el determinante.
- La energía de intercambio | También está ahí, exacta.
+ La correlación entre los movimientos de los electrones | Sí. Hay que sumar varios determinantes.
:::
