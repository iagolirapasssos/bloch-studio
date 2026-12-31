---
lead: La computadora siempre devuelve un número con ocho cifras. Este capítulo enseña a descubrir cuántas de ellas valen. Es la diferencia entre un resultado y una conjetura cara.
- hacer una prueba de convergencia del corte y de los puntos k
- converger la magnitud que interesa, y no solo la energía
- elegir el tipo y la anchura del smearing en metales
- informar los parámetros de modo que otro pueda rehacerlo
---
## Dos errores distintos

Un resultado de DFT falla por dos motivos. El **error del funcional** no desaparece con más computadora: es del modelo. El **error numérico** sí, y tu obligación es hacerlo menor que las diferencias que quieres discutir. Este capítulo trata del segundo.

La receta es siempre la misma: cambia **un** parámetro, repite el cálculo, haz el gráfico, y para cuando la magnitud deje de cambiar dentro de la tolerancia que elegiste **antes**.

:::sim converge

## El corte: bajando la escalera

Más ondas planas son más libertad, y por el principio variacional la energía solo puede bajar. Por eso la curva del corte es siempre monótona.

:::steps La diferencia converge antes que el total
1. Calculamos el silicio en dos redes, 10,0 y 10,4 radios de Bohr, y sacamos la diferencia de energía por átomo.
? Quantum ESPRESSO, LDA, malla $6\times6\times6$.
2. Con 12, 16, 20, 30 y 40 Ry: 32,8; 11,1; 8,8; 7,1 y 6,6 meV.
? En el mismo intervalo, la energía total cambia más de 300 meV por átomo. Parte del error es igual en las dos redes, y se cancela.
3. La presión en 10,0 radios de Bohr: 29, 48, 59, 66 y 66 kbar.
? Es una derivada, y exige más. Con 20 Ry, la energía parece lista y la presión todavía falla un 11%.
:::

La moraleja: **converge la magnitud que vas a publicar**. Fuerzas, tensiones, constantes elásticas y frecuencias piden más que las energías.

## Los puntos k: sumar en lugar de integrar

La energía es una integral sobre la zona de Brillouin. La computadora la cambia por una suma en una malla regular, la de Hendrik Monkhorst y James Pack [@monkhorstpack1976]:

:::eq bz-sum

En un aislante, las bandas ocupadas son suaves y periódicas, y la suma converge exponencialmente. En el silicio, $6\times6\times6$ basta para unos 12 meV por átomo. La simetría ayuda: de los 216 puntos, solo 16 son distintos.

:::idea Densidad, y no número
Lo que importa es el espaciado entre puntos en el espacio recíproco. Duplica la celda en una dirección, y la mitad de los puntos en ella da la misma precisión. Para una lámina, usa **un** punto en la dirección del vacío. El grafeno y los metales piden mallas mucho más densas que los semiconductores.
:::

## Metales: el escalón que estorba

En un metal, las bandas cruzan el nivel de Fermi. La ocupación salta de 1 a 0 en medio de la zona, y sumar una función con escalón en una malla va mal: según el punto caiga a un lado o al otro, la energía salta. La cura es el [[smearing]]: cambiar el escalón por una rampa de anchura $\sigma$.

:::sim smearing

Hay un precio. La rampa calienta los electrones, y el programa minimiza una energía libre, $F = E - TS$, en vez de $E$. Mira los números del aluminio, con anchura de 0,05 Ry:

| Función | error final (meV) | origen |
| --- | --- | --- |
| Fermi-Dirac | $-300$ | una temperatura de verdad, de 7900 K |
| gaussiana | $-46$ | una rampa más corta |
| Methfessel-Paxton | $-0{,}1$ | cancela el término en $\sigma^2$ |
| fría | $-1{,}1$ | ídem, sin ocupaciones negativas |

Michael Methfessel y Anthony Paxton construyeron en 1989 rampas que fallan mucho menos [@methfessel1989]. Sus ocupaciones pueden volverse negativas, una molestia que Nicola Marzari y David Vanderbilt resolvieron diez años después con el smearing frío [@marzari1999]. Para las otras dos se puede corregir: la media entre $E$ y $F$ casi no depende de la anchura.

:::eq smear-corr

**Anchura y malla se prueban juntas.** Una anchura grande converge con pocos puntos, al lugar equivocado. Una pequeña exige muchos. En las rampas que no siempre bajan, el nivel de Fermi puede ni siquiera ser único: Flaviano dos Santos y Nicola Marzari propusieron cómo hallar el correcto, con prueba en unos 20 mil materiales [@dossantos2023]. En aislantes, usa ocupaciones fijas, sin smearing.

## El ciclo también debe converger

Hay un tercer mando: cuándo parar el ciclo autoconsistente. La energía tiene un error cuadrático en la densidad, y por eso llega pronto. Las fuerzas tienen error lineal, y piden un criterio más estricto, como $10^{-9}$ Ry. Los metales con celdas largas sufren de "chapoteo de carga": un pequeño exceso en un lado crea un potencial enorme. La mezcla de Kerker amortigua justamente las ondas largas [@kerker1981].

:::try Qué escribir en el artículo
Programa y versión; funcional; pseudopotenciales, con nombre y origen; cortes de la onda y de la densidad; malla k; tipo y anchura del smearing; criterios de parada del ciclo y de las fuerzas; y **la frase que casi nadie escribe**: "con estos parámetros, la magnitud X cambia menos que Y al aumentar cada uno de ellos". La guía de Mattsson y colegas insiste en esto desde 2005 [@mattsson2005].
:::

## Ejercicios

1. Una celda de silicio de 2 átomos converge con $8\times8\times8$. ¿Qué malla usar en una supercelda $2\times2\times2$ de ella?
2. Dos estructuras difieren en 3 meV por átomo. ¿Qué tolerancia pides?
3. ¿A qué temperatura corresponde un smearing de Fermi-Dirac de 0,01 Ry?

:::deep Respuestas
1. $4\times4\times4$: la zona se encogió a la mitad en cada dirección.
2. Bastante menor que 3: alrededor de 0,5 meV por átomo en la **diferencia**.
3. $0{,}136\ \mathrm{eV}/k_B = 1580\ \mathrm{K}$.
:::

## Prueba lo que quedó

:::quiz
? La energía total cambió 5 meV por átomo al subir el corte, y la diferencia entre dos fases, 0,1 meV. ¿Está convergido?
+ Para comparar las fases, sí | Correcto. Es la diferencia la que vas a usar.
- No, la total tiene que parar | La total no significa nada por sí sola.
- Sí, para cualquier magnitud | Presiones y frecuencias pueden estar lejos.
? Aumentaste el smearing y la energía ahora converge con pocos puntos k. ¿Genial?
- Sí, ahorró tiempo | Puede haber convergido a otro valor.
+ Solo si el valor no cambió respecto a anchuras menores | Eso es. Anchura y malla se prueban juntas.
- No, el smearing nunca se usa | En metales es necesario.
? ¿Más puntos k corrigen el gap subestimado de la LDA?
- Sí, con paciencia | El error es del funcional.
- Solo con mayor corte también | Ningún parámetro numérico corrige el modelo.
+ No: ese error es del modelo, y no de la cuenta | Sí. Converger es llegar a la respuesta del funcional, correcta o equivocada.
:::
