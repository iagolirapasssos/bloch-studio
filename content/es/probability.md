---
lead: Nadie sabe cómo caerá la próxima moneda, pero todo el mundo sabe cómo caerá un millón de ellas. La física estadística vive de esa diferencia. Este capítulo construye las tres herramientas de todo el módulo (media, varianza y campana) y termina en una ley de la naturaleza, la difusión.
- calcular la media y la varianza de un sorteo
- explicar por qué el ancho de una suma crece como √N
- usar la campana y reconocer cuándo no vale
- unir un paseo aleatorio con la ecuación de difusión
---
## Lo que un sorteo deja prever

Lanza una moneda cien veces. No acertarás la secuencia, pero sí el total: cerca de 50 caras, casi nunca 20. Lo que se prevé no es cada resultado, sino la forma del conjunto. Dos números resumen esa forma. La [[mean]] dice dónde está el centro. La [[variance]] dice cuánto se dispersan los resultados a su alrededor:

:::eq mean-variance

La raíz de la varianza, $\sigma$, se llama desviación estándar y tiene la misma unidad que $x$. Para una moneda que vale $+1$ o $-1$ con probabilidades iguales, la media es $0$ y $\sigma^2 = 1$.

Ahora suma muchos sorteos. Si son [[independent]], es decir, si uno no cambia las probabilidades del otro, vale una regla simple: las medias se suman, y las varianzas también. Las desviaciones estándar, no. Esa diferencia es lo que hace funcionar la física estadística.

:::idea La raíz que lo salva todo
Con $N$ sorteos iguales, la suma crece como $N$ y el ancho como $\sqrt{N}$. La incertidumbre relativa cae como $1/\sqrt{N}$. Con $N = 100$, es del orden del 10%. Con los $10^{22}$ átomos de un grano de sal, es de una parte en cien mil millones. Por eso una mesa no tiembla, aunque sus átomos tiemblen sin parar.
:::

## El paseo aleatorio

Da una moneda a cada caminante. Cara, un paso adelante; cruz, uno atrás. Después de $N$ pasos, ¿dónde está? Ese es el [[random-walk]], y aparece en todas partes: una molécula en el aire, un defecto que salta en un cristal, una cadena de polímero, la oscilación de un precio.

:::sim walk

Deja la probabilidad en 0,5 y sube el número de pasos de 100 a 400. La mancha dobla su ancho, no lo cuadruplica. Ahora cambia la probabilidad a 0,55. El centro empieza a moverse y, con suficientes pasos, la deriva siempre vence a la dispersión.

Cambia el tipo de paso de moneda a "cualquier valor hasta √3". Los sorteos son otros, pero el histograma final es el mismo. No es una coincidencia.

## Por qué la campana aparece en todas partes

Suma muchos sorteos independientes, de cualquier tipo, siempre que la varianza de cada uno sea finita. El total sigue la [[gaussian]]:

:::eq clt

Este es el teorema central del límite [@nistnormal]. Todo detalle del sorteo original desaparece, y solo quedan $\mu$ y $\sigma^2$. Guarda bien la idea, porque vuelve en el capítulo sobre el {ch:renormalization}: al mirar de lejos, casi todo deja de importar [@sethna].

:::steps Sesenta caras en cien: ¿es sospechoso?
1. El número de caras tiene media $100\times\tfrac12 = 50$ y varianza $100\times\tfrac14 = 25$. Luego $\sigma = 5$.
? Una cara vale 1 o 0. Su varianza es $\tfrac12 - \tfrac14 = \tfrac14$, y las varianzas se suman.
2. Sesenta caras están a $10/5 = 2$ desviaciones estándar del centro.
? Medir la distancia en unidades de $\sigma$ es el primer paso de cualquier prueba estadística.
3. Con la campana, la probabilidad de 60 o más es 0,0287. La suma exacta, término a término, da 0,0284.
? El área se contó desde 59,5, porque el número de caras es entero. Sin esa corrección, la campana daría 0,023.
4. Una moneda honesta hace esto cerca de una vez de cada 35.
? Es raro, pero no prueba nada. Quien hace 35 pruebas debe esperar ver un caso así. Este es el error más común al leer datos.
:::

:::care Cuándo no vale la campana
El teorema tiene dos exigencias, y las dos fallan en el mundo real. La primera es la varianza finita. En la simulación, elige "saltos sin límite": de vez en cuando un único salto es mayor que todos los demás sumados, y el histograma nunca se vuelve una campana. La segunda es la independencia. Cerca de una transición de fase, cada átomo pasa a depender de todos los demás, y la suma deja de ser una campana. Ahí es donde los próximos capítulos se ponen interesantes.
:::

## Del paseo a la difusión

Cambia un caminante por una multitud. Si cada uno anda al azar, salen más personas de un lugar lleno que de uno vacío, solo porque hay más gente allí. El resultado, visto de lejos, es un flujo de lo lleno a lo vacío. Nadie empuja a nadie.

En números: un paso de tamaño $a$ en cada intervalo $\tau$ da $\langle x^2\rangle = Na^2 = (a^2/\tau)\,t$. Al juntarlo con la conservación del número de personas, sale una ecuación para la densidad:

:::eq diffusion

con $D = a^2/2\tau$. Es la ecuación de la [[diffusion]], y el primer puente de este módulo entre el mundo de los sorteos y el de las ecuaciones [@sethna]. En 1905, Albert Einstein usó ese razonamiento para granos suspendidos en agua y mostró que medir $\langle x^2\rangle$ en un microscopio equivale a contar átomos [@einstein1905]. El capítulo {ch:langevin} rehace el cálculo.

:::steps Cuánto tarda un olor en cruzar una habitación
1. Supón $D = 10^{-5}\ \mathrm{m^2/s}$, el orden de magnitud para una molécula en el aire.
? Es un dato de entrada de este ejemplo. El valor de cada molécula es distinto, pero la potencia de diez es esa.
2. Para recorrer $x = 1\ \mathrm{m}$, $t = x^2/2D = 1/(2\times10^{-5}) = 5\times10^4\ \mathrm{s}$.
? Viene de $\langle x^2\rangle = 2Dt$, resuelta para el tiempo.
3. Son casi 14 horas. El olor del café llega en segundos.
? Entonces no lo trae la difusión, sino el aire en movimiento. Un cálculo que contradice la experiencia también enseña.
4. Para $x = 1\ \mathrm{\mu m}$, el tiempo cae un billón de veces: $5\times10^{-8}\ \mathrm{s}$.
? El tiempo va con el cuadrado de la distancia. La difusión es pésima en un cuarto y excelente dentro de una célula o de un transistor.
:::

## Qué llevarse de aquí

Tres frases sostienen el resto del módulo. Lo que se suma son varianzas. La suma de muchas partes independientes es una campana. Y el azar, visto de lejos, sigue una ecuación sin nada de azar. La pregunta del próximo capítulo es de dónde vienen las probabilidades cuando el sistema es un trozo de materia, y no una moneda.

## Comprueba lo que quedó

:::quiz
? Un paseo de 100 pasos se dispersa 10 pasos. ¿Cuántos pasos hacen falta para dispersarse 30?
- 300 | El ancho no crece en proporción a N.
+ 900 | Correcto. El ancho va con √N: tres veces más ancho pide nueve veces más pasos.
- 1000 | Cerca, pero la cuenta exacta es 30² = 900.
? ¿Qué hace falta para que la suma de muchos sorteos siga la campana?
- Que cada sorteo ya siga una campana | Una moneda no la sigue, y su suma sí.
+ Que sean independientes y tengan varianza finita | Eso es. El resto de los detalles desaparece.
- Que la media sea cero | La media solo desplaza el centro.
? La difusión lleva partículas del lugar lleno al vacío porque...
- se repelen | El modelo no tiene ninguna fuerza entre ellas.
- cada una siente dónde hay menos | Cada una anda al azar, sin saber nada de las otras.
+ hay más partículas para salir del lugar lleno | Sí. Es solo contar.
:::
